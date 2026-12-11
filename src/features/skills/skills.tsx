"use client"

import { SectionHeader } from "@/components/common"
import { GeneralItem } from "./general-item"
import { useCallback, useState } from "react"
import { BookA, Bot, Cloud, CodeXml, Database, MonitorCog, TestTube } from "lucide-react"
import { SkillItem } from "./skill-item"
import { Button } from "@/components/ui/button"

const generals = ['Javascript', 'Typescript', 'Python', 'Mobile App Development', 'Web Development', 'Desktop App Development']

const skillSets = [
  {
    title: "Front End",
    icon: CodeXml,
    skills: ['ReactJS', 'React Native', 'NextJS'],
    main: true
  },
  {
    title: "Back End",
    icon: MonitorCog,
    skills: ['ExpressJS', 'NestJS', 'JWT', 'OAuth2']
  },
  {
    title: "Database",
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'FireStore']
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ['Firebase', 'Cloudflare', 'Google Cloud', 'AWS']
  },
  {
    title: "Automation",
    icon: Bot,
    skills: ['Appium', 'Gauge', 'WebDriverIO', 'Selenium']
  },
  {
    title: "Testing",
    icon: TestTube,
    skills: ['Mocha']
  },
  {
    title: "Others",
    icon: BookA,
    skills: ['Monorepo', 'Lerna', 'Turbo']
  }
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

  const renderSkillSet = useCallback((skillSet: typeof skillSets[0], index: number) => {
    return <SkillItem key={skillSet.title} item={skillSet} icon={skillSet.icon} index={index} />
  }, [])

  return (
    <section id="skills" className="space-y-4">
      <SectionHeader title="skills" />
      <div className="flex items-center gap-3 overflow-x-auto snap-x snap-mandatory pb-1 -mx-1 px-1 md:flex-wrap md:overflow-visible">
        {visibleGenerals.map(renderGeneral)}
        {!showAllGenerals && generals.length > INITIAL_GENERALS && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="font-primary snap-start shrink-0"
            onClick={() => setShowAllGenerals(true)}
          >
            $ ls --more (+{generals.length - INITIAL_GENERALS})
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visibleSkillSets.map(renderSkillSet)}
      </div>
      {!showAllSkills && skillSets.length > INITIAL_SKILL_SETS && (
        <Button
          type="button"
          variant="outline"
          className="font-primary"
          onClick={() => setShowAllSkills(true)}
        >
          $ tree skills --expand (+{skillSets.length - INITIAL_SKILL_SETS} categories)
        </Button>
      )}
    </section>
  )
}
