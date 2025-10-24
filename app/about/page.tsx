import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About AgriPulse</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Revolutionizing livestock management through smart technology and data-driven agriculture
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AgriPulse was born from the vision to empower modern farmers with cutting-edge technology.
              We understand the challenges of livestock management - from tracking individual animal health
              to optimizing feed schedules and monitoring growth patterns. Our platform bridges the gap
              between traditional farming practices and digital innovation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              By providing real-time insights, automated alerts, and comprehensive analytics,
              we help farmers make informed decisions that improve animal welfare, increase productivity,
              and ensure sustainable agricultural practices.
            </p>
          </div>
          <div className="glass-strong rounded-2xl p-8">
            <div className="text-center space-y-4">
              <div className="text-4xl font-bold text-primary">10,000+</div>
              <div className="text-muted-foreground">Animals Monitored</div>
              <div className="text-4xl font-bold text-primary">500+</div>
              <div className="text-muted-foreground">Active Farmers</div>
              <div className="text-4xl font-bold text-primary">99.9%</div>
              <div className="text-muted-foreground">Uptime Reliability</div>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-semibold mb-6">Why Choose AgriPulse?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-xl">AI</span>
                </div>
                <h3 className="text-xl font-semibold">AI-Powered Insights</h3>
                <p className="text-muted-foreground">
                  Machine learning algorithms analyze patterns to predict health issues and optimize feeding schedules.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-xl">📱</span>
                </div>
                <h3 className="text-xl font-semibold">Mobile-First Design</h3>
                <p className="text-muted-foreground">
                  Access your farm data anywhere with our responsive design and mobile-optimized interface.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-xl">🔒</span>
                </div>
                <h3 className="text-xl font-semibold">Secure & Reliable</h3>
                <p className="text-muted-foreground">
                  Enterprise-grade security ensures your data is protected while maintaining 99.9% uptime.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold mb-4">Join the Agricultural Revolution</h2>
            <p className="text-muted-foreground mb-6">
              Be part of the future of farming. Start your free trial today and experience the difference
              that smart livestock management can make for your operation.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500">
              <Link href="/signup">Start Free Trial</Link>
            </Button>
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
