import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function FeaturesPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features for Modern Farming</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Discover how AgriPulse transforms livestock management with cutting-edge technology,
            intuitive interfaces, and comprehensive data analytics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Health Monitoring */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">❤️</span>
            </div>
            <h3 className="text-xl font-semibold">Real-Time Health Monitoring</h3>
            <p className="text-muted-foreground">
              Track vital signs, medical history, and vaccination schedules with automated alerts
              for health issues. Get comprehensive health records for every animal in your herd.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Vital signs tracking (temperature, weight, activity)</li>
              <li>• Automated health alerts and notifications</li>
              <li>• Vaccination schedule management</li>
              <li>• Medical history and treatment logs</li>
            </ul>
          </div>

          {/* Feed Management */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">🌾</span>
            </div>
            <h3 className="text-xl font-semibold">Smart Feed Management</h3>
            <p className="text-muted-foreground">
              Create customized feeding schedules, track portions, and monitor nutrition intake.
              Optimize growth with AI-powered feed recommendations based on animal data.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Custom feeding schedule creation</li>
              <li>• Portion tracking and inventory management</li>
              <li>• Nutrition analysis and optimization</li>
              <li>• Feed cost tracking and budgeting</li>
            </ul>
          </div>

          {/* Growth Analytics */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">📈</span>
            </div>
            <h3 className="text-xl font-semibold">Advanced Growth Analytics</h3>
            <p className="text-muted-foreground">
              Visualize growth patterns with interactive charts and track weight, height,
              and development milestones to optimize your livestock management strategy.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Interactive growth charts and trends</li>
              <li>• Performance benchmarking</li>
              <li>• Predictive growth modeling</li>
              <li>• Comparative analytics across herds</li>
            </ul>
          </div>

          {/* Veterinary Logs */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">🏥</span>
            </div>
            <h3 className="text-xl font-semibold">Comprehensive Vet Logs</h3>
            <p className="text-muted-foreground">
              Maintain detailed veterinary records with treatment histories, medication tracking,
              and integration with veterinary professionals for seamless care coordination.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Treatment history and medication logs</li>
              <li>• Veterinary appointment scheduling</li>
              <li>• Lab results and diagnostic tracking</li>
              <li>• Health certificate management</li>
            </ul>
          </div>

          {/* Mobile Access */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">📱</span>
            </div>
            <h3 className="text-xl font-semibold">Mobile-First Experience</h3>
            <p className="text-muted-foreground">
              Access all features from any device with our responsive design. Stay connected
              to your livestock anywhere, anytime with offline capabilities and real-time sync.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Cross-platform mobile app</li>
              <li>• Offline data access and sync</li>
              <li>• Push notifications and alerts</li>
              <li>• Voice-activated commands</li>
            </ul>
          </div>

          {/* Modal Components */}
          <div className="glass-strong rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold">Intuitive Modal Interfaces</h3>
            <p className="text-muted-foreground">
              Streamlined modal components for adding livestock, managing feed, and logging
              veterinary visits with smooth Framer Motion animations and form validation.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Smooth animated modal transitions</li>
              <li>• Form validation and auto-save</li>
              <li>• Bulk operations and batch processing</li>
              <li>• Drag-and-drop file uploads</li>
            </ul>
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Transform Your Farm?</h2>
          <p className="text-muted-foreground mb-6">
            Join thousands of farmers who have revolutionized their operations with AgriPulse.
            Start your free trial and experience the future of livestock management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500">
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent">
              <Link href="/dashboard">View Demo Dashboard</Link>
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
