"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { VetLog } from "@/lib/mock-data"
import { Activity, Syringe, Stethoscope, Scissors } from "lucide-react"

interface VetLogsTimelineProps {
  logs: VetLog[]
}

const typeIcons = {
  checkup: Stethoscope,
  vaccination: Syringe,
  treatment: Activity,
  surgery: Scissors,
}

const typeColors = {
  checkup: "from-blue-500 to-blue-600",
  vaccination: "from-emerald-500 to-emerald-600",
  treatment: "from-amber-500 to-amber-600",
  surgery: "from-red-500 to-red-600",
}

export function VetLogsTimeline({ logs }: VetLogsTimelineProps) {
  const sortedLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card className="glass-strong">
      <CardHeader>
        <CardTitle>Medical History Timeline</CardTitle>
        <p className="text-sm text-muted-foreground">Chronological record of all veterinary visits</p>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-6">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-transparent" />

          {sortedLogs.map((log, index) => {
            const Icon = typeIcons[log.type]
            return (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-16"
              >
                {/* Icon */}
                <div
                  className={`absolute left-0 w-12 h-12 rounded-xl bg-gradient-to-br ${typeColors[log.type]} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="glass rounded-xl p-4 hover:border-emerald-500/30 transition-colors border border-border">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{log.livestockName}</h3>
                      <p className="text-sm text-muted-foreground">{new Date(log.date).toLocaleDateString()}</p>
                    </div>
                    <Badge className="capitalize">{log.type}</Badge>
                  </div>
                  <p className="font-medium mb-2">{log.description}</p>
                  <p className="text-sm text-muted-foreground mb-3">{log.notes}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-muted-foreground">Dr. {log.veterinarian}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
