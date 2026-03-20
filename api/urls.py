from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.permissions import AllowAny

urlpatterns = [
    path('register/', register),
    path('login/', TokenObtainPairView.as_view(permission_classes=[AllowAny])),
    path('products/', products),
    path('products/<int:id>/', product_detail),
]
