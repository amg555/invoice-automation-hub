from google.oauth2 import service_account
from googleapiclient.discovery import build
import pandas as pd
from ..core.config import settings

class GoogleSheetsService:
    def __init__(self):
        self.creds = None
        self.service = None
        self.setup_credentials()
    
    def setup_credentials(self):
        """Setup Google Sheets API credentials"""
        try:
            SCOPES = ['https://www.googleapis.com/auth/spreadsheets']
            self.creds = service_account.Credentials.from_service_account_file(
                settings.GOOGLE_SHEETS_CREDENTIALS_PATH, 
                scopes=SCOPES
            )
            self.service = build('sheets', 'v4', credentials=self.creds)
        except Exception as e:
            print(f"Google Sheets setup failed: {str(e)}")
    
    def export_to_sheet(self, spreadsheet_id, data, sheet_name='Sheet1'):
        """Export invoice data to Google Sheets"""
        try:
            # Prepare data for sheets
            values = [
                ['Invoice Number', 'Date', 'Vendor', 'Total Amount', 'Line Items']
            ]
            
            for invoice in data:
                line_items_str = json.dumps(invoice.get('line_items', []))
                values.append([
                    invoice.get('invoice_number', ''),
                    invoice.get('invoice_date', ''),
                    invoice.get('vendor_name', ''),
                    invoice.get('total_amount', 0),
                    line_items_str
                ])
            
            body = {'values': values}
            
            # Clear existing content
            self.service.spreadsheets().values().clear(
                spreadsheetId=spreadsheet_id,
                range=f'{sheet_name}!A:E'
            ).execute()
            
            # Write new data
            result = self.service.spreadsheets().values().update(
                spreadsheetId=spreadsheet_id,
                range=f'{sheet_name}!A1',
                valueInputOption='RAW',
                body=body
            ).execute()
            
            return result
            
        except Exception as e:
            raise Exception(f"Google Sheets export failed: {str(e)}")