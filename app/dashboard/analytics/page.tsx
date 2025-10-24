"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockGrowthData, mockLivestock } from "@/lib/mock-data"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

const feedConsumptionData = [
  { month: "Sep", amount: 450 },
  { month: "Oct", amount: 480 },
  { month: "Nov", amount: 520 },
  { month: "Dec", amount: 510 },
  { month: "Jan", amount: 550 },
]

const healthDistribution = [
  { status: "Healthy", count: mockLivestock.filter((l) => l.healthStatus === "healthy").length },
  { status: "Recovering", count: mockLivestock.filter((l) => l.healthStatus === "recovering").length },
  { status: "Sick", count: mockLivestock.filter((l) => l.healthStatus === "sick").length },
  { status: "Critical", count: mockLivestock.filter((l) => l.healthStatus === "critical").length },
]

const weightGrowthData = mockGrowthData["1"]

export default function AnalyticsPage() {
  const avgWeight = Math.round(mockLivestock.reduce((sum, l) => sum + l.weight, 0) / mockLivestock.length)
  const healthyPercentage = Math.round(
    (mockLivestock.filter((l) => l.healthStatus === "healthy").length / mockLivestock.length) * 100,
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Growth Analytics</h1>
        <p className="text-muted-foreground">Comprehensive insights into your livestock performance</p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Average Weight</span>
            <Activity className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold">{avgWeight} kg</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-500">
            <TrendingUp className="w-4 h-4" />
            <span>+8.5% from last month</span>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Health Rate</span>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold">{healthyPercentage}%</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-500">
            <TrendingUp className="w-4 h-4" />
            <span>+5% improvement</span>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Feed Efficiency</span>
            <Activity className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-bold">92%</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-red-500">
            <TrendingDown className="w-4 h-4" />
            <span>-2% from last month</span>
          </div>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Growth Chart */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Weight Growth Trend</CardTitle>
              <p className="text-sm text-muted-foreground">Average weight progression over time</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weightGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: "#10B981", r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Feed Consumption Chart */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Feed Consumption</CardTitle>
              <p className="text-sm text-muted-foreground">Monthly feed usage in kg</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={feedConsumptionData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="amount" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Health Distribution Chart */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Health Status Distribution</CardTitle>
              <p className="text-sm text-muted-foreground">Current health overview</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={healthDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs" />
                  <YAxis dataKey="status" type="category" className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#10B981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Summary */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
              <p className="text-sm text-muted-foreground">Key performance indicators</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                  <p className="text-2xl font-bold">+12.5%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <p className="text-sm text-muted-foreground">Mortality Rate</p>
                  <p className="text-2xl font-bold">0.5%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <p className="text-sm text-muted-foreground">Feed Conversion</p>
                  <p className="text-2xl font-bold">1.8:1</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
