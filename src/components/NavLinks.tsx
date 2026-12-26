'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { ReactNode } from 'react';

const NavLinks = ({href, children}: {href: string, children: ReactNode}) => {
    const pathName = usePathname();

let style = 'font-bold';
if(pathName === href || pathName.startsWith(href + '/')){
style = 'font-bold text-[#C2F800] bg-[#1A2312]'
}


    return (


        <Link href={href} className={style}>
            {children}
        </Link>
    );
};

export default NavLinks;