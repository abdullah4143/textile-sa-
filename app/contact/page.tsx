'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { CONTACT_INFO, COMPANY_INFO } from '../../lib/constants'
import { STOCK_IMAGES } from '../../lib/images'

// Note: This would be dynamic in a real app with proper metadata handling
const metadata: Metadata = {
  title: 'Contact Us | Textiles S.A - Get in Touch for Premium Textile Solutions',
  description: 'Contact Textiles S.A for premium textile manufacturing, custom orders, and wholesale inquiries. Located in Karachi, Pakistan.',
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    productInterest: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          subject: '',
          message: '',
          productInterest: ''
        })
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false)
        }, 5000)
      } else {
        setError(result.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      console.error('Submission error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <AnimationWrapper>
      <div className="pt-20 overflow-hidden">
        {/* Hero Section */}
        <section 
          className="animate-hero relative py-24 lg:py-32 bg-cover bg-center"
          style={{
            backgroundImage: `url(${STOCK_IMAGES.contactHero})`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="animate-hero-headline font-playfair font-bold text-5xl lg:text-6xl xl:text-7xl text-white mb-6">
              Contact Us
            </h1>
            <p className="animate-hero-tagline text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto">
              Get in touch to discuss your textile needs
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="animate-section py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className="animate-fade-in-left">
                <SectionHeading
                  title="Send us a Message"
                  subtitle="Get in Touch"
                  description="Fill out the form below and we'll get back to you within 24 hours"
                />
                
                <form onSubmit={handleSubmit} className="animate-form-fade-in mt-8 space-y-6">
                  <div className="animate-form-field-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                  <div className="animate-form-field-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Your company name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="animate-form-field-3">
                  <label htmlFor="productInterest" className="block text-sm font-medium text-gray-700 mb-2">
                    Product Interest
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  >
                    <option value="">Select a product category</option>
                    <option value="home-textiles">Home Textiles</option>
                    <option value="terry-towels">Terry Towels</option>
                    <option value="institutional">Institutional Linens</option>
                    <option value="fabrics">Fabrics</option>
                    <option value="garments">Garments</option>
                    <option value="custom">Custom Manufacturing</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Brief subject of your inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Please provide details about your requirements, quantities, timeline, etc."
                  />
                </div>

                {/* Success Message */}
                {isSubmitted && (
                  <div className="animate-form-field-success bg-green-50 border border-green-200 rounded-xl p-4 text-green-700">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <p className="font-medium">Message sent successfully!</p>
                    </div>
                    <p className="text-sm mt-1">We'll get back to you within 24 hours.</p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="animate-form-field-error bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
                    <p className="text-sm">{error}</p>
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-yellow-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div className="animate-fade-in-right">
              <SectionHeading
                title="Contact Information"
                subtitle="Reach Out"
                description="We're here to help with all your textile needs. Get in touch through any of these channels."
              />
              
              <div className="mt-8 space-y-8">
                {/* Address */}
                <div className="animate-fade-in-up flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-600">
                      {CONTACT_INFO.address.street}<br />
                      {CONTACT_INFO.address.city}, {CONTACT_INFO.address.state} {CONTACT_INFO.address.zip}<br />
                      {CONTACT_INFO.address.country}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="animate-fade-in-up flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone</h3>
                    <div className="space-y-1">
                      <p className="text-gray-600">Main: {CONTACT_INFO.phone.main}</p>
                      <p className="text-gray-600">Sales: {CONTACT_INFO.phone.sales}</p>
                      <p className="text-gray-600">Support: {CONTACT_INFO.phone.support}</p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="animate-fade-in-up flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                    <div className="space-y-1">
                      <p className="text-gray-600">General: {CONTACT_INFO.email.main}</p>
                      <p className="text-gray-600">Sales: {CONTACT_INFO.email.sales}</p>
                      <p className="text-gray-600">Support: {CONTACT_INFO.email.support}</p>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="animate-fade-in-up flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Hours</h3>
                    <div className="space-y-1">
                      <p className="text-gray-600">Monday - Friday: {CONTACT_INFO.hours.weekdays}</p>
                      <p className="text-gray-600">Saturday: {CONTACT_INFO.hours.saturday}</p>
                      <p className="text-gray-600">Sunday: {CONTACT_INFO.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>

        {/* Map Section */}
        <section className="animate-section py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Our Location"
              subtitle="Visit Us"
              description="Located in the heart of Karachi's industrial area, we welcome visitors to our facility"
              centered
            />
            
            <div className="animate-fade-in-up mt-12 bg-white p-6 rounded-2xl shadow-lg">
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-center">
                Interactive map would be embedded here<br />
                <span className="text-sm">Google Maps integration</span>
              </p>
            </div>
          </div>
        </div>
        </section>

        {/* CTA Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="animate-fade-in-up font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="animate-fade-in-up text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Let's discuss your textile requirements and see how we can help 
              bring your vision to life with our quality products and services.
            </p>
            
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${CONTACT_INFO.phone.main}`}
                className="hover-scale bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              >
                Call Us Now
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email.main}`}
                className="hover-scale border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 hover:text-white transition-colors"
              >
                Send Email
            </a>
          </div>
        </div>
      </section>
      </div>
    </AnimationWrapper>
  )
}