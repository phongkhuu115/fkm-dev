import { Achievements, Projects } from "@/features/works";
import { Fragment } from "react";

export const dynamic = "force-static";

export default function Works() {
  return (
    <div className="space-y-8 mt-8 pb-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-white">Work I&apos;ve helped ship into the world</h1>
        <p className="text-white/60 text-sm">
          Product outcomes first — tech details and terminal flavor underneath.
        </p>
      </div>
      <Projects />
      <Achievements />
    </div>
  )
}