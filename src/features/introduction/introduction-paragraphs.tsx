"use client"

import { Button } from "@/components"
import { ShowOnEnterView } from "@/components/common"
import { Download } from "lucide-react"
import Link from "next/link"

const RESUME_URL = "https://drive.google.com/file/d/1PNckUQ9W6xDRsOEzobaMaynmKvVfDK1q/view?usp=sharing"

export const IntroductionParagraphs = () => {
  const handleDownloadResume = () => {
    window.open(RESUME_URL, "_blank")
  }

  return (
    <ShowOnEnterView>
      <div className="space-y-6 text-white flex-1">
        <h1 className="font-semibold text-4xl">
          Hi <span className="wave-hand">👋</span>, I&apos;m a <span className="text-primary">Full Stack Developer</span> from Vietnam with a strong focus on web development.
        </h1>
        <p className="text-sm sm:text-base text-white/75 font-primary tracking-wide">
          Full Stack · 2+ years · VG Corp · Vietnam
        </p>
        <p className="text-primary">
          I build robust, scalable web and mobile products — and this site is a bit of a terminal playground on purpose.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="#contact">
            <Button type="button">
              Contact me
            </Button>
          </Link>
          <Button variant="outline" className="flex gap-2" onClick={handleDownloadResume}>
            Download Resume <Download aria-hidden />
          </Button>
        </div>
      </div>
    </ShowOnEnterView>
  )
}
