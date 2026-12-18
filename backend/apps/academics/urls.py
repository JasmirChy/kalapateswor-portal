from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import GradeLevelViewSet, SubjectViewSet

router = DefaultRouter()
router.register("grades", GradeLevelViewSet, basename="grades")
router.register("subjects", SubjectViewSet, basename="subjects")

urlpatterns = [path("", include(router.urls))]
