"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ChevronDown, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProjectItemProps {
  project: {
    name: string
    outcome: string
    thumbnail: string
    technologies: string[]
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
  const [detailsOpen, setDetailsOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, translateY: 16 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.08 * index,
        duration: 0.5,
      }}
      className="group flex flex-col overflow-hidden rounded-lg border border-primary/35 bg-background transition-colors duration-300 hover:border-primary/70"
    >
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <h3
            title={project.name}
            className="line-clamp-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary"
          >
            {project.name}
          </h3>
          <p className="text-sm leading-relaxed text-white/75">{project.outcome}</p>
        </div>

        <div className="relative h-52 overflow-hidden border border-primary/25 bg-background">
          {previewStatus !== "loaded" && (
            <div
              className="absolute inset-0 z-[1] flex items-center justify-center bg-background"
              aria-hidden={previewStatus !== "loading"}
            >
              <p className="font-mono text-sm tracking-wide text-primary">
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
                ? "opacity-90 group-hover:opacity-100"
                : "opacity-0"
            )}
          />
        </div>

        <div>
          <p className="mb-2 text-xs text-white/45">Tech stack</p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-primary/55 bg-primary/10 font-primary text-xs font-medium text-primary"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto space-y-3 border-t border-primary/25 px-5 py-4">
        <div className="flex flex-col gap-1">
          <Button asChild className="w-full group/btn">
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:scale-110" />
              <span>{project.linkLabel}</span>
            </Link>
          </Button>
          <span className="text-center text-xs text-success/70">{project.linkHint}</span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full font-primary"
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen((open) => !open)}
        >
          <span>{detailsOpen ? "Hide details" : "Read more"}</span>
          <span className="text-xs text-success/80">
            {detailsOpen ? "$ less" : "$ cat details"}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              detailsOpen && "rotate-180"
            )}
            aria-hidden
          />
        </Button>

        {detailsOpen && (
          <div className="space-y-4 border border-primary/25 bg-background/80 p-4">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-white">About the project</h4>
              <div className="text-sm leading-relaxed text-white/70">
                {project.generalDescription()}
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-white">My role</h4>
              <div className="text-sm leading-relaxed text-white/70">
                {project.briefRole()}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
