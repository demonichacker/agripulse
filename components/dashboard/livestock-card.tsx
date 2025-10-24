"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Livestock } from "@/lib/mock-data"
import { Activity, Calendar, Weight } from "lucide-react"
import Image from "next/image"

interface LivestockCardProps {
  animal: Livestock
}

const healthStatusColors = {
  healthy: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  sick: "bg-red-500/10 text-red-500 border-red-500/20",
  recovering: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  critical: "bg-red-600/10 text-red-600 border-red-600/20",
}

export function LivestockCard({ animal }: LivestockCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <Card className="glass-strong overflow-hidden cursor-pointer group">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={animal.image || "/placeholder.svg"}
            alt={animal.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute top-3 right-3">
            <Badge className={healthStatusColors[animal.healthStatus]}>{animal.healthStatus}</Badge>
          </div>
        </div>

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold">{animal.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {animal.breed} {animal.type}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Age:</span>
            <span className="font-medium">
              {animal.age} {animal.age === 1 ? "year" : "years"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Weight className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Weight:</span>
            <span className="font-medium">{animal.weight} kg</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Activity className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Last Checkup:</span>
            <span className="font-medium">{new Date(animal.lastCheckup).toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
