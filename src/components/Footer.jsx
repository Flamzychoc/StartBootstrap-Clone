import React, { useState } from 'react';
import { FaFacebook, FaGithub, FaTwitter  } from "react-icons/fa6";
import wallPost from '../assets/images/wall-post-pana.svg'

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribe:', email);
  };

  return (
    <footer className='w-full pt-12 pb-8 relative mt-28'>

<div 
  className="absolute inset-0 -top-[70px]"
  style={{ 
    backgroundColor: "rgb(240 247 251)",
    clipPath: "polygon(0 70px, 100% 0, 100% 100%, 0 100%)"
  }}
></div>

<div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-2'>
        
        <div className='bg-white rounded-2xl p-8 md:p-12 mb-12 relative overflow-hidden -mt-24 shadow-[0_0_30px_0_rgba(0,0,0,0.15)]'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
            
            <div className='lg:col-span-8'>
              <h2 className='text-2xl md:text-3xl font-semibold text-gray-800 mb-3'>
                Want more Bootstrap themes, templates, and UI tools?
              </h2>
              <p className='text-gray-600 mb-6'>
                Subscribe to get updated when new Bootstrap related products arrive!
              </p>
              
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
            
               <div className='lg:col-span-4 relative h-full min-h-[210px] flex justify-center'>
      <img 
        src={wallPost} 
        alt='wall-post-pana' 
        className='absolute top-0 w-full max-w-[170px] object-contain'
      />
    </div>
          </div>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-5 gap-8 mb-12'>
          
          <div className='col-span-2 md:col-span-1'>
            <h3 className='font-bold text-gray-800 text-lg mb-3'>Start Bootstrap</h3>
            <p className='text-gray-600 text-sm mb-4'>
              Free & premium UI tools to help you build better websites
            </p>
            <div className='flex gap-3'>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaTwitter size={20} className='text-gray-700' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaGithub size={20} className='text-gray-700' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors'>
                <FaFacebook size={20} className='text-gray-700' />
              </a>
            </div>
          </div>

          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Products</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Themes</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Templates</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Snippets</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Guides</a></li>
            </ul>
          </div>

          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Resources</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Blog</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Bootstrap Resources</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>SB Angular Inspector</a></li>
            </ul>
          </div>

          <div>
            <h4 className='font-bold text-gray-800 text-sm uppercase tracking-wider mb-4'>Support</h4>
            <ul className='space-y-2'>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Knowledge Base</a></li>
              <li><a href='#' className='text-gray-600 hover:text-gray-900 text-sm transition-colors'>Custom Development</a></li>
            </ul>
          </div>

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

        <div className='border-t border-gray-200 pt-8 text-center'>
          <p className='text-gray-600 text-sm mb-2'>
            Copyright © Start Bootstrap LLC 2021
          </p>
          <p className='text-gray-500 text-xs italic'>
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