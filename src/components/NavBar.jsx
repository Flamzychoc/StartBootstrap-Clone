import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronRight, Menu, X } from 'lucide-react';
import { navItems, dropdownMenus } from '../constants/navigation';
import DropdownMenu from './NavDropdownMenu'; 
import Button from './ui/Button';
import Badge from './ui/Badge';
import sbLogo from '../assets/images/sb-logo.svg'

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navRef = useRef(null);

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
  const handleAnywhereClick = () => {
    
    if (activeDropdown) {
      setActiveDropdown(null);
    }
  };

  document.addEventListener('click', handleAnywhereClick, { capture: true });
  return () => document.removeEventListener('click', handleAnywhereClick, { capture: true });
}, [activeDropdown]);


  return (
    <nav ref={navRef} className='w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.2)] p-3'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-17'>
          
          {/* Logo with Gradient Squares */}
          <Link to="/" className='flex items-center gap-2 shrink-0'>
            <div className='relative w-15 h-15'>
              <img src={sbLogo} alt='sb-logo'/>
            </div>
            <span className='font-medium text-xl text-gray-900 whitespace-nowrap'>Start Bootstrap</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className='hidden lg:flex -ml-50 items-center gap-1 h-full'>
            {navItems.map((item) => (
              <div key={item.name} className='relative h-full flex items-center'>
                {item.hasDropdown ? (
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className='flex items-center gap-1 px-3 py-2 text-gray-700 font-medium relative'
                  >
                    <span>{item.name}</span>
                    <ChevronRight size={16} className={`text-gray-400 transition-transform ${activeDropdown === item.name ? 'rotate-90' : ''}`} />
                    
                  </button>
                ) : (
                  <NavLink to={'/solution/contact-forms'} className='px-3 py-2 text-gray-700 font-medium '>
                    {item.name}
                    {item.hasNew && <Badge variant='new' className='absolute top-1.5 -right-1'>New!</Badge>}
                  </NavLink>
                )}

                <div className='whitespace-nowrap'>{activeDropdown === item.name && (
                  <DropdownMenu category={item.name} data={dropdownMenus[item.name]} closeMenu={() => setActiveDropdown(null)} />
                )} </div>
              </div>
            ))}
          </div>

          <div className='flex items-center gap-3'>
            <NavLink to="/blog" className='max-lg:hidden text-gray-700 font-medium'>Blog</NavLink>
            <Button variant="primary" className='max-lg:hidden'><Link to='/login'>Log In</Link></Button>

            <button className='lg:hidden p-2 text-gray-700' onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <Menu size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className='lg:hidden py-4 space-y-2 bg-white'>
            {navItems.map((item) => (
              <div key={item.name}>
                <button 
                  onClick={() => item.hasDropdown && toggleDropdown(item.name)}
                  className='w-full flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors'
                >
                  <span className='font-medium'>{item.name}</span>
                  <div className='flex items-center gap-2'>
                    {item.hasDropdown && (
                      <ChevronRight 
                        size={16} 
                        className={`text-gray-500 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-90' : ''}`} 
                      />
                    )}
                  </div>
                </button>

                {/* Sub-menu */}
                {activeDropdown === item.name && item.hasDropdown && (
                  <div className="px-4">
                    <DropdownMenu 
                      category={item.name} 
                      data={dropdownMenus[item.name]} 
                      isMobile={true} 
                      closeMenu={() => {
                        setActiveDropdown(null);
                        setMobileMenuOpen(false);
                      }} 
                    />
                  </div>
                )}
              </div>
            ))}
            <div className="px-4 pt-2 space-y-2 mt-2">
               <NavLink to="/blog" className='block py-2 text-gray-700 hover:bg-gray-50 rounded-md transition-colors font-medium'>Blog</NavLink>
               <Button variant="primary"><Link to='/login'>Log In</Link></Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
