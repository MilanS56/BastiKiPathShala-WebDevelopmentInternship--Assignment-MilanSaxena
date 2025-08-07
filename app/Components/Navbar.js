'use client'
import React from 'react'
import Link from 'next/link';
import { TiThMenuOutline } from "react-icons/ti";

const Navbar = () => {
  return (
    <div className="navbar flex justify-evenly items-center pl-10 pr-10 border-b-0 shadow">
        <div className="logo">
        <Link href="/">
          <img src="l.png" alt="NGO Logo" className="h-[5rem] w-auto" />
        </Link>
        </div>
        <div><h1 className=' bastikipathshala flex justify-center text-[2rem] font-bold text-[#402A1D]'>Basti Ki Pathshala</h1></div>
        <div className="navoptions flex items-center justify-between gap-7">
            <Link href="/" className="text-zinc-500 text-[1rem] hover:text-zinc-900 font-medium">Home</Link>
            <Link href="/About" className="text-zinc-500 text-[1rem] hover:text-zinc-900 font-medium">About Us</Link>
            <Link href="/Volunteer" className="text-zinc-500 text-[1rem] hover:text-zinc-900 font-medium">Volunteer</Link>
        </div>
        <div className="menu  block sm:hidden">
            <button className='active:scale-90 transform'><TiThMenuOutline size={20}/></button>
        </div>
    </div>
  )
}

export default Navbar