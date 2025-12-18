"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  
  // Hide footer on auth pages
  if (pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo i opis */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden">
                <Image
                  src="/assets/sarayalogoicon.png"
                  alt="Saraya Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-semibold text-lg text-white">Saraya</span>
                <span className="block text-xs text-gray-400">Pametno odabrano</span>
              </div>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Pametno Odabrano vam pomaže pronaći najbolje tech proizvode kroz detaljne recenzije i preporuke našeg uredništva.
            </p>

            {/* Društvene mreže */}
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=61583431934006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-violet-400 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/sarayasolutions_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-violet-400 transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigacija */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">
              Istraži
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-violet-400 transition">
                  Početna
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-violet-400 transition">
                  Članci
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-violet-400 transition">
                  Kategorije
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-violet-400 transition">
                  Brendovi
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-violet-400 transition">
                  Pametno Odabrano
                </Link>
              </li>
            </ul>
          </div>

          {/* Pomoć */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">
              Pomoć
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href="/contact" className="hover:text-violet-400 transition">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-violet-400 transition">
                  O nama
                </Link>
              </li>
              <li>
                <a href="https://sarayasolutions.com/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition">
                  Saraya Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Pravne informacije */}
          <div>
            <h3 className="font-bold text-white text-base mb-4">
              Pravno
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href="/privacy" className="hover:text-violet-400 transition">
                  Politika privatnosti
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-violet-400 transition">
                  Uslovi korištenja
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-violet-400 transition">
                  Kolačići
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Donji red */}
        <div className="mt-12 pt-6 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400">
          <p>© 2025 Saraya Solutions. Sva prava zadržana.</p>
          <p className="mt-3 sm:mt-0">
            Dizajn & razvoj:{" "}
            <a
              href="https://sarayasolutions.com/"
              target="_blank"
              className="text-gray-300 hover:text-violet-400 transition"
            >
              Saraya Team
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
