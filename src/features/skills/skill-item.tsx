"use client"

import { Badge } from "@/components/ui/badge"
import { LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

export const SkillItem = (props: {
  item: {
    skills: string[]
    title: string
    summary: string
    main?: boolean
  }
  icon: LucideIcon
  index: number
}) => {
  const { item, icon: Icon, index } = props
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateY: 12 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: reduceMotion ? 0 : 0.08 * index,
        duration: 0.45,
      }}
      className="relative min-w-0 rounded-lg border border-primary/60 bg-background p-4 pt-5"
    >
      {item.main && (
        <Badge
          variant="outline"
          className="absolute -top-2.5 right-3 border-success/70 bg-background text-success"
        >
          $ primary · Core
        </Badge>
      )}

      <div className="mb-1 flex items-center gap-2">
        <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
      </div>
      <p className="mb-3 text-xs leading-relaxed text-white/70">{item.summary}</p>

      <div className="mb-3 h-px bg-primary/50" />

      <div className="flex flex-wrap gap-1.5">
        {item.skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="border-primary/55 bg-primary/10 font-primary text-xs font-medium text-primary"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </motion.div>
  )
}
