from django.urls import path
from .views import *
from rest_framework.routers import DefaultRouter


router=DefaultRouter()
router.register('project',Projects_viwset,basename='project')
urlpatterns=router.urls



# urlpatterns = [
#     path('',home)
# ]