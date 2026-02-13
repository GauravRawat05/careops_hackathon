import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 min-w-[320px] overflow-x-hidden">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary-600 flex-shrink-0" />
            <span className="text-xl font-bold text-primary-700 whitespace-nowrap">CareOps</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost" className="whitespace-nowrap">Sign in</Button>
            </Link>
            <Link href="/sign-up">
              <Button className="whitespace-nowrap">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 break-words">
          Unified Operations Platform
          <br className="hidden md:block" />
          <span className="text-primary-600 block mt-2 md:inline md:mt-0">for Service Businesses</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 mb-8 mx-auto max-w-2xl px-4">
          Replace the chaos of disconnected tools. Manage leads, bookings, forms, inbox, and inventory all in one place.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
          <Link href="/sign-up" className="w-full sm:w-auto">
            <Button size="lg" className="text-lg px-8 w-full">
              Start Free Trial
            </Button>
          </Link>
          <Link href="/demo" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="text-lg px-8 w-full">
              Watch Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                📋
              </div>
              <CardTitle>Lead Management</CardTitle>
              <CardDescription>
                Capture and track customer inquiries from custom forms
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                📅
              </div>
              <CardTitle>Booking System</CardTitle>
              <CardDescription>
                Schedule appointments with smart availability management
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                📝
              </div>
              <CardTitle>Form Builder</CardTitle>
              <CardDescription>
                Create custom contact and intake forms with drag-and-drop
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                📨
              </div>
              <CardTitle>Unified Inbox</CardTitle>
              <CardDescription>
                All customer communication in one place with email integration
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                🤖
              </div>
              <CardTitle>Automation</CardTitle>
              <CardDescription>
                Welcome emails, confirmations, reminders - all automatic
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 flex-shrink-0">
                👥
              </div>
              <CardTitle>Staff Management</CardTitle>
              <CardDescription>
                Role-based permissions for your team members
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="bg-gradient-to-r from-primary-600 to-accent-600 border-0 text-white w-full">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to streamline your operations?</h2>
            <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Join service businesses who've replaced tool chaos with CareOps
            </p>
            <Link href="/sign-up" className="inline-block w-full sm:w-auto">
              <Button size="lg" variant="secondary" className="text-lg px-8 w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="h-6 w-6 rounded bg-primary-600 flex-shrink-0" />
              <span className="font-semibold text-neutral-700">CareOps Platform</span>
            </div>
            <p className="text-sm text-neutral-500">
              © 2026 CareOps. Built for the CareOps Hackathon.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
