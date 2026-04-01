import React, { useState } from 'react';
import { format } from 'date-fns';
import { Eye, Download, Table, RefreshCw, MoreVertical, FileX } from 'lucide-react';
import { exportService } from '../../services/api';
import toast from 'react-hot-toast';
import ExtractionResults from './ExtractionResults';

export default function InvoiceList({ invoices, loading, onRefresh }) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(invoices.map(inv => inv.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await exportService.exportCSV(selectedIds.length > 0 ? selectedIds : null);
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'invoices.csv';
      a.click();
      toast.success('CSV exported successfully!');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const handleExportGoogleSheets = async () => {
    const spreadsheetId = prompt('Enter Google Sheets ID:');
    if (!spreadsheetId) return;

    try {
      await exportService.exportToGoogleSheets(
        spreadsheetId,
        selectedIds.length > 0 ? selectedIds : null
      );
      toast.success('Exported to Google Sheets!');
    } catch (error) {
      toast.error('Export failed. Check credentials and permissions.');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      processing: 'bg-amber-50 text-amber-700 border-amber-100',
      failed: 'bg-red-50 text-red-700 border-red-100',
    };

    return (
      <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${styles[status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm shadow-gray-200/50">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-gray-100 rounded-full w-1/4 mb-8"></div>
          <div className="space-y-4">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="h-16 bg-gray-50 rounded-2xl w-full"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm shadow-gray-200/50">
        <div className="p-8 border-b border-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/30">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Recent Invoices</h2>
            <p className="text-sm text-gray-500 font-medium">{invoices.length} entries found</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-xs font-bold hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center shadow-sm disabled:opacity-50 disabled:pointer-events-none"
              disabled={invoices.length === 0}
            >
              <Download className="h-3.5 w-3.5 mr-2" />
              Export CSV
            </button>
            <button
              onClick={handleExportGoogleSheets}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-xs font-bold hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center shadow-sm disabled:opacity-50 disabled:pointer-events-none"
              disabled={invoices.length === 0}
            >
              <Table className="h-3.5 w-3.5 mr-2" />
              Sheets
            </button>
            <button 
              onClick={onRefresh} 
              className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {invoices.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
            <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
               <FileX className="h-10 w-10 text-gray-200" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No invoices found</h3>
            <p className="text-gray-500 max-w-xs mx-auto text-sm">Upload your first invoice to see the AI magic happen in real-time.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-50">
                  <th className="pl-8 py-4 pr-4">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      checked={selectedIds.length === invoices.length}
                      className="rounded-lg border-gray-200 text-indigo-600 focus:ring-indigo-500 h-4 w-4 cursor-pointer"
                    />
                  </th>
                  <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Invoice #</th>
                  <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Vendor</th>
                  <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Date</th>
                  <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Amount</th>
                  <th className="px-4 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                  <th className="pr-8 py-4 pl-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="group hover:bg-indigo-50/30 transition-all duration-200">
                    <td className="pl-8 py-5 pr-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(invoice.id)}
                        onChange={() => handleSelectOne(invoice.id)}
                        className="rounded-lg border-gray-200 text-indigo-600 focus:ring-indigo-500 h-4 w-4 cursor-pointer"
                      />
                    </td>
                    <td className="px-4 py-5 font-bold text-gray-900 text-sm">{invoice.invoice_number || 'PENDING'}</td>
                    <td className="px-4 py-5">
                      <div className="flex items-center">
                         <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center mr-3 text-xs font-bold text-gray-500 group-hover:bg-white group-hover:text-indigo-600 transition-colors">
                            {(invoice.vendor_name || '?').charAt(0).toUpperCase()}
                         </div>
                         <span className="text-sm font-semibold text-gray-600 truncate max-w-[150px]">{invoice.vendor_name || 'Processing...'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-5 text-sm font-medium text-gray-500">
                      {invoice.invoice_date ? format(new Date(invoice.invoice_date), 'MMM dd, yyyy') : '-'}
                    </td>
                    <td className="px-4 py-5 text-sm font-black text-gray-900">
                      ${invoice.total_amount?.toLocaleString(undefined, {minimumFractionDigits: 2}) || '0.00'}
                    </td>
                    <td className="px-4 py-5 whitespace-nowrap">
                      {getStatusBadge(invoice.status)}
                    </td>
                    <td className="pr-8 py-5 pl-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => {
                            setSelectedInvoice(invoice);
                            setShowDetails(true);
                          }}
                          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
                           <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showDetails && selectedInvoice && (
        <ExtractionResults
          invoice={selectedInvoice}
          onClose={() => {
            setShowDetails(false);
            setSelectedInvoice(null);
          }}
        />
      )}
    </>
  );
}