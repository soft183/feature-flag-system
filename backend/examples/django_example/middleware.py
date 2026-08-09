import requests


class FeatureFlagMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.feature_flags = []

    def __call__(self, request):

        try:
            response = requests.get(
                "http://127.0.0.1:8000/flags/",
                timeout=5
            )

            if response.status_code == 200:
                self.feature_flags = response.json()
            else:
                self.feature_flags = []

        except requests.RequestException:
            self.feature_flags = []

        request.feature_flags = self.feature_flags

        response = self.get_response(request)

        return response