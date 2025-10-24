import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have questions about AgriPulse? We're here to help you optimize your livestock management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">📧</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Email Support</h3>
                    <p className="text-muted-foreground">support@agripulse.com</p>
                    <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">📞</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone Support</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri, 8AM-6PM PST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">🏢</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Business Address</h3>
                    <p className="text-muted-foreground">
                      123 Agriculture Way<br />
                      Farm Valley, CA 90210<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">⏰</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <div className="text-muted-foreground text-sm">
                      <p>Monday - Friday: 8:00 AM - 6:00 PM PST</p>
                      <p>Saturday: 9:00 AM - 4:00 PM PST</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-3">
                <Link href="/features" className="block text-muted-foreground hover:text-primary transition-colors">
                  Product Features
                </Link>
                <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                  About AgriPulse
                </Link>
                <Link href="/dashboard" className="block text-muted-foreground hover:text-primary transition-colors">
                  Demo Dashboard
                </Link>
                <Link href="/signup" className="block text-muted-foreground hover:text-primary transition-colors">
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <div className="glass-strong rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <div className="h-10 bg-muted/50 rounded-md border flex items-center px-3">
                    <span className="text-muted-foreground">Your first name</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <div className="h-10 bg-muted/50 rounded-md border flex items-center px-3">
                    <span className="text-muted-foreground">Your last name</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <div className="h-10 bg-muted/50 rounded-md border flex items-center px-3">
                  <span className="text-muted-foreground">your.email@example.com</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <div className="h-10 bg-muted/50 rounded-md border flex items-center px-3">
                  <span className="text-muted-foreground">How can we help you?</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <div className="h-32 bg-muted/50 rounded-md border flex items-start p-3">
                  <span className="text-muted-foreground">Tell us about your farming operation and how we can help...</span>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-emerald-500" disabled>
                Send Message (Coming Soon)
              </Button>
            </div>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                For immediate assistance, please call our support line or email us directly.
                We're committed to helping farmers succeed with AgriPulse.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
