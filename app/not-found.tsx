import Link from 'next/link'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-section-background">
      <div className="text-center px-4">
        <div className="max-w-md mx-auto">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-brand-primary mb-4">404</h1>
            <h2 className="text-heading text-3xl mb-4">Page Not Found</h2>
            <p className="text-body mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>
          
          <div className="space-y-4">
            <Link href="/">
              <Button variant="primary" className="w-full sm:w-auto">
                Go Home
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline-primary" className="w-full sm:w-auto ml-0 sm:ml-4">
                View Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}