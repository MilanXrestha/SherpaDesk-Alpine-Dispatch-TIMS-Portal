from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TrekRouteViewSet, SherpaGuideViewSet, TimsPermitViewSet, ExpeditionBookingViewSet

router = DefaultRouter()
router.register(r'routes', TrekRouteViewSet, basename='trekroute')
router.register(r'guides', SherpaGuideViewSet, basename='sherpaguide')
router.register(r'permits', TimsPermitViewSet, basename='timspermit')
router.register(r'bookings', ExpeditionBookingViewSet, basename='expeditionbooking')

urlpatterns = [
    path('', include(router.urls)),
]
