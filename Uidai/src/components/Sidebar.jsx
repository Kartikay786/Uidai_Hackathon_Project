import { LayoutDashboard, Users, FileEdit, Fingerprint, MapPin, AlertTriangle } from 'lucide-react';
import { useState } from 'react';


export const Sidebar = ({ activeView, onViewChange }) => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    // { id: 'enrolment', label: 'Enrolment Analytics', icon: Users },
    // { id: 'demographic', label: 'Demographic Updates', icon: FileEdit },
    // { id: 'biometric', label: 'Biometric Updates', icon: Fingerprint },
    // { id: 'regional', label: 'Regional Insights', icon: MapPin },
    // { id: 'anomaly', label: 'Anomaly Alerts', icon: AlertTriangle },
  ];

  return (
    <div
      className={`${
        collapsed ? 'w-20' : 'w-64'
      } bg-[#0F123F] min-h-screen relative text-white transition-all duration-300 flex flex-col`}
    >
      <div className="p-6 fixed bg-[#0F123F]">
        <h1 className={`font-bold text-xl ${collapsed ? 'text-center' : ''}`}>
          {collapsed ? 'ASI' : 'Aadhaar Intelligence'}
        </h1>
        <p className={`text-xs text-gray-400 mt-1 ${collapsed ? 'hidden' : ''}`}>
          Societal Dashboard
        </p>
      </div>

      <nav className="flex-1  px-3 mt-24 space-y-1 fixed">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full  min-w-[220px] flex items-center gap-3 px-3 py-3 mb-1 rounded-lg transition-colors ${
                isActive
                  ? 'bg-[#FE981E] text-white'
                  : 'text-gray-300 hover:bg-[#1a1f5a] hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-md">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 text-gray-400 hover:text-white text-xs border-t border-gray-700"
      >
        {collapsed ? '→' : '← Collapse'}
      </button>
    </div>
  );
};
