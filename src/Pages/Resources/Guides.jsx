import React from 'react';
import { Link } from "react-router-dom";
import { FaNewspaper } from "react-icons/fa6";
import DynamicHero from '../../components/DynamicHero';

const guides = [
  {
    id: 1,
    title: "Creating a Functional Bootstrap 5 Contact Form",
    date: "July 19, 2021",
    tags: ["Guide", "Forms"],
    desc: "In this guide we will be creating a custom HTML contact form using Bootstrap 5 and adding functionality to the form using our form service, SB Forms.",
    link: "/guides/bootstrap-form-setup-guide",
  },
  {
    id: 2,
    title: "SB Forms Setup with Custom HTML (Advanced)",
    date: "June 2, 2021",
    tags: ["Guide", "Beginner"],
    desc: "SB Forms also works when using your own custom HTML. There are a few things you will need to include when setting up your form. Follow this guide step by step to create a demo form that you can then customize!\n\nIf you are using one of Start Bootstrap's pre-built themes or templates, visit the",
    link: "/guides/sb-forms-custom-html",
  },
  {
    id: 3,
    title: "SB Forms Setup with Start Bootstrap Templates and Themes",
    date: "June 2, 2021",
    tags: ["Guide", "Forms"],
    desc: "This guide covers how to setup our SB Forms contact form solution when using a template or theme created by Start Bootstrap.\n\nAll of our templates and themes that include forms are already setup to use the data attributes specific to our form service, so setup is a lot easier! Just follow these",
    link: "/guides/sb-forms-templates",
  },
  {
    id: 4,
    title: "How to Create and Launch a Website from Start to Finish",
    date: "August 20, 2019",
    tags: ["Guide", "Beginner"],
    desc: "GitHub Pages is a great way to get a simple, static website published online - especially when you use a predesigned theme from Start Bootstrap!",
    link: "/guides/github-pages",
  },
];

const latestNews = [
  {
    id: 1,
    tags: ["News", "Forms"],
    title: "Introducing Start Bootstrap Forms",
    date: "July 9, 2021",
    link: "/blog/introducing-start-bootstrap-forms",
  },
  {
    id: 2,
    tags: ["News"],
    title: "Free Bootstrap Themes - 2021 Update",
    desc: "A review of our free Bootstrap templates and themes on Start Bootstrap for 2021.",
    date: "June 27, 2021",
    link: "/blog/free-bootstrap-themes-2021",
  },
];

const GUIDE_TAG_COLORS = {
  Guide:    { bg: '#e8f5e9', text: '#66bd7a' },
  Forms:    { bg: '#e8f5e9', text: '#66bd7a' },
  Beginner: { bg: '#e8f5e9', text: '#66bd7a' },
  News:     { bg: '#fce4ec', text: '#fa6e6e' },
};

const NEWS_TAG_COLORS = {
  News:  { bg: '#fce4ec', text: '#fa6e6e' },
  Forms: { bg: '#fce4ec', text: '#fa6e6e' },
};

const Tag = ({ label, variant = 'guide' }) => {
  const colorMap = variant === 'news' ? NEWS_TAG_COLORS : GUIDE_TAG_COLORS;
  const colors = colorMap[label] || { bg: '#f0f0f0', text: '#555' };

  return (
    <p
      className={`text-[11px] font-medium px-2 py-0.5 rounded ${
        variant !== 'news' ? 'hover:underline' : ''
      }`}
      style={{ background: colors.bg, color: colors.text }}
    >
      {label}
    </p>
  );
};

const GuideCard = ({ title, date, tags, desc, link }) => (
  <div className="bg-white rounded-sm shadow-sm border border-gray-100 px-10 py-7 mb-5">
    <div className='pl-10'>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <h2 className="text-2xl text-[#28a745] hover:underline cursor-pointer leading-snug">
          {title}
        </h2>
      </a>
      <p className="text-sm text-gray-400 mb-1">{date}</p>
      <div className="flex gap-2 flex-wrap mb-4">
        {tags.map(t => <Tag key={t} label={t} />)}
      </div>
      {desc.split('\n\n').map((para, i) => (
        <p key={i} className="text-[17px] text-slate-500 mb-2">{para}</p>
      ))}
      <a href={link} rel="noopener noreferrer">
        <button className="mt-3 bg-[#50a667] hover:bg-[#218838] text-white text-lg px-4 py-2 rounded transition-colors cursor-pointer">
          Read more →  
        </button>
      </a>
    </div>
  </div>
);

const NewsItem = ({ n }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      className="px-5 py-4 cursor-pointer"
      style={{ backgroundColor: hovered ? '#f8f9fa' : 'white' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex gap-1.5 flex-wrap mb-1.5">
        {n.tags.map(t => <Tag key={t} label={t} variant="news" />)}
      </div>
      <a href={n.link} rel="noopener noreferrer">
        <p
          className="text-sm font-semibold cursor-pointer leading-snug mb-1 transition-colors"
          style={{ color: hovered ? '#1f2937' : '#1f2937' }}
        >
          {n.title}
        </p>
      </a>
      {n.desc && (
        <p className="text-xs text-gray-500 leading-relaxed mb-1">{n.desc}</p>
      )}
      <p className="text-xs text-gray-400">{n.date}</p>
    </div>
  );
};

const Guides = () => {
  return (
    <div className="bg-[#e1eef7]/50 min-h-screen">

      <DynamicHero
        title="Bootstrap Guides"
        description="These Bootstrap guides and Bootstrap tutorials can help learn more about using Bootstrap and other tools to create better web based projects!"
        bgColor="bg-[#50a667]"
        bgColor1="bg-[#e1eef]/50"
        textColor="text-white"
        subTextColor="text-white/90"
      />

      <div className="max-w-6xl mx-auto px-6 py-12 -mt-30 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          <div className="lg:col-span-2">
            {guides.map(g => <GuideCard key={g.id} {...g} />)}
          </div>

          <aside className="">
            <div className="bg-white rounded-md mt-15 shadow-sm border border-gray-100 overflow-hidden">
              
              <div className="bg-[#dc3545] px-5 py-5 flex items-center gap-2">
                <span className="text-white text-sm"><FaNewspaper/></span>
                <h3 className="text-white text-sm font-bold">Latest News</h3>
              </div>

              <div className="divide-y divide-gray-100">
                {latestNews.map(n => <NewsItem key={n.id} n={n} />)}
              </div>

              <div className="px-5 py-5 border-t border-gray-100">
                <button className="w-full text-center text-sm text-[#fa6e6e] cursor-pointer font-medium bg-red-100 rounded-md p-3">
                  View All News
                </button>
              </div>
            </div>
          </aside>
          <div className='mt-15.5'></div>

        </div>
      </div>
    </div>
  );
};

export default Guides;