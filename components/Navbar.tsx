"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STORE_INFO } from "@/data/menuData";
import { buildWaLink } from "@/utils/whatsappHelper";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#cara-tempah", label: "Cara Tempah" },
  { href: "#lokasi", label: "Lokasi" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const waUrl = buildWaLink(
    `Salam ${STORE_INFO.name}, saya nak tanya pasal pre-order.`,
    false,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a
          href="#"
          onClick={() => setIsOpen(false)}
          className="text-lg font-bold tracking-tight text-stone-900"
        >
          {STORE_INFO.name}
        </a>

        {/* Nav Desktop */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-stone-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Butang WhatsApp Desktop */}
        <div className="hidden md:block">
          <Button
            asChild
            size="sm"
            className="bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Butang Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition hover:bg-stone-100 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <nav className="border-t border-stone-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-2 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 border-t border-stone-100 pt-3">
            <Button
              asChild
              className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Kami
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
