from middleware.flag_helper import FeatureFlagHelper

# Replace this URL with your Feature Flags API endpoint
API_URL = "http://127.0.0.1:8000/flags"

helper = FeatureFlagHelper(API_URL, refresh_interval=30)

print("Feature Flag Cache:")
print(helper.cache)

flag_name = input("Enter flag key: ")

if helper.is_enabled(flag_name):
    print(f"{flag_name} is ENABLED")
else:
    print(f"{flag_name} is DISABLED")