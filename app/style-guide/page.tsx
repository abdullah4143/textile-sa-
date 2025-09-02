import { Metadata } from 'next'
import { BRAND_COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS } from '../../lib/colors'
import Button from '../../components/Button'
import AnimationWrapper from '../../components/AnimationWrapper'

export const metadata: Metadata = {
  title: 'Style Guide | Textiles S.A',
  description: 'Brand guidelines, colors, typography, and component examples for Textiles S.A',
}

export default function StyleGuidePage() {
  return (
    <AnimationWrapper>
      <div className="min-h-screen section-background py-24 overflow-hidden">
        <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-heading text-5xl mb-6">Brand Style Guide</h1>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Design system and brand guidelines for Textiles S.A. Use these 
              components and colors consistently across all platforms.
            </p>
          </div>

          {/* Brand Colors */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Brand Colors</h2>
            
            {/* Primary Colors */}
            <div className="mb-12">
              <h3 className="text-subheading text-xl mb-6">Primary Colors</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                  <div 
                    className="h-24 rounded-lg mb-4"
                    style={{ backgroundColor: BRAND_COLORS.primary }}
                  ></div>
                  <h4 className="text-subheading text-lg mb-2">Primary</h4>
                  <p className="text-caption mb-1">Deep navy blue for brand identity</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.primary}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-24 rounded-lg mb-4"
                    style={{ backgroundColor: BRAND_COLORS.secondary }}
                  ></div>
                  <h4 className="text-subheading text-lg mb-2">Secondary</h4>
                  <p className="text-caption mb-1">Warm accent orange for highlights</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.secondary}
                  </code>
                </div>
              </div>
            </div>

            {/* Text Colors */}
            <div className="mb-12">
              <h3 className="text-subheading text-xl mb-6">Text Colors</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card">
                  <div 
                    className="h-16 rounded-lg mb-4"
                    style={{ backgroundColor: BRAND_COLORS.text.primary }}
                  ></div>
                  <h4 className="text-subheading text-lg mb-2">Text Primary</h4>
                  <p className="text-caption mb-1">Main body text</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.text.primary}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-16 rounded-lg mb-4"
                    style={{ backgroundColor: BRAND_COLORS.text.secondary }}
                  ></div>
                  <h4 className="text-subheading text-lg mb-2">Text Secondary</h4>
                  <p className="text-caption mb-1">Subtext and labels</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.text.secondary}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-16 rounded-lg mb-4"
                    style={{ backgroundColor: BRAND_COLORS.text.light }}
                  ></div>
                  <h4 className="text-subheading text-lg mb-2">Text Light</h4>
                  <p className="text-caption mb-1">Captions and metadata</p>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.text.light}
                  </code>
                </div>
              </div>
            </div>

            {/* State Colors */}
            <div className="mb-12">
              <h3 className="text-subheading text-xl mb-6">State Colors</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card">
                  <div 
                    className="h-12 rounded-lg mb-3"
                    style={{ backgroundColor: BRAND_COLORS.success }}
                  ></div>
                  <h4 className="text-subheading text-sm mb-1">Success</h4>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.success}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-12 rounded-lg mb-3"
                    style={{ backgroundColor: BRAND_COLORS.error }}
                  ></div>
                  <h4 className="text-subheading text-sm mb-1">Error</h4>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.error}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-12 rounded-lg mb-3"
                    style={{ backgroundColor: BRAND_COLORS.warning }}
                  ></div>
                  <h4 className="text-subheading text-sm mb-1">Warning</h4>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.warning}
                  </code>
                </div>
                
                <div className="card">
                  <div 
                    className="h-12 rounded-lg mb-3"
                    style={{ backgroundColor: BRAND_COLORS.info }}
                  ></div>
                  <h4 className="text-subheading text-sm mb-1">Info</h4>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {BRAND_COLORS.info}
                  </code>
                </div>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Typography</h2>
            
            <div className="card mb-8">
              <h3 className="text-subheading text-xl mb-6">Headings (Montserrat)</h3>
              <div className="space-y-4">
                <div>
                  <h1 className="text-heading text-5xl">Heading 1 - 48px</h1>
                  <code className="text-xs text-muted">font-family: Montserrat, font-weight: 700</code>
                </div>
                <div>
                  <h2 className="text-heading text-4xl">Heading 2 - 36px</h2>
                  <code className="text-xs text-muted">font-family: Montserrat, font-weight: 700</code>
                </div>
                <div>
                  <h3 className="text-heading text-3xl">Heading 3 - 30px</h3>
                  <code className="text-xs text-muted">font-family: Montserrat, font-weight: 700</code>
                </div>
                <div>
                  <h4 className="text-heading text-2xl">Heading 4 - 24px</h4>
                  <code className="text-xs text-muted">font-family: Montserrat, font-weight: 700</code>
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3 className="text-subheading text-xl mb-6">Body Text (Open Sans)</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-body text-lg">
                    Large body text - 18px. Lorem ipsum dolor sit amet, consectetur 
                    adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                  </p>
                  <code className="text-xs text-muted">font-family: Open Sans, font-weight: 400</code>
                </div>
                <div>
                  <p className="text-body text-base">
                    Regular body text - 16px. Lorem ipsum dolor sit amet, consectetur 
                    adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                  </p>
                  <code className="text-xs text-muted">font-family: Open Sans, font-weight: 400</code>
                </div>
                <div>
                  <p className="text-caption">
                    Caption text - 14px. Used for captions, labels, and secondary information.
                  </p>
                  <code className="text-xs text-muted">font-family: Open Sans, font-weight: 400</code>
                </div>
              </div>
            </div>
          </section>

          {/* Buttons */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Button Components</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-subheading text-xl mb-6">Primary Buttons</h3>
                <div className="space-y-4">
                  <div>
                    <Button variant="primary" size="sm">Small Primary</Button>
                    <p className="text-caption mt-2">Small button (px-3 py-2)</p>
                  </div>
                  <div>
                    <Button variant="primary" size="md">Medium Primary</Button>
                    <p className="text-caption mt-2">Default button (px-6 py-3)</p>
                  </div>
                  <div>
                    <Button variant="primary" size="lg">Large Primary</Button>
                    <p className="text-caption mt-2">Large button (px-8 py-4)</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-subheading text-xl mb-6">Secondary Buttons</h3>
                <div className="space-y-4">
                  <div>
                    <Button variant="secondary" size="sm">Small Secondary</Button>
                    <p className="text-caption mt-2">Small secondary button</p>
                  </div>
                  <div>
                    <Button variant="secondary" size="md">Medium Secondary</Button>
                    <p className="text-caption mt-2">Default secondary button</p>
                  </div>
                  <div>
                    <Button variant="secondary" size="lg">Large Secondary</Button>
                    <p className="text-caption mt-2">Large secondary button</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-subheading text-xl mb-6">Outline Buttons</h3>
                <div className="space-y-4">
                  <div>
                    <Button variant="outline-primary">Outline Primary</Button>
                    <p className="text-caption mt-2">Outline primary style</p>
                  </div>
                  <div>
                    <Button variant="outline-secondary">Outline Secondary</Button>
                    <p className="text-caption mt-2">Outline secondary style</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-subheading text-xl mb-6">State Buttons</h3>
                <div className="space-y-4">
                  <div>
                    <Button variant="success">Success Button</Button>
                    <p className="text-caption mt-2">For positive actions</p>
                  </div>
                  <div>
                    <Button variant="error">Error Button</Button>
                    <p className="text-caption mt-2">For destructive actions</p>
                  </div>
                  <div>
                    <Button variant="primary" isLoading>Loading Button</Button>
                    <p className="text-caption mt-2">Loading state with spinner</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Cards */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Card Components</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-subheading text-xl mb-4">Standard Card</h3>
                <p className="text-body mb-4">
                  This is a standard card component with default styling. 
                  It includes hover effects and proper spacing.
                </p>
                <Button variant="outline-primary" size="sm">Learn More</Button>
              </div>
              
              <div className="card-featured">
                <h3 className="text-subheading text-xl mb-4">Featured Card</h3>
                <p className="text-body mb-4">
                  This is a featured card with enhanced styling, border accent, 
                  and more prominent hover effects.
                </p>
                <Button variant="primary" size="sm">Get Started</Button>
              </div>
            </div>
          </section>

          {/* Form Elements */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Form Components</h2>
            
            <div className="card">
              <form className="space-y-6">
                <div>
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-textarea"
                    placeholder="Enter your message here..."
                  ></textarea>
                </div>
                
                <div className="flex gap-4">
                  <Button variant="primary" type="submit">Submit Form</Button>
                  <Button variant="outline-primary" type="button">Cancel</Button>
                </div>
              </form>
            </div>
          </section>

          {/* Usage Guidelines */}
          <section className="mb-20">
            <h2 className="text-heading text-3xl mb-8">Usage Guidelines</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-subheading text-xl mb-4">✅ Do</h3>
                <ul className="text-body space-y-2">
                  <li>• Use only the defined brand colors</li>
                  <li>• Maintain consistent spacing using our scale</li>
                  <li>• Use Montserrat for headings, Open Sans for body</li>
                  <li>• Ensure proper contrast ratios (WCAG AA+)</li>
                  <li>• Apply hover states consistently</li>
                  <li>• Use semantic HTML elements</li>
                </ul>
              </div>
              
              <div className="card">
                <h3 className="text-subheading text-xl mb-4">❌ Don't</h3>
                <ul className="text-body space-y-2">
                  <li>• Use random hex colors or inline styles</li>
                  <li>• Mix different font families arbitrarily</li>
                  <li>• Create inconsistent button sizes or styles</li>
                  <li>• Ignore accessibility guidelines</li>
                  <li>• Use colors that don't meet contrast requirements</li>
                  <li>• Override theme colors without justification</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Color Accessibility */}
          <section>
            <h2 className="text-heading text-3xl mb-8">Accessibility Compliance</h2>
            
            <div className="card">
              <h3 className="text-subheading text-xl mb-4">WCAG AA+ Compliance</h3>
              <p className="text-body mb-6">
                All color combinations in this style guide meet or exceed WCAG AA+ 
                accessibility standards for color contrast. This ensures our content 
                is readable for users with visual impairments.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: BRAND_COLORS.primary, color: BRAND_COLORS.text.onPrimary }}>
                  <p className="font-semibold">Primary/White</p>
                  <p className="text-sm">AAA ✓</p>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: BRAND_COLORS.secondary, color: BRAND_COLORS.text.onSecondary }}>
                  <p className="font-semibold">Secondary/White</p>
                  <p className="text-sm">AAA ✓</p>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: BRAND_COLORS.background, color: BRAND_COLORS.text.primary }}>
                  <p className="font-semibold">Background/Text</p>
                  <p className="text-sm">AAA ✓</p>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: BRAND_COLORS.white, color: BRAND_COLORS.text.primary, border: '1px solid #E5E5E5' }}>
                  <p className="font-semibold">White/Text</p>
                  <p className="text-sm">AAA ✓</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      </div>
    </AnimationWrapper>
  )
}
