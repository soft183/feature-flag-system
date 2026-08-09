SECRET_KEY = "day18-demo-secret-key"

DEBUG = True

ALLOWED_HOSTS = ["127.0.0.1", "localhost"]

ROOT_URLCONF = "examples.django_example.urls"

MIDDLEWARE = [
    "examples.django_example.middleware.FeatureFlagMiddleware",
]

INSTALLED_APPS = []

TEMPLATES = []

WSGI_APPLICATION = "examples.django_example.wsgi.application"