import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">404</h2>
      <h3 className="text-2xl font-semibold text-slate-700 mb-6">Page Not Found</h3>
      <p className="text-slate-500 mb-8 max-w-md">
        We couldn't find the page you were looking for. It might have been moved or doesn't exist.
      </p>
      <Button asChild size="lg">
        <Link href="/">Return to Homepage</Link>
      </Button>
    </div>
  )
}
