import { Menu } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import chili from '../assets/Logo-Pizza.png';
import { Link } from 'react-router-dom';

function Header() {
  const [header, setHeader] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const scrollYPos = window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setHeader(true) : setHeader(false);
    });
    return () => window.removeEventListener('scroll', scrollYPos);
  }, []);

  return (
    <header className={`sticky top-0 z-30 bg-orange-100 border-b border-orange-200 transition-all ${header ? 'py-4 shadow-lg' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto">
        {/* MobileNav */}
        <div className='flex md:hidden justify-between px-4'>
          <Link to="/" className="text-primary flex gap-1 items-center">
            <img src={chili} width={30} height={30} alt='chilli' />
            <h1 className='text-red-500 font-bold text-xl'>
              Triple<span className="text-gray-800 font-semibold ml-2">Pizza</span>
            </h1>
          </Link>
          <button onClick={() => setMobileNavOpen(prev => !prev)}>
            <Menu />
          </button>
        </div>

        {mobileNavOpen && (
          <ul onClick={() => setMobileNavOpen(false)}
              className='md:hidden p-4 bg-orange-100 rounded-lg font-semibold text-xl mt-2 flex flex-col gap-2 text-center'>
            <Link to="/"><li>Home</li></Link>
            <Link to="/Menu"><li>Menu</li></Link>
            <Link to="/About"><li>About</li></Link>
            <Link to="/Contact-us"><li>Contact</li></Link>
          </ul>
        )}

        {/* DesktopNav */}
        <div className='hidden md:flex justify-between items-center px-10'>
          <Link to="/" className="flex gap-1 items-center">
            <img src={chili} className='w-14' alt="logo" />
            <div className='text-red-500 text-xl font-bold'>
              TRIPLE<span className="text-gray-800 font-semibold ml-2">Pizza</span>
            </div>
          </Link>

          <div className='flex items-center gap-x-6'>
            <ul className="flex items-center gap-8 text-black font-semibold">
              <Link to="/"><li className='hover:text-red-500 transition-all'>Home</li></Link>
              <Link to="/Menu"><li className='hover:text-red-500 transition-all'>Menu</li></Link>
              <Link to="/About"><li className='hover:text-red-500 transition-all'>About</li></Link>
              <Link to="/Contact-us"><li className='hover:text-red-500 transition-all'>Contact</li></Link>
            </ul>
            <Link to="/Menu">
              <button className='bg-red-500 hover:bg-red-600 transition-all px-4 py-2 text-white rounded-lg'>
                Order Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
