from rest_framework import serializers
from .models import TrekRoute, SherpaGuide, ExpeditionBooking, TimsPermit

class TrekRouteSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrekRoute
        fields = '__all__'


class SherpaGuideSerializer(serializers.ModelSerializer):
    class Meta:
        model = SherpaGuide
        fields = '__all__'


class TimsPermitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimsPermit
        fields = '__all__'


class ExpeditionBookingSerializer(serializers.ModelSerializer):
    route_details = TrekRouteSerializer(source='route', read_only=True)
    guide_details = SherpaGuideSerializer(source='guide', read_only=True)
    permit_details = TimsPermitSerializer(source='permit', read_only=True)

    class Meta:
        model = ExpeditionBooking
        fields = [
            'id', 'climber_name', 'climber_email', 'climber_passport', 'nationality',
            'route', 'guide', 'start_date', 'status', 'total_price_usd',
            'payment_status', 'payment_method', 'created_at',
            'route_details', 'guide_details', 'permit_details'
        ]

    def create(self, validated_data):
        booking = super().create(validated_data)
        # Automatically generate a TIMS permit upon booking creation!
        TimsPermit.objects.create(
            booking=booking,
            emergency_contact_name="Himalayan Rescue Association",
            emergency_contact_phone="+977-1-4440292",
            insurance_policy_no="GLOBAL-RESCUE-NEP-2026"
        )
        return booking
