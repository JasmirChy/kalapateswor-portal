from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def health_check(_request):
    return JsonResponse({"status": "ok", "school": "Shree Kalapateswor Lower Secondary School"})


urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/v1/health/", health_check, name="health-check"),
    path("api/v1/auth/", include("apps.accounts.urls")),
    path("api/v1/school/", include("apps.school_core.urls")),
    path("api/v1/academics/", include("apps.academics.urls")),
    path("api/v1/faculty/", include("apps.faculty.urls")),
    path("api/v1/gallery/", include("apps.gallery.urls")),
    path("api/v1/inquiries/", include("apps.inquiries.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
