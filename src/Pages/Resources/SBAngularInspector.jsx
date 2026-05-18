import React from 'react';
import DynamicHero from '../../components/DynamicHero';
import angularIcon from '../../assets/images/sb-angular-inspector-icon.svg'
import chromeIcon from '../../assets/images/chrome-web-store-badge.svg'

const SBAngularInspector = () => {
  return (
    <div className="bg-white min-h-screen">

      <DynamicHero
        title="SB Angular Inspector"
        description="An Angular Inspector for Angular 9+ (Ivy) which extends Chrome's developer tools for Angular 9+ web applications"
        bgColor="bg-[#e1eef7]/50"
        textColor="text-gray-900"
        subTextColor="text-gray-600"
      />
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-16 items-center">

          {/* Left */}
          <div className='col-span-2'>
            <p className="text-gray-500 text-lg font-normal mb-4">
              Streamline your Angular workflow by using SB Angular Inspector, a Chrome browser
              extension which adds an Angular State Inspector to your Chrome developer tools. SB
              Angular Inspector is <strong className="text-gray-900 font-bold">compatible with Angular 9+</strong> (Ivy) based web applications.
            </p>

              <img
                src={chromeIcon}
                alt="Chrome"
                className="w-73 h-25"
              />
          </div>

          <div className="flex justify-center lg:justify-end max-md:hidden">
            <div
              className="w-84 h-84 flex items-center justify-center"
            >
              <img
                src={angularIcon}
                alt="Angular"
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default SBAngularInspector;