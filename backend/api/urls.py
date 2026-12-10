from django.urls import path
from .views import *
from rest_framework.routers import DefaultRouter


router=DefaultRouter()
router.register('project',Projects_viwset,basename='project')
router.register('projectmanager',Project_manager_viwset,basename='projectmanager')
router.register('employees',Employees_viwset,basename='employees')



urlpatterns=router.urls

