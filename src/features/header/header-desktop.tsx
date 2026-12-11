"use client"

import Link from "next/link"
import { Container } from "../layout"
import { hrefs } from "./data"
import { Href } from "./href"

export const HeaderDesktop = () => {
  return (
    <header className="pt-8 hidden sm:block">
      <Container>
        <div className="flex justify-between items-center">
          <div>
            <Link href={{
              pathname: "/"
            }} className="text-white font-bold">
              Phong Khuu Minh <span className="text-secondary">(FKM)</span>
            </Link>
          </div>
          <div className="flex items-center gap-8">
            {hrefs.map((href) => (
              <Href key={href.path} href={href} />
            ))}
          </div>
        </div>
      </Container >
    </header>
  )
}