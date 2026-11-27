from rest_framework import serializers
from .models import *

class Projects_serializers (serializers.ModelSerializer):
    class Meta:
        model= Project
        field= ('name','start_date','end_date','comments','status')
        fields = '__all__'