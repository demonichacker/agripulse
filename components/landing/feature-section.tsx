"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { useInView } from "framer-motion"
import { useRef } from "react"

interface FeatureSectionProps {
  id: string
  title: string
  description: string
  icon: LucideIcon
  buttonText: string
  buttonHref: string
  gradient: string
  reverse?: boolean
}

export function FeatureSection({
  id,
  title,
  description,
  icon: Icon,
  buttonText,
  buttonHref,
  gradient,
  reverse = false,
}: FeatureSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id={id} ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background gradient blob */}
      <div
        className={`absolute ${reverse ? "left-0" : "right-0"} top-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br ${gradient} opacity-10 blur-3xl rounded-full`}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? "md:grid-flow-dense" : ""}`}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className={reverse ? "md:col-start-2" : ""}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${gradient} mb-6`}
            >
              <Icon className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">{title}</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">{description}</p>
            <Button size="lg" asChild className={`bg-gradient-to-r ${gradient} hover:opacity-90 text-white`}>
              <Link href={buttonHref}>{buttonText}</Link>
            </Button>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={reverse ? "md:col-start-1 md:row-start-1" : ""}
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
                className="glass-strong rounded-3xl p-8 md:p-12"
              >
                <div className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${gradient} opacity-20`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon className={`w-24 h-24 md:w-32 md:h-32 text-gradient-to-br ${gradient}`} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
