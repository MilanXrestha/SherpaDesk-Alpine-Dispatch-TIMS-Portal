import io
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
from reportlab.pdfgen import canvas
from django.utils.timezone import now

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(A4[0] - 40, 30, page_text)
        self.drawString(40, 30, "SherpaDesk (EverestAI) — Official Trekking & Expedition Documentation System")
        self.setStrokeColor(colors.HexColor("#E2E8F0"))
        self.setLineWidth(0.5)
        self.line(40, 45, A4[0] - 40, 45)
        self.restoreState()


def generate_tims_permit_pdf(booking, permit):
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=60
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'PermitTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0F172A'),
        alignment=1 # Center
    )
    subtitle_style = ParagraphStyle(
        'PermitSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#1E3A8A'), # Navy Blue
        alignment=1,
        spaceAfter=15
    )
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=16,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=12,
        spaceAfter=6
    )
    normal_style = ParagraphStyle(
        'PermitNormal',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#334155')
    )
    bold_style = ParagraphStyle(
        'PermitBold',
        parent=normal_style,
        fontName='Helvetica-Bold',
        textColor=colors.HexColor('#0F172A')
    )
    badge_style = ParagraphStyle(
        'PermitBadge',
        parent=normal_style,
        fontName='Helvetica-Bold',
        fontSize=11,
        textColor=colors.HexColor('#047857'), # Emerald Green
        alignment=1
    )

    elements = []

    # Header Box / Title
    elements.append(Paragraph("GOVERNMENT OF NEPAL / DEPARTMENT OF TOURISM", subtitle_style))
    elements.append(Paragraph("TREKKERS' INFORMATION MANAGEMENT SYSTEM (TIMS)", title_style))
    elements.append(Spacer(1, 4))
    elements.append(Paragraph("OFFICIAL DIGITAL TREKKING & EXPEDITION PERMIT CARD", badge_style))
    elements.append(Spacer(1, 15))
    elements.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#1E3A8A'), spaceBefore=5, spaceAfter=15))

    # Permit Overview Table
    overview_data = [
        [Paragraph("<b>TIMS Permit No:</b>", normal_style), Paragraph(f"<font color='#1E3A8A'><b>{permit.permit_number}</b></font>", normal_style),
         Paragraph("<b>Issue Date:</b>", normal_style), Paragraph(permit.issue_date.strftime("%Y-%m-%d"), normal_style)],
        [Paragraph("<b>Status:</b>", normal_style), Paragraph("<font color='#047857'><b>ACTIVE & AUTHORIZED</b></font>", normal_style),
         Paragraph("<b>Expedition ID:</b>", normal_style), Paragraph(str(booking.id)[:8].upper(), normal_style)]
    ]
    overview_table = Table(overview_data, colWidths=[110, 150, 90, 140])
    overview_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    elements.append(overview_table)
    elements.append(Spacer(1, 15))

    # Climber Details Section
    elements.append(Paragraph("1. CLIMBER & PASSPORT IDENTIFICATION", section_heading))
    climber_data = [
        [Paragraph("<b>Full Name:</b>", normal_style), Paragraph(booking.climber_name, normal_style),
         Paragraph("<b>Nationality:</b>", normal_style), Paragraph(booking.nationality, normal_style)],
        [Paragraph("<b>Passport Number:</b>", normal_style), Paragraph(f"<b>{booking.climber_passport}</b>", normal_style),
         Paragraph("<b>Email Contact:</b>", normal_style), Paragraph(booking.climber_email, normal_style)],
        [Paragraph("<b>Emergency Contact:</b>", normal_style), Paragraph(f"{permit.emergency_contact_name} ({permit.emergency_contact_phone})", normal_style),
         Paragraph("<b>Insurance Policy:</b>", normal_style), Paragraph(permit.insurance_policy_no, normal_style)]
    ]
    climber_table = Table(climber_data, colWidths=[120, 150, 110, 130])
    climber_table.setStyle(TableStyle([
        ('LINEBELOW', (0,0), (-1,-1), 0.5, colors.HexColor('#F1F5F9')),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    elements.append(climber_table)
    elements.append(Spacer(1, 15))

    # Trekking Route & Altitude Clearance Section
    elements.append(Paragraph("2. EXPEDITION ROUTE & ALTITUDE CLEARANCE", section_heading))
    guide_name = booking.guide.full_name if booking.guide else "Unassisted / Standalone Guide Required at Checkpoint"
    guide_license = f"(License: #{booking.guide.license_number})" if booking.guide else ""
    
    route_data = [
        [Paragraph("<b>Authorized Route:</b>", normal_style), Paragraph(f"<font color='#0F172A'><b>{booking.route.name}</b></font>", normal_style)],
        [Paragraph("<b>Max Altitude Clearance:</b>", normal_style), Paragraph(f"<b>{booking.route.max_altitude_meters} Meters ({booking.route.difficulty})</b>", normal_style)],
        [Paragraph("<b>Expedition Duration:</b>", normal_style), Paragraph(f"{booking.route.duration_days} Days (Starting {booking.start_date.strftime('%B %d, %Y')})", normal_style)],
        [Paragraph("<b>Assigned Sherpa Guide:</b>", normal_style), Paragraph(f"<b>{guide_name}</b> {guide_license}", normal_style)]
    ]
    route_table = Table(route_data, colWidths=[150, 360])
    route_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F0FDF4')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#86EFAC')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
    ]))
    elements.append(route_table)
    elements.append(Spacer(1, 20))

    # Verification QR Code String & Official Seal Notice
    elements.append(Paragraph("3. DIGITAL TIMS CHECKPOINT VERIFICATION", section_heading))
    qr_notice = f"""
    <b>Digital Checkpoint Token:</b> {permit.qr_code_string}<br/><br/>
    <i>This electronic TIMS document is verified by the EverestAI Dispatch System and Department of Tourism, Nepal. 
    Please present this digital certificate or printout at all national park checkpoints, Sagarmatha Pollution Control Committee (SPCC) posts, and Annapurna Conservation Area Project (ACAP) stations.</i>
    """
    elements.append(Paragraph(qr_notice, normal_style))
    elements.append(Spacer(1, 25))

    # Signatures
    sig_data = [
        [Paragraph("_______________________________<br/><b>Climber's Signature</b>", normal_style),
         Paragraph("_______________________________<br/><b>Authorized Sherpa Guide</b>", normal_style),
         Paragraph("_______________________________<br/><b>TIMS Registrar Officer</b>", normal_style)]
    ]
    sig_table = Table(sig_data, colWidths=[170, 170, 170])
    sig_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('TOPPADDING', (0,0), (-1,-1), 15)
    ]))
    elements.append(KeepTogether(sig_table))

    doc.build(elements, canvasmaker=NumberedCanvas)
    buffer.seek(0)
    return buffer


def generate_tax_invoice_pdf(booking):
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=60
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'InvTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#0F172A')
    )
    normal_style = ParagraphStyle(
        'InvNormal',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#334155')
    )
    right_style = ParagraphStyle(
        'InvRight',
        parent=normal_style,
        alignment=2 # Right
    )

    elements = []

    # Invoice Header
    header_data = [
        [Paragraph("<b>SHERPADESK (EVERESTAI) INC.</b><br/>Thamel, Kathmandu, Nepal<br/>PAN/VAT No: 604928103<br/>contact@everestai.nepal", normal_style),
         Paragraph(f"<font size='18'><b>TAX INVOICE</b></font><br/><b>Invoice No:</b> INV-2026-{str(booking.id)[:6].upper()}<br/><b>Date:</b> {now().strftime('%Y-%m-%d')}<br/><b>Status:</b> <font color='#047857'><b>PAID IN FULL ({booking.payment_method})</b></font>", right_style)]
    ]
    header_table = Table(header_data, colWidths=[250, 260])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 15)
    ]))
    elements.append(header_table)
    elements.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0F172A'), spaceBefore=5, spaceAfter=20))

    # Bill To Box
    bill_data = [
        [Paragraph("<b>BILL TO (CLIMBER):</b>", normal_style), Paragraph("<b>EXPEDITION SUMMARY:</b>", normal_style)],
        [Paragraph(f"{booking.climber_name}<br/>Email: {booking.climber_email}<br/>Passport: {booking.climber_passport}<br/>Nationality: {booking.nationality}", normal_style),
         Paragraph(f"Route: {booking.route.name}<br/>Start Date: {booking.start_date.strftime('%B %d, %Y')}<br/>Guide: {booking.guide.full_name if booking.guide else 'None'}<br/>Expedition Status: {booking.status}", normal_style)]
    ]
    bill_table = Table(bill_data, colWidths=[255, 255])
    bill_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 10),
        ('BOTTOMPADDING', (0,0), (-1,-1), 10),
        ('LEFTPADDING', (0,0), (-1,-1), 12),
    ]))
    elements.append(bill_table)
    elements.append(Spacer(1, 25))

    # Itemized Table
    guide_fee = booking.guide.daily_rate_usd * booking.route.duration_days if booking.guide else 0
    tims_fee = 35.00 # Standard Government TIMS fee
    route_base_fee = float(booking.total_price_usd) - float(guide_fee) - tims_fee
    if route_base_fee < 0:
        route_base_fee = float(booking.total_price_usd) * 0.7
        guide_fee = float(booking.total_price_usd) * 0.25
        tims_fee = float(booking.total_price_usd) * 0.05

    items_data = [
        [Paragraph("<b>Description</b>", normal_style), Paragraph("<b>Qty / Duration</b>", normal_style), Paragraph("<b>Rate (USD)</b>", right_style), Paragraph("<b>Amount (USD)</b>", right_style)],
        [Paragraph(f"<b>{booking.route.name}</b> — Comprehensive Expedition Package Fee", normal_style), Paragraph(f"{booking.route.duration_days} Days", normal_style), Paragraph(f"${route_base_fee:,.2f}", right_style), Paragraph(f"${route_base_fee:,.2f}", right_style)],
        [Paragraph(f"<b>Certified Sherpa Guide Stipend</b> ({booking.guide.full_name if booking.guide else 'Standard Guide'})", normal_style), Paragraph(f"{booking.route.duration_days} Days", normal_style), Paragraph(f"${booking.guide.daily_rate_usd if booking.guide else 45.00:,.2f}/day", right_style), Paragraph(f"${guide_fee:,.2f}", right_style)],
        [Paragraph("<b>Government TIMS Permit & National Park Entry Levy</b>", normal_style), Paragraph("1 Permit Card", normal_style), Paragraph(f"${tims_fee:,.2f}", right_style), Paragraph(f"${tims_fee:,.2f}", right_style)],
    ]
    items_table = Table(items_data, colWidths=[240, 90, 90, 90])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('ALIGN', (2,0), (-1,-1), 'RIGHT'),
        ('LINEBELOW', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    # Change text color of header row to white in paragraph styles dynamically or override
    # Notice we used standard styles, let's make sure header paragraphs are white:
    items_data[0] = [
        Paragraph("<font color='white'><b>Description</b></font>", normal_style),
        Paragraph("<font color='white'><b>Qty / Duration</b></font>", normal_style),
        Paragraph("<font color='white'><b>Rate (USD)</b></font>", right_style),
        Paragraph("<font color='white'><b>Amount (USD)</b></font>", right_style)
    ]
    items_table = Table(items_data, colWidths=[240, 90, 90, 90])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('LINEBELOW', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    elements.append(items_table)
    elements.append(Spacer(1, 15))

    # Summary Totals Box
    total_amount = float(booking.total_price_usd)
    summary_data = [
        [Paragraph("<b>Subtotal:</b>", right_style), Paragraph(f"${total_amount:,.2f}", right_style)],
        [Paragraph("<b>Tourist Export VAT Exemption (0%):</b>", right_style), Paragraph("$0.00", right_style)],
        [Paragraph("<b>TOTAL PAID (USD):</b>", right_style), Paragraph(f"<font size='12' color='#047857'><b>${total_amount:,.2f}</b></font>", right_style)]
    ]
    summary_table = Table(summary_data, colWidths=[420, 90])
    summary_table.setStyle(TableStyle([
        ('LINEBELOW', (0,0), (-1,-2), 0.5, colors.HexColor('#E2E8F0')),
        ('LINEABOVE', (0,-1), (-1,-1), 1.5, colors.HexColor('#0F172A')),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    elements.append(summary_table)
    elements.append(Spacer(1, 40))

    # Footer Notice
    notice = """
    <b>Payment Settlement Notice:</b> This invoice confirms receipt of payment in full via digital payment gateway. 
    According to the Tourism Act of Nepal, expedition fees are non-refundable within 14 days of departure. For rescue clearance or insurance inquiries, please cite this Invoice Number and your TIMS Permit Number to the helicopter dispatch officer.
    """
    elements.append(Paragraph(notice, normal_style))

    doc.build(elements, canvasmaker=NumberedCanvas)
    buffer.seek(0)
    return buffer
