"use client"

import { Badge } from "@/components/ui/badge"
import { motion, useReducedMotion } from "motion/react"

export const GeneralItem = (props: { language: string; index: number }) => {
  const { language, index } = props
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateX: -16 }}
      whileInView={{ opacity: 1, translateX: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: reduceMotion ? 0 : 0.08 * index,
        duration: reduceMotion ? 0 : 0.35,
      }}
      className="snap-start shrink-0"
    >
      <Badge
        variant="outline"
        className="h-auto whitespace-nowrap border-tertiary/70 bg-tertiary/25 text-sm text-white"
      >
        {language}
      </Badge>
    </motion.div>
  )
}
