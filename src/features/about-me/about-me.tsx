"use client"

import { SectionHeader } from "@/components/common"
import { Button } from "@/components/ui/button"
import { motion, useReducedMotion } from "motion/react"
import Link from "next/link"

const lines = [
  { cmd: "$ whoami", out: "Phong Khuu Minh (FKM)" },
  { cmd: "$ cat ~/role.txt", out: "Full Stack Developer · Vietnam · Web-first, mobile-capable" },
  {
    cmd: "$ echo $FOCUS",
    out: "Robust, scalable apps — Next.js, NestJS, React Native",
  },
  {
    cmd: "$ ls ~/interests",
    out: "offline-first · auth systems · DX tooling · pickleball brackets (seriously)",
  },
  {
    cmd: "$ cat ~/now.md",
    out: "Building products at VG Corp · shipping side quests when the terminal is quiet",
  },
]

export const AboutMe = () => {
  const reduceMotion = useReducedMotion()

  return (
    <section className="mt-8 space-y-8 pb-12">
      <SectionHeader title="about-me" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, translateY: 12 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ duration: 0.45 }}
        className="space-y-4"
      >
        <div className="space-y-3 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Hi — I&apos;m Phong, a Full Stack Developer in Vietnam.
          </h1>
          <p className="text-white/75 leading-relaxed">
            I currently work at VG Corp building web and mobile products. Outside the day job,
            I ship side projects and keep this site a little terminal-flavored on purpose —
            personality included, résumé facts still easy to find.
          </p>
          <p className="text-sm text-white/55 font-primary">
            Full Stack · 2+ years · VG Corp · Open to interesting conversations
          </p>
        </div>

        <div className="border border-primary rounded-md overflow-hidden">
          <div className="border-b border-primary/40 px-4 py-2 text-sm text-primary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span className="flex items-center gap-2">
              <span className="text-success">●</span>
              <span>session://about-me</span>
            </span>
            <span className="text-white/50 text-xs sm:text-sm">Same story, terminal edition</span>
          </div>

          <div className="p-4 sm:p-6 space-y-5 font-primary text-sm sm:text-base">
            {lines.map((line, index) => (
              <motion.div
                key={line.cmd}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduceMotion ? 0 : 0.12 * (index + 1), duration: 0.35 }}
                className="space-y-1"
              >
                <p>
                  <span className="text-success">{line.cmd}</span>
                </p>
                <p className="text-white/85 pl-4 border-l border-primary/40">
                  {line.out}
                </p>
              </motion.div>
            ))}

            <p className="text-success pt-2">
              $ pwd
              <span className="text-white/70"> /home/fkm/about-me</span>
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
            </p>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/works">
            View my work
            <span className="text-xs opacity-70 ml-1">$ cd /works</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#contact">
            Contact me
            <span className="text-xs opacity-70 ml-1">$ mail</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </section>
  )
}
