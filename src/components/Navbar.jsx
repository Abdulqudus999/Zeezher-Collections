import React, { useState } from 'react'
import { FaBars, FaHeart, FaSearch, FaShoppingCart, FaTimes, FaUser } from "react-icons/fa";
import { Link } from 'react-scroll';
import logo from '../assets/logo3.jpg'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }


  return (
    <div>
      <nav className='w-full flex justify-between items-center px-4 sm:px-6 md:px-2 lg:px-6 py-4 shadow-md bg-gradient-to-r from-pink-500 to-red-500  fixed top-0 left-0 right-0 z-60'>

      {/* Mobile Menu */}
      <button
      onClick={toggleMobileMenu} 
      className='md:hidden text-white focus:outline-none'>
        {
          isMobileMenuOpen ? <FaTimes className='w-6 h-6' /> : <FaBars className='w-6 h-6' />
        }
      </button>

      {/* Center Logo */}

      {/* <h1 className='text-xl xl:text-4xl sm:text-2xl md:text-xl font-bold tracking-wide text-white font-[Poppins] flex items-center cursor-pointer gap-2'>
        ZeezharCollection <FaHeart className='text-red-300 animate-pulse' />
      </h1> */}
      <a href="#" className='flex items-center gap-2 cursor-pointer'>
        <img src={logo} className='size-28 md:size-32 rounded-2xl' alt="logo" />
         <FaHeart className='text-red-300 animate-pulse text-3xl md:text-4xl' />
      </a>
      { /* Desktop Memu */}

      <ul className='hidden md:flex md:space-x-3 space-x-6 lg:space-x-8 xl:space-x-10 text-white text-base lg:text-lg font-medium'>
        <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
          <Link activeClass='active' to='home' spy={true} smooth={true} offset={-70} duration={500}>
            Home
          </Link>
        </li>
        <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
          <Link activeClass='active' to='season' spy={true} smooth={true} offset={-70} duration={500}>
            Seasons
          </Link>
        </li>
        <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
          <Link activeClass='active' to='products' spy={true} smooth={true} offset={-70} duration={500}>
            Products
          </Link>
        </li>
        <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
          <Link activeClass='active' to='collections' spy={true} smooth={true} offset={-70} duration={500}>
            Collections
          </Link>
        </li>
        <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
          <Link activeClass='active' to='testimonials' spy={true} smooth={true} offset={-70} duration={500}>
            Testimonials
          </Link>
        </li>
      </ul>
        <div className='flex space-x-4 sm:space-x-6 items-center text-white'>
          {/* Search bar */}
          <div className='relative hidden md:block'>
            <input type="text" placeholder='Search...' className='border border-white bg-transparent px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-white placeholder-white w-32 md:w-28 lg:w-40' />
            <FaSearch className='absolute right-3 top-3 text-white cursor-pointer'/>
          </div>

          {/* Cart icons and Profile */}
          <div className='flex space-x-3 sm:space-x-4'>
            <FaShoppingCart className='text-lg sm:text-xl cursor-pointer hover:text-pink-200 transition-colors duration-300' />
            <FaUser className='text-lg sm:text-xl cursor-pointer hover:text-pink-200 transition-colors duration-300' />
          </div>
        </div>
      
    </nav>

    {/* Mobile Menu */}

    {isMobileMenuOpen && (
      <div className='md:hidden fixed top-18 left-0 right-0 bg-gradient-to-r from-pink-500 to-red-500 z-60 transition-all shadow-md duration-300'>
        <div className='p-4 '>
          <div className='relative mb-4'>
            <input type="text" placeholder='Search...' className='w-full border border-white bg-transparent px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-white placeholder-white' />
            <FaSearch className='absolute right-3 top-3 text-white cursor-pointer' />
          </div>
          {/* Mobile Menu */}
          <ul className='flex flex-col space-y-3 text-white font-medium text-lg'>
            <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300' onClick={() => {setIsMobileMenuOpen(isMobileMenuOpen)}}>
              <Link activeClass='active' to='home' spy={true} smooth={true} offset={-70} duration={500}>
                 Home
              </Link>
            </li>
            <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
              <Link activeClass='active' to='season' spy={true} smooth={true} offset={-70} duration={500}>
                Seasons
              </Link>
            </li>
            <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
              <Link activeClass='active' to='products' spy={true} smooth={true} offset={-70} duration={500}>
                 Products
              </Link>
            </li>
            <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
              <Link activeClass='active' to='collections' spy={true} smooth={true} offset={-70} duration={500}>
                 Collections
              </Link>
            </li>            
            <li className='hover:text-pink-200 cursor-pointer transition-colors duration-300'>
              <Link activeClass='active' to='testimonials' spy={true} smooth={true} offset={-70} duration={500}>
                 Testimonials
              </Link>
            </li>
          </ul>
        </div>
      </div>
    )} 
    </div> 
  )
}

export default Navbar