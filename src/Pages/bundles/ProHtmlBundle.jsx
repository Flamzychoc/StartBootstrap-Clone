import React from 'react';
import { BiSolidUpArrowAlt } from "react-icons/bi";
import ProBundleHero from './ProHtmlHero';
import ProBundleDetails from './ProHtmlDetails';

const ProHtmlBundle = () => {
  const licenses = [
    { name: "Freelancer License", price: "39", oldPrice: "59", desc: "For developers who only need access to the theme's HTML/CSS files", features: ["1 Domain", "1 Team Member", "Free Apps Only", "HTML/CSS Only", "Email Support"], isPopular: false },
    { name: "Developer License", price: "59", oldPrice: "89", desc: "For developers who want access to the original source files", features: ["1 Domain", "1 Team Member", "Free Apps Only", "Full Source Files*", "Email Support"], isPopular: true },
    { name: "Startup License", price: "179", oldPrice: "279", desc: "For small teams creating products for clients and users to see", features: ["Up to 5 Team Members", "Paid Apps Allowed", "Full Source Files*", "Email Support (24 Hour Turnaround)"], isPopular: false },
    { name: "Enterprise License", price: "649", oldPrice: "999", desc: "For small teams creating products that clients and users to see", features: ["Up to 15 Team Members", "Paid Apps Allowed", "Full Source Files*", "Dedicated Priority Support"], isPopular: false }
  ];

  return (
    <div className="bg-white min-h-screen">
      <ProBundleHero />
      
      <ProBundleDetails />

<section className="relative bg-white py-16 px-4 overflow-hidden">
  
  <div
    className="absolute top-0 right-0 w-full"
    style={{
      height: '320px',
      background: '#e8edf5',
      clipPath: 'polygon(0 25%, 100% 0, 100% 75%, 0 100%)',
      zIndex: 0,
    }}
  />

  <div className="relative z-10 max-w-6xl mx-auto pt-16">

    <p className="text-center text-gray-800 font-medium text-xl mb-10 leading-snug">
      Join over{' '}
      <span className="text-red-500 font-bold">12,000,000+</span>{' '}
      developers who have downloaded<br />
      Start Bootstrap's themes since 2013!
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {licenses.map((license) => {
        const discountPct = Math.round((1 - Number(license.price) / Number(license.oldPrice)) * 100);

        return (
          <div
            key={license.name}
            className="bg-white rounded-xl shadow-md flex flex-col items-center text-center px-5 pt-6 pb-5"
          >
            <h3 className="text-base font-semibold text-gray-900 mb-2">{license.name}</h3>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">{license.desc}</p>

            <span
              className="text-xs font-medium px-3 py-0.5 rounded-full mb-2"
              style={{ background: '#c6f0e2', color: '#1a7a55' }}
            >
              {discountPct}% off!
            </span>

            <div className="mb-4 flex items-baseline gap-2 justify-center">
              <span className="text-gray-400 line-through text-sm">${license.oldPrice}</span>
              <span className="text-3xl font-bold text-gray-900">${license.price}</span>
            </div>

            <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-3 rounded-md mb-5 transition-colors">
              Buy Now
            </button>

            <ul className="w-full text-sm text-gray-600 divide-y divide-gray-100">
              {license.features.map((feature) => {
                const hasCheck = [
                  'Full Source Files*',
                  'Paid Apps Allowed',
                  'Email Support (24 Hour Turnaround)',
                  'Dedicated Priority Support',
                ].some((f) => feature.includes(f));

                return (
                  <li key={feature} className="py-2.5 flex items-center justify-center gap-2">
                    <div className="flex items-center w-full max-w-50">
                        {hasCheck ? (
                            <BiSolidUpArrowAlt size={16} className='text-green-700 bg-emerald-200 rounded-full shrink-0 mr-2'/>
                        ) : (
                            <div className="w-6" />
                        )}
                        <span className="text-left">{feature}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  </div>
</section>
            <div className="flex flex-col items-center gap-3 mb-9">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4a3 3 0 110 6 3 3 0 010-6zm0 8c-2 0-6 1-6 3v1h12v-1c0-2-4-3-6-3z"/>
                    </svg>
                    Secure Checkout
                </div>

                <div className="flex items-center gap-4">
                    {/* Stripe badge */}
                    <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gray-400"
                    >
                    <span className="text-white text-xs" style={{ opacity: 0.85 }}>Powered by</span>
                    <span className="text-white font-bold text-md tracking-tight">stripe</span>
                    </div>

                    {/* PayPal badge */}
                    <div className="flex items-center gap-1">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#003087" d="M7.076 21.337H2.47a.641.641 0 01-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 00-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 00-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 00.554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 01.923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
                        <path fill="#0070e0" d="M6.6 7.726a.636.636 0 01.628-.54h8.5c1.006 0 1.942.065 2.79.203a6.77 6.77 0 011.064.27c.26.09.5.196.722.317.26-1.66-.002-2.788-.896-3.81C18.36.994 16.268.5 13.5.5H6.04C5.517.5 5.07.882 4.986 1.4L2.028 20.5a.641.641 0 00.633.74H6.27l.33-13.514z"/>
                    </svg>
                    <span className="font-bold text-sm" style={{ color: '#003087' }}>Pay</span>
                    <span className="font-bold text-sm" style={{ color: '#0070e0' }}>Pal</span>
                    </div>
                </div>
            </div>
    </div>
  );
};

export default ProHtmlBundle;