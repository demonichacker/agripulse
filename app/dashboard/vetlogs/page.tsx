"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { mockVetLogs } from "@/lib/mock-data"
import { VetLogsTimeline } from "@/components/dashboard/vet-logs-timeline"
import { AddVetLogModal } from "@/components/dashboard/add-vet-log-modal"

export default function VetLogsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const checkups = mockVetLogs.filter((v) => v.type === "checkup").length
  const vaccinations = mockVetLogs.filter((v) => v.type === "vaccination").length
  const treatments = mockVetLogs.filter((v) => v.type === "treatment").length

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Veterinary Logs</h1>
          <p className="text-muted-foreground">Complete medical history and vet visit records</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Vet Log
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-4 gap-4"
      >
        <div className="glass rounded-xl p-6">
          <div className="text-sm text-muted-foreground mb-2">Total Records</div>
          <div className="text-3xl font-bold">{mockVetLogs.length}</div>
        </div>
        <div className="glass rounded-xl p-6">
          <div className="text-sm text-muted-foreground mb-2">Checkups</div>
          <div className="text-3xl font-bold text-blue-500">{checkups}</div>
        </div>
        <div className="glass rounded-xl p-6">
          <div className="text-sm text-muted-foreground mb-2">Vaccinations</div>
          <div className="text-3xl font-bold text-emerald-500">{vaccinations}</div>
        </div>
        <div className="glass rounded-xl p-6">
          <div className="text-sm text-muted-foreground mb-2">Treatments</div>
          <div className="text-3xl font-bold text-amber-500">{treatments}</div>
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <VetLogsTimeline logs={mockVetLogs} />
      </motion.div>

      {/* Add Vet Log Modal */}
      <AddVetLogModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
