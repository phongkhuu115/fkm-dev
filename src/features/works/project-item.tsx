"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProjectItemProps {
  project: {
    name: string
    outcome: string
    thumbnail: string
    technologies: string
    generalDescription: () => React.ReactNode
    briefRole: () => React.ReactNode
    link: string
    linkLabel: string
    linkHint: string
  }
  index: number
}

export const ProjectItem = ({ project, index }: ProjectItemProps) => {
  const [previewStatus, setPreviewStatus] = useState<"loading" | "loaded" | "error">("loading")
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.1 * index,
        duration: 0.6
      }}
      className="bg-background border border-primary/30 rounded-lg overflow-hidden hover:border-primary/60 transition-all duration-300 group flex flex-col"
    >
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3
            title={project.name}
            className="text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300 line-clamp-2"
          >
            {project.name}
          </h3>
          <p className="text-white/75 text-sm leading-relaxed">
            {project.outcome}
          </p>
          <div className="h-px bg-primary/30 group-hover:bg-primary transition-colors duration-300"></div>
        </div>

        <div className="relative h-48 bg-background border border-primary/30 overflow-hidden">
          {previewStatus !== "loaded" && (
            <div
              className="absolute inset-0 z-[1] flex items-center justify-center bg-background"
              aria-hidden={previewStatus === "loaded"}
            >
              <p className="text-primary font-mono text-sm tracking-wide">
                {previewStatus === "error" ? "[ preview unavailable" : "[ preview loading"}
                {reduceMotion ? (
                  <span className="text-success">_</span>
                ) : (
                  <motion.span
                    className="text-success"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 0.35, repeatType: "reverse" }}
                  >
                    _
                  </motion.span>
                )}
                {" ]"}
              </p>
            </div>
          )}
          <Image
            src={project.thumbnail}
            alt={`${project.name} thumbnail`}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            onLoadingComplete={() => setPreviewStatus("loaded")}
            onError={() => setPreviewStatus("error")}
            className={cn(
              "object-contain object-center transition-opacity duration-300",
              previewStatus === "loaded"
                ? "opacity-80 group-hover:opacity-100"
                : "opacity-0"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="h-px bg-primary mx-6"></div>

      <div className="p-6 space-y-6 flex flex-col flex-1">
        <div>
          <p className="text-white/50 text-xs mb-1">Tech stack</p>
          <p className="text-primary font-mono text-sm tracking-wide">
            {project.technologies}
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-semibold text-lg">About the Project</h4>
          <div className="text-white/70 text-sm leading-relaxed">
            {project.generalDescription()}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-semibold text-lg">My Role</h4>
          <div className="text-white/70 text-sm leading-relaxed">
            {project.briefRole()}
          </div>
        </div>

        <div className="flex flex-col gap-1 pt-4 mt-auto">
          <Button asChild className="w-full group/btn">
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
              <span>{project.linkLabel}</span>
            </Link>
          </Button>
          <span className="text-center text-success/70 text-xs">{project.linkHint}</span>
        </div>
      </div>
    </motion.div>
  )
}
