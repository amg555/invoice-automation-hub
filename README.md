# Invoice Automation Hub 🚀

![Landing Page Mockup](assets/landing_mockup.png)

An end-to-end automated invoice processing platform that uses OCR and AI to extract structured data from invoices and export them to various formats.

## ✨ Features

- **Automated Data Extraction**: Powered by Tesseract OCR and GPT-4 for high-accuracy extraction.
- **Multiformat Support**: Process PDF, PNG, JPG, JPEG, and TIFF files.
- **Real-time Processing**: Background processing with status updates.
- **Secure Authentication**: JWT-based user authentication and secure data storage.
- **Export Options**: Download as CSV or export directly to Google Sheets.
- **Modern Dashboard**: Clean, responsive UI built with React, Tailwind CSS, and Lucide icons.

## 🧠 How It Works

1. **Upload**: Drag and drop any invoice (PDF/Image).
2. **OCR Engine**: Tesseract extracts raw text from the document.
3. **AI Intelligence**: GPT-4 analyzes the unstructured text to identify line items, dates, and amounts.
4. **Export**: Review results in the dashboard and export to your preferred format.

## 🛠️ Tech Stack

### Frontend
- **React**: Component-based UI library
- **Tailwind CSS**: Utility-first styling
- **React Router**: Client-side navigation
- **React Hot Toast**: Beautiful notifications
- **Lucide React**: Modern iconography

### Backend
- **FastAPI**: Modern, high-performance Python web framework
- **PostgreSQL**: Robust relational database
- **SQLAlchemy**: Powerful Python SQL toolkit and ORM
- **Pytesseract**: OCR (Optical Character Recognition) engine
- **OpenAI GPT-4**: Intelligent data extraction
- **Google Sheets API**: External cloud exports

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- OpenAI API Key
- Google Cloud Service Account Credentials (optional)

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-repo/invoice-automation-hub.git
   cd invoice-automation-hub
   ```

2. **Configure environment variables**:
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL=postgresql://invoice_user:invoice_pass@postgres/invoice_db
   SECRET_KEY=your-secret-key-here
   OPENAI_API_KEY=your-openai-api-key
   GOOGLE_SHEETS_CREDENTIALS_PATH=./credentials.json
   ```

3. **Start the application**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: `http://localhost:3000`
   - Backend API Docs: `http://localhost:8000/docs`

## 📊 Roadmap

- [ ] Multi-tenant support
- [ ] Custom extraction templates
- [ ] Integration with accounting software (QuickBooks, Xero)
- [ ] Email invoice ingestion
- [ ] Mobile app for scanning receipts

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
