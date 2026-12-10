from rest_framework import serializers
from .models import *

class Projects_serializers (serializers.ModelSerializer):
    class Meta:
        model= Project
        fields = '__all__'


class Project_manager_serializers (serializers.ModelSerializer):
    class Meta:
        model= Project_manager
        fields = '__all__'   

class Employees_serializers (serializers.ModelSerializer):
    class Meta:
        model= Employees
        fields = '__all__'                     