from django.db import models
from apps.faculty.models import FacultyMember


class GradeLevel(models.Model):
    name = models.CharField(max_length=80, help_text="e.g., Grade 6, Grade 7, Grade 8, Primary (1-5)")
    level_category = models.CharField(
        max_length=50,
        default="Lower Secondary (6-8)",
        help_text="e.g., Pre-Primary, Basic (1-5), Lower Secondary (6-8)",
    )
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=1)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.name


class Subject(models.Model):
    grade_level = models.ForeignKey(GradeLevel, on_delete=models.CASCADE, related_name="subjects")
    name = models.CharField(max_length=120)
    code = models.CharField(max_length=30, blank=True)
    credit_hours = models.DecimalField(max_digits=4, decimal_places=1, default=4.0)
    is_optional = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    syllabus_url = models.URLField(blank=True)
    teacher = models.ForeignKey(
        FacultyMember, on_delete=models.SET_NULL, null=True, blank=True, related_name="subjects"
    )
    display_order = models.PositiveIntegerField(default=1)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["grade_level__display_order", "display_order", "name"]

    def __str__(self):
        return f"{self.grade_level.name} - {self.name}"
