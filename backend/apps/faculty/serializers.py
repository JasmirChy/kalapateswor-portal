from rest_framework import serializers
from .models import FacultyMember


class FacultyMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = FacultyMember
        fields = "__all__"
