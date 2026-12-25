import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.png'
const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content items-center p-4  ">

 <div className='container mx-auto footer sm:footer-horizontal bg-neutral text-neutral-content items-center'>
     <aside className="grid-flow-col items-center">
     <div>
     <Link href='/' className="btn btn-ghost text-xl font-bold">
        
        <Image className='mr-1' src={logo} alt='fitlog website logo' width={28} height={28}></Image>
        
        FITLOG</Link>
   </div>
  </aside>
  <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
    <p>© 2026 FitLog — Workout Library. Train hard, log honest.</p>
  </nav>
 </div>
</footer>
    );
};

export default Footer;