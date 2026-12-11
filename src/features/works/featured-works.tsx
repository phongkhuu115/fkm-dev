"use client"

import { SectionHeader } from "@/components/common"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

const featured = [
  {
    name: "vHandicap",
    blurb: "Official USGA handicap app used by 100k+ Vietnamese golfers",
    href: "https://play.google.com/store/apps/details?id=com.golfervn.vga.vgagolfer&hl=vi",
    humanCta: "View on Play Store",
    cmd: "$ open play.google.com",
  },
  {
    name: "PickleRank",
    blurb: "Pickleball rankings, tournaments, and court booking in one app",
    href: "https://play.google.com/store/apps/details?id=com.picklerank&hl=en",
    humanCta: "View on Play Store",
    cmd: "$ open play.google.com",
  },
  {
    name: "Hue International Hospital",
    blurb: "Hospital website with booking, CMS, and CRM for patients and staff",
    href: "https://bvquoctehue.com/",
    humanCta: "Visit live site",
    cmd: "$ open live site",
  },
]

export const FeaturedWorks = () => {
  const reduceMotion = useReducedMotion()

  return (
    <section id="featured" className="space-y-4">
      <SectionHeader title="featured" href="/works" hrefTitle="View all works" />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, translateY: 10 }}
        whileInView={{ opacity: 1, translateY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="border border-primary rounded-md overflow-hidden"
      >
        <div className="border-b border-primary/40 px-4 py-2 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <span>
            <span className="text-success">$ ls</span>
            <span className="text-white/70"> ~/shipped</span>
          </span>
          <span className="text-white/50 text-xs sm:text-sm">Selected products I helped ship</span>
        </div>
        <ul className="divide-y divide-primary/20">
          {featured.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2 px-4 py-3 hover:bg-primary/5 transition-colors sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="min-w-0">
                  <span className="text-white font-medium block">{item.name}</span>
                  <span className="text-white/65 text-sm block mt-0.5">
                    {item.blurb}
                  </span>
                </span>
                <span className="shrink-0 text-left sm:text-right">
                  <span className="text-primary text-sm font-medium block">{item.humanCta}</span>
                  <span className="text-success/80 text-xs block">{item.cmd}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-primary/40 px-4 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <Link href="/works" className="text-primary text-sm hover:underline">
            See full project write-ups
          </Link>
          <span className="text-success/70 text-xs">$ cd /works →</span>
        </div>
      </motion.div>
    </section>
  )
}
