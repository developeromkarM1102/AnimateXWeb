import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navGreenRef = useRef(null);
    const navigate = useNavigate();

    const openMenu = () => {
        navigate('/menu');
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 py-2">

            <h1 className="font-[font1] text-2xl text-lime-400 tracking-wide">
                AnimateX
            </h1>

            <div
                className="relative overflow-hidden"
                onMouseEnter={() => {
                    navGreenRef.current.style.height = '100%';
                }}
                onMouseLeave={() => {
                    navGreenRef.current.style.height = '0%';
                }}
            >
                {/* Animated Background */}
                <div
                    ref={navGreenRef}
                    className="absolute top-0 left-0 w-full h-0 bg-lime-400 transition-all duration-300"
                />

                {/* Button */}
                <button
                    onClick={openMenu}
                    className="relative bg-cyan-300 z-10 px-8 py-3 border border-white/30 text-white font-[font1] uppercase tracking-[0.2em] text-sm backdrop-blur-md transition-all duration-300  hover:text-black">
                    Menu
                </button>
            </div>

        </nav>
    );
};

export default Navbar;