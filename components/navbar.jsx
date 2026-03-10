"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoginDialog, OpenAccountDialog } from "@/components/auth-dialogs"

const marketLinks = [
  { href: "/markets/forex", label: "Forex" },
  { href: "/markets/cfds", label: "CFDs" },
  { href: "/markets/indices", label: "Indices" },
  { href: "/markets/commodities", label: "Commodities" },
  { href: "/markets/metals", label: "Precious Metals" },
]

const accountLinks = [
  { href: "/accounts/types", label: "Account Types" },
  { href: "/accounts/deposits-withdrawals", label: "Deposits & Withdrawals" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMarketsOpen, setIsMarketsOpen] = useState(false)
  const [isAccountsOpen, setIsAccountsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/vxness-logo.png"
              alt="VXNESS"
              width={140}
              height={36}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Markets Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsMarketsOpen(true)}
              onMouseLeave={() => setIsMarketsOpen(false)}
            >
              <div className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary cursor-pointer transition-colors py-2">
                Markets <ChevronDown className={`w-4 h-4 transition-transform ${isMarketsOpen ? "rotate-180" : ""}`} />
              </div>
              {isMarketsOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-border py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {marketLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {/* Accounts Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsAccountsOpen(true)}
              onMouseLeave={() => setIsAccountsOpen(false)}
            >
              <div className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary cursor-pointer transition-colors py-2">
                Accounts <ChevronDown className={`w-4 h-4 transition-transform ${isAccountsOpen ? "rotate-180" : ""}`} />
              </div>
              {isAccountsOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-border py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {accountLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/prop-firm" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Prop Firm
            </Link>
            <Link href="/partnership" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Partnership
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <LoginDialog
              trigger={
                <Button variant="ghost" className="text-sm font-medium">
                  Log In
                </Button>
              }
            />
            <OpenAccountDialog
              trigger={
                <Button className="bg-primary hover:bg-primary/90 text-white px-6">
                  Open Account
                </Button>
              }
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              <div className="py-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Markets</p>
                {marketLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm font-medium text-foreground py-2 pl-3 hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="py-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Accounts</p>
                {accountLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm font-medium text-foreground py-2 pl-3 hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link href="/prop-firm" className="block text-sm font-medium text-foreground py-2 pl-3 hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Prop Firm</Link>
              <Link href="/partnership" className="block text-sm font-medium text-foreground py-2 pl-3 hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Partnership</Link>
              <Link href="/about" className="block text-sm font-medium text-foreground py-2 pl-3 hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
              <div className="flex flex-col gap-3 pt-4">
                <LoginDialog
                  trigger={
                    <Button variant="outline" className="w-full">Log In</Button>
                  }
                />
                <OpenAccountDialog
                  trigger={
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white">Open Account</Button>
                  }
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
