import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import sbLogo from '../assets/images/sb-logo.svg'
import { FaXTwitter, FaFacebook, FaGoogle, FaGithub } from 'react-icons/fa6';
import { Eye, EyeOff } from 'lucide-react';


const SOCIAL_BUTTONS = [
  { label: 'Log in with Twitter',  className: 'bg-[#1d9bf0]', icon: <FaXTwitter size={16} /> },
  { label: 'Log in with Facebook', className: 'bg-[#1877f2]', icon: <FaFacebook size={16} /> },
  { label: 'Log in with Google',   className: 'bg-[#ea4335]', icon: <FaGoogle   size={16} /> },
  { label: 'Log in with GitHub',   className: 'bg-gray-900',  icon: <FaGithub   size={16} /> },
];

export default function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#DC392D] font-sans">

      {/* ── Main area ── */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-237 bg-white rounded shadow-[0_4px_24px_rgba(0,0,0,0.18)] overflow-hidden">

          {/* ── Top: logo + social ── */}
          <div className="px-8 pt-8 pb-8 text-center border-b border-gray-200">
            <div className="inline-block mb-16 h-16 w-25">
              <img src={sbLogo} alt='sb logo'/>
            </div>

            <h1 className="text-[22px] font-semibold text-gray-800 mb-2">
              Sign up on Start Bootstrap
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              Join our community of designers and developers and manage your<br />
              purchases, favorite themes and snippets, comments, and more!
            </p>

            {/* Social buttons */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {SOCIAL_BUTTONS.map(({ label, className, icon }) => (
                <button
                  key={label}
                  className={`${className} text-white flex items-center gap-2 px-4 py-2.5 rounded-md text-[13px] font-medium whitespace-nowrap transition-opacity hover:opacity-85 cursor-pointer`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Bottom: form ── */}
          <div className="w-full max-w-135 mx-auto px-10 pt-8 pb-10">

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm text-gray-800 mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-md outline-none text-gray-900 focus:border-blue-400 focus:ring-3 focus:ring-blue-200 transition"
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="block text-sm text-gray-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-10 text-sm bg-gray-50 border border-gray-300 rounded-md outline-none text-gray-900 focus:border-blue-400 focus:ring-3 focus:ring-blue-200 transition"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-none p-0.5"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Forgot */}
            <div className="mb-6 text-right">
              <Link to="/forgot-password" className="text-[13px] text-red-600 hover:underline">
                Forgot your password?
              </Link>
            </div>

            {/* Remember + Login */}
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-red-600 cursor-pointer"
                />
                Remember password
              </label>
              <button className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-7 py-2.5 rounded-md transition-colors cursor-pointer">
                Login
              </button>
            </div>

            {/* reCAPTCHA */}
            <p className="text-xs text-gray-500 leading-relaxed">
              This site is protected by reCAPTCHA and the Google{' '}
              <Link to="/privacy" className="text-red-600 hover:underline">Privacy Policy</Link>
              {' '}and{' '}
              <Link to="/terms" className="text-red-600 hover:underline">Terms of Service</Link>
              {' '}apply.
            </p>
          </div>

          {/* ── Create account ── */}
          <div className="border-t border-gray-200 py-5 text-center">
            <p className="text-sm text-gray-500">
              New user?{' '}
              <Link to="/register" className="text-red-600 font-medium hover:underline">
                Create an account!
              </Link>
            </p>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className=" text-gray-300 text-[13px] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <span>Copyright &copy; Start Bootstrap LLC 2021</span>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
          <span className="text-gray-600">·</span>
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">Terms &amp; Conditions</Link>
        </div>
      </footer>
    </div>
  );
}