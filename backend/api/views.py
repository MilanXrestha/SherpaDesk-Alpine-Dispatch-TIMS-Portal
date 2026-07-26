from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.http import FileResponse
from .models import TrekRoute, SherpaGuide, ExpeditionBooking, TimsPermit
from .serializers import TrekRouteSerializer, SherpaGuideSerializer, ExpeditionBookingSerializer, TimsPermitSerializer
from .pdf_service import generate_tims_permit_pdf, generate_tax_invoice_pdf

class TrekRouteViewSet(viewsets.ModelViewSet):
    queryset = TrekRoute.objects.all().order_by('id')
    serializer_class = TrekRouteSerializer
    lookup_field = 'slug'


class SherpaGuideViewSet(viewsets.ModelViewSet):
    queryset = SherpaGuide.objects.all().order_by('-summit_count')
    serializer_class = SherpaGuideSerializer


class TimsPermitViewSet(viewsets.ModelViewSet):
    queryset = TimsPermit.objects.all().order_by('-issue_date')
    serializer_class = TimsPermitSerializer


class ExpeditionBookingViewSet(viewsets.ModelViewSet):
    queryset = ExpeditionBooking.objects.all().order_by('-created_at')
    serializer_class = ExpeditionBookingSerializer

    @action(detail=True, methods=['get'], url_path='download_permit')
    def download_permit(self, request, pk=None):
        try:
            booking = self.get_object()
            if not hasattr(booking, 'permit'):
                return Response({"error": "TIMS permit not yet generated for this booking."}, status=status.HTTP_404_NOT_FOUND)
            
            pdf_buffer = generate_tims_permit_pdf(booking, booking.permit)
            filename = f"TIMS_Permit_{booking.permit.permit_number}.pdf"
            response = FileResponse(pdf_buffer, as_attachment=False, filename=filename, content_type='application/pdf')
            response['Content-Disposition'] = f'inline; filename="{filename}"'
            return response
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    @action(detail=True, methods=['get'], url_path='download_invoice')
    def download_invoice(self, request, pk=None):
        try:
            booking = self.get_object()
            pdf_buffer = generate_tax_invoice_pdf(booking)
            filename = f"Tax_Invoice_{str(booking.id)[:6].upper()}.pdf"
            response = FileResponse(pdf_buffer, as_attachment=False, filename=filename, content_type='application/pdf')
            response['Content-Disposition'] = f'inline; filename="{filename}"'
            return response
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
