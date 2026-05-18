import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DynamicHero from '../components/DynamicHero';

const PRIMARY = '#dc392d';
const SUCCESS = '#00ac69';

const posts = [
  {
    id: 1, slug: 'introducing-start-bootstrap-forms',
    title: 'Introducing Start Bootstrap Forms',
    date: 'July 9, 2021',
    tags: ['news', 'forms'],
    img: 'https://assets.startbootstrap.com/img/sb-logo.svg',
    excerpt: "Some of our most frequently asked questions here at Start Bootstrap have been about contact forms. How do you make a form work so you can start receiving submissions to your email? Why doesn't my form work? Contact forms can be a tricky business,",
  },
  {
    id: 2, slug: 'bootstrap-themes-2021',
    title: 'Free Bootstrap Themes - 2021 Update',
    date: 'June 27, 2021',
    tags: ['news'],
    img: 'https://assets.startbootstrap.com/img/sb-logo.svg',
    excerpt: "In 2021, we saw a huge update to Bootstrap with the release of Bootstrap 5! This year, all of our Bootstrap themes and templates have received updates to support Bootstrap 5, and we have added some design updates and other features for some of our most popular",
  },
  {
    id: 3, slug: 'start-bootstrap-updates-to-bootstrap-5',
    title: 'Bootstrap 5 Templates and Themes Update for Start Bootstrap',
    date: 'May 21, 2021',
    tags: ['news'],
    img: 'https://assets.startbootstrap.com/img/sb-logo.svg',
    excerpt: "Now that Bootstrap 5 has been officially released, we have updated the templates and themes on Start Bootstrap to use the newest version of the framework!\n\nWith the move to Bootstrap 5, many of our templates and themes have received a bit of a design refresh as well, so make sure to explore the new additions to our Bootstrap",
  },
  {
    id: 4, slug: 'is-bootstrap-still-relevant',
    title: 'Is Bootstrap Relevant in 2021?',
    date: 'May 21, 2021',
    tags: ['news'],
    img: 'https://assets.startbootstrap.com/img/sb-logo.svg',
    excerpt: "Back in 2013 when Start Bootstrap was first founded, the responsive CSS framework battle was in full swing. Bootstrap was working towards their third iteration of the framework, and Foundation was soon to be left in the dust. By the end of 2013, with stable releases of Bootstrap 3 starting to roll out, it seemed that Bootstrap had won the war.",
  },
  {
    id: 5, slug: 'introducing-angular-bootstrap-themes',
    title: 'Introducing Angular Bootstrap Themes and Templates',
    date: 'April 9, 2020',
    tags: ['news', 'angular'],
    img: 'https://assets.startbootstrap.com/img/blog/posts/angular-intro/angular-icon.svg',
    excerpt: "While continuing providing the community with quality free Bootstrap themes and Bootstrap templates, we are now adapting some of our most popular themes to work with the Angular framework, combining the flexibility of Bootstrap with the functionality of Angular 9!",
  },
];

const guides = [
  {
    slug: 'bootstrap-form-setup-guide',
    tags: ['guide', 'forms'],
    title: 'Creating a Functional Bootstrap 5 Contact Form',
    desc: 'A step-by-step guide for creating working Bootstrap 5 contact forms with validation using the SB Forms service',
    date: 'July 19, 2021',
  },
  {
    slug: 'sb-forms-advanced',
    tags: ['guide', 'beginner'],
    title: 'SB Forms Setup with Custom HTML (Advanced)',
    desc: 'Advanced setup guide for using SB Forms with your own custom HTML',
    date: 'June 2, 2021',
  },
];

const TAG_COLORS = {
  news:     { bg: '#f0e3e7', text: PRIMARY },
  forms:    { bg: '#f0e3e7', text: PRIMARY },
  angular:  { bg: '#f0e3e7', text: PRIMARY },
  guide:    { bg: '#daefed', text: SUCCESS },
  forms2:   { bg: '#daefed', text: SUCCESS },
  beginner: { bg: '#daefed', text: SUCCESS },
};

const Tag = ({ label, green }) => {
  const bg  = green ? '#daefed' : '#f0e3e7';
  const clr = green ? SUCCESS   : PRIMARY;
  return (
    <span className="text-xs font-medium px-2 py-0.5 rounded capitalize me-1"
      style={{ background: bg, color: clr }}>
      {label}
    </span>
  );
};

import { FaArrowRightLong } from 'react-icons/fa6';
import { FaBook } from 'react-icons/fa';

const ArrowRight = () => <FaArrowRightLong className="inline ml-1 w-3.5 h-3.5" />;
const BooksIcon = () => <FaBook className="w-4 h-4 inline mr-1" />;

export default function Blog() {
  const [page, setPage] = useState(1);
  const totalPages = 6;

  return (
    <div className="bg-white min-h-screen">

      <DynamicHero
        title="Blog"
        description="News and updates related to Start Bootstrap and articles showcasing content and ideas related to the Bootstrap framework"
        bgColor="bg-[#dc392d]"
        bgColor1="bg-[#f2f6fc]"
        textColor="text-white"
        subTextColor="text-white/80"
      />

      {/* Main */}
      <main className="py-6" style={{ background: '#f2f6fc' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* LEFT — Blog cards, pulled up to overlap hero */}
            <div className="lg:col-span-2 -mt-20 relative z-10">
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-sm shadow-sm mb-5 p-8">
                  <div className="flex items-center gap-6">
                    {/* Image */}
                    <div className="shrink-0 hidden lg:block">
                      <img src={post.img} alt={post.title}
                        className="w-20 h-20 object-contain"
                        onError={e => e.currentTarget.style.display = 'none'} />
                    </div>
                    {/* Content */}
                    <div className="flex-1">
                      <h2 className="text-2xl font-normal mb-0.5">
                        <a href={`/blog/${post.slug}`} className="hover:underline" style={{ color: PRIMARY }}>
                          {post.title}
                        </a>
                      </h2>
                      <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.map(t => <Tag key={t} label={t} />)}
                      </div>
                      {post.excerpt.split('\n\n').map((p, i) => (
                        <p key={i} className="text-md text-gray-600 leading-relaxed mb-2">{p}</p>
                      ))}
                      <a href={`/blog/${post.slug}`}
                        className="inline-block mt-2 text-white text-sm font-medium px-4 py-2 rounded transition-opacity hover:opacity-90"
                        style={{ background: PRIMARY }}>
                        Read more<ArrowRight />
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* Pagination */}
              <nav className="flex justify-center mb-10">
                <ul className="flex items-center gap-1">
                  <li>
                    <button disabled={page === 1} onClick={() => setPage(p => p-1)}
                      className="px-3 py-1.5 text-sm rounded border border-gray-300 text-gray-400 disabled:opacity-50">«</button>
                  </li>
                  {Array.from({length: totalPages}, (_, i) => i + 1).map(p => (
                    <li key={p}>
                      <button onClick={() => setPage(p)}
                        className={`px-3 py-1.5 text-sm rounded border transition-colors ${
                          page === p
                            ? 'text-white border-transparent'
                            : 'text-gray-600 border-gray-300 hover:bg-gray-100'
                        }`}
                        style={page === p ? { background: PRIMARY, borderColor: PRIMARY } : {}}>
                        {p}
                      </button>
                    </li>
                  ))}
                  <li>
                    <button disabled={page === totalPages} onClick={() => setPage(p => p+1)}
                      className="px-3 py-1.5 text-sm rounded border border-gray-300 text-gray-600 disabled:opacity-50">»</button>
                  </li>
                </ul>
              </nav>
            </div>

            {/* RIGHT — Sticky sidebar */}
            <aside className="lg:sticky lg:top-29 lg:self-start -mt-5">
              <div className="bg-white rounded-sm shadow-sm overflow-hidden">
                {/* Green header */}
                <div className="px-4 py-5" style={{ background: SUCCESS }}>
                  <p className="text-white text-sm font-medium">
                    <BooksIcon /> Latest Guides
                  </p>
                </div>

                {/* Guide items */}
                <div className="divide-y divide-gray-100 ">
                  {guides.map(g => (
                    <a key={g.slug} href={`/guides/${g.slug}`}
                      className="block px-4 py-6 hover:bg-gray-100 transition-colors border-b-slate-200">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {g.tags.map(t => <Tag key={t} label={t} green />)}
                      </div>
                      <p className="text-sm font-semibold text-gray-800 leading-snug mb-1">{g.title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed mb-1">{g.desc}</p>
                      <p className="text-xs text-gray-400">{g.date}</p>
                    </a>
                  ))}
                </div>

                {/* Footer */}
                <div className="px-4 py-6 border-t border-slate-200">
                  <a href="/guides"
                    className="block w-full text-center text-sm font-medium py-3 rounded transition-colors"
                    style={{ background: '#daefed', color: SUCCESS }}>
                    View All Guides
                  </a>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </main>

    </div>
  );
}