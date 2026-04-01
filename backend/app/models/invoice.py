from sqlalchemy import Column, Integer, String, DateTime, Float, JSON, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..core.database import Base

class Invoice(Base):
    __tablename__ = "invoices"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    filename = Column(String)
    invoice_number = Column(String)
    invoice_date = Column(DateTime)
    vendor_name = Column(String)
    total_amount = Column(Float)
    line_items = Column(JSON)  # Store as JSON array
    raw_text = Column(String)
    extracted_data = Column(JSON)  # Full extraction result
    status = Column(String, default="processing")  # processing, completed, failed
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    user = relationship("User", backref="invoices")