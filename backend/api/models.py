from django.db import models
from django.utils.timezone import now
import uuid

class TrekRoute(models.Model):
    DIFFICULTY_CHOICES = [
        ('Easy', 'Easy'),
        ('Moderate', 'Moderate'),
        ('Challenging', 'Challenging'),
        ('Extreme', 'Extreme (Mountaineering)'),
    ]
    
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, max_length=200)
    duration_days = models.PositiveIntegerField(help_text="Total trekking duration in days")
    max_altitude_meters = models.PositiveIntegerField(help_text="Maximum altitude reached in meters (e.g., 5364 for EBC)")
    difficulty = models.CharField(max_length=50, choices=DIFFICULTY_CHOICES, default='Moderate')
    price_usd = models.DecimalField(max_digits=10, decimal_places=2, help_text="Standard package price per climber in USD")
    cover_image_url = models.URLField(max_length=500, blank=True, null=True)
    description = models.TextField()
    highlights = models.TextField(help_text="Comma-separated key highlights of the trek")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.duration_days} Days - {self.max_altitude_meters}m)"


class SherpaGuide(models.Model):
    full_name = models.CharField(max_length=150)
    license_number = models.CharField(max_length=50, unique=True, help_text="Govt of Nepal Guide License No.")
    summit_count = models.CharField(max_length=100, default="1x 8000m Summitter", help_text="e.g., 5x Everest Summitter")
    experience_years = models.PositiveIntegerField(default=5)
    languages_spoken = models.CharField(max_length=200, default="English, Nepali, Sherpa, Hindi")
    daily_rate_usd = models.DecimalField(max_digits=8, decimal_places=2, default=45.00)
    is_available = models.BooleanField(default=True)
    profile_photo_url = models.URLField(max_length=500, blank=True, null=True)
    bio = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Sherpa {self.full_name} ({self.license_number})"


class ExpeditionBooking(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending Approval'),
        ('Confirmed', 'Confirmed & Permitted'),
        ('InProgress', 'Expedition In Progress'),
        ('Completed', 'Successfully Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('Unpaid', 'Unpaid'),
        ('Paid', 'Paid in Full'),
    ]

    PAYMENT_METHOD_CHOICES = [
        ('eSewa', 'eSewa Nepal'),
        ('Khalti', 'Khalti Digital Wallet'),
        ('Stripe', 'Stripe (International Card)'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    climber_name = models.CharField(max_length=150)
    climber_email = models.EmailField()
    climber_passport = models.CharField(max_length=50, help_text="Passport Number for TIMS verification")
    nationality = models.CharField(max_length=100, default="United States")
    
    route = models.ForeignKey(TrekRoute, on_delete=models.CASCADE, related_name='bookings')
    guide = models.ForeignKey(SherpaGuide, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_expeditions')
    
    start_date = models.DateField()
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='Confirmed')
    total_price_usd = models.DecimalField(max_digits=10, decimal_places=2)
    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='Paid')
    payment_method = models.CharField(max_length=30, choices=PAYMENT_METHOD_CHOICES, default='Stripe')
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking #{str(self.id)[:8]} - {self.climber_name} ({self.route.name})"


class TimsPermit(models.Model):
    booking = models.OneToOneField(ExpeditionBooking, on_delete=models.CASCADE, related_name='permit')
    permit_number = models.CharField(max_length=100, unique=True, editable=False)
    issue_date = models.DateField(default=now)
    emergency_contact_name = models.CharField(max_length=150)
    emergency_contact_phone = models.CharField(max_length=50)
    insurance_policy_no = models.CharField(max_length=100, help_text="Mandatory High-Altitude Rescue Insurance Policy No.")
    qr_code_string = models.CharField(max_length=255, blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.permit_number:
            short_id = str(uuid.uuid4())[:8].upper()
            self.permit_number = f"TIMS-2026-NEP-{short_id}"
        if not self.qr_code_string:
            self.qr_code_string = f"VERIFIED-TIMS-GOV-NEPAL:{self.permit_number}:CLIMBER:{self.booking.climber_passport}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"TIMS Permit {self.permit_number} for {self.booking.climber_name}"
