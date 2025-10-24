"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import type { FeedSchedule } from "@/lib/mock-data"
import { Clock, CheckCircle2 } from "lucide-react"

interface FeedTableProps {
  schedules: FeedSchedule[]
}

export function FeedTable({ schedules }: FeedTableProps) {
  const [feedSchedules, setFeedSchedules] = useState(schedules)

  const toggleComplete = (id: string) => {
    setFeedSchedules((prev) =>
      prev.map((schedule) => (schedule.id === id ? { ...schedule, completed: !schedule.completed } : schedule)),
    )
  }

  return (
    <Card className="glass-strong">
      <CardHeader>
        <CardTitle>Today's Feed Schedule</CardTitle>
        <p className="text-sm text-muted-foreground">Manage feeding times and portions</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {feedSchedules.map((schedule, index) => (
            <motion.div
              key={schedule.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                schedule.completed
                  ? "bg-emerald-500/5 border-emerald-500/20"
                  : "glass border-border hover:border-emerald-500/30"
              }`}
            >
              <Checkbox
                checked={schedule.completed}
                onCheckedChange={() => toggleComplete(schedule.id)}
                className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
              />

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <p className="font-semibold text-sm">{schedule.livestockName}</p>
                  <p className="text-xs text-muted-foreground">Animal</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">{schedule.feedType}</p>
                  <p className="text-xs text-muted-foreground">Feed Type</p>
                </div>
                <div>
                  <p className="font-semibold text-sm">{schedule.amount}</p>
                  <p className="text-xs text-muted-foreground">Amount</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <p className="font-semibold text-sm">{schedule.time}</p>
                </div>
              </div>

              {schedule.completed && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
