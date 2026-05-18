import React from 'react';

const ThemesHero = () => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bootstrap Templates & Themes
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl">
          Free Bootstrap themes that are ready to customize and publish. All of our themes are built with Bootstrap 5, MIT licensed, and updated regularly!
        </p>
      </div>
      <div className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-lg hero-image-wrapper h-64">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
                      alt="Hero"
                      className="w-full h-full object-cover"
                    />
                  </div>
        </div>
    </section>
  );
};

export default ThemesHero;
