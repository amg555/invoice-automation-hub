import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Zap, 
  Shield, 
  Share2, 
  ArrowRight, 
  CheckCircle,
  Database,
  Cloud
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-gray-900 tracking-tight">InvoiceHub</span>
        </div>
        <div className="flex items-center space-x-8">
          <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
          <a href="#workflow" className="text-gray-600 hover:text-indigo-600 transition-colors">Workflow</a>
          <Link to="/login" className="text-gray-600 hover:text-indigo-600 transition-colors">Login</Link>
          <Link 
            to="/register" 
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 pt-20 pb-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-12 md:mb-0">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm mb-6 border border-indigo-100">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
            Automated Invoice Intelligence
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-8">
            Stop manual <span className="text-indigo-600">invoice entry</span> today.
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
            Our AI-powered engine extracts every line item with surgical precision. 
            Upload once, export anywhere. Save hours of manual work every week.
          </p>
          <div className="flex items-center space-x-4">
            <Link 
              to="/register" 
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-all flex items-center shadow-xl shadow-indigo-100"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-4 rounded-xl text-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all border border-gray-200"
            >
              Live Demo
            </Link>
          </div>
          <div className="mt-12 flex items-center space-x-8">
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-gray-900 tracking-tight">99.9%</span>
               <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Accuracy</span>
             </div>
             <div className="w-px h-10 bg-gray-200"></div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-gray-900 tracking-tight">2.5s</span>
               <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Processing</span>
             </div>
             <div className="w-px h-10 bg-gray-200"></div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-gray-900 tracking-tight">10k+</span>
               <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Invoices</span>
             </div>
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          
          <div className="bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 relative z-10">
            <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-inner">
               <img 
                 src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                 alt="Dashboard Preview" 
                 className="opacity-90 grayscale-[20%] hover:grayscale-0 transition-all duration-500"
               />
               <div className="p-8 bg-white/10 backdrop-blur-md absolute bottom-0 left-0 right-0 border-t border-white/20">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-3">
                     <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-100">
                       <CheckCircle className="text-white w-6 h-6" />
                     </div>
                     <div>
                       <p className="text-sm text-gray-500 font-medium">Extraction Status</p>
                       <p className="font-bold text-gray-900">Success - 100% Extracted</p>
                     </div>
                   </div>
                   <div className="bg-indigo-600 px-4 py-2 rounded-lg text-white font-bold text-sm">
                     $12,450.00
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Powerful Features for Modern Teams</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything you need to automate your financial workflows and focus on what really matters.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <Zap className="text-indigo-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Neural Data Extraction</h3>
              <p className="text-gray-600 leading-relaxed">
                Using state-of-the-art OCR and LLMs to understand not just the text, but the context of your invoices.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <Cloud className="text-indigo-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Direct Cloud Export</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect directly to Google Sheets, Xero, or QuickBooks. Your data flows where it needs to go automatically.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <Shield className="text-indigo-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Enterprise Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Bank-level encryption for all your documents. Your financial data is always secure and private.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-8 md:mb-0">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <FileText className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">InvoiceHub</span>
          </div>
          <div className="flex space-x-8 text-gray-400">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">About</a>
             <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="mt-8 md:mt-0 text-gray-500">© 2026 InvoiceHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
