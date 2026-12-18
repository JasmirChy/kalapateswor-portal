import os
import uuid
import cloudinary.uploader
from django.conf import settings
from django.core.files.storage import default_storage
from rest_framework.permissions import BasePermission, SAFE_METHODS


def upload_to_cloudinary(file_obj, folder="kalapateswor", resource_type="auto"):
    """Saves uploaded files locally under /media/ during local dev, or Cloudinary when USE_CLOUDINARY=True."""
    if not file_obj:
        return ""

    if getattr(settings, "USE_CLOUDINARY", False):
        result = cloudinary.uploader.upload(
            file_obj,
            folder=folder,
            resource_type=resource_type,
        )
        return result.get("secure_url", "")

    ext = os.path.splitext(file_obj.name)[1].lower()
    safe_name = f"{folder}/{uuid.uuid4().hex}{ext}"
    saved_path = default_storage.save(safe_name, file_obj)
    return f"http://127.0.0.1:8000{settings.MEDIA_URL}{saved_path}"


class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_active)


class IsPrincipalAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and (request.user.is_superuser or request.user.role == "ADMIN")
        )
