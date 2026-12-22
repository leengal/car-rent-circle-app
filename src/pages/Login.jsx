import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ChevronRight } from 'lucide-react';
import { FaFacebookF, FaApple, FaGoogle, FaCommentDots } from 'react-icons/fa';
import { SiNotion } from 'react-icons/si';
import loginBg from '../assets/images/login-bg.jpg';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('please enter username and password');
      return;
    }

    const role = login(email);

    if (role === 'admin') {
      navigate('/dashboard');
    } else if (role === 'user') {
      navigate('/home');
    } else {
      setError('البريد غير مصرح به. استخدم admin@carrent.com أو user@site.com');
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* ===== النصف الأيسر (الأزرق) ===== */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#2563EB] overflow-hidden rounded-r-[48px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${loginBg})` }}
        />
        <div className="absolute inset-0 bg-[#2563EB]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1D4ED8]/25" />

        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-center text-white">
          <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
            Let's make every day
            <br />
            Meaningful together.
          </h1>
          <p className="mt-6 text-white/80 text-lg">
            "Building meaningful experiences together."
          </p>
        </div>
      </div>

      {/* ===== النصف الأيمن (الفورم) ===== */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-2xl font-bold text-[#2563EB] mb-8">Logo</div>

          <h2 className="text-2xl font-bold text-gray-900">
            Log in to Your Account
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Welcome back! Choose your preferred sign-in method.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your Password"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && <p className="text-xs text-red-500">{error}</p>}

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded border-gray-300" />
                Remember me for 30 days
              </label>
              <a
                href="#"
                className="text-[#2563EB] font-medium flex items-center gap-1 hover:underline"
              >
                Forgot password?
                <ChevronRight size={16} />
              </a>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium py-3 rounded-lg transition"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-gray-200 flex-1" />
            <span className="text-xs text-gray-400">or</span>
            <div className="h-px bg-gray-200 flex-1" />
          </div>

          {/* Social Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button className="w-11 h-11 rounded-full bg-green-500 text-white flex items-center justify-center hover:opacity-80 transition">
              <SiNotion size={18} />
            </button>
            <button className="w-11 h-11 rounded-full bg-yellow-400 text-black flex items-center justify-center hover:opacity-80 transition">
              <FaCommentDots size={18} />
            </button>
            <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-red-500 hover:bg-gray-50 transition">
              <FaGoogle size={18} />
            </button>
            <button className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center hover:opacity-80 transition">
              <FaFacebookF size={18} />
            </button>
            <button className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition">
              <FaApple size={18} />
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            New here? Create an account{' '}
            <span className="text-[#2563EB] font-medium cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}