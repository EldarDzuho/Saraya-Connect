'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, User, ChevronDown, LogOut, Loader2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuth } from "../lib/auth-context";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function Navbar() {
  const [isAtTop, setIsAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  // Hide navbar on auth pages
  const isAuthPage = pathname.startsWith("/auth");

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        // Fetch ALL categories for navbar (not just featured)
        const categoriesRes = await fetch(`${API_BASE_URL}/api/public/categories?all=true`);
        
        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error('Error fetching menu data:', error);
      }
    };

    fetchData();
  }, []);

  // Don't render navbar on auth pages
  if (isAuthPage) {
    return null;
  }

  // When at top: has margins and rounded corners
  // When scrolled: fills entire width, no margins/rounded corners
  const navClasses = isAtTop
    ? "mx-2 md:mx-4 mt-2 md:mt-3 rounded-2xl"
    : "mx-0 mt-0 rounded-none";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-black shadow-md ${navClasses}`}>
      <div className="w-full flex items-center justify-between px-4 md:px-10 py-4">
        {/* Lijeva strana */}
        <div className="flex items-center space-x-4 md:space-x-6">
          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white flex items-center space-x-1 hover:text-gray-300 transition"
            >
              <Menu className="w-6 h-6" />
            </button>

            {menuOpen && (
              <div className="absolute top-10 left-0 bg-black/90 text-white rounded-xl shadow-lg py-2 w-64 border border-gray-700 max-h-[80vh] overflow-y-auto">
                <a href="/" className="block px-4 py-2 hover:bg-gray-800 transition">
                  Home
                </a>
                
                {/* Categories dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setCategoriesOpen(!categoriesOpen)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-800 transition flex items-center justify-between"
                  >
                    <span>Categories</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {categoriesOpen && (
                    <div className="bg-gray-900 py-1">
                      {categories.map((category) => (
                        <a
                          key={category.id}
                          href={`/category/${category.slug}`}
                          className="block px-6 py-2 hover:bg-gray-800 transition text-sm"
                        >
                          {category.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Auth section */}
                <div className="border-t border-gray-700 mt-2 pt-2">
                  {loading ? (
                    <div className="flex items-center justify-center py-3">
                      <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
                    </div>
                  ) : user ? (
                    <>
                      <div className="px-4 py-2 text-sm text-gray-400">
                        Signed in as <span className="text-white">{user.name || user.email}</span>
                      </div>
                      <button
                        onClick={() => {
                          signOut();
                          setMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-800 transition flex items-center gap-2 text-red-400"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/auth/login"
                        onClick={() => setMenuOpen(false)}
                        className="block px-4 py-2 hover:bg-gray-800 transition"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/auth/register"
                        onClick={() => setMenuOpen(false)}
                        className="block px-4 py-2 hover:bg-gray-800 transition"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Logo */}
          <a href="/" className="hidden md:block">
            <Image
              src="/assets/logosarayawhite.png"
              alt="Saraya Logo"
              width={130}
              height={43}
              style={{ height: 'auto' }}
              className="object-contain cursor-pointer"
            />
          </a>
        </div>

        {/* Sredina - Explore Sarajevo Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <a href="/">
            <Image
              src="/assets/exploreSarajevo-logo1.png"
              alt="Explore Sarajevo"
              width={200}
              height={67}
              style={{ height: 'auto' }}
              className="object-contain cursor-pointer"
            />
          </a>
        </div>

        {/* Desna strana – desktop */}
        <div className="hidden md:flex items-center space-x-6 text-white font-medium">
          <a href="/" className="hover:text-gray-300 transition">Home</a>
          
          {/* Auth buttons - Desktop */}
          {loading ? (
            <Loader2 className="w-5 h-5 text-white/50 animate-spin" />
          ) : user ? (
            <button
              onClick={signOut}
              className="flex items-center gap-2 hover:text-gray-300 transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition"
            >
              <User className="w-5 h-5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>

        {/* Desna strana – mobilni */}
        <div className="md:hidden flex items-center space-x-4 text-white">
          {/* Mobile auth button */}
          {loading ? (
            <Loader2 className="w-5 h-5 text-white/50 animate-spin" />
          ) : user ? (
            <button
              onClick={signOut}
              className="p-2 hover:text-gray-300 transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          ) : (
            <Link
              href="/auth/login"
              className="p-2 hover:text-gray-300 transition"
            >
              <User className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
