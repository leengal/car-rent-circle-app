import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      {/* 1. صفحة اللوغ إن - نقطة البداية */}
      <Route path="/" element={<Login />} />

      {/* 2. الهوم بيج (Circle) مع Navbar + Footer */}
      <Route element={<MainLayout />}>
        <Route path="/home" element={<Home />} />
      </Route>

      {/* 3. الداشبورد (Car Rent) - محمي */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Route>

      {/* 4. صفحة غير موجودة */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}