import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  UploadCloud, 
  Settings, 
  BarChart2, 
  Users,
  CreditCard,
  HelpCircle,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'My Invoices', icon: FileText, path: '/invoices' },
    { name: 'Bulk Upload', icon: UploadCloud, path: '/upload' },
    { name: 'Analytics', icon: BarChart2, path: '/analytics' },
  ];

  const adminItems = [
    { name: 'Users', icon: Users, path: '/users' },
    { name: 'Billing', icon: CreditCard, path: '/billing' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <FileText className="text-white w-5 h-5" />
        </div>
        <span className="ml-3 text-xl font-bold text-gray-900 tracking-tight">InvoiceHub</span>
      </div>

      <div className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="space-y-1 mb-10">
          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Main Menu</p>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100 shadow-indigo-100' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600 border border-transparent'
                }`
              }
            >
              <div className="flex items-center">
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </div>
              <ChevronRight className={`h-4 w-4 ${location.pathname === item.path ? 'opacity-100' : 'opacity-0'}`} />
            </NavLink>
          ))}
        </div>

        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Management</p>
          {adminItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100 shadow-indigo-100' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600 border border-transparent'
                }`
              }
            >
              <div className="flex items-center">
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </div>
              <ChevronRight className={`h-4 w-4 ${location.pathname === item.path ? 'opacity-100' : 'opacity-0'}`} />
            </NavLink>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 items-center justify-between mb-4">
           <div className="flex items-center mb-3">
             <div className="bg-indigo-50 p-2 rounded-lg">
                <HelpCircle className="h-5 w-5 text-indigo-600" />
             </div>
             <span className="ml-3 text-sm font-bold text-gray-900 leading-none">Need Support?</span>
           </div>
           <p className="text-xs text-gray-500 mb-4 leading-relaxed">Check our documentations or get help from our expert support.</p>
           <button className="w-full bg-gray-900 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-black transition-colors shadow-lg shadow-gray-200">
             Help Center
           </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 font-medium tracking-tight">InvoiceHub v1.0.4 - Made with ❤️</p>
      </div>
    </aside>
  );
};

export default Sidebar;
