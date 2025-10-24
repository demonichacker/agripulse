"use client"

import { HeroSlider } from "@/components/landing/hero-slider"
import { LandingNavbar } from "@/components/landing/landing-navbar"
import { FeatureSection } from "@/components/landing/feature-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { Footer } from "@/components/landing/footer"
import { Activity, Beef, LineChart, Smartphone } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <LandingNavbar />
      <HeroSlider />

      {/* Livestock Health Monitoring Section */}
      <FeatureSection
        id="health"
        title="Livestock Health Monitoring"
        description="Track vital signs, medical history, and vaccination schedules. Get real-time alerts for health issues and maintain comprehensive health records for every animal."
        icon={Activity}
        buttonText="View Health Logs"
        buttonHref="/dashboard/vetlogs"
        gradient="from-blue-600 to-emerald-500"
      />

      {/* Feed Management Section */}
      <FeatureSection
        id="feed"
        title="Feed Management"
        description="Create customized feeding schedules, track portions, and monitor nutrition intake. Ensure optimal growth with data-driven feed recommendations."
        icon={Beef}
        buttonText="Manage Feed"
        buttonHref="/dashboard/feed"
        gradient="from-emerald-500 to-teal-500"
        reverse
      />

      {/* Growth Analytics Section */}
      <FeatureSection
        id="analytics"
        title="Growth Analytics"
        description="Visualize growth patterns with interactive charts. Track weight, height, and development milestones to optimize your livestock management strategy."
        icon={LineChart}
        buttonText="View Analytics"
        buttonHref="/dashboard/analytics"
        gradient="from-teal-500 to-blue-600"
      />

      {/* Mobile Access Section */}
      <FeatureSection
        id="mobile"
        title="Mobile Access"
        description="Manage your farm on the go. Access all features from any device with our responsive design. Stay connected to your livestock anywhere, anytime."
        icon={Smartphone}
        buttonText="Get Started"
        buttonHref="/signup"
        gradient="from-blue-600 to-purple-600"
        reverse
      />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}
