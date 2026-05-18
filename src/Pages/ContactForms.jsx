import React from 'react';
import { FaCircle, FaQuestion } from 'react-icons/fa6';
import { FaCheckCircle, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PRIMARY = '#dc392d';
const SUCCESS = '#00ac69';
const DARK = '#212832';

const FEATURES = [
  '500 form submissions per month',
  'Free Bootstrap form builder',
  'Form validation included',
  'No JS required',
];

const FAQS = [
  {
    q: 'Is Start Bootstrap Forms free?',
    a: 'Start Bootstrap forms is free to try for the first 10 days. After that, the service costs $5 per month.',
  },
  {
    q: 'What happens when I reach 500 submissions in a month?',
    a: 'We charge $1 per 100 submissions after 500 submissions per month so you can scale up as you grow.',
  },
  
  {
    q: 'Do I need to know JavaScript to use SB Forms?',
    a: 'No, we have taken care of all of the form functionality for you. The only prerequisites to using SB Forms is knowledge of basic HTML and Bootstrap.',
  },
  
  {
    q: 'Do you offer support?',
    a: 'We provide detailed documentation and help videos to help you get your form set up. We also provide email support if you get stuck.',
  },
  {
    q: 'Can I have multiple forms?',
    a: 'Yes, you can have multiple forms attached to your account. Each form counts as its own subscription, which is $5 per month, per form.',
  },
  {
    q: 'Can I use my form in multiple places?',
    a: 'You can use the same form on multiple pages on the same domain. To use a form on another domain, a second subscription is required.',
  },
];

const Btn = ({ children, soft, className = '' }) => (
  <button
    className={`px-6 py-4.5 rounded text-md font-semibold hover:cursor-pointer transition-opacity hover:opacity-90 ${className}`}
    style={soft
      ? { background: '#f0e3e7', color: PRIMARY }
      : { background: PRIMARY, color: '#fff' }
    }
  >
    {children}
  </button>
);

export default function ContactForms() {
  return (
    <div className="bg-white min-h-screen">

 {/* ── HERO ── */}
<section className="text-center pt-19 relative" style={{ background: '#f2f6fc' }}>
  <div className="max-w-3xl mx-auto pb-16">
    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
      style={{ background: '#f0e3e7', color: PRIMARY }}>
      Now available!
    </span>
    <h1 className="text-4xl md:text-6xl font-medium mb-4 leading-tight" style={{ color: DARK }}>
      Create functional Bootstrap forms with easy setup
    </h1>
    <p className="text-base mb-8 leading-relaxed" style={{ color: '#69707a' }}>
      Contact forms can be tricky, so we built <strong style={{ color: DARK }}>Start Bootstrap Forms.</strong>{' '}
      In minutes, you can set up your form and start getting form submissions straight to your inbox.
    </p>
    <div className="flex justify-center gap-3 flex-wrap mb-15">
      <Btn>Try it free</Btn>
      <Btn soft>See how it works</Btn>
    </div>
  </div>

  {/* Rounded wave bottom */}
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
          <path d="M0,0 Q600,220 1200,0 V120 H0 Z"></path>
        </svg>
      </div>
</section>
      {/* VIDEO CARD */}
      <section className="px-6 bg-white">
        <div className="max-w-3xl mx-auto p-5 rounded-sm bg-white relative -mt-13 z-10 shadow-xl hover:-translate-y-2 duration-200 hover:shadow-2xl border border-slate-200">
          <div className="relative overflow-hidden cursor-pointer group">
            <img
              src="https://storage.googleapis.com/assets.startbootstrap.com/img/forms/video-thumbnail-website.png"
              alt="forms product intro"
              className="w-full h-auto"
              onError={e => e.currentTarget.style.display = 'none'}
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <FaPlay className="w-5 h-5 ml-1" style={{ color: PRIMARY }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className=" bg-white">
        <div className="max-w-6xl py-16 px-6 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-[475] mb-1" style={{ color: DARK }}>
              Setting up contact forms has never been easier
            </h2>
            <p className="text-xl" style={{ color: '#69707a' }}>Here's how our service works</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-10">
            {/* Code block */}
            <div className="rounded-lg col-span-3 p-10" style={{ background: DARK }}>
              <pre className="text-[13px] leading-relaxed overflow-x-auto shadow-2xl">
                <code>
                  <span className="text-gray-300">{'<form id="contactForm" '}</span>
                  <span style={{ color: '#00cfd5' }}>{'data-sb-form-api-token="API_TOKEN"'}</span>
                  <span className="text-gray-300">{'>'}</span>
                  {'\n    '}
                  <span className="text-gray-300">{'<input type="text" name="something">'}</span>
                  {'\n    '}
                  <span className="text-gray-300">{'<button id="submitButton" type="submit">Submit</button>'}</span>
                  {'\n'}
                  <span className="text-gray-300">{'</form>'}</span>
                  {'\n\n'}
                  <span className="text-gray-300">{'<script src="https://cdn.startbootstrap.com/sb-forms-latest.js"></script>'}</span>
                </code>
              </pre>
            </div>

            {/* Description */}
            <div className='col-span-2 mb-5'>
              <h3 className="text-xl font-medium mb-3" style={{ color: DARK }}>Add your API token and go!</h3>
              <p className="text-[16px] leading-relaxed mb-3" style={{ color: '#69707a' }}>
                Start with a pre-integrated form included with one of our themes, create a form using our{' '}
                <Link to="/sb-form-builder" className="font-semibold hover:underline" style={{ color: PRIMARY }}>form builder</Link>,
                or hand code your own custom form HTML.
              </p>
              <p className="text-[16px] leading-relaxed" style={{ color: '#69707a' }}>
                After that, sign up for our risk free,{' '}
                <strong className='text-slate-600/90 text-bold'>10 day free trial </strong>
                to receive your API token, add it to your form, and you are ready to go!{' '}
                <strong className='text-slate-600/90 text-bold'>No JS required</strong>, we've handled that for you!
              </p>
            </div>
          </div>

          <div className="text-center">
            <Btn>Start your free trial!</Btn>
          </div>
        </div>
      </section>

      {/* ── 10 DAY TRIAL BANNER ── */}
      <section className="py-20 px-6 text-center" style={{ background: '#f2f6fc' }}>
        <div className="max-w-2xl mx-auto">
          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{ background: '#f0e3e7', color: PRIMARY }}>
            Try before you buy!
          </span>
          <h1 className="text-4xl font-bold mb-5" style={{ color: DARK }}>10 day free trial</h1>
          <p className="text-2xl mb-3" style={{ color: '#69707a' }}>
            Try out SB Forms during our risk free, 10 day free trial period!
          </p>
          <p className="text-2xl mb-6" style={{ color: PRIMARY }}>
            No credit card required to get started!
          </p>
          <Btn>Start now for free!</Btn>
        </div>
      </section>

      {/* ── FREE TRIAL DETAILS ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-2xl mx-auto p-14">
          <h3 className="text-2xl font-medium mb-2" style={{ color: DARK }}>Start your 10 day free trial!</h3>
          <p className="text-lg leading-relaxed mb-5" style={{ color: '#69707a' }}>
            No credit card is required to start your trial. All you need to do is login or create an account on Start Bootstrap to get started! After the trial period ends, we have one, simple plan:
          </p>
          <ul className="space-y-2 mb-5">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-2 text-lg" style={{ color: '#69707a' }}>
                <FaCheckCircle className="shrink-0" style={{ color: SUCCESS }} />
                {f}
              </li>
            ))}
          </ul>
          <p className="text-lg leading-relaxed mb-8" style={{ color: '#69707a' }}>
            After signing up, you will be redirected to your account where you will{' '}
            <strong style={{ color: DARK }}>receive your access key </strong>
            and <strong style={{ color: DARK }}>setup instructions </strong>
            to get your form up and running before making a single payment!
          </p>
          <Btn className="w-full">Sign up for your free trial now!</Btn>
        </div>
      </section>

      {/* Angled divider into dark */}
      <div className="overflow-hidden leading-none" style={{ background: '#f2f6fc' }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="block w-full h-10" style={{ fill: DARK }}>
          <polygon points="0,100 100,0 100,100" />
        </svg>
      </div>

      {/* ── FAQ ── */}
      <section className="py-16 px-6" style={{ background: DARK }}>
        <div className="max-w-6xl py-16 px-6 mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">F.A.Q.</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="flex gap-4">
                <span className="relative inline-flex items-center justify-center w-8 h-8 shrink-0 mt-0.5">
                    {/* Le cercle de fond gris */}
                    <FaCircle className="absolute w-full h-full text-gray-400" />
                    
                    {/* Le point d'interrogation blanc superposé au centre */}
                    <FaQuestion className="absolute w-4 h-4 text-white font-bold" />
                </span>
                <div>
                  <h4 className="text-xl font-medium text-white mb-2">{q}</h4>
                  <p className="text-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Angled bottom out of dark into light */}
        <div className="mt-16 overflow-hidden leading-none -mx-6 -mb-16">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="block w-full h-10 fill-[#f2f6fc]">
            <polygon points="0,100 100,0 100,100" />
          </svg>
        </div>
      </section>

    </div>
  );
}