import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutGrid,
  Car,
  CalendarCheck,
  Bell,
  Settings,
  CreditCard,
  RefreshCw,
  FileText,
  LogOut,
} from 'lucide-react';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-[#1D6FF2] text-white'
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`;

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-[#141414] text-white flex flex-col justify-between p-4 hidden lg:flex">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 px-2 py-4 mb-6">
            <div className="w-8 h-8 bg-[#1D6FF2] rounded-md flex items-center justify-center font-bold text-lg">
              V
            </div>
            <span className="text-lg font-bold tracking-wide">CAR RENT</span>
          </div>

          {/* Main Links */}
          <nav className="space-y-1">
            <NavLink to="/dashboard" end className={linkClass}>
              <LayoutGrid size={18} />
              Dashboard
            </NavLink>
            <NavLink to="/dashboard/drivers" className={linkClass}>
              <Car size={18} />
              Drivers
            </NavLink>
            <NavLink to="/dashboard/bookings" className={linkClass}>
              <CalendarCheck size={18} />
              Bookings
            </NavLink>
            <NavLink to="/dashboard/notifications" className={linkClass}>
              <Bell size={18} />
              Notifications
            </NavLink>
            <NavLink to="/dashboard/settings" className={linkClass}>
              <Settings size={18} />
              Settings
            </NavLink>
          </nav>

          {/* Divider */}
          <div className="my-6 border-t border-white/10" />

          {/* Report Section */}
          <div className="px-4 mb-2 text-xs text-gray-500 font-semibold">
            Report
          </div>
          <nav className="space-y-1">
            <NavLink to="/dashboard/payments" className={linkClass}>
              <CreditCard size={18} />
              Payment Details
            </NavLink>
            <NavLink to="/dashboard/transactions" className={linkClass}>
              <RefreshCw size={18} />
              Transactions
            </NavLink>
            <NavLink to="/dashboard/car-report" className={linkClass}>
              <FileText size={18} />
              Car Report
            </NavLink>
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-sm font-medium py-3 rounded-lg transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </aside>

      {/* ===== Main Area ===== */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b px-6 flex items-center justify-end gap-4">
          <Bell size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search here"
            className="px-4 py-2 bg-gray-100 rounded-lg text-sm w-64 focus:outline-none"
          />
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}