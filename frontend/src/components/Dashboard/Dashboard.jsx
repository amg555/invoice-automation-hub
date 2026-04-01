import React, { useState, useEffect } from 'react';
import { invoiceService } from '../../services/api';
import UploadPanel from './UploadPanel';
import InvoiceList from './InvoiceList';
import { 
  FileText, 
  DollarSign, 
  Calendar, 
  CheckCircle,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    processed: 0,
    totalAmount: 0,
    thisMonth: 0,
  });

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await invoiceService.getInvoices();
      setInvoices(response.data);
      calculateStats(response.data);
    } catch (error) {
      console.error('Failed to fetch invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (invoices) => {
    const now = new Date();
    const thisMonth = invoices.filter(inv => {
      const invDate = new Date(inv.created_at);
      return invDate.getMonth() === now.getMonth() && invDate.getFullYear() === now.getFullYear();
    });

    setStats({
      total: invoices.length,
      processed: invoices.filter(inv => inv.status === 'completed').length,
      totalAmount: invoices.reduce((sum, inv) => sum + (inv.total_amount || 0), 0),
      thisMonth: thisMonth.length,
    });
  };

  const handleUploadSuccess = () => {
    fetchInvoices();
  };

  return (
    <div className="space-y-10 animate-fade-in transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Workspace Overview</h1>
          <p className="text-gray-500 font-medium">Hello! Here's what's happening with your invoices today.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
           <div className="bg-indigo-50 p-2 rounded-xl">
              <Activity className="text-indigo-600 h-5 w-5" />
           </div>
           <div className="pr-4">
              <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 leading-none mb-1">Status</p>
              <p className="text-sm font-bold text-gray-900 leading-none">System Online</p>
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Volume', value: stats.total, icon: FileText, color: 'indigo' },
          { label: 'Automated', value: stats.processed, icon: CheckCircle, color: 'emerald' },
          { label: 'Total Value', value: `$${stats.totalAmount.toLocaleString()}`, icon: DollarSign, color: 'amber' },
          { label: 'This Month', value: stats.thisMonth, icon: Calendar, color: 'purple' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm shadow-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
                <h3 className="text-2xl font-black text-gray-900 leading-none tracking-tight">{item.value}</h3>
              </div>
              <div className={`p-4 rounded-2xl bg-${item.color}-50 text-${item.color}-600 group-hover:bg-${item.color}-600 group-hover:text-white transition-all duration-500`}>
                <item.icon className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-xs font-bold">
               <TrendingUp className="h-3 w-3 text-emerald-500 mr-1" />
               <span className="text-emerald-500">+12.5%</span>
               <span className="text-gray-400 ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-2">
        {/* Upload Panel */}
        <div className="lg:col-span-4">
          <UploadPanel onUploadSuccess={handleUploadSuccess} />
        </div>

        {/* Invoice List */}
        <div className="lg:col-span-8">
          <InvoiceList invoices={invoices} loading={loading} onRefresh={fetchInvoices} />
        </div>
      </div>
    </div>
  );
}