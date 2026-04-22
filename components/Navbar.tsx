"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/programs", label: "Programs" },
    { href: "/trainers", label: "Trainers" },
    { href: "/pricing", label: "Pricing" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/60 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4 text-white">

          {/* LOGO */}
          <div className="font-bold text-xl">
            Fitness<span className="text-red-500">Pro</span>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-6 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-red-400 transition"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* DESKTOP BUTTON */}
          <button
            onClick={() => setOpenModal(true)}
            className="hidden md:block px-5 py-2 bg-red-500 rounded-xl hover:scale-105 transition"
          >
            Join
          </button>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center"
          >
            <span
              className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-2"
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-2"
              }`}
            />
          </button>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          } bg-black/90 backdrop-blur-xl border-t border-white/10`}
        >
          <div className="p-6 space-y-3">

            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition"
              >
                {l.label}
              </Link>
            ))}

            <button
              onClick={() => {
                setOpen(false);
                setOpenModal(true);
              }}
              className="w-full px-5 py-3 bg-red-500 rounded-xl"
            >
              Join
            </button>

          </div>
        </div>
      </header>

      {/* MODAL (OUTSIDE NAVBAR - IMPORTANT) */}
      {openModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100]">

          <div className="bg-zinc-900 p-6 rounded-2xl w-[90%] max-w-md border border-white/10">

            <h2 className="text-2xl font-bold mb-4 text-white">
              Join FitnessPro 💪
            </h2>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-xl bg-black border border-white/10 mb-4 text-white"
            />

            <button className="w-full bg-red-500 py-3 rounded-xl hover:scale-105 transition">
              Start Training
            </button>

            <button
              onClick={() => setOpenModal(false)}
              className="mt-4 text-gray-400 text-sm w-full"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}