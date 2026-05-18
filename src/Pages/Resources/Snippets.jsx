import React from 'react';
import DynamicHero from '../../components/DynamicHero';

const snippets = [
  {
    id: 1,
    title: "Contact Form Split Image Layout",
    desc: "A Creative Contact Form Layout with Images",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/contact-form-split-image.jpg",
    href: "/snippets/bootstrap-contact-form-example"
  },
  {
    id: 2,
    title: "Bootstrap Contact Form with Validation",
    desc: "A Simple Bootstrap Contact Form with Floating Labels",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/contact-form-basic.jpg",
    href: "/snippets/bootstrap-5-contact-form"
  },
  {
    id: 3,
    title: "Dropdown Menu Animation for Bootstrap Navbar",
    desc: "CSS Only Animation for Bootstrap Navbar Dropdowns",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/animated-navbar-dropdowns.jpg",
    href: "/snippets/animated-navbar-dropdown"
  },
  {
    id: 4,
    title: "Flexbox Sticky Footer",
    desc: "A Sticky Footer Layout using Bootstrap Flex Utility Classes",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/sticky-footer-flexbox.jpg",
    href: "/snippets/sticky-footer-flexbox"
  },
  {
    id: 5,
    title: "Bootstrap Video Background Header",
    desc: "A Video Background Header Snippet using HTML5 Video",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/video-header.jpg",
    href: "/snippets/video-header"
  },
  {
    id: 6,
    title: "Modern Sign In Page with Split Screen Format",
    desc: "Modern Sign In Page with Split Screen Image",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/sign-in-split.jpg",
    href: "/snippets/sign-in-split"
  },
  {
    id: 7,
    title: "Bootstrap Login Form with Floating Labels",
    desc: "Login Form with Floating Form Labels and Social Login Buttons",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/login.jpg",
    href: "/snippets/login"
  },
  {
    id: 8,
    title: "Bootstrap Navbar with Logo Image",
    desc: "Bootstrap Navbar Example with Logo Image",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/navbar-logo.jpg",
    href: "/snippets/navbar-logo"
  },
  {
    id: 9,
    title: "Bootstrap Full Page Image Slider Header",
    desc: "Bootstrap Full Page Height Image Slider Header",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/full-slider.jpg",
    href: "/snippets/full-slider"
  },
  {
    id: 10,
    title: "Bootstrap Responsive Pricing Table Snippet",
    desc: "Pricing Table with Custom Hover Effects and Buttons",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/pricing-table.jpg",
    href: "/snippets/pricing-table"
  },
  {
    id: 11,
    title: "Bootstrap Image Gallery with Thumbnails",
    desc: "A Basic Gallery Layout with Image Thumbnails",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/thumbnail-gallery.jpg",
    href: "/snippets/thumbnail-gallery"
  },
  {
    id: 12,
    title: "Bootstrap Registration Page with Floating Labels",
    desc: "Registration Page with Floating Form Labels and Splash Image",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/registration-page.jpg",
    href: "/snippets/registration-page"
  },
  {
    id: 13,
    title: "Bootstrap Half Page Image Slider Header",
    desc: "Bootstrap Half Page Height Image Slider Header",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/half-slider.jpg",
    href: "/snippets/half-slider"
  },
  {
    id: 14,
    title: "Bootstrap About and Team Section",
    desc: "About and Team Member Example Section Layout",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/about-team.jpg",
    href: "/snippets/about-team"
  },
  {
    id: 15,
    title: "Bootstrap Full Page Image Header",
    desc: "Full Page Image Header with Vertically Centered Content",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/full-image-header.jpg",
    href: "/snippets/full-image-header"
  },
  {
    id: 16,
    title: "Bootstrap Portfolio Item Details Page",
    desc: "Portfolio Item Details Layout Example",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/portfolio-item.jpg",
    href: "/snippets/portfolio-item"
  },
  {
    id: 17,
    title: "Full Page Image HTML Background for Bootstrap",
    desc: "Fixed on Scroll Full Page Image Background",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/full-image-background.jpg",
    href: "/snippets/full-image-background"
  },
  {
    id: 18,
    title: "Bootstrap One Column Portfolio Layout",
    desc: "One Column Portfolio Layout Example",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/portfolio-one-column.jpg",
    href: "/snippets/portfolio-one-column"
  },
  {
    id: 19,
    title: "Bootstrap Two Column Portfolio Layout",
    desc: "Two Column Portfolio Layout Example",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/portfolio-two-column.jpg",
    href: "/snippets/portfolio-two-column"
  },
  {
    id: 20,
    title: "Bootstrap Three Column Portfolio Layout",
    desc: "Three Column Portfolio Layout Example",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/portfolio-three-column.jpg",
    href: "/snippets/portfolio-three-column"
  },
  {
    id: 21,
    title: "Bootstrap Four Column Portfolio Layout",
    desc: "Four Column Portfolio Layout Example",
    img: "https://assets.startbootstrap.com/img/screenshots/snippets/portfolio-four-column.jpg",
    href: "/snippets/portfolio-four-column"
  }
];

const SnippetCard = ({ title, desc, img }) => (
  <div className="group">
    <div className="overflow-hidden rounded-sm mb-3 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_0_rgba(0,0,0,0.35)] shadow-[0_0_25px_0_rgba(0,0,0,0.20)]">
      <img
        src={img}
        alt={title}
        className="w-full h-62 object-cover"
      />
    </div>
    <h3 className="text-sm font-semibold text-gray-800 mb-1 ">
      {title}
    </h3>
    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const Snippets = () => {
  return (
    <div className="bg-white min-h-screen">

      <DynamicHero
        title="Bootstrap Snippets"
        description="A curated library of Bootstrap code snippets created by Start Bootstrap, perfect for dropping into any Bootstrap based project or theme!"
        bgColor="bg-[#f4a124]"
        textColor="text-white"
        subTextColor="text-white/50"
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {snippets.map((s) => (
            <SnippetCard key={s.id} {...s} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Snippets;