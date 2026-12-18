from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import AnnouncementModalViewSet, HeroSlideViewSet, NoticeViewSet, SchoolProfileView

router = DefaultRouter()
router.register("hero-slides", HeroSlideViewSet, basename="hero-slides")
router.register("modals", AnnouncementModalViewSet, basename="modals")
router.register("notices", NoticeViewSet, basename="notices")

urlpatterns = [
    path("profile/", SchoolProfileView.as_view(), name="school-profile"),
    path("", include(router.urls)),
]
