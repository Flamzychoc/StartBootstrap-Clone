import React from "react";
import contentPana from '../assets/images/content-pana.svg'
import { Link } from "react-router-dom";

export default function Hero() {

   const scrollToContent = () => {
    const section = document.getElementById('templates-grid');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="relative bg-white overflow-hidden">
      
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-[#e1eef7]/50"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",
          }}
        />
      </div>

      {/* CONTAINER */}
      <div className="relative max-w-300 mx-auto px-6 pt-18 pb-20">
        
        <div className="grid lg:grid-cols-2 gap-2 items-center">
          
          {/* LEFT */}
          <div className="max-w-150 pl-2">
            <h1 className="text-[42px] leading-[1.2] font-semibold text-gray-800">
              Bootstrap themes, templates, and UI tools to help you{" "}
              <span className="text-red-700">
                start your next project!
              </span>
            </h1>

            <p className="mt-5 text-gray-600 text-[18px] leading-[1.7]">
              Start Bootstrap creates free, open source, MIT license, Bootstrap{" "}
              <Link to="/themes" className="text-gray-900 font-medium hover:underline">themes</Link>,{" "}
              <Link to='/templates' className="text-gray-900 font-medium hover:underline">templates</Link>,{" "}
              and{" "}
              <Link to='/snippets' className="text-gray-900 font-medium hover:underline">code snippets</Link>{" "}
              for you to use on any project,{" "}
              <Link to='/guides' className="text-gray-900 font-medium hover:underline">guides</Link>{" "}
              to help you learn more about designing and developing with the
              Bootstrap framework, and{" "}
              <Link to='/shop' className="text-gray-900 font-medium hover:underline">
                premium Bootstrap UI products
              </Link>.
            </p>

            <button
             onClick={scrollToContent}
             className="mt-8 bg-[#dc392d] hover:bg-[#bb3026] shadow-[0_3px_5px_rgba(0,0,0,0.110)] active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)] text-white px-9 py-4 rounded-md font-medium">
              Browse Templates & Themes
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex justify-end pb-8">
            <img
              src={contentPana}
              alt=""
              className="w-120 -mb-24"
            />
          </div>

        </div>
      </div>
    </section>
  );
}