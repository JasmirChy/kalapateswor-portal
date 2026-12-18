from django.db import models


class Inquiry(models.Model):
    class InquiryType(models.TextChoices):
        ADMISSION = "ADMISSION", "Admission Inquiry"
        GENERAL = "GENERAL", "General Question"
        FEEDBACK = "FEEDBACK", "Parent / Alumni Feedback"

    full_name = models.CharField(max_length=120)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=30)
    inquiry_type = models.CharField(max_length=20, choices=InquiryType.choices, default=InquiryType.ADMISSION)
    student_grade = models.CharField(max_length=50, blank=True)
    message = models.TextField()
    is_resolved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
