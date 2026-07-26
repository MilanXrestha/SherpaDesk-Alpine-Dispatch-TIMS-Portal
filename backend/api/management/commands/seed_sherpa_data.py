from django.core.management.base import BaseCommand
from django.utils.timezone import now
from datetime import timedelta
from api.models import TrekRoute, SherpaGuide, ExpeditionBooking, TimsPermit

class Command(BaseCommand):
    help = "Seeds initial Trekking Routes, Living Active Sherpa Guides (with high-res local photos), and Sample Bookings for SherpaDesk"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING("Seeding Authentic Himalayan Trekking & Living Sherpa Guide Data..."))

        # Clear existing data
        TimsPermit.objects.all().delete()
        ExpeditionBooking.objects.all().delete()
        SherpaGuide.objects.all().delete()
        TrekRoute.objects.all().delete()

        # 1. Create Iconic Trek Routes
        ebc = TrekRoute.objects.create(
            name="Everest Base Camp (EBC) Expedition",
            slug="everest-base-camp",
            duration_days=14,
            max_altitude_meters=5364,
            difficulty="Challenging",
            price_usd=1450.00,
            cover_image_url="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
            description="The legendary journey through the heart of the Khumbu Valley to the base of the world's highest peak. Immerse yourself in Sherpa culture at Namche Bazaar, witness golden sunrise over Everest from Kala Patthar (5,545m), and stand beside the towering Khumbu Icefall.",
            highlights="Sagarmatha National Park, Namche Bazaar Acclimatization, Kala Patthar Sunrise (5545m), Tengboche Monastery, Khumbu Glacier & Icefall"
        )

        annapurna = TrekRoute.objects.create(
            name="Annapurna Circuit & Thorong La Pass",
            slug="annapurna-circuit",
            duration_days=16,
            max_altitude_meters=5416,
            difficulty="Challenging",
            price_usd=1250.00,
            cover_image_url="https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80",
            description="One of the world's classic trekking circuits, circling the Annapurna Massif. Cross the dramatic Thorong La Pass at 5,416 meters, descend into the arid Tibetan-style valley of Lower Mustang, and visit the ancient sacred pilgrimage site of Muktinath.",
            highlights="Thorong La Pass (5416m), Manang Alpine Valley, Sacred Muktinath Temple, Kali Gandaki Gorge, Poon Hill Rhododendron Trails"
        )

        langtang = TrekRoute.objects.create(
            name="Langtang Valley & Tserko Ri Sanctuary",
            slug="langtang-valley",
            duration_days=10,
            max_altitude_meters=4984,
            difficulty="Moderate",
            price_usd=950.00,
            cover_image_url="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            description="Known as the 'Valley of Glaciers', this accessible Himalayan sanctuary offers dramatic 7,000-meter peaks just north of Kathmandu. Experience vibrant Tamang heritage, visit traditional yak cheese factories in Kyanjin Gompa, and summit Tserko Ri.",
            highlights="Tserko Ri Summit (4984m), Kyanjin Gompa Monastery, Traditional Yak Cheese Factory, Red Panda Habitat, Tamang Heritage Culture"
        )

        manaslu = TrekRoute.objects.create(
            name="Manaslu Circuit & Larkya La Pass (Restricted)",
            slug="manaslu-circuit",
            duration_days=15,
            max_altitude_meters=5160,
            difficulty="Extreme (Mountaineering)",
            price_usd=1650.00,
            cover_image_url="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            description="An unspoiled wilderness trek circling Mount Manaslu (8,163m), the eighth highest mountain on Earth. Traverse ancient Tibetan trading routes in Nubri Valley, pass turquoise glacial lakes, and cross the spectacular snowy Larkya La Pass.",
            highlights="Mount Manaslu Views (8163m), Larkya La Pass (5160m), Birendra Glacial Lake, Ancient Tibetan Border Villages, Sama Gaon Monastery"
        )

        self.stdout.write(self.style.SUCCESS("Created 4 Iconic Himalayan Trekking Routes!"))

        # 2. Create Living, Active Sherpa Guides (Using High-Res Local Photos)
        kami = SherpaGuide.objects.create(
            full_name="Kami Rita Sherpa",
            license_number="NPL-G-001",
            summit_count="30x Everest World Record Holder",
            experience_years=30,
            languages_spoken="English, Sherpa, Nepali, Hindi",
            daily_rate_usd=150.00,
            is_available=True,
            profile_photo_url="/guides/kami_rita.jpg",
            bio="Living legendary high-altitude mountaineer who broke his own world record with his 30th summit of Mount Everest in May 2024. Active Chief Lead Guide at Seven Summit Treks and senior avalanche director."
        )

        nims = SherpaGuide.objects.create(
            full_name="Nirmal 'Nims' Purja",
            license_number="NPL-G-14P",
            summit_count="14 Peaks World Record Holder (6 Months)",
            experience_years=16,
            languages_spoken="English, Nepali, Magar, Hindi",
            daily_rate_usd=250.00,
            is_available=True,
            profile_photo_url="/guides/nims_purja.jpg",
            bio="World-renowned mountaineer who summited all 14 of the world's 8,000-meter peaks in just 6 months and 6 days (featured in Netflix's '14 Peaks'). Founder of Elite Exped and former UK Special Forces (Gurkha / SBS)."
        )

        mingma = SherpaGuide.objects.create(
            full_name="Mingma Gyabu Sherpa (Mingma David)",
            license_number="NPL-G-014",
            summit_count="Youngest 14 Peaks Summitter & Winter K2 Legend",
            experience_years=14,
            languages_spoken="English, Sherpa, Nepali",
            daily_rate_usd=180.00,
            is_available=True,
            profile_photo_url="/guides/mingma_g.jpg",
            bio="Guinness World Record holder as the youngest person in history to climb all 14 eight-thousanders. Renowned IFMGA lead guide, rescue specialist, and member of the historic 2021 winter K2 first ascent team."
        )

        sanu = SherpaGuide.objects.create(
            full_name="Sanu Sherpa",
            license_number="NPL-G-022",
            summit_count="Only Human to Summit All 14 Peaks TWICE",
            experience_years=18,
            languages_spoken="English, Sherpa, Nepali, Tibetan",
            daily_rate_usd=160.00,
            is_available=True,
            profile_photo_url="/guides/sanu_sherpa.jpg",
            bio="The first and only mountaineer in human history to reach the summit of all 14 eight-thousand-meter mountains at least twice. Active lead climbing guide with Pioneer Adventure known for unmatched endurance."
        )

        dawa = SherpaGuide.objects.create(
            full_name="Dawa Yangzum Sherpa",
            license_number="NPL-G-IFMGA",
            summit_count="Nepal's First Female IFMGA Mountain Guide",
            experience_years=15,
            languages_spoken="English, Sherpa, Nepali, Tibetan",
            daily_rate_usd=170.00,
            is_available=True,
            profile_photo_url="/guides/dawa_yangzum_3.jpg",
            bio="Pioneering elite mountaineer who became Nepal's very first female international IFMGA mountain guide. Rolex Testimonee, North Face athlete, and active summit leader on K2, Everest, and Makalu."
        )

        lhakpa = SherpaGuide.objects.create(
            full_name="Lhakpa Sherpa",
            license_number="NPL-G-008",
            summit_count="10x Everest Female World Record Holder",
            experience_years=24,
            languages_spoken="English, Sherpa, Nepali",
            daily_rate_usd=140.00,
            is_available=True,
            profile_photo_url="/guides/lhakpa_sherpa.jpg",
            bio="The first Nepali woman to successfully climb and descend Everest 10 times, holding the world record for female summits. Active expedition leader and star of the 2024 Netflix documentary 'Mountain Queen'."
        )

        self.stdout.write(self.style.SUCCESS("Created 6 Active Living Legendary Sherpa Guides with High-Res Local Photos!"))

        # 3. Create Sample Bookings
        b1 = ExpeditionBooking.objects.create(
            climber_name="Alex Honnold",
            climber_email="alex@freesolo.adventure",
            climber_passport="USA-90210-EPX",
            nationality="United States",
            route=ebc,
            guide=kami,
            start_date=now().date() + timedelta(days=20),
            status="Confirmed",
            total_price_usd=1450.00 + (150.00 * 14) + 35.00,
            payment_status="Paid",
            payment_method="Stripe"
        )
        TimsPermit.objects.create(
            booking=b1,
            emergency_contact_name="Himalayan Rescue Association (Kathmandu)",
            emergency_contact_phone="+977-1-4440292",
            insurance_policy_no="GLOBAL-RESCUE-USA-8848"
        )

        b2 = ExpeditionBooking.objects.create(
            climber_name="Jimmy Chin",
            climber_email="jimmy@natgeo.com",
            climber_passport="USA-NATGEO-JC",
            nationality="United States",
            route=manaslu,
            guide=nims,
            start_date=now().date() + timedelta(days=45),
            status="Confirmed",
            total_price_usd=1650.00 + (250.00 * 15) + 35.00,
            payment_status="Paid",
            payment_method="Khalti"
        )
        TimsPermit.objects.create(
            booking=b2,
            emergency_contact_name="Global Rescue Heli Dispatch",
            emergency_contact_phone="+977-9801012345",
            insurance_policy_no="LLOYDS-LONDON-ALPINE-999"
        )

        b3 = ExpeditionBooking.objects.create(
            climber_name="Samantha Davies",
            climber_email="sam.davies@oztrekker.com.au",
            climber_passport="AUS-778899-SD",
            nationality="Australia",
            route=annapurna,
            guide=dawa,
            start_date=now().date() + timedelta(days=12),
            status="Confirmed",
            total_price_usd=1250.00 + (170.00 * 16) + 35.00,
            payment_status="Paid",
            payment_method="eSewa"
        )
        TimsPermit.objects.create(
            booking=b3,
            emergency_contact_name="Sydney Alpine Club / Embassies Rescue",
            emergency_contact_phone="+61-2-9876-5432",
            insurance_policy_no="BUPA-AU-TREK-2026"
        )

        self.stdout.write(self.style.SUCCESS("Created 3 Sample Bookings & Generated Official TIMS Permits!"))
        self.stdout.write(self.style.SUCCESS("🎉 Seeding complete with active living Sherpa mountaineer data!"))
