"use client"

import { SectionHeader } from "@/components/common"
import { GeneralItem } from "./general-item"
import { useCallback, useState } from "react"
import { BookA, Bot, Cloud, CodeXml, Database, MonitorCog, TestTube } from "lucide-react"
import { SkillItem } from "./skill-item"
import { Button } from "@/components/ui/button"

const generals = [
  "Javascript",
  "Typescript",
  "Python",
  "Mobile App Development",
  "Web Development",
  "Desktop App Development",
]

const skillSets = [
  {
    title: "Front End",
    summary: "UI for web and mobile products",
    icon: CodeXml,
    skills: ["ReactJS", "React Native", "NextJS"],
    main: true,
  },
  {
    title: "Back End",
    summary: "APIs, auth, and service logic",
    icon: MonitorCog,
    skills: ["ExpressJS", "NestJS", "JWT", "OAuth2"],
  },
  {
    title: "Database",
    summary: "Relational and document stores",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "FireStore"],
  },
  {
    title: "Cloud",
    summary: "Hosting, messaging, and infra basics",
    icon: Cloud,
    skills: ["Firebase", "Cloudflare", "Google Cloud", "AWS"],
  },
  {
    title: "Automation",
    summary: "UI and flow test tooling",
    icon: Bot,
    skills: ["Appium", "Gauge", "WebDriverIO", "Selenium"],
  },
  {
    title: "Testing",
    summary: "Unit and integration checks",
    icon: TestTube,
    skills: ["Mocha"],
  },
  {
    title: "Others",
    summary: "Monorepo and shared packages",
    icon: BookA,
    skills: ["Monorepo", "Lerna", "Turbo"],
  },
]

const INITIAL_GENERALS = 3
const INITIAL_SKILL_SETS = 3

export const Skills = () => {
  const [showAllGenerals, setShowAllGenerals] = useState(false)
  const [showAllSkills, setShowAllSkills] = useState(false)

  const visibleGenerals = showAllGenerals ? generals : generals.slice(0, INITIAL_GENERALS)
  const visibleSkillSets = showAllSkills ? skillSets : skillSets.slice(0, INITIAL_SKILL_SETS)

  const renderGeneral = useCallback((language: string, index: number) => {
    return <GeneralItem key={language} language={language} index={index} />
  }, [])

  const renderSkillSet = useCallback((skillSet: (typeof skillSets)[0], index: number) => {
    return <SkillItem key={skillSet.title} item={skillSet} icon={skillSet.icon} index={index} />
  }, [])

  return (
    <section id="skills" className="space-y-4">
      <SectionHeader title="skills" />
      <p className="text-sm text-white/55">
        Core languages and domains first — expand for the full toolkit.
      </p>

      <div className="flex items-center gap-3 overflow-x-auto snap-x snap-mandatory -mx-1 px-1 pb-1 md:flex-wrap md:overflow-visible">
        {visibleGenerals.map(renderGeneral)}
        {!showAllGenerals && generals.length > INITIAL_GENERALS && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="shrink-0 snap-start font-primary"
            onClick={() => setShowAllGenerals(true)}
          >
            <span>Show more</span>
            <span className="text-success/80 text-xs">$ ls --more (+{generals.length - INITIAL_GENERALS})</span>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {visibleSkillSets.map(renderSkillSet)}
      </div>

      {!showAllSkills && skillSets.length > INITIAL_SKILL_SETS && (
        <Button
          type="button"
          variant="outline"
          className="font-primary"
          onClick={() => setShowAllSkills(true)}
        >
          <span>Show more categories</span>
          <span className="text-success/80 text-xs">
            $ tree --expand (+{skillSets.length - INITIAL_SKILL_SETS})
          </span>
        </Button>
      )}
    </section>
  )
}
