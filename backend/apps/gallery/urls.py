from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import GalleryAlbumViewSet, GalleryPhotoViewSet

router = DefaultRouter()
router.register("albums", GalleryAlbumViewSet, basename="gallery-albums")
router.register("photos", GalleryPhotoViewSet, basename="gallery-photos")

urlpatterns = [path("", include(router.urls))]
