import React, { useState } from 'react';
import { FaFacebook, FaGithub, FaTwitter  } from "react-icons/fa6";


const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribe:', email);
  };

  return (
    <footer className='w-full bg-gray-50 pt-12 pb-8'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        
        {/* Newsletter Section */}
        <div className='bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12 relative overflow-hidden'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
            
            {/* Left Content */}
            <div className='lg:col-span-8'>
              <h2 className='text-2xl md:text-3xl font-semibold text-gray-800 mb-3'>
                Want more Bootstrap themes, templates, and UI tools?
              </h2>
              <p className='text-gray-600 mb-6'>
                Subscribe to get updated when new Bootstrap related products arrive!
              </p>
              
              {/* Email Form */}
              <div className='flex flex-col sm:flex-row gap-3 mb-4'>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Email address...'
                  className='flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent'
                />
                <button
                  onClick={handleSubscribe}
                  className='px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors whitespace-nowrap'
                >
                  Subscribe!
                </button>
              </div>
              
              <p className='text-xs text-gray-500'>
                This site is protected by reCAPTCHA and the Google{' '}
                <a href='#' className='text-gray-700 hover:underline'>Privacy Policy</a>
                {' '}and{' '}
                <a href='#' className='text-gray-700 hover:underline'>Terms of Service</a>
                {' '}apply.
              </p>
            </div>

            {/* Right Illustration */}
            <div className='lg:col-span-4 flex justify-center lg:justify-end'>
              <div className='w-48 h-48 relative'>
                {/* Illustration of person with tablet */}
                <svg viewBox="0 0 200 200" className='w-full h-full'>
                  {/* Person's head */}
                  <ellipse cx="100" cy="60" rx="25" ry="30" fill="#FDB4B4" />
                  {/* Hair */}
                  <path d="M 75 50 Q 80 30 100 30 Q 120 30 125 50" fill="#2C3E50" />
                  {/* Body - red sweater */}
                  <path d="M 70 90 L 70 160 Q 70 170 80 170 L 120 170 Q 130 170 130 160 L 130 90 Q 130 85 125 85 L 75 85 Q 70 85 70 90" fill="#EF4444" />
                  {/* Arms */}
                  <path d="M 70 95 Q 50 100 45 120 L 60 125 Q 65 110 70 105" fill="#EF4444" />
                  <path d="M 130 95 Q 150 100 155 120 L 140 125 Q 135 110 130 105" fill="#EF4444" />
                  {/* Tablet */}
                  <rect x="90" y="110" width="50" height="65" rx="5" fill="#374151" />
                  <rect x="95" y="115" width="40" height="50" fill="#60A5FA" opacity="0.5" />
                  {/* Hands */}
                  <circle cx="85" cy="135" r="8" fill="#FDB4B4" />
                  <circle cx="135" cy="135" r="8" fill="#FDB4B4" />
                  {/* Face details */}
                  <circle cx="92" cy="62" r="2" fill="#2C3E50" />
                  <circle cx="108" cy="62" r="2" fill="#2C3E50" />
                  <path d="M 95 72 Q 100 75 105 72" stroke="#2C3E50" strokeWidth="2" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className='grid grid-cols-2 md:grid-cols-5 gap-8 mb-12'>
          
          {/* Brand Column */}
          <div className='col-span-2 md:col-span-1'>
            <h3 className='font-bold text-gray-800 text-lg mb-3'>Start Bootstrap</h3>
            <p className='text-gray-600 text-sm mb-4'>
              Free & premium UI tools to help you build better websites
            </p>
            <div className='flex gap-3'>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaTwitter  size={20} className='text-gray-700' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaGithub size={20} className='text-gray-700' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaFacebook size={20} className='text-gray-700' />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Products</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Themes</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Templates</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Snippets</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Guides</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Resources</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Blog</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Bootstrap Resources</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>SB Angular Inspector</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Support</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Knowledge Base</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Custom Development</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Company</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>About Us</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Privacy Policy</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Terms and Conditions</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Licenses</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-gray-200 pt-8 text-center'>
          <p className='text-gray-600 text-sm mb-2'>
            Copyright © Start Bootstrap LLC 2021
          </p>
          <p className='text-gray-500 text-xs'>
            Website built with{' '}
            <a href='#' className='text-gray-700 hover:underline'>SB UI Kit Pro</a>
            {' '}and{' '}
            <a href='#' className='text-gray-700 hover:underline'>SB Admin Pro</a>
            {' '}with{' '}
            <a href='#' className='text-gray-700 hover:underline'>illustrations by Stories by Freepik</a>.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;