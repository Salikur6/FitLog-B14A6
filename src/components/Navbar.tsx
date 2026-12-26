'use client'
import logo from '@/assets/logo.png'
import Image from 'next/image';
import NavLinks from './NavLinks';
import Link from 'next/link';
import { usePlan } from './productContext';

const Navbar = () => {
const { plan } = usePlan();

    const links = <>
    
     <li><NavLinks href='/'>Workouts</NavLinks></li>
     <li><NavLinks href='/my-plan'>My Plan</NavLinks></li>
     
    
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
 <div className="navbar-end gap-3 text-sm">

  <Link href="/my-plan">
    Plan
    <span className="badge bg-[#C2F800] text-black ml-2">
      {plan.today.length}
    </span>
  </Link>

  <Link href="/my-plan?tab=saved">
    Saved
    <span className="badge badge-outline ml-2">
      {plan.saved.length}
    </span>
  </Link>

</div>
</div>
        </div>
    );
};

export default Navbar;