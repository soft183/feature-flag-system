import time
import threading
import requests


class FeatureFlagHelper:
    def __init__(self, api_url, refresh_interval=30):
        self.api_url = api_url
        self.refresh_interval = refresh_interval
        self.cache = {}

        self.refresh_flags()

        thread = threading.Thread(target=self._auto_refresh, daemon=True)
        thread.start()

    def refresh_flags(self):
        try:
            response = requests.get(self.api_url)
            if response.status_code == 200:
                flags = response.json()

                self.cache = {
                    flag["flag_key"]: flag["is_enabled"]
                    for flag in flags
                }
                

                print("Flags refreshed successfully.")

        except Exception as e:
            print("Refresh failed:", e)

    def _auto_refresh(self):
        while True:
            time.sleep(self.refresh_interval)
            self.refresh_flags()

    def is_enabled(self, flag_key):
        return self.cache.get(flag_key, False)