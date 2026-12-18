from django.conf import settings
from django.core.mail import send_mail
from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from config.utils import IsPrincipalAdmin
from .models import PasswordResetOTP, User
from .serializers import (
    ChangePasswordSerializer,
    CreateStaffSerializer,
    LoginSerializer,
    RequestOTPSerializer,
    UserSerializer,
    VerifyResetOTPSerializer,
)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": UserSerializer(user).data,
        })


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get("refresh")
        if refresh_token:
            try:
                RefreshToken(refresh_token).blacklist()
            except Exception:
                pass
        return Response({"detail": "Logged out successfully."})


class MeView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        request.user.set_password(serializer.validated_data["new_password"])
        request.user.save()
        return Response({"detail": "Password updated successfully."})


class RequestPasswordOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RequestOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"].strip().lower()
        user = User.objects.filter(email__iexact=email, is_active=True).first()
        if user:
            otp = PasswordResetOTP.generate_for_user(user)
            send_mail(
                subject="Password Reset OTP - Shree Kalapateswor Lower Secondary School",
                message=(
                    f"Namaste {user.full_name},\n\n"
                    f"Your 6-digit password reset code is: {otp.code}\n"
                    f"This code expires in 10 minutes.\n\n"
                    f"- Shree Kalapateswor Lower Secondary School Admin Portal"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[user.email],
                fail_silently=False,
            )
        return Response({"detail": "If an account exists with that email, a 6-digit OTP has been sent."})


class VerifyResetOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyResetOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"].strip().lower()
        code = serializer.validated_data["otp"]
        user = User.objects.filter(email__iexact=email, is_active=True).first()
        if not user:
            return Response({"detail": "Invalid OTP or email."}, status=status.HTTP_400_BAD_REQUEST)

        otp_obj = PasswordResetOTP.objects.filter(user=user, code=code, is_used=False).last()
        if not otp_obj or not otp_obj.is_valid():
            return Response({"detail": "OTP is invalid or has expired."}, status=status.HTTP_400_BAD_REQUEST)

        otp_obj.is_used = True
        otp_obj.save()
        user.set_password(serializer.validated_data["new_password"])
        user.save()
        return Response({"detail": "Password has been reset successfully."})


class StaffUserListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsPrincipalAdmin]
    queryset = User.objects.all().order_by("id")

    def get_serializer_class(self):
        return CreateStaffSerializer if self.request.method == "POST" else UserSerializer


class StaffUserDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsPrincipalAdmin]
    queryset = User.objects.all()
    serializer_class = UserSerializer
