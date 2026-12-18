from rest_framework import viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from config.utils import IsAdminOrReadOnly, upload_to_cloudinary
from .models import GradeLevel, Subject
from .serializers import GradeLevelSerializer, SubjectSerializer


class GradeLevelViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = GradeLevelSerializer

    def get_queryset(self):
        qs = GradeLevel.objects.prefetch_related("subjects").all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs


class SubjectViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = SubjectSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filterset_fields = ["grade_level", "is_optional", "is_active"]
    search_fields = ["name", "code", "description"]

    def get_queryset(self):
        qs = Subject.objects.select_related("grade_level", "teacher").all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs

    def perform_create(self, serializer):
        pdf = self.request.FILES.get("syllabus_file")
        url = upload_to_cloudinary(pdf, "kalapateswor/syllabus") if pdf else serializer.validated_data.get("syllabus_url", "")
        serializer.save(syllabus_url=url)

    def perform_update(self, serializer):
        pdf = self.request.FILES.get("syllabus_file")
        if pdf:
            serializer.save(syllabus_url=upload_to_cloudinary(pdf, "kalapateswor/syllabus"))
        else:
            serializer.save()
