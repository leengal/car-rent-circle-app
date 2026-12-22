import { Outlet, Link } from 'react-router-dom';
import logoCircle from '../assets/images/Group 127.png';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ===== Navbar ===== */}
      <header className="w-full border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-sm">
          {/* Left Links */}
          <div className="hidden md:flex items-center gap-8 text-gray-600">
            <a href="#" className="hover:text-gray-900">Features</a>
            <a href="#" className="hover:text-gray-900">Pricing</a>
            <a href="#" className="hover:text-gray-900">Testimonials</a>
            <a href="#" className="hover:text-gray-900">Resources</a>
          </div>

          {/* Logo */}
          <Link to="/home" className="flex items-center">
            <img src={logoCircle} alt="Circle Logo" className="h-6 w-auto" />
          </Link>

          {/* Right Links */}
          <div className="flex items-center gap-6 text-gray-600">
            <a href="#" className="hidden md:inline hover:text-gray-900">Company</a>
            <a href="#" className="hidden md:inline hover:text-gray-900">Contact</a>
            <Link
              to="/"
              className="border border-[#00C2CB] text-[#00C2CB] px-4 py-1.5 rounded hover:bg-[#00C2CB] hover:text-white transition"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Page Content ===== */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-[#1E1E1E] text-white pt-16 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                                 {/* الخريطة */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start relative">
              <div className="relative w-56">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Blank_US_Map_%28states_only%29.svg"
                  alt="USA Map"
                  className="w-full h-auto"
                  style={{
                    filter:
                      'invert(68%) sepia(85%) saturate(1234%) hue-rotate(145deg) brightness(95%) contrast(88%)',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-white whitespace-nowrap drop-shadow">
                  Made with lots of <span className="text-red-500 mx-1">❤</span> in San Francisco
                </div>
              </div>
            </div>

            {/* الأعمدة */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="text-sm font-bold text-white mb-4">Products</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white">Delta</a></li>
                  <li><a href="#" className="hover:text-white">Sigma</a></li>
                  <li><a href="#" className="hover:text-white">Zeta</a></li>
                  <li><a href="#" className="hover:text-white">Alpha</a></li>
                  <li><a href="#" className="hover:text-white">Acumen</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-4">Resources</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white">Help</a></li>
                  <li><a href="#" className="hover:text-white">Training Videos</a></li>
                  <li><a href="#" className="hover:text-white">Webinars</a></li>
                  <li><a href="#" className="hover:text-white">Request a Demo</a></li>
                  <li><a href="#" className="hover:text-white">Create Surveys</a></li>
                  <li><a href="#" className="hover:text-white">Quiz Maker</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-4">Company</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white">About Us</a></li>
                  <li><a href="#" className="hover:text-white">Careers</a></li>
                  <li><a href="#" className="hover:text-white">Team</a></li>
                  <li><a href="#" className="hover:text-white">Contact Us</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-16 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
              <p>Copyright 2026 Circle. All rights reserved.</p>

              {/* Social Icons - SVG مباشر */}
              <div className="flex items-center gap-3">
                <a href="#" className="w-7 h-7 rounded-full bg-white text-[#1E1E1E] flex items-center justify-center hover:opacity-80">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.25c-.97 0-1.75-.78-1.75-1.75s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.25h-3v-5.5c0-1.31-.5-2.2-1.6-2.2-1.2 0-1.9.83-1.9 2.2v5.5h-3v-10h3v1.4c.6-.95 1.7-1.65 3.1-1.65 2.2 0 3.4 1.45 3.4 4.1v6.15z" />
                  </svg>
                </a>
                <a href="#" className="w-7 h-7 rounded-full bg-white text-[#1E1E1E] flex items-center justify-center hover:opacity-80">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.56c-.88.39-1.82.65-2.81.77 1.01-.61 1.78-1.57 2.14-2.72-.94.56-1.98.97-3.09 1.19-.89-.95-2.16-1.54-3.56-1.54-2.7 0-4.89 2.19-4.89 4.89 0 .38.04.75.12 1.11-4.06-.2-7.66-2.15-10.07-5.11-.42.72-.66 1.56-.66 2.45 0 1.7.86 3.19 2.17 4.07-.8-.03-1.55-.25-2.21-.62v.06c0 2.37 1.69 4.35 3.93 4.8-.41.11-.84.17-1.29.17-.32 0-.62-.03-.92-.09.62 1.94 2.42 3.35 4.56 3.39-1.68 1.31-3.79 2.09-6.08 2.09-.4 0-.79-.02-1.17-.07 2.16 1.39 4.73 2.2 7.49 2.2 8.99 0 13.9-7.45 13.9-13.9 0-.21 0-.42-.01-.63.96-.69 1.79-1.55 2.45-2.53z" />
                  </svg>
                </a>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <span className="text-gray-600">|</span>
                <a href="#" className="hover:text-white">Data & Security</a>
                <span className="text-gray-600">|</span>
                <a href="#" className="hover:text-white">Terms of Service</a>
                <span className="text-gray-600">|</span>
                <a href="#" className="hover:text-white">Data & Security</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}