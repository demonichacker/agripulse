"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { mockLivestock } from "@/lib/mock-data"
import { LivestockCard } from "@/components/dashboard/livestock-card"
import { AddLivestockModal } from "@/components/dashboard/add-livestock-modal"

export default function LivestockPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Livestock Management</h1>
          <p className="text-muted-foreground">Manage and monitor all your animals in one place</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Livestock
        </Button>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4"
      >
        {["cow", "sheep", "goat", "pig", "chicken"].map((type) => {
          const count = mockLivestock.filter((l) => l.type === type).length
          return (
            <div key={type} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                {count}
              </div>
              <p className="text-sm text-muted-foreground capitalize mt-1">{type}s</p>
            </div>
          )
        })}
      </motion.div>

      {/* Livestock Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockLivestock.map((animal) => (
          <LivestockCard key={animal.id} animal={animal} />
        ))}
      </motion.div>

      {/* Add Livestock Modal */}
      <AddLivestockModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
