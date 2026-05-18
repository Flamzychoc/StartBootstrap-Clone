import React, { useState } from 'react';
import DynamicHero from '../../components/DynamicHero';

const PRIMARY = '#dc392d';
const DARK = '#212832';

const RESOURCES = [
  {
    id: 'official-bootstrap-resources',
    title: 'Official Bootstrap Resources',
    desc: 'Projects created and maintained by the Bootstrap creators.',
    subsections: [
      {
        id: 'official',
        items: [
          { name: 'Bootstrap', url: 'https://getbootstrap.com/', desc: 'The most popular front-end framework for developing responsive, mobile first projects on the web.' },
          { name: 'Bootstrap Blog', url: 'http://blog.getbootstrap.com/', desc: 'The official bootstrap blog. Announcements, discussions, and more for Bootstrap.' },
          { name: 'Bootstrap Expo', url: 'http://expo.getbootstrap.com/', desc: 'Beautiful and inspiring uses of Bootstrap, curated by @mdo.' },
          { name: 'Bootlint', url: 'https://github.com/twbs/bootlint', desc: 'An HTML linter for Bootstrap projects.' },
        ],
      },
    ],
  },
  {
    id: 'bootstrap-templates-themes',
    title: 'Bootstrap Templates & Themes',
    subsections: [
      {
        id: 'premium-marketplaces',
        title: 'Premium Marketplaces',
        desc: 'Purchase Bootstrap themes, or sell your own custom designed Bootstrap themes on these third-party marketplace websites!',
        items: [
          { name: 'Bootstrap Themes', url: 'https://themes.getbootstrap.com/', desc: 'Bootstrap Themes sells themes built by or reviewed by Bootstrap\'s creators.' },
          { name: 'WrapBootstrap', url: 'https://wrapbootstrap.com/', desc: 'One of the first third-party marketplaces dedicated to selling premium Bootstrap templates and themes.' },
          { name: 'BootstrapBay', url: 'https://bootstrapbay.com/', desc: 'A third-party marketplace for Bootstrap themes & templates, operating since 2014.' },
          { name: 'ThemeForest', url: 'https://themeforest.net/', desc: 'A very popular marketplace for website themes with thousands of Bootstrap based products.' },
          { name: 'Creative Market', url: 'https://creativemarket.com/', desc: 'A third-party vendor marketplace that offers a variety of general design assets including Bootstrap themes.' },
        ],
      },
      {
        id: 'premium-vendors',
        title: 'Premium Vendors',
        desc: 'Premium vendors only sell their own in-house created content, as opposed to marketplace websites.',
        items: [
          { name: 'Creative Tim', url: 'https://www.creative-tim.com/', desc: 'A selection of premium Bootstrap themes, templates, UI kits and more.' },
          { name: 'Designmodo', url: 'https://designmodo.com/', desc: 'Designmodo\'s Startup Framework is a Bootstrap based website generator.' },
          { name: 'Themefisher', url: 'https://themefisher.com/', desc: 'A selection of Bootstrap based themes built by the design team at Themefisher.' },
        ],
      },
      {
        id: 'free-templates-themes',
        title: 'Free Templates & Themes',
        desc: 'Download free Bootstrap templates and themes on the following websites.',
        items: [
          { name: 'Start Bootstrap', url: 'https://startbootstrap.com/', desc: 'Start Bootstrap creates free, open source, MIT license, Bootstrap themes, templates, and code snippets.' },
          { name: 'Bootswatch', url: 'http://bootswatch.com/', desc: 'A collection of easy to use, open source swatches for Bootstrap.' },
        ],
      },
      {
        id: 'bootstrap-showcases',
        title: 'Bootstrap Showcases',
        desc: 'Get inspired for your next Bootstrap project by browsing examples of websites built with Bootstrap!',
        items: [
          { name: 'Built With Bootstrap', url: 'http://builtwithbootstrap.com/', desc: 'A showcase of sites and apps built with Bootstrap.' },
        ],
      },
    ],
  },
  {
    id: 'bootstrap-integrations',
    title: 'Bootstrap Integrations',
    subsections: [
      {
        id: 'javascript',
        title: 'Javascript',
        desc: 'Bootstrap components rewritten to integrate with the most popular development javascript frameworks.',
        items: [
          { name: 'ng-bootstrap', url: 'https://ng-bootstrap.github.io', desc: 'Bootstrap 4 components, powered by Angular.', badges: ['Bootstrap 4'] },
          { name: 'reactstrap', url: 'https://reactstrap.github.io/', desc: 'Easy to use React Bootstrap 4 components.', badges: ['Bootstrap 4'] },
          { name: 'Bootstrap Vue', url: 'https://bootstrap-vue.js.org/', desc: 'Bootstrap 4 Components For Vue.js.', badges: ['Bootstrap 4'] },
          { name: 'UI Bootstrap', url: 'https://angular-ui.github.io/bootstrap/', desc: 'Bootstrap components written in pure AngularJS.', badges: ['Bootstrap 3'] },
          { name: 'ngx-bootstrap', url: 'http://valor-software.com/ngx-bootstrap/', desc: 'Native Angular widgets for Bootstrap 3 and Bootstrap 4.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'Ember Bootstrap', url: 'http://www.ember-bootstrap.com/', desc: 'An ember-cli addon for using Bootstrap in Ember.js applications.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'wordpress',
        title: 'Wordpress',
        desc: 'Bootstrap components rewritten to integrate with wordpress.',
        items: [
          { name: 'Sage', url: 'https://roots.io/sage/', desc: 'The best WordPress starter theme with a modern front-end development workflow.', badges: ['Bootstrap 4'] },
          { name: 'Bootplate', url: 'http://bootplate.jdmdigital.co/', desc: 'Wicked-fast, mobile-first Bootstrap 4 theme framework for WordPress.', badges: ['Bootstrap 4'] },
          { name: 'Understrap', url: 'http://understrap.com/', desc: 'Combines Underscores and Bootstrap 4 for WordPress theme development.', badges: ['Bootstrap 4'] },
        ],
      },
    ],
  },
  {
    id: 'bootstrap-development-tools',
    title: 'Bootstrap Development Tools',
    subsections: [
      {
        id: 'visual-builders',
        title: 'Visual Builders',
        desc: 'Visual builder applications for creating custom versions of Bootstrap and Bootstrap components.',
        items: [
          { name: 'Bootply', url: 'http://www.bootply.com/', desc: 'A Bootstrap code editor and builder.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'BuildBootstrap', url: 'http://buildbootstrap.com/', desc: 'A free online tool for creating responsive layouts with Bootstrap.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'Pingendo', url: 'http://pingendo.com/', desc: 'A first class Bootstrap 4 builder for developers and designers.', badges: ['Bootstrap 4'] },
          { name: 'Bootstrap Studio', url: 'https://bootstrapstudio.io/', desc: 'A powerful desktop app for creating responsive websites.', badges: ['Bootstrap 4'] },
          { name: 'Form Builder', url: 'https://bootsnipp.com/forms', desc: 'A drag-and-drop Bootstrap form builder by Bootsnipp.', badges: ['Bootstrap 2', 'Bootstrap 3'] },
          { name: 'Jetstrap', url: 'https://jetstrap.com/', desc: 'The premier interface-building tool for Bootstrap 3.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'other-tools',
        title: 'Other Tools',
        desc: 'Helpful tools for developers to use while creating with Bootstrap.',
        items: [
          { name: 'Bootstrap CDN', url: 'http://www.bootstrapcdn.com/', desc: 'The recommended CDN for Bootstrap, Font Awesome, and Bootswatch.', badges: ['Bootstrap 2', 'Bootstrap 3', 'Bootstrap 4'] },
          { name: 'Bootstrap Loader', url: 'https://github.com/shakacode/bootstrap-loader', desc: 'Load Bootstrap styles and scripts in your Webpack bundle.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'Bootstrap 4 CheatSheet', url: 'https://www.creative-tim.com/bootstrap-cheat-sheet/', desc: 'A cheat sheet for Bootstrap 4 components.', badges: ['Bootstrap 4'] },
          { name: 'Bootsnipp', url: 'http://bootsnipp.com', desc: 'Design elements, playground, and code snippets for Bootstrap.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'CodexUI', url: 'https://codexui.com/', desc: 'Vanilla Bootstrap 4 components that require no extra CSS or Javascript.', badges: ['Bootstrap 4'] },
        ],
      },
    ],
  },
  {
    id: 'bootstrap-plugins',
    title: 'Bootstrap Plugins',
    subsections: [
      {
        id: 'form-plugins',
        title: 'Form Plugins',
        items: [
          { name: 'Bootstrap Datepicker', url: 'https://uxsolutions.github.io/bootstrap-datepicker/', desc: 'A datepicker for Bootstrap.', badges: ['Bootstrap 2', 'Bootstrap 3'] },
          { name: 'Bootstrap Colorpicker', url: 'https://farbelous.github.io/bootstrap-colorpicker/', desc: 'Simple and customizable colorpicker component for Bootstrap.', badges: ['Bootstrap 3'] },
          { name: 'jQuery File Upload', url: 'https://blueimp.github.io/jQuery-File-Upload/', desc: 'File upload widget with multiple file selection, drag & drop support, progress bars and more.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Select', url: 'http://silviomoreto.github.io/bootstrap-select/', desc: 'A jQuery plugin that utilizes Bootstrap\'s dropdown.js to style standard select elements.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Date Range Picker', url: 'http://www.daterangepicker.com/', desc: 'Date range picker component for Bootstrap.', badges: ['Bootstrap 3'] },
          { name: 'FormValidation', url: 'http://formvalidation.io/', desc: 'Plugin to validate Bootstrap forms.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'Bootstrap Toggle', url: 'http://www.bootstraptoggle.com/', desc: 'Highly flexible Bootstrap plugin that converts checkboxes into toggles.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Multiselect', url: 'http://davidstutz.github.io/bootstrap-multiselect/', desc: 'A jQuery multiselect plugin based on Bootstrap.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'table-plugins',
        title: 'Table Plugins',
        items: [
          { name: 'Bootstrap Table', url: 'http://bootstrap-table.wenzhixin.net.cn/', desc: 'An extended Bootstrap table with radio, checkbox, sort, pagination, and other added features.', badges: ['Bootstrap 2', 'Bootstrap 3'] },
          { name: 'DataTables for Bootstrap', url: 'https://datatables.net/', desc: 'A extension of the DataTables jQuery plugin that integrates seamlessly with Bootstrap.', badges: ['Bootstrap 3', 'Bootstrap 4'] },
          { name: 'WATable', url: 'http://wootapa-watable.appspot.com/', desc: 'Filter, format, paginate and sort your data with ease and lightning speed.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'menu-navigation-plugins',
        title: 'Menu & Navigation Plugins',
        items: [
          { name: 'Bootstrap Navbar Dropdowns', url: 'http://fontenele.github.io/bootstrap-navbar-dropdowns/', desc: 'Bootstrap 4 Navbar with multiple dropdowns.', badges: ['Bootstrap 4'] },
          { name: 'Bootstrap Tree View', url: 'http://jonmiles.github.io/bootstrap-treeview/', desc: 'Tree View for Bootstrap.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Context Menu', url: 'https://dgoguerra.github.io/bootstrap-menu/', desc: 'A context menu plugin using Bootstrap\'s dropdown component.', badges: ['Bootstrap 3'] },
          { name: 'Bootpag', url: 'http://botmonster.com/jquery-bootpag/', desc: 'A dynamic pagination jQuery plugin that works well with Bootstrap.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'notification-plugins',
        title: 'Notification Plugins',
        items: [
          { name: 'Bootstrap Tour', url: 'http://bootstraptour.com/', desc: 'The easiest way to show people how to use your website.', badges: ['Bootstrap 3'] },
          { name: 'PNotify', url: 'http://sciactive.github.io/pnotify/', desc: 'Beautiful JavaScript notifications.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Notify', url: 'http://bootstrap-notify.remabledesigns.com/', desc: 'Turn standard Bootstrap alerts into "growl" like notifications.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Growl', url: 'https://github.com/ifightcrime/bootstrap-growl/', desc: 'Turns standard Bootstrap alerts into "growl-like" notifications.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'modal-plugins',
        title: 'Modal Plugins',
        items: [
          { name: 'Bootbox.js', url: 'http://bootboxjs.com/', desc: 'Bootstrap modals made easy.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Lightbox', url: 'https://jbutz.github.io/bootstrap-lightbox/', desc: 'A simple lightbox plugin based on the bootstrap modal plugin.', badges: ['Bootstrap 2'] },
          { name: 'Flippant.js', url: 'http://labs.mintchaos.com/flippant.js/', desc: 'A mini js+css library for flipping things over.', badges: ['Bootstrap 2'] },
        ],
      },
      {
        id: 'button-plugins',
        title: 'Button Plugins',
        items: [
          { name: 'Social Buttons for Bootstrap', url: 'https://lipis.github.io/bootstrap-social/', desc: 'Social Sign-In Buttons made in pure CSS based on Bootstrap and Font Awesome!', badges: ['Bootstrap 3'] },
          { name: 'Ladda UI for Bootstrap 3', url: 'http://msurguy.github.io/ladda-bootstrap/', desc: 'Spinner effect inside a button to give users immediate feedback.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Checkbox', url: 'https://vsn4ik.github.io/bootstrap-checkbox/', desc: 'A checkbox component based on Bootstrap buttons.', badges: ['Bootstrap 3'] },
        ],
      },
      {
        id: 'other-plugins',
        title: 'Other Plugins',
        items: [
          { name: 'Summernote', url: 'https://summernote.org/', desc: 'Super Simple WYSIWYG Editor on Bootstrap.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap WYSIWYG', url: 'http://mindmup.github.io/bootstrap-wysiwyg/', desc: 'A tiny wysiwyg rich text editor for Bootstrap.', badges: ['Bootstrap 2'] },
          { name: 'Bootstrap Markdown', url: 'http://www.codingdrama.com/bootstrap-markdown/', desc: 'Markdown editing meet Bootstrap.', badges: ['Bootstrap 3'] },
          { name: 'Bootstrap Responsive Timeline', url: 'http://sanex3339.github.io/bootstrap-responsive-timeline/', desc: 'A CSS based Bootstrap timeline.', badges: ['Bootstrap 3'] },
          { name: 'Activity Feed for Bootstrap', url: 'https://skywalkapps.github.io/bootstrap-activity-feed/', desc: 'Activity Feed displays user posts in Facebook-like style.', badges: ['Bootstrap 3'] },
        ],
      },
    ],
  },
];

const NAV = [
  { id: 'official-bootstrap-resources', label: 'Official Bootstrap Resources' },
  {
    id: 'bootstrap-templates-themes', label: 'Bootstrap Templates & Themes',
    children: ['Premium Marketplaces', 'Premium Vendors', 'Free Templates & Themes', 'Bootstrap Showcases'],
  },
  {
    id: 'bootstrap-integrations', label: 'Bootstrap Integrations',
    children: ['Javascript', 'Wordpress'],
  },
  {
    id: 'bootstrap-development-tools', label: 'Bootstrap Development Tools',
    children: ['Visual Builders', 'Other Tools'],
  },
  {
    id: 'bootstrap-plugins', label: 'Bootstrap Plugins',
    children: ['Form Plugins', 'Table Plugins', 'Menu & Navigation Plugins', 'Notification Plugins', 'Modal Plugins', 'Button Plugins', 'Other Plugins'],
  },
];

const Badge = ({ label }) => (
  <span className="inline-block text-xs px-2 py-0.5 rounded mr-1 mt-1" style={{ background: '#e0e5ec', color: '#69707a' }}>
    {label}
  </span>
);

const ResourceTable = ({ items }) => (
  <div className="overflow-x-auto mb-6">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr style={{ background: '#f2f6fc' }}>
          <th className="border border-gray-200 px-4 py-2 text-left font-semibold w-48" style={{ color: DARK }}>Name</th>
          <th className="border border-gray-200 px-4 py-2 text-left font-semibold" style={{ color: DARK }}>Description</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr key={item.name} style={{ background: i % 2 === 0 ? '#fff' : '#f9fafb' }}>
            <td className="border border-gray-200 px-4 py-2 align-top">
              <a href={item.url} target="_blank" rel="nofollow noreferrer"
                className="font-medium hover:underline" style={{ color: PRIMARY }}>
                {item.name}
              </a>
            </td>
            <td className="border border-gray-200 px-4 py-2 align-top" style={{ color: '#69707a' }}>
              {item.desc}
              {item.badges?.length > 0 && (
                <div className="mt-1">
                  {item.badges.map(b => <Badge key={b} label={b} />)}
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function BootstrapResources() {
  const [activeSection, setActiveSection] = useState('official-bootstrap-resources');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  return (
    <div className="bg-white min-h-screen">

      <DynamicHero
        title="Bootstrap Resources"
        description="A curated list of quality Bootstrap resources and Bootstrap plugins maintained by Start Bootstrap."
        bgColor="bg-[#dc392d]"
        bgColor1="bg-white"
        textColor="text-white"
        subTextColor="text-white/80"
      />

      {/* Main content */}
      <section className="bg-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">

            {/* ── Sidebar ── */}
            <aside className="lg:sticky lg:top-6 lg:self-start">
              <ul className="space-y-1">
                {NAV.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="w-full text-left px-3 py-1.5 text-sm rounded transition-colors hover:text-red-600"
                      style={{ color: activeSection === item.id ? PRIMARY : '#4a515b' }}
                    >
                      {item.label}
                    </button>
                    {item.children && (
                      <ul className="ml-4 mt-0.5 space-y-0.5">
                        {item.children.map(child => (
                          <li key={child}>
                            <button
                              onClick={() => scrollTo(child.toLowerCase().replace(/[& ]+/g, '-'))}
                              className="w-full text-left px-3 py-1 text-xs rounded transition-colors hover:text-red-600"
                              style={{ color: '#69707a' }}
                            >
                              {child}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </aside>

            {/* ── Content ── */}
            <div className="lg:col-span-3">
              {RESOURCES.map((section, si) => (
                <div key={section.id} id={section.id} className="mb-10">
                  <h2 className="text-2xl font-bold mb-0" style={{ color: DARK }}>{section.title}</h2>
                  {section.desc && (
                    <p className="text-base mb-4 mt-1" style={{ color: '#69707a' }}>{section.desc}</p>
                  )}
                  {si > 0 && <hr className="border-gray-200 mb-6" />}

                  {section.subsections.map(sub => (
                    <div key={sub.id || sub.title} id={sub.id || (sub.title?.toLowerCase().replace(/[& ]+/g, '-'))}>
                      {sub.title && (
                        <>
                          <h3 className="text-lg font-bold mb-0" style={{ color: DARK }}>{sub.title}</h3>
                          {sub.desc && (
                            <p className="text-base mb-4 mt-1" style={{ color: '#69707a' }}>{sub.desc}</p>
                          )}
                        </>
                      )}
                      <ResourceTable items={sub.items} />
                    </div>
                  ))}
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}