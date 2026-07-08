import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);
  

  const navigate = useNavigate()
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900 text-white p-5 flex justify-between items-center shadow-md">

      {/* Logo */}
     <NavLink to="/a" className="text-2xl font-bold cursor-pointer">
  <span className="text-green-300">&lt;</span>
  Portfolio
  <span className="text-green-300">/&gt;</span>
</NavLink>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-10 mr-20 ">
       <NavLink
  className="relative group"
  to="/" 
>
  Home

  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
</NavLink>


       <NavLink
  className="relative group"
  to="/About"
>
  About

  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
</NavLink>
        <NavLink
  className="relative group"
  to="/Projects"
>
  Projects

  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
</NavLink>
        <NavLink
  className="relative group"
  to="/Contact"
>
  Contact

  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
</NavLink>
        <NavLink
  className="relative group"
  to="/skill"
>
  Skill

  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
</NavLink>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden text-2xl cursor-pointer"
      >
        ☰
        
      </button>
      

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300
          shadow-[0_10px_30px_rgba(0,0,0,0.4)]
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >

        {/* Side Drawer */}
        <div
          className={`absolute top-0 right-0 w-screen sm:w-screen p-6 transform transition-transform duration-300 
          ${open ? "translate-x-0" : "-translate-y-full → translate-y-0"}`}
        >

          {/* Close Button */}
          <div className="flex justify-end">
            <button
            onClick={closeMenu}
            className="text-2xl mb-8 cursor-pointer"
          >
            ✕
          </button></div>
          

          {/* Links */}
          <div className="flex flex-col gap-6 text-lg text-center ">
            <NavLink onClick={closeMenu} to="/">Home</NavLink>
            <NavLink onClick={closeMenu} to="/about">About</NavLink>
            <NavLink onClick={closeMenu} to="/projects">Projects</NavLink>
            <NavLink onClick={closeMenu}  to="/contact">Contact</NavLink>
            <NavLink onClick={closeMenu} to="/skill">Skill</NavLink>
          </div>

        </div>
       
      </div>
    
    </nav>
  );
};

export default Navbar;