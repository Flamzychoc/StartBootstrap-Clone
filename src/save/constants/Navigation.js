import React from 'react'
import { Paintbrush, Zap, FileText, Package, Bookmark, Code, HelpCircle, Book, Grid } from 'lucide-react';

export const dropdownMenus = {
    Themes: {
      featured: [
        { icon: Paintbrush, text: 'Browse All Themes', color: 'text-red-500'},
        { icon: Zap, text: 'Pro Bootstrap Themes', color: 'text-red-500' }
      ],
      title: 'Theme Categories:',
      categories: [
        'Admin & Dashboard',
        'Landing Pages',
        'Business & Corporate',
        'Portfolio & Resume',
        'Blog'
      ]
    },
    Templates: {
      featured: [
        { icon: FileText, text: 'Browse All Templates', color: 'text-blue-600' }
      ],
      title: 'Template Categories:',
      categories: [
        'Admin & Dashboard',
        'Landing Pages & Headers',
        'General Page Layouts',
        'Navigation Layouts',
        'Ecommerce',
        'Blog'
      ]
    },
    Bundles: {
      items: [
        { icon: Package, text: 'Pro Bootstrap HTML Bundle', color: 'text-purple-600' },
        { icon: Package, text: 'Pro Angular Bundle', color: 'text-red-600' }
      ]
    },
    Resources: {
      sections: [
        {
          title: 'Resources',
          titleColor: 'text-red-600',
          items: [
            { icon: Code, text: 'Snippets' },
            { icon: Bookmark, text: 'Knowledge Base' },
            { icon: Grid, text: 'Bootstrap Resources List' },
            { icon: Book, text: 'Guides' }
          ]
        },
        {
          title: 'Tools & Plugins',
          titleColor: 'text-red-600',
          items: [
            { icon: HelpCircle, text: 'SB Angular Inspector' },
            { icon: HelpCircle, text: 'SB Form Builder' }
          ]
        }
      ]
    }
  };

export const navItems = [
    { name: 'Themes', hasDropdown: true },
    { name: 'Templates', hasDropdown: true },
    { name: 'Bundles', hasDropdown: true },
    { name: 'Forms', hasDropdown: false, hasNew: true },
    { name: 'Resources', hasDropdown: true },
  ];
