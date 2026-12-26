import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import NavLinks from './NavLinks';
import Link from 'next/link';

const Navbar = () => {


    const links = <>
    
     <li><NavLinks href='/'>Workouts</NavLinks></li>
     <li><NavLinks href='/plans'>My Plan</NavLinks></li>
     
    
    </>


    return (
        <div className='container mx-auto p-2'>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       
       {links}
      </ul>
    </div>
   <div>
     <Link href='/' className="btn btn-ghost text-xl font-bold">
        
        <Image className='mr-1' src={logo} alt='fitlog website logo' width={28} height={28}></Image>
        
        FITLOG</Link>
   </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
            {links}


    </ul>
  </div>
  <div className="navbar-end">
<ul className='flex flex-wrap justify-end items-center'>
  
 <li className='btn rounded-2xl '><NavLinks href='/plans'>Plan <span className=' bg-[#ccff00] text-black py-0.5 p-1.5 rounded-full ml-1 '>0</span></NavLinks></li>  
 <li className='btn rounded-2xl'><NavLinks href='/plans'>Saved <span className=' border py-0.5 p-1.5 rounded-full ml-1'>0</span></NavLinks></li>  
</ul>
 
 </div>
</div>
        </div>
    );
};

export default Navbar;