import { X, FileText, Calendar, User, DollarSign, List, Code } from 'lucide-react';
import { format } from 'date-fns';

export default function ExtractionResults({ invoice, onClose }) {
  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-6 z-[100] animate-in fade-in duration-300">
      <div className="bg-white rounded-[40px] max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col border border-white/20 animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="bg-gray-50/50 px-10 py-8 border-b border-gray-100 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-4">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-100">
              <FileText className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Invoice Details</h2>
              <p className="text-sm text-gray-500 font-medium">Extracted with 99.9% AI accuracy</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-10 space-y-12 overflow-y-auto custom-scrollbar">
          
          {/* Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="flex items-center text-gray-400 mb-1">
                <Code className="h-3.5 w-3.5 mr-1.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Serial Number</span>
              </div>
              <p className="text-lg font-black text-gray-900 leading-none">{invoice.invoice_number || 'PENDING'}</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center text-gray-400 mb-1">
                <Calendar className="h-3.5 w-3.5 mr-1.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Billing Date</span>
              </div>
              <p className="text-lg font-black text-gray-900 leading-none">
                {invoice.invoice_date ? format(new Date(invoice.invoice_date), 'MMM dd, yyyy') : 'N/A'}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center text-gray-400 mb-1">
                <User className="h-3.5 w-3.5 mr-1.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Vendor Name</span>
              </div>
              <p className="text-lg font-black text-gray-900 leading-none truncate">{invoice.vendor_name || 'N/A'}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center text-gray-400 mb-1">
                <DollarSign className="h-3.5 w-3.5 mr-1.5 text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Total Payable</span>
              </div>
              <p className="text-2xl font-black text-emerald-600 leading-none">
                ${invoice.total_amount?.toLocaleString(undefined, {minimumFractionDigits: 2}) || '0.00'}
              </p>
            </div>
          </div>

          <div className="h-px bg-gray-50"></div>

          {/* Line Items Table */}
          {invoice.line_items && invoice.line_items.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <List className="h-5 w-5 text-indigo-600" />
                <h3 className="text-xl font-black text-gray-900 tracking-tight">Line Items Breakdown</h3>
              </div>
              <div className="bg-gray-50/50 rounded-[32px] border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/50">
                      <th className="pl-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Description</th>
                      <th className="px-4 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Qty</th>
                      <th className="px-4 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Unit Price</th>
                      <th className="pr-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {invoice.line_items.map((item, index) => (
                      <tr key={index} className="hover:bg-white transition-colors">
                        <td className="pl-8 py-5 font-bold text-gray-900">{item.description || '-'}</td>
                        <td className="px-4 py-5 text-gray-600 font-semibold text-center">{item.quantity || '-'}</td>
                        <td className="px-4 py-5 text-gray-600 font-semibold text-right">${item.unit_price?.toFixed(2) || '0.00'}</td>
                        <td className="pr-8 py-5 font-black text-gray-900 text-right">${item.total?.toFixed(2) || '0.00'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
             <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl text-center">
                <p className="text-sm font-bold text-amber-700">No specific line items were detected. Total balance only.</p>
             </div>
          )}

          {/* Raw Text */}
          {invoice.raw_text && (
            <div className="space-y-4">
               <details className="group border border-gray-100 rounded-3xl overflow-hidden">
                  <summary className="flex items-center justify-between px-8 py-5 bg-gray-50 cursor-pointer hover:bg-gray-100/50 transition-all list-none">
                    <span className="text-sm font-black text-gray-600 uppercase tracking-wider">Inspect OCR Output</span>
                    <Code className="h-5 w-5 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="p-8 bg-black text-emerald-400 font-mono text-xs leading-relaxed max-h-[300px] overflow-y-auto">
                    {invoice.raw_text}
                  </div>
               </details>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-gray-50 bg-gray-50/30 flex justify-end space-x-3 shrink-0">
           <button 
             onClick={onClose}
             className="px-8 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
           >
             Acknowledge & Close
           </button>
        </div>
      </div>
    </div>
  );
}