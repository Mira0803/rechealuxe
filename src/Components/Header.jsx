import { useState } from "react";
import * as Motion from "framer-motion"

import {
    FiSearch,
    FiUser,
    FiMenu,
    FiX,
    FiShoppingBag,
    } from "react-icons/fi";

export default function Header() {

    const [menuOpen, setMenuOpen] = useState(false);

    return  (

        <Motion.motion.header 
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-[90%] bg-white/90 shadow-sm fixed top-8 left-0 z-50 backdrop-blur-md rounded-4xl mx-auto right-0"
        >

            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            {/* Logo */}
                <div className="flex items-center justify-center ">
                    <img 
                        src="/logo.png" 
                        alt="logo"
                        className="w-20 h-12 overflow-hidden"
                    />
                    <span className=" text-xl font-serif font-semibold text-[#ac8332]">
                        Reachealuxe
                    </span>
                </div>

                {/* Nav Links */}
                <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
                    <li className="hover:text-[#ac8332] cursor-pointer"><a href="#home">Home</a></li>
                    <li className="hover:text-[#ac8332] cursor-pointer"><a href="#about">About</a></li>
                    <li className="hover:text-[#ac8332] cursor-pointer"><a href="#shop">Shop</a></li>
                    <li className="hover:text-[#ac8332] cursor-pointer"><a href="#services">Services</a></li>
                    <li className="hover:text-[#ac8332] cursor-pointer"><a href="#contact">Contact</a></li>
                </ul>

                {/* Right Icons */}
                <div className="flex items-center gap-4 text-gray-600 text-sm">
                    <button className="hidden md:block cursor-pointer hover:text-[#ac8332 not-visited:]">
                        <FiSearch size={18} />
                    </button>

                    <button className="hidden md:block hover:text-[#ac8332] cursor-pointer">
                        <FiUser size={18} />
                    </button>

                    <button className="hover:text-[#ac8332] flex items-center gap-1 text-sm cursor-pointer">
                        <FiShoppingBag size={18} />
                        <span>(0)</span>
                    </button>

                    {/* Hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden hover:text-[#ac8332] cursor-pointer text-2xl focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </nav>
            {/* Mobile Menu */}
                <div
                    className={
                        "md:hidden absolute top-full left-0 w-full bg-white/90 shadow-lg transition-all duration-300 rounded-4xl overflow-hidden " +
                        (menuOpen ? "opacity-100 visible" : "opacity-0 invisible")
                    }
                >
                    <ul className="flex flex-col gap-4 px-6 py-6 text-sm font-medium text-gray-700">
                        <li className="hover:text-[#ac8332] cursor-pointer"><a href="#home">Home</a></li>
                        <li className="hover:text-[#ac8332] cursor-pointer"><a href="#about">About</a></li>
                        <li className="hover:text-[#ac8332] cursor-pointer"><a href="#shop">Shop</a></li>
                        <li className="hover:text-[#ac8332] cursor-pointer"><a href="#services">Services</a></li>
                        <li className="hover:text-[#ac8332] cursor-pointer"><a href="#contact">Contact</a></li>
                        {/* Mobile Actions */}
                        <div className="flex gap-4 pt-4 border-t">
                            <button className="hover:text-[#ac8332] cursor-pointer">
                                <FiSearch size={18} />
                            </button>

                            <button className="hover:text-[#ac8332] cursor-pointer">
                                <FiUser size={18} />
                            </button>

                            <button className=" hover:text-[#ac8332] flex items-center gap-1 text-sm cursor-pointer">
                                <FiShoppingBag size={18} />
                                <span>(0)</span>
                            </button>
                        </div>
                    </ul>
                </div>
            </Motion.motion.header>
    )
}