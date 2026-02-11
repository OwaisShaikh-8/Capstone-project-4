import React, { useState } from "react";
import { ShieldUser } from 'lucide-react'
import { Link } from "react-router-dom";

const Publiclayout = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", href: "#" },
    { name: "Features", href: "#" },
    { name: "Howitworks", href: "#" },
    { name: "Objective", href: "#" },
  ];

  return (
    <div 
         className="min-h-screen flex flex-col relative"
      style={{
        background: `
          radial-gradient(circle at top right, rgba(140,82,255,0.25) 0%, transparent 40%),
          radial-gradient(circle at bottom left, rgba(140,82,255,0.25) 0%, transparent 40%),
          #0F0715
        `,
      }}
    >
      <header>
        <nav className="   z-5 bg-rgba(140,82,255) py-5 px-10 md:py-10 border-b-2 navbar-bottom-gradient-border ">
          <div className="  mx-auto flex items-center justify-between ">
            {/* Logo */}
            <a href="#" className="text-lg font-semibold text-white">
              Vointrest
            </a>

            {/* Desktop Links */}
            {/* <div className="hidden sm:flex sm:items-center sm:gap-6">
              {links.map((l) => (
                <a
                  key={l.name}
                  href={l.href}
                  className="text-white inline-block text-md  px-2 py-1 rounded-md  font-medium hover:text-[#8C52FF]  hover:-translate-y-1 transition-all duration-300"
                >
                  {l.name}
                </a>
              ))}

            </div> */}
              <a href="/signup" className=" text-white px-7 py-3 rounded-full justify-center font-medium text-md  hidden md:flex hover:scale-105 transition-all duration-300">
                Sign in
              </a>

            {/* Mobile Hamburger */}
            <div className="sm:hidden ">
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="inline-flex items-center justify-center rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-white/30"
              >
                {!open ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="white"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth={2}
                    stroke="white"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

         {/* Mobile Menu Panel */}
<div
  className={`sm:hidden absolute top-[80px] left-0 w-full z-40
    ${open ? "max-h-96" : "max-h-0"}
    overflow-hidden transition-[max-height] duration-300 ease-in-out bg-[#0F0715]/95 backdrop-blur-md`}
>
  <div className="flex flex-col gap-3 p-4">
    {/* {links.map((l) => (
      <a
        key={l.name}
        href={l.href}
        onClick={() => setOpen(false)}
        className="w-full text-center rounded-md px-3 py-2 font-medium text-white hover:text-[#8C52FF] transition"
      >
        {l.name}
      </a>
    ))} */}

    <button
      onClick={() => setOpen(false)}
      className="w-full rounded-md border border-white/20 px-3 py-2 text-white text-sm hover:bg-white/5 mb-3"
    >
      Sign in
    </button>
  </div>
</div>

        </nav>
      </header>
      <main>
         <section className="py-[70px] md:py-[100px] ">
         <div className="container text-white flex flex-col ">
      <div className='flex gap-3 items-center justify-center w-fit' >
        <ShieldUser color="#ffffff" size={35} />
        <p className='font-[400] text-[22px] md:text-[32px] '>AI-Moderated Journalism</p>
      </div>
      <h1 className='mt-16 text-[50px] md:text-[72px]  font-bold leading-none bg-gradient-to-r from-[#8C52FF] to-[#F5F5F5] bg-clip-text text-transparent'>Vointrest – Speak Freely, <br />Create Boldly</h1>
      <p className='text-[16px] md:text-[24px]  mt-6'>A next-generation platform for free journalism and visual storytelling, empowering you to share ideas,<br /> news, and creativity within a safe, AI-driven community.</p>
      
      <div className=" border  border-[#8C52FF] mt-[30px] rounded-full w-[70%] md:w-[40%]" >
        <Link to={"/login"} className='text-[10px] md:text-[20px] w-fit font-bold flex items-center px-7 py-4 bg-[#8C52FF]  rounded-full hover:translate-x-11 transition-all duration-300' href="/after">Get Started</Link>
        </div>
    </div>
        </section>
    </main>
    
    </div>
    
  );
};

export default Publiclayout;
