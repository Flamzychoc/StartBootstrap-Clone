import React, { useState, useEffect, useRef } from 'react';
import {  Star } from 'lucide-react';
import Badge from '../../components/ui/Badge';
import ThemesHero from '../../components/DynamicHero';
import { templates } from '../../assets/templateData';
import { FaVuejs, FaBootstrap , FaAngular  } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";

const ProThemes = () => {
  const [activeTab, setActiveTab] = useState('HTML');
  const isManualScrolling = useRef(false);

  const tabs = [
    { 
      id: 'HTML', 
      label: 'Bootstrap Themes', 
      icon: FaBootstrap , 
      title: 'Premium Bootstrap HTML Themes', 
      desc: 'Fully styled, easy to use, and ready to integrate into any project',
      individualText: "Our Bootstrap HTML themes come equipped with the HTML and CSS files you need to get your project started. Our development approach for these HTML based themes prioritizes HTML and CSS over JS to make them more approachable to developers of all levels and easier to integrate with any framework you choose to build out your project.",
      filterKey: 'HTML' 
    },
    { 
      id: 'Angular', 
      label: 'Angular Templates', 
      icon: FaAngular, 
      title: 'Premium Angular Templates', 
      desc: 'Save months of development time with deployment-ready Angular templates',
      individualText: "Our premium Angular themes are built with Angular 9+, and include lightning fast, intricate routing with tiny payloads and lazy loaded modules. We don't stop there. When purchasing an Angular theme from Start Bootstrap, we also include a full suite of custom page examples and components, detailed documentation, and a full suite of functional tests and unit tests with 100% code coverage.",
      filterKey: 'Angular'
    },
    { 
      id: 'Vue', 
      label: 'Vue.js Templates', 
      icon: FaVuejs, 
      title: 'Premium Vue.js Templates', 
      desc: 'Bootstrap based templates built with the progressive JavaScript framework',
      individualText: "Approachable and versatile, our Vue.js based templates are a flexible starting point for creating progressive user interfaces and web applications.",
      filterKey: 'Vue'
    },
    { 
      id: 'Bundle', 
      label: 'Product Bundles', 
      icon: AiFillProduct, 
      hasSale: true, 
      title: 'Premium Bundles', 
      desc: 'Bundle and save when you purchase our most popular products!',
      filterKey: 'Bundle'
    },
  ];

  const htmlRef = useRef(null);
  const angularRef = useRef(null);
  const vueRef = useRef(null);
  const bundleRef = useRef(null);

  const sectionRefs = {
    HTML: htmlRef,
    Angular: angularRef,
    Vue: vueRef,
    Bundle: bundleRef,
  };

  const scrollToSection = (id) => {
    isManualScrolling.current = true;
    setActiveTab(id);
    sectionRefs[id].current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => { isManualScrolling.current = false; }, 800);
  };

  useEffect(() => {
    const observerOptions = { root: null, rootMargin: '-20% 0px -60% 0px', threshold: 0 };
    const observerCallback = (entries) => {
      if (isManualScrolling.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveTab(entry.target.id);
      });
    };
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin: 1.5rem 0; }`}</style>
      
      <ThemesHero 
        title="Premium Bootstrap Themes"
        description="At Start Bootstrap, all of our pro products are built in-house by developers with years of experience."
        bgColor="bg-slate-100" textColor="text-slate-800" subTextColor="text-slate-500"
      />

      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-12">
        
        <div className="w-full md:w-64">
          <div className="sticky top-24 flex flex-col gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`flex items-center justify-between px-4 text-gray-800 py-3 rounded-lg transition-all ${
                  activeTab === tab.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon size={18} className={
                    `${tab.id === 'HTML' ? 'text-purple-900' : ''}
                     ${tab.id === 'Angular' ? 'text-red-600' : ''}
                     ${tab.id === 'Vue' ? 'text-emerald-500' : ''}
                     ${tab.id === 'Bundle' ? 'text-blue-500' : ''}`}/>
                  <span className=" text-sm">{tab.label}</span>
                </div>
                {tab.hasSale && <Badge className="bg-blue-50 text-emerald-500 p-2">Sale!</Badge>}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-12">
          {tabs.map((tab) => (
            <div key={tab.id} id={tab.id} ref={sectionRefs[tab.id]} className="min-h-[50vh] scroll-mt-24">
              <h2 className="text-3xl font-medium text-gray-900 mb-2">{tab.title}</h2>
              <p className="text-gray-400 text-lg">{tab.desc}</p>
              <div className="full-divider" />
              
              <p className="text-gray-600 leading-relaxed mb-10">
                {tab.individualText}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {templates
                  .filter(t => t.technologies.includes(tab.filterKey) && t.isPro)
                  .map((product) => (
                    <div key={product.id} className="bg-transparent">
                      <div className="rounded-xl  bg-transparent">
                        <img src={product.image} alt={product.title} className=" cursor-pointer shadow-lg w-full h-auto rounded-lg mb-4 transition-transform duration-300 hover:-translate-y-1" />
                        <div className="px-2 pb-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h6 className=" text-gray-900 font-semibold">{product.title}</h6>
                              <p className="text-sm text-gray-500">{product.description}</p>
                            </div>
                            <div className="text-right">
                              <span className="bg-blue-200 rounded-md px-2 py-1 text-[#0d6efd] font-medium leading-none text-sm">${product.price}</span>
                              <div className="flex gap-0.5 mt-1 text-orange-400">
                                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProThemes;