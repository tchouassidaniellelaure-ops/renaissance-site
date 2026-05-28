"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-6 py-5 bg-black text-white border-b border-zinc-800">

      <div className="text-xl font-bold">
        Renaissance
      </div>

      {/* Desktop menu */}
      <nav className="hidden md:flex gap-6 text-gray-300">
        <a href="#">Accueil</a>
        <a href="#">Motivation</a>
        <a href="#">Articles</a>
        <a href="#">À propos</a>
      </nav>

      {/* Mobile button */}
      <button
        className="md:hidden text-3xl text-white"
  onClick={() => setOpen(!open)}
>
  {open ? "✕" : "☰"} 
      </button>

      {/* Mobile menu */}
      {open && (
  <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur border-b border-white/10 flex flex-col items-center gap-6 py-8 text-lg">

    <a href="/" onClick={() => setOpen(false)}>
      Accueil
    </a>

    <a href="/motivation" onClick={() => setOpen(false)}>
      Motivation
    </a>

    <a href="/about" onClick={() => setOpen(false)}>
      À propos
    </a>

    <a href="/contact" onClick={() => setOpen(false)}>
      Contact
    </a>

  </div>
)}
    </header>
  );
}