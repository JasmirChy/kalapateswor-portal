from rest_framework import serializers
from .models import AnnouncementModal, HeroSlide, Notice, SchoolProfile


class SchoolProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SchoolProfile
        fields = "__all__"


class HeroSlideSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSlide
        fields = "__all__"


class AnnouncementModalSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnouncementModal
        fields = "__all__"


class NoticeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notice
        fields = "__all__"
