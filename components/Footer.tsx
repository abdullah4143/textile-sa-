import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { MAIN_NAVIGATION, COMPANY_INFO, CONTACT_INFO, PRODUCT_CATEGORIES } from '../lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <div className="font-playfair font-bold text-xl">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-sm text-gray-400">
                  Premium Textiles
                </div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              {COMPANY_INFO.description}
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">{CONTACT_INFO.address.city}, {CONTACT_INFO.address.country}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">{CONTACT_INFO.phone.main}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">{CONTACT_INFO.email.main}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-yellow-600 transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Products</h3>
            <ul className="space-y-3">
              {PRODUCT_CATEGORIES.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products/${category.id}`}
                    className="text-gray-300 hover:text-yellow-600 transition-colors text-sm"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-yellow-600 mb-2">Address</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {CONTACT_INFO.address.street}<br />
                  {CONTACT_INFO.address.city}, {CONTACT_INFO.address.state}<br />
                  {CONTACT_INFO.address.zip}, {CONTACT_INFO.address.country}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-yellow-600 mb-2 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Business Hours
                </h4>
                <div className="text-gray-300 text-sm space-y-1">
                  <div>Mon - Fri: {CONTACT_INFO.hours.weekdays}</div>
                  <div>Saturday: {CONTACT_INFO.hours.saturday}</div>
                  <div>Sunday: {CONTACT_INFO.hours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © {currentYear} {COMPANY_INFO.name}. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-yellow-600 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-yellow-600 transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="hover:text-yellow-600 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              Leading textile manufacturer and exporter from Pakistan. Serving customers worldwide with premium quality products since 1985.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}