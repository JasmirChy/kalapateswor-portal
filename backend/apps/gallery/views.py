from rest_framework import viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from config.utils import IsAdminOrReadOnly, upload_to_cloudinary
from .models import GalleryAlbum, GalleryPhoto
from .serializers import GalleryAlbumSerializer, GalleryPhotoSerializer


class GalleryAlbumViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = GalleryAlbumSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        qs = GalleryAlbum.objects.prefetch_related("photos").all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs

    def perform_create(self, serializer):
        cover = self.request.FILES.get("cover_file")
        url = upload_to_cloudinary(cover, "kalapateswor/gallery") if cover else serializer.validated_data.get("cover_url", "")
        serializer.save(cover_url=url)


class GalleryPhotoViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = GalleryPhotoSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filterset_fields = ["album"]
    queryset = GalleryPhoto.objects.all()

    def perform_create(self, serializer):
        img = self.request.FILES.get("image_file")
        url = upload_to_cloudinary(img, "kalapateswor/gallery") if img else serializer.validated_data.get("image_url", "")
        photo = serializer.save(image_url=url)
        if not photo.album.cover_url and url:
            photo.album.cover_url = url
            photo.album.save(update_fields=["cover_url"])
