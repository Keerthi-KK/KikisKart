import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { CartItem, WishlistItem, Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import logoImage from "@assets/Logo png_1756100384017.png";

export default function Header() {
  const [location] = useLocation();
  const {
    setCartOpen,
    setWishlistOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
    searchQuery,
    setSearchQuery,
  } = useStore();
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  // Fetch cart items count
  const { data: cartItems = [] } = useQuery<
    (CartItem & { product: Product })[]
  >({
    queryKey: ["/api/cart"],
  });

  // Fetch wishlist items count
  const { data: wishlistItems = [] } = useQuery<
    (WishlistItem & { product: Product })[]
  >({
    queryKey: ["/api/wishlist"],
  });

  const cartCount = cartItems.length;
  const wishlistCount = wishlistItems.length;

  const navigation = [
    {
      name: "Sarees",
      href: "/sarees",
      dropdown: [
        { name: "Silk Sarees", href: "/sarees?subcategory=silk" },
        { name: "Cotton Sarees", href: "/sarees?subcategory=cotton" },
        { name: "Handloom Sarees", href: "/sarees?subcategory=handloom" },
        { name: "Festive Sarees", href: "/sarees?subcategory=festive" },
      ],
    },
    {
      name: "Accessories",
      href: "/accessories",
      dropdown: [
        { name: "Jumkas", href: "/accessories?subcategory=jumkas" },
        { name: "Invisible Chains", href: "/accessories?subcategory=chains" },
        { name: "Hair Clips", href: "/accessories?subcategory=clips" },
        { name: "Bands", href: "/accessories?subcategory=bands" },
      ],
    },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className="sticky-header sticky top-0 z-50 h-20 flex items-center 
             bg-gradient-to-b from-[#0918af] to-[#3a0274] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <img
                src={logoImage}
                alt="Kiki's Kart Logo"
                className="h-20 w-auto cursor-pointer mr-8"
                data-testid="logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 mr-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link href={item.href}>
                  <span
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      location === item.href
                        ? "text-brand-primary"
                        : "text-white hover:text-brand-primary"
                    }`}
                    data-testid={`nav-${item.name
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {item.name}
                  </span>
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2">
                      {item.dropdown.map((subItem) => (
                        <Link key={subItem.name} href={subItem.href}>
                          <span
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                            data-testid={`dropdown-${subItem.name
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {subItem.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search, Wishlist, Cart */}
          <div className="flex items-center space-x-4 mr-6">
            {/* Desktop Search */}
            <div className="relative hidden sm:block">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2"
                data-testid="search-input"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>

            {/* Mobile Search Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden"
              onClick={() => setIsSearchVisible(!isSearchVisible)}
              data-testid="mobile-search-toggle"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Wishlist */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setWishlistOpen(true)}
              className="text-white hover:text-red-500 relative"
              data-testid="wishlist-button"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center"
                  data-testid="wishlist-count"
                >
                  {wishlistCount}
                </span>
              )}
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCartOpen(true)}
              className="text-white hover:text-brand-primary relative"
              data-testid="cart-button"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-brand-primary text-white text-xs rounded-full h-4 w-4 flex items-center justify-center"
                  data-testid="cart-count"
                >
                  {cartCount}
                </span>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchVisible && (
          <div className="sm:hidden py-4 border-t">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2"
                data-testid="mobile-search-input"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="py-4 space-y-4">
              {navigation.map((item) => (
                <div key={item.name} className="space-y-2">
                  <Link href={item.href}>
                    <span
                      className="block px-4 py-2 text-sm font-medium text-gray-700 hover:text-brand-primary cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid={`mobile-nav-${item.name
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {item.name}
                    </span>
                  </Link>
                  {item.dropdown && (
                    <div className="pl-4 space-y-1">
                      {item.dropdown.map((subItem) => (
                        <Link key={subItem.name} href={subItem.href}>
                          <span
                            className="block px-4 py-1 text-sm text-gray-600 hover:text-brand-primary cursor-pointer"
                            onClick={() => setMobileMenuOpen(false)}
                            data-testid={`mobile-dropdown-${subItem.name
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {subItem.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
