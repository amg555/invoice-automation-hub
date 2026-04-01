import pytesseract
from PIL import Image
from pdf2image import convert_from_path
import io
import os

class OCRService:
    @staticmethod
    def extract_text_from_image(image_path):
        """Extract text from image using Tesseract OCR"""
        try:
            image = Image.open(image_path)
            text = pytesseract.image_to_string(image)
            return text
        except Exception as e:
            raise Exception(f"OCR failed: {str(e)}")
    
    @staticmethod
    def extract_text_from_pdf(pdf_path):
        """Extract text from PDF"""
        try:
            pages = convert_from_path(pdf_path, 300)
            text = ""
            for page in pages:
                text += pytesseract.image_to_string(page) + "\n"
            return text
        except Exception as e:
            raise Exception(f"PDF extraction failed: {str(e)}")
    
    @staticmethod
    def extract_text(file_path):
        """Main extraction method"""
        file_ext = os.path.splitext(file_path)[1].lower()
        
        if file_ext == '.pdf':
            return OCRService.extract_text_from_pdf(file_path)
        elif file_ext in ['.png', '.jpg', '.jpeg', '.tiff', '.bmp']:
            return OCRService.extract_text_from_image(file_path)
        else:
            raise ValueError(f"Unsupported file type: {file_ext}")