from django.shortcuts import render
from django.http import HttpResponse
from rest_framework import viewsets, permissions
from rest_framework.response import Response
from .models import Project
from .serializers import *


def home(request):
    return HttpResponse("Hello, World! This is Django Framework")


class Project_manager_viwset(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Project_manager.objects.all()
    serializer_class = Project_manager_serializers

    def list(self, request):
         queryset = Project_manager.objects.all()  # Fetch fresh data instead of cached self.queryset
         serializer = self.serializer_class(queryset, many=True)
         return Response(serializer.data)

class Employees_viwset(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Employees.objects.all()
    serializer_class = Employees_serializers

    def list(self, request):
         queryset = Employees.objects.all()  # Fetch fresh data instead of cached self.queryset
         serializer = self.serializer_class(queryset, many=True)
         return Response(serializer.data)


class Projects_viwset(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = Project.objects.all()
    serializer_class = Projects_serializers

    def list(self, request):
        queryset = Project.objects.all()  # Fetch fresh data instead of cached self.queryset
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

    def create(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)  # Fixed: .errors

    def retrieve(self, request, pk=None):
        project = self.get_object()  # Handles 404 cleanly if pk doesn't exist
        serializer = self.serializer_class(project)
        return Response(serializer.data)

    def update(self, request, pk=None):
        project = self.get_object()
        serializer = self.serializer_class(project, data=request.data)
        if serializer.is_valid():
            serializer.save()  # Fixed: .save() instead of serializer()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)  # Fixed: .errors

    def destroy(self, request, pk=None):
        project = self.get_object()
        project.delete()
        return Response(status=204)
