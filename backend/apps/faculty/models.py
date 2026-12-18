from django.db import models


class FacultyMember(models.Model):
    class Group(models.TextChoices):
        LEADERSHIP = "LEADERSHIP", "Leadership & Administration"
        TEACHER = "TEACHER", "Teaching Faculty"
        SMC = "SMC", "School Management Committee"
        STAFF = "STAFF", "Support Staff"

    full_name = models.CharField(max_length=150)
    group = models.CharField(max_length=20, choices=Group.choices, default=Group.TEACHER)
    designation = models.CharField(max_length=120, help_text="e.g., Principal, Lower Secondary Science Teacher")
    qualification = models.CharField(max_length=150, blank=True, help_text="e.g., M.Ed., B.Sc.")
    specialization = models.CharField(max_length=150, blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=30, blank=True)
    photo_url = models.URLField(blank=True)
    bio = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=10)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "full_name"]

    def __str__(self):
        return f"{self.full_name} - {self.designation}"
