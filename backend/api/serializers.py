from rest_framework import serializers
from .models import *

class Projects_serializers (serializers.ModelSerializer):
    class Meta:
        model= Project
        fields = '__all__'