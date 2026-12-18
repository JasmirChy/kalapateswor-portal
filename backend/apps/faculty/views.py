from rest_framework import viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from config.utils import IsAdminOrReadOnly, upload_to_cloudinary
from .models import FacultyMember
from .serializers import FacultyMemberSerializer


class FacultyViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = FacultyMemberSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filterset_fields = ["group", "is_active"]
    search_fields = ["full_name", "designation", "specialization"]

    def get_queryset(self):
        qs = FacultyMember.objects.all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs

    def perform_create(self, serializer):
        photo = self.request.FILES.get("photo_file")
        url = upload_to_cloudinary(photo, "kalapateswor/faculty") if photo else serializer.validated_data.get("photo_url", "")
        serializer.save(photo_url=url)

    def perform_update(self, serializer):
        photo = self.request.FILES.get("photo_file")
        if photo:
            serializer.save(photo_url=upload_to_cloudinary(photo, "kalapateswor/faculty"))
        else:
            serializer.save()
