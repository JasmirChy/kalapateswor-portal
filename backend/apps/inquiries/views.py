from django.conf import settings
from django.core.mail import send_mail
from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Inquiry
from .serializers import InquirySerializer


class InquiryViewSet(viewsets.ModelViewSet):
    queryset = Inquiry.objects.all()
    serializer_class = InquirySerializer

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        inquiry = serializer.save()
        if settings.ADMIN_ALERT_EMAIL:
            try:
                send_mail(
                    subject=f"New {inquiry.get_inquiry_type_display()} - {inquiry.full_name}",
                    message=(
                        f"Name: {inquiry.full_name}\n"
                        f"Phone: {inquiry.phone}\n"
                        f"Email: {inquiry.email or 'N/A'}\n"
                        f"Grade Applying: {inquiry.student_grade or 'N/A'}\n\n"
                        f"Message:\n{inquiry.message}"
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.ADMIN_ALERT_EMAIL],
                    fail_silently=True,
                )
            except Exception:
                pass
