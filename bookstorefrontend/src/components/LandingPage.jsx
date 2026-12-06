import React from 'react';
import Navbar from './Navbar';
import { Link, Navigate } from 'react-router-dom';

export default function LandingPage() {
    const token = sessionStorage.getItem('token');

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-[oklch(90.1%_0.076_70.697)]">
            <Navbar/>
            <header className="bg-coffee-300 flex">
                <div className="flex gap-12 items-center justify-center text-center w-full">
                    <div className="flex flex-col gap-2">
                        <span className="font-serif text-1xl md:text-5xl font-extrabold text-[#23140b] leading-tight tracking-tight ">
                            Har किताब ki Ek कहानी hai !!<br />
                            Teri कहानी kya hai ?
                        </span>
                        <span className="flex gap-16 justify-center">
                        <button className="bg-[#23140b] text-white text-2xl py-4 px-10 rounded-md hover:bg-[#3a2516] focus:outline-none font-semibold mt-4">
                            Explore Books
                        </button>
                        <button className="bg-[#23140b] text-white text-2xl py-2 px-12 rounded-md hover:bg-[#3a2516] focus:outline-none font-semibold mt-4">
                            Add Book
                        </button>
                        </span>
                    </div>
                    <img src="src/assets/homepageimage.png" alt="Online Book Store" className="mt-4 mb-4 rounded-lg shadow-lg h-80" />
                </div>
            </header>
            <section className=" flex bg-cream-300 text-sm text-slate-400">
                <span className="text-3xl text-[#23140b] font-bold ml-20 font-regular">
                    Featured Books
                </span>
                <div className="flex gap-3 ">

                </div>
            </section>
            <footer className="mt-auto bg-[oklch(40.9%_0.077_45.635)] border-slate-200 pb-4 px-6 text-sm text-slate-400">
                <p className="text-center text-white mt-8">
                    2026 Online Book Store. All rights reserved.
                </p>
            </footer>
        </div>
    );
}



















