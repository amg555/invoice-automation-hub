from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import csv
import io
import json
from typing import List

from ..core.database import get_db
from ..models.invoice import Invoice
from ..models.user import User
from ..services.google_sheets import GoogleSheetsService
from .auth import get_current_user

router = APIRouter(prefix="/export", tags=["export"])

@router.get("/csv")
def export_to_csv(
    invoice_ids: str = None,  # comma-separated IDs
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Build query
    query = db.query(Invoice).filter(Invoice.user_id == current_user.id)
    
    if invoice_ids:
        ids = [int(id) for id in invoice_ids.split(",")]
        query = query.filter(Invoice.id.in_(ids))
    
    invoices = query.all()
    
    # Create CSV
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Header
    writer.writerow([
        'Invoice Number', 'Date', 'Vendor', 'Total Amount', 
        'Item Description', 'Quantity', 'Unit Price', 'Line Total'
    ])
    
    # Data rows
    for invoice in invoices:
        if invoice.line_items:
            for item in invoice.line_items:
                writer.writerow([
                    invoice.invoice_number,
                    invoice.invoice_date.strftime('%Y-%m-%d') if invoice.invoice_date else '',
                    invoice.vendor_name,
                    invoice.total_amount,
                    item.get('description', ''),
                    item.get('quantity', ''),
                    item.get('unit_price', ''),
                    item.get('total', '')
                ])
        else:
            writer.writerow([
                invoice.invoice_number,
                invoice.invoice_date.strftime('%Y-%m-%d') if invoice.invoice_date else '',
                invoice.vendor_name,
                invoice.total_amount,
                '', '', '', ''
            ])
    
    output.seek(0)
    
    return StreamingResponse(
        io.BytesIO(output.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=invoices.csv"}
    )

@router.post("/google-sheets")
def export_to_google_sheets(
    spreadsheet_id: str,
    invoice_ids: str = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        # Get invoices
        query = db.query(Invoice).filter(Invoice.user_id == current_user.id)
        
        if invoice_ids:
            ids = [int(id) for id in invoice_ids.split(",")]
            query = query.filter(Invoice.id.in_(ids))
        
        invoices = query.all()
        
        # Prepare data
        data = []
        for invoice in invoices:
            data.append({
                'invoice_number': invoice.invoice_number,
                'invoice_date': invoice.invoice_date.strftime('%Y-%m-%d') if invoice.invoice_date else '',
                'vendor_name': invoice.vendor_name,
                'total_amount': invoice.total_amount,
                'line_items': invoice.line_items
            })
        
        # Export to Google Sheets
        sheets_service = GoogleSheetsService()
        result = sheets_service.export_to_sheet(spreadsheet_id, data)
        
        return {"message": "Successfully exported to Google Sheets", "details": result}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))