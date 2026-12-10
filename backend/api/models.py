from django.db import models


class Project_manager(models.Model):
   name=models.CharField(max_length=100,unique=True)
   modified=models.DateTimeField(auto_now=True)

   def __str__(self):
      return self.name  

class Employees(models.Model):
   name=models.CharField(max_length=100,unique=True)
   modified=models.DateTimeField(auto_now=True)

   def __str__(self):
      return self.name      


class Project(models.Model):
   name=models.CharField(max_length=100,unique=True)
   employees=models.ManyToManyField(Employees,blank=True)
   project_manager=models.ForeignKey(Project_manager,on_delete=models.CASCADE, null=True,blank=True)
   start_date=models.DateField()
   end_date=models.DateField()
   comments=models.CharField(max_length=200,blank=True,null=True)
   status=models.CharField(max_length=100)
   created=models.DateTimeField(auto_now_add=True)
   modified=models.DateTimeField(auto_now=True)

   def __str__(self):
      return self.name
