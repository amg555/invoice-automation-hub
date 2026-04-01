import openai
import json
from datetime import datetime
from ..core.config import settings

openai.api_key = settings.OPENAI_API_KEY

class AIExtractionService:
    @staticmethod
    def extract_invoice_data(text):
        """Use GPT-4 to extract structured data from invoice text"""
        
        prompt = """
        Extract the following information from this invoice text and return as JSON:
        - invoice_number (string)
        - invoice_date (string in YYYY-MM-DD format)
        - vendor_name (string)
        - total_amount (float)
        - line_items (array of objects with: description, quantity, unit_price, total)
        
        If any field is not found, use null.
        
        Invoice text:
        {text}
        
        Return only valid JSON, no additional text.
        """
        
        try:
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an invoice data extraction assistant. Return only JSON."},
                    {"role": "user", "content": prompt.format(text=text)}
                ],
                temperature=0,
                max_tokens=1500
            )
            
            result = response.choices[0].message.content
            
            # Parse and validate JSON
            data = json.loads(result)
            
            # Clean and validate data
            return AIExtractionService.validate_extraction(data)
            
        except Exception as e:
            raise Exception(f"AI extraction failed: {str(e)}")
    
    @staticmethod
    def validate_extraction(data):
        """Validate and clean extracted data"""
        cleaned = {
            "invoice_number": data.get("invoice_number", ""),
            "invoice_date": data.get("invoice_date", None),
            "vendor_name": data.get("vendor_name", ""),
            "total_amount": float(data.get("total_amount", 0)) if data.get("total_amount") else 0,
            "line_items": data.get("line_items", [])
        }
        
        # Validate date format
        if cleaned["invoice_date"]:
            try:
                datetime.strptime(cleaned["invoice_date"], "%Y-%m-%d")
            except:
                cleaned["invoice_date"] = None
        
        return cleaned