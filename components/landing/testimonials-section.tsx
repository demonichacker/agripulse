"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "John Mitchell",
    role: "Dairy Farm Owner",
    content:
      "AgriPulse has transformed how I manage my herd. The health monitoring features caught an issue early, saving me thousands in vet bills.",
    avatar: "/diverse-farmers-harvest.png",
    initials: "JM",
  },
  {
    name: "Sarah Chen",
    role: "Livestock Manager",
    content:
      "The feed management system is incredible. I've optimized our feeding schedules and seen a 20% improvement in growth rates.",
    avatar: "/female-farmer.jpg",
    initials: "SC",
  },
  {
    name: "Michael Rodriguez",
    role: "Ranch Owner",
    content:
      "Best investment I've made for my ranch. The analytics help me make data-driven decisions that have significantly improved profitability.",
    avatar: "/rancher.jpg",
    initials: "MR",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">What Farmers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied farmers who trust AgriPulse for their livestock management
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative h-[400px] md:h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.2 }}
              className="absolute inset-0"
            >
              <Card className="glass-strong p-8 md:p-12 h-full flex flex-col justify-center">
                <Quote className="w-12 h-12 text-emerald-500 mb-6" />
                <p className="text-lg md:text-xl mb-8 text-pretty leading-relaxed">
                  {testimonials[currentIndex].content}
                </p>
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={testimonials[currentIndex].avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-emerald-500 text-white">
                      {testimonials[currentIndex].initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                    <p className="text-muted-foreground">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Indicators */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-blue-600 to-emerald-500 w-8"
                    : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
