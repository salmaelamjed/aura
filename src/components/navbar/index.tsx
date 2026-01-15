import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-2  ">
      {/* Logo */}
      <div className="flex items-center my-auto">
        <Image
          src={'/images/landinglogo.svg'}
          alt="logo"
          width={300}
          height={150}
          priority
        />
      </div>

      <nav className="text-md  gap-5  text-neutral-700 leading-5 hidden lg:flex font-medium ">
        <Link href="/">Home</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/news">News Room</Link>
        <Link href="/features">Features</Link>
        <Link href="/contact">Contact us</Link>
      </nav>

      {/* CTA Button */}
      <Link href={'/dashboard'} className="bg-purple px-4 py-2 rounded-sm text-white hover:bg-purple/90">
        Free Trial
      </Link>
    </div>
  );
};

export default Navbar;