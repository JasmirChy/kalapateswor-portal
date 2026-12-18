from django.db import models


class SchoolProfile(models.Model):
    name_en = models.CharField(max_length=200, default="Shree Kalapateswor Lower Secondary School")
    name_ne = models.CharField(max_length=200, blank=True, default="श्री कालापातेश्वर निम्न माध्यमिक विद्यालय")
    tagline = models.CharField(max_length=255, default="Quality Foundation Education for Tomorrow's Leaders")
    established_year_bs = models.CharField(max_length=20, default="2035 B.S.")
    address = models.CharField(max_length=255, default="Sudurpashchim Province, Nepal")
    phone = models.CharField(max_length=50, blank=True)
    email = models.EmailField(default="info@kalapateswor.edu.np")
    principal_name = models.CharField(max_length=120, blank=True)
    principal_message = models.TextField(blank=True)
    principal_photo_url = models.URLField(blank=True)
    about_history = models.TextField(blank=True)
    mission = models.TextField(blank=True)
    vision = models.TextField(blank=True)
    logo_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    map_embed_url = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name_en


class HeroSlide(models.Model):
    title = models.CharField(max_length=180)
    subtitle = models.CharField(max_length=300, blank=True)
    image_url = models.URLField()
    cta_label = models.CharField(max_length=60, blank=True, default="Explore Academics")
    cta_link = models.CharField(max_length=200, blank=True, default="/subjects")
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "-id"]


class AnnouncementModal(models.Model):
    """Admin-controlled popup modals on the public landing page."""
    title = models.CharField(max_length=180)
    body = models.TextField(blank=True)
    image_url = models.URLField(blank=True)
    badge_text = models.CharField(max_length=50, blank=True, default="Important Notice")
    cta_label = models.CharField(max_length=60, blank=True)
    cta_url = models.CharField(max_length=255, blank=True)
    priority = models.PositiveIntegerField(default=1, help_text="Lower number appears first")
    show_once_per_session = models.BooleanField(default=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["priority", "-created_at"]


class Notice(models.Model):
    class Category(models.TextChoices):
        GENERAL = "GENERAL", "General Notice"
        EXAM = "EXAM", "Examination & Result"
        ADMISSION = "ADMISSION", "Admission"
        HOLIDAY = "HOLIDAY", "Holiday"
        EVENT = "EVENT", "Event & Activity"

    title = models.CharField(max_length=250)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.GENERAL)
    summary = models.TextField()
    attachment_url = models.URLField(blank=True)
    published_date_bs = models.CharField(max_length=30, blank=True, help_text="e.g., 2083-09-03")
    is_pinned = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_pinned", "-created_at"]
