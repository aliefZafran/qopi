"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [customerUrl, setCustomerUrl] = useState("")
  const [baristaUrl, setBaristaUrl] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCustomerUrl(`${window.location.origin}/customer`)
      setBaristaUrl(`${window.location.origin}/barista`)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary via-background to-background">
      <main className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-primary mb-4">Qópi</h1>
          <p className="text-xl text-muted-foreground">Event-Based Coffee Ordering System</p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Customer Interface Card */}
          <div className="bg-card border border-border rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">Customer Interface</h2>
              <p className="text-muted-foreground mb-6">Guests scan QR code and order instantly</p>
            </div>

            <ul className="space-y-3 mb-8 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Browse menu with prices</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Add items to cart</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Place order with optional name</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Track order status in real-time</span>
              </li>
            </ul>

            <a
              href={customerUrl}
              className="block text-center bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              View Customer Interface
            </a>
          </div>

          {/* Barista Interface Card */}
          <div className="bg-card border border-border rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">Barista Dashboard</h2>
              <p className="text-muted-foreground mb-6">Manage orders and menu in real-time</p>
            </div>

            <ul className="space-y-3 mb-8 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>View incoming orders instantly</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Update order status (pending → preparing → ready)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Manage menu items and availability</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Generate and print QR codes</span>
              </li>
            </ul>

            <a
              href={baristaUrl}
              className="block text-center bg-accent text-accent-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              View Barista Dashboard
            </a>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-secondary rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">How It Works</h3>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                1
              </div>
              <p className="font-medium mb-2">Barista Setup</p>
              <p className="text-muted-foreground text-xs">Generate QR code at event</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                2
              </div>
              <p className="font-medium mb-2">Guest Orders</p>
              <p className="text-muted-foreground text-xs">Scan QR and place order</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                3
              </div>
              <p className="font-medium mb-2">Real-Time Updates</p>
              <p className="text-muted-foreground text-xs">Dashboard updates instantly</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                4
              </div>
              <p className="font-medium mb-2">Guest Tracks</p>
              <p className="text-muted-foreground text-xs">See when order is ready</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">MVP Features</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">Simple & Fast</p>
              <p className="text-muted-foreground">No sign-ups, no friction. Scan and order instantly.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">Real-Time Sync</p>
              <p className="text-muted-foreground">Orders and status updates reflect instantly across all devices.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">Mobile-First</p>
              <p className="text-muted-foreground">Optimized for phones and tablets at events.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">Menu Control</p>
              <p className="text-muted-foreground">Barista can disable/edit items in real-time.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">QR Code Ready</p>
              <p className="text-muted-foreground">Generate, print, and distribute codes for your event.</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="font-bold mb-2">Clear Status Flow</p>
              <p className="text-muted-foreground">Pending → Preparing → Ready keeps everyone aligned.</p>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-card border border-border rounded-lg p-8 text-center text-sm text-muted-foreground">
          <p className="mb-2 font-medium">Built with</p>
          <p>Next.js App Router • React • Tailwind CSS • In-Memory Store • TypeScript</p>
        </div>
      </main>
    </div>
  )
}
