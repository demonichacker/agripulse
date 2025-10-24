"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { mockFeedSchedules } from "@/lib/mock-data"
import { FeedTable } from "@/components/dashboard/feed-table"
import { AddFeedModal } from "@/components/dashboard/add-feed-modal"

export default function FeedPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const completedFeeds = mockFeedSchedules.filter((f) => f.completed).length
  const pendingFeeds = mockFeedSchedules.filter((f) => !f.completed).length
  const completionRate = Math.round((completedFeeds / mockFeedSchedules.length) * 100)

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Feed Management</h1>
          <p className="text-muted-foreground">Track and manage feeding schedules for all livestock</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Feed Plan
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Completed Today</span>
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>
          <div className="text-3xl font-bold">{completedFeeds}</div>
        </div>
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Pending Tasks</span>
            <div className="w-3 h-3 rounded-full bg-amber-500" />
          </div>
          <div className="text-3xl font-bold">{pendingFeeds}</div>
        </div>
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Completion Rate</span>
            <div className="w-3 h-3 rounded-full bg-blue-500" />
          </div>
          <div className="text-3xl font-bold">{completionRate}%</div>
        </div>
      </motion.div>

      {/* Feed Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <FeedTable schedules={mockFeedSchedules} />
      </motion.div>

      {/* Add Feed Modal */}
      <AddFeedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
