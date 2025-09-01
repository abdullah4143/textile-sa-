'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { MAIN_NAVIGATION, COMPANY_INFO } from '../lib/constants'
import Button from './Button'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      {/* Top Bar - Using Brand Colors */}
      <div className="hidden lg:block py-2" style={{ backgroundColor: 'var(--brand-primary)' }}>
        <div className="section-container">
          <div className="flex justify-between items-center text-sm" style={{ color: 'var(--text-on-primary)' }}>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+92-21-3456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@textilespakilistan.com</span>
              </div>
            </div>
            <div className="text-sm font-medium">
              Premium Quality Textiles Since 1985
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Using Brand Colors */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'shadow-lg' 
          : 'shadow-md'
      }`} style={{ 
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.90)',
        backdropFilter: 'blur(8px)'
      }}>
        <div className="section-container">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <span 
                  className="font-bold text-lg"
                  style={{ color: 'var(--text-on-primary)' }}
                >
                  T
                </span>
              </div>
              <div>
                <div className="text-heading font-bold text-xl">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-caption hidden sm:block">
                  Premium Textiles
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {MAIN_NAVIGATION.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-brand-primary ${
                    pathname === item.href 
                      ? 'nav-link-active' 
                      : 'nav-link'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Link
                href="/contact"
                className="hidden sm:inline-flex btn-primary text-sm"
              >
                Get Quote
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 rounded-lg transition-colors duration-300"
                style={{ 
                  backgroundColor: isMobileMenuOpen ? 'var(--hover-background)' : 'transparent',
                  color: 'var(--text-primary)'
                }}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div 
            className="lg:hidden shadow-lg"
            style={{ 
              backgroundColor: 'var(--brand-white)',
              borderTop: '1px solid var(--border-light)'
            }}
          >
            <div className="section-container py-4">
              <nav className="space-y-4">
                {MAIN_NAVIGATION.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block text-base font-medium py-2 transition-colors duration-300 ${
                      pathname === item.href 
                        ? 'text-brand-primary' 
                        : 'nav-link'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div 
                  className="pt-4"
                  style={{ borderTop: '1px solid var(--border-light)' }}
                >
                  <Link 
                    href="/contact"
                    className="btn-primary w-full text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get Quote
                  </Link>
                </div>
                
                <div className="pt-4 space-y-2 text-sm text-caption">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>+92-21-3456-7890</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>info@textilespakilistan.com</span>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  )
}