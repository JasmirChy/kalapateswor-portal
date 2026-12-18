from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    ChangePasswordView,
    LoginView,
    LogoutView,
    MeView,
    RequestPasswordOTPView,
    StaffUserDetailView,
    StaffUserListCreateView,
    VerifyResetOTPView,
)

urlpatterns = [
    path("login/", LoginView.as_view(), name="auth-login"),
    path("logout/", LogoutView.as_view(), name="auth-logout"),
    path("refresh/", TokenRefreshView.as_view(), name="auth-refresh"),
    path("me/", MeView.as_view(), name="auth-me"),
    path("change-password/", ChangePasswordView.as_view(), name="auth-change-password"),
    path("forgot-password/", RequestPasswordOTPView.as_view(), name="auth-forgot-password"),
    path("reset-password/", VerifyResetOTPView.as_view(), name="auth-reset-password"),
    path("users/", StaffUserListCreateView.as_view(), name="auth-users"),
    path("users/<int:pk>/", StaffUserDetailView.as_view(), name="auth-user-detail"),
]
