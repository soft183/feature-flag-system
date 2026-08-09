from django.urls import path
from . import views


urlpatterns = [
    path("", views.home, name="home"),
    path(
        "feature/<str:flag_key>/",
        views.feature,
        name="feature"
    ),
]