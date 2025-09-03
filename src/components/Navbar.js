"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Home, Package, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");

  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowMobileMenu(false);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseEnter = () => {
    if (!isMobile) setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsExpanded(false);
      setShowSearch(false);
    }
  };

  const toggleMobileMenu = () => setShowMobileMenu(!showMobileMenu);
  const toggleSearch = () => setShowSearch(!showSearch);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search/${encodeURIComponent(query)}`);
      setQuery("");
      setShowSearch(false);
      setShowMobileMenu(false);
    }
  };

  // expand animation widths
  const baseWidth = 500;
  const hoverWidth = 560;
  const searchWidth = 720;
  const currentWidth = showSearch
    ? searchWidth
    : isExpanded
    ? hoverWidth
    : baseWidth;

  return (
    <>
      {/* Desktop Navbar */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 hidden md:block">
        <div
          style={{ width: currentWidth }}
          className="relative transition-all duration-500 ease-in-out h-14 hover:scale-105"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="absolute inset-0 rounded-full bg-black/20 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/25 transition-all duration-500 ease-in-out" />

          <div className="relative h-full flex items-center px-4 overflow-hidden">
            {/* Logo */}
            <div className="flex items-center space-x-2 flex-shrink-0 mr-6">
              <span className="text-white font-semibold text-sm">Hedamo</span>
            </div>

            {/* Links */}
            <nav className="flex items-center space-x-4 flex-shrink-0">
              <Link
                href="/"
                className="text-white/80 hover:text-white flex items-center space-x-1 hover:scale-110 transition"
              >
                <Home className="w-4 h-4" />
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link
                href="/products"
                className="text-white/80 hover:text-white flex items-center space-x-1 hover:scale-110 transition"
              >
                <Package className="w-4 h-4" />
                <span className="text-sm font-medium">Products</span>
              </Link>
            </nav>

            <div className="flex-grow" />

            {/* Search */}
            <div className="flex items-center space-x-2">
              <div
                onClick={toggleSearch}
                className="cursor-pointer text-white hover:text-white hover:scale-110 transition"
              >
                <Search className="w-4 h-4" />
              </div>
              {showSearch && (
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-48 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:border-white/40 rounded-lg px-3 py-1 text-sm"
                  />
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="fixed top-4 left-4 right-4 z-50 md:hidden">
        <div
          className={`relative transition-all duration-300 ${
            showMobileMenu ? "h-auto" : "h-14"
          }`}
        >
          <div className="absolute inset-0 bg-black/20 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/25 rounded-2xl" />

          <div className="relative">
            {/* Header */}
            <div className="flex items-center justify-between px-4 h-14">
              <span className="text-white font-bold">Hedamo</span>
              <div
                onClick={toggleMobileMenu}
                className="cursor-pointer text-white/80 hover:text-white"
              >
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </div>
            </div>

            {/* Expanded Menu */}
            {showMobileMenu && (
              <div className="px-4 pb-4 space-y-3 border-t border-white/10 pt-4">
                <Link
                  href="/"
                  className="flex items-center space-x-3 text-white/80 hover:text-white"
                >
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/products"
                  className="flex items-center space-x-3 text-white/80 hover:text-white"
                >
                  <Package className="w-4 h-4" />
                  <span>Products</span>
                </Link>

                {/* Mobile Search */}
                <div className="pt-3 border-t border-white/10">
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/80" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="pl-10 w-full bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:border-white/40 rounded-lg px-3 py-2 text-sm"
                    />
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
