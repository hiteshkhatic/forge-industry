"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/lib/company";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-950">
          FORGE<span className="text-blue-700">.</span>
        </Link>

        <button
          className="md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-6 border-b bg-white p-6 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Request a Quote ↗
          </Link>
        </nav>
      </div>
    </header>
  );
}
