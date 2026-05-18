import { Paintbrush, Zap, FileText, Package, Bookmark, Code, HelpCircle, Book, Grid } from 'lucide-react';

export const dropdownMenus = {
    Themes: {
      featured: [
        { icon: Paintbrush, text: 'Browse All Themes', color: 'text-red-500', path: '/themes' },
        { icon: Zap, text: 'Pro Bootstrap Themes', color: 'text-red-500', path: '/shop' }
      ],
      title: 'Theme Categories:',
      categories: [
        { name: 'Admin & Dashboard', path: '/themes/admin-dashboard' },
        { name: 'Landing Pages', path: '/themes/landing-pages' },
        { name: 'Business & Corporate', path: '/themes/business-corporate' },
        { name: 'Portfolio & Resume', path: '/themes/portfolio-resume' },
        { name: 'Blog', path: '/themes/blog-news' }
      ]
    },
    Templates: {
      featured: [
        { icon: FileText, text: 'Browse All Templates', color: 'text-blue-600', path: '/templates' }
      ],
      title: 'Template Categories:',
      categories: [
        { name: 'Admin & Dashboard', path: '/templates/admin-dashboard' },
        { name: 'Landing Pages & Headers', path: '/templates/landing-pages' },
        { name: 'General Page Layouts', path: '/templates/general' },
        { name: 'Navigation Layouts', path: '/templates/navigation' },
        { name: 'Ecommerce', path: '/templates/ecommerce' },
        { name: 'Blog', path: '/templates/blog-news' }
      ]
    },
    Bundles: {
      items: [
        { icon: Package, text: 'Pro Bootstrap HTML Bundle', color: 'text-purple-600', path: '/bundle/pro-html-bundle' },
        { icon: Package, text: 'Pro Angular Bundle', color: 'text-red-600', path: '/bundle/pro-angular-bundle' }
      ]
    },
    Resources: {
      sections: [
        {
          title: 'Resources',
          titleColor: 'text-red-600',
          items: [
            { icon: Code, text: 'Snippets', path: '/snippets' },
            { icon: Bookmark, text: 'Knowledge Base', path: '/knowledge-base' },
            { icon: Grid, text: 'Bootstrap Resources List', path: '/bootstrap-resources' },
            { icon: Book, text: 'Guides', path: '/guides' }
          ]
        },
        {
          title: 'Tools & Plugins',
          titleColor: 'text-red-600',
          items: [
            { icon: HelpCircle, text: 'SB Angular Inspector', path: '/sb-angular-inspector' },
            { icon: HelpCircle, text: 'SB Form Builder', path: '/sb-form-builder' }
          ]
        }
      ]
    }
};

export const navItems = [
    { name: 'Themes', hasDropdown: true, path: '/themes' },
    { name: 'Templates', hasDropdown: true, path: '/templates' },
    { name: 'Bundles', hasDropdown: true, path: '/bundles' },
    { name: 'Forms', hasDropdown: false, hasNew: true, path: '/solution/contact-forms' },
    { name: 'Resources', hasDropdown: true, path: '/resources' },
];
