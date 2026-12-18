from django.db.models import Q
from django.utils import timezone
from rest_framework import generics, viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView
from config.utils import IsAdminOrReadOnly, upload_to_cloudinary
from .models import AnnouncementModal, HeroSlide, Notice, SchoolProfile
from .serializers import (
    AnnouncementModalSerializer,
    HeroSlideSerializer,
    NoticeSerializer,
    SchoolProfileSerializer,
)


class SchoolProfileView(APIView):
    permission_classes = [IsAdminOrReadOnly]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_instance(self):
        obj, _ = SchoolProfile.objects.get_or_create(pk=1)
        return obj

    def get(self, request):
        return Response(SchoolProfileSerializer(self.get_instance()).data)

    def patch(self, request):
        instance = self.get_instance()
        data = request.data.copy()
        if "logo_file" in request.FILES:
            data["logo_url"] = upload_to_cloudinary(request.FILES["logo_file"], "kalapateswor/branding")
        if "principal_photo_file" in request.FILES:
            data["principal_photo_url"] = upload_to_cloudinary(
                request.FILES["principal_photo_file"], "kalapateswor/branding"
            )
        serializer = SchoolProfileSerializer(instance, data=data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class HeroSlideViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = HeroSlideSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        qs = HeroSlide.objects.all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs

    def perform_create(self, serializer):
        img = self.request.FILES.get("image_file")
        url = upload_to_cloudinary(img, "kalapateswor/hero") if img else serializer.validated_data.get("image_url", "")
        serializer.save(image_url=url)

    def perform_update(self, serializer):
        img = self.request.FILES.get("image_file")
        if img:
            serializer.save(image_url=upload_to_cloudinary(img, "kalapateswor/hero"))
        else:
            serializer.save()


class AnnouncementModalViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = AnnouncementModalSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        qs = AnnouncementModal.objects.all()
        if not (self.request.user and self.request.user.is_authenticated):
            today = timezone.localdate()
            qs = qs.filter(is_active=True).filter(
                Q(start_date__isnull=True) | Q(start_date__lte=today),
                Q(end_date__isnull=True) | Q(end_date__gte=today),
            )
        return qs

    def perform_create(self, serializer):
        img = self.request.FILES.get("image_file")
        url = upload_to_cloudinary(img, "kalapateswor/modals") if img else serializer.validated_data.get("image_url", "")
        serializer.save(image_url=url)

    def perform_update(self, serializer):
        img = self.request.FILES.get("image_file")
        if img:
            serializer.save(image_url=upload_to_cloudinary(img, "kalapateswor/modals"))
        else:
            serializer.save()


class NoticeViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    serializer_class = NoticeSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filterset_fields = ["category", "is_pinned", "is_active"]
    search_fields = ["title", "summary"]

    def get_queryset(self):
        qs = Notice.objects.all()
        if not (self.request.user and self.request.user.is_authenticated):
            qs = qs.filter(is_active=True)
        return qs

    def perform_create(self, serializer):
        doc = self.request.FILES.get("attachment_file")
        url = upload_to_cloudinary(doc, "kalapateswor/notices") if doc else serializer.validated_data.get("attachment_url", "")
        serializer.save(attachment_url=url)

    def perform_update(self, serializer):
        doc = self.request.FILES.get("attachment_file")
        if doc:
            serializer.save(attachment_url=upload_to_cloudinary(doc, "kalapateswor/notices"))
        else:
            serializer.save()
