from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
import os
import shutil
from datetime import datetime

from ..core.database import get_db
from ..core.config import settings
from ..models.invoice import Invoice
from ..models.user import User
from ..services.ocr_service import OCRService
from ..services.ai_extraction import AIExtractionService
from .auth import get_current_user

router = APIRouter(prefix="/invoices", tags=["invoices"])

class InvoiceResponse(BaseModel):
    id: int
    filename: str
    invoice_number: Optional[str]
    invoice_date: Optional[datetime]
    vendor_name: Optional[str]
    total_amount: Optional[float]
    line_items: Optional[List]
    status: str
    created_at: datetime

    class Config:
        orm_mode = True

@router.post("/upload")
async def upload_invoice(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Validate file size
    if file.size > settings.MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large")
    
    # Validate file type
    allowed_extensions = ['.pdf', '.png', '.jpg', '.jpeg', '.tiff', '.bmp']
    file_ext = os.path.splitext(file.filename)[1].lower()
    if file_ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="Invalid file type")
    
    # Save file
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(settings.UPLOAD_DIR, f"{current_user.id}_{file.filename}")
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Create invoice record
    invoice = Invoice(
        user_id=current_user.id,
        filename=file.filename,
        status="processing"
    )
    db.add(invoice)
    db.commit()
    db.refresh(invoice)
    
    # Process in background
    background_tasks.add_task(process_invoice, invoice.id, file_path, db)
    
    return {"message": "Invoice uploaded successfully", "invoice_id": invoice.id}

def process_invoice(invoice_id: int, file_path: str, db: Session):
    """Background task to process invoice"""
    try:
        # Get invoice
        invoice = db.query(Invoice).filter(Invoice.id == invoice_id).first()
        
        # Extract text using OCR
        ocr_service = OCRService()
        raw_text = ocr_service.extract_text(file_path)
        invoice.raw_text = raw_text
        
        # Extract structured data using AI
        ai_service = AIExtractionService()
        extracted_data = ai_service.extract_invoice_data(raw_text)
        
        # Update invoice record
        invoice.extracted_data = extracted_data
        invoice.invoice_number = extracted_data.get("invoice_number")
        invoice.vendor_name = extracted_data.get("vendor_name")
        invoice.total_amount = extracted_data.get("total_amount")
        invoice.line_items = extracted_data.get("line_items")
        
        if extracted_data.get("invoice_date"):
            invoice.invoice_date = datetime.strptime(
                extracted_data.get("invoice_date"), 
                "%Y-%m-%d"
            )
        
        invoice.status = "completed"
        db.commit()
        
        # Clean up file
        os.remove(file_path)
        
    except Exception as e:
        invoice.status = "failed"
        db.commit()
        print(f"Invoice processing failed: {str(e)}")

@router.get("/", response_model=List[InvoiceResponse])
def get_invoices(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    invoices = db.query(Invoice).filter(
        Invoice.user_id == current_user.id
    ).offset(skip).limit(limit).all()
    
    return invoices

@router.get("/{invoice_id}", response_model=InvoiceResponse)
def get_invoice(
    invoice_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    invoice = db.query(Invoice).filter(
        Invoice.id == invoice_id,
        Invoice.user_id == current_user.id
    ).first()
    
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    
    return invoice