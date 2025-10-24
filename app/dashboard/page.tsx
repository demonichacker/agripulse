"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, TrendingUp, Calendar, AlertCircle } from "lucide-react"
import { mockLivestock, mockFeedSchedules, mockVetLogs } from "@/lib/mock-data"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const growthData = [
  { month: "Sep", weight: 580 },
  { month: "Oct", weight: 600 },
  { month: "Nov", weight: 625 },
  { month: "Dec", weight: 645 },
  { month: "Jan", weight: 670 },
]

export default function DashboardPage() {
  const totalLivestock = mockLivestock.length
  const pendingFeeds = mockFeedSchedules.filter((f) => !f.completed).length
  const upcomingVetVisits = mockVetLogs.filter((v) => new Date(v.date) > new Date()).length
  const healthAlerts = mockLivestock.filter((l) => l.healthStatus !== "healthy").length

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your livestock today.</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      >
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="cursor-pointer">
          <Card className="glass border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Livestock</CardTitle>
              <Activity className="w-5 h-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalLivestock}</div>
              <p className="text-xs text-muted-foreground mt-1">Active animals</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="cursor-pointer">
          <Card className="glass border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Feeds</CardTitle>
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{pendingFeeds}</div>
              <p className="text-xs text-muted-foreground mt-1">Tasks remaining today</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="cursor-pointer">
          <Card className="glass border-l-4 border-l-amber-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Vet Visits</CardTitle>
              <Calendar className="w-5 h-5 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockVetLogs.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total records</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="cursor-pointer">
          <Card className="glass border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Health Alerts</CardTitle>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{healthAlerts}</div>
              <p className="text-xs text-muted-foreground mt-1">Require attention</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Average Growth Trend</CardTitle>
              <p className="text-sm text-muted-foreground">Weight progression over the last 5 months</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={growthData}>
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
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: "#10B981", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <Card className="glass-strong">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <p className="text-sm text-muted-foreground">Latest updates from your farm</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockVetLogs.slice(0, 4).map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                  >
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 mt-2" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{log.livestockName}</p>
                      <p className="text-xs text-muted-foreground">{log.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(log.date).toLocaleDateString()}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
        <Card className="glass-strong">
          <CardHeader>
            <CardTitle>Health Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["healthy", "sick", "recovering", "critical"].map((status) => {
                const count = mockLivestock.filter((l) => l.healthStatus === status).length
                const colors = {
                  healthy: "from-emerald-500 to-teal-500",
                  sick: "from-red-500 to-orange-500",
                  recovering: "from-amber-500 to-yellow-500",
                  critical: "from-red-600 to-red-800",
                }
                return (
                  <div key={status} className="text-center p-4 rounded-xl glass">
                    <div
                      className={`text-2xl font-bold bg-gradient-to-r ${colors[status as keyof typeof colors]} bg-clip-text text-transparent`}
                    >
                      {count}
                    </div>
                    <p className="text-sm text-muted-foreground capitalize mt-1">{status}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
