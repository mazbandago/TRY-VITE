import React from 'react'
import { Link } from 'react-router-dom';
import NavLink from './NavLink';

function Header() {
  return (
    <nav className='flex items-centre justify-between bg-black text-white h-15 p-4 sticky top-0 z-50 shadow-2xl font-suse'>
        <NavLink text="About" href="/" />
        <NavLink text = "Github" href="/About/Github" />
        <NavLink text = "contact" href="/About/Contact" />
    </nav>
  )
}

export default Header;