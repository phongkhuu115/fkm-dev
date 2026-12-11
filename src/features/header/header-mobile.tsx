'use client'

import Link from "next/link"
import { Container } from "../layout"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { hrefs, IHref } from "./data"
import { Href } from "./href"
import { contactMethods, IContactMethod } from "../contact-section/data"
import { useState } from "react"

export const HeaderMobile = () => {
  const [open, setOpen] = useState(false)

  const handleOpenChange = (open: boolean) => {
    setOpen(open)
  }

  const renderHref = (href: IHref) => {
    return (
      <div key={href.path} onClick={() => setOpen(false)}>
        <Href href={href} />
      </div>
    )
  }

  const renderContactMethod = (method: IContactMethod) => {
    return (
      <Link
        href={method.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={method.platform}
        className="!text-2xl"
      >
        <method.icon
          className="h-8 w-8 text-tertiary/70 hover:text-tertiary transition-colors duration-300"
          aria-hidden
        />
      </Link>
    )
  }

  return (
    <header className="pt-8 block px-4 sm:hidden">
      <Container>
        <div className="flex justify-between items-center">
          <div>
            <Link href={{
              pathname: "/"
            }} className="text-white font-bold">
              Phong Khuu Minh <span className="text-secondary">(FKM)</span>
            </Link>
          </div>
          <Sheet open={open} onOpenChange={handleOpenChange}>
            <SheetTrigger
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              className="rounded-md p-1"
            >
              <Menu className="text-primary" aria-hidden />
            </SheetTrigger>
            <SheetContent className="w-screen flex flex-col justify-between px-8 py-16">
              <div className="flex flex-col gap-8">
                {hrefs.map(renderHref)}
              </div>
              <div className="flex gap-4 items-center justify-center">
                {contactMethods.map(renderContactMethod)}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container >
    </header>
  )
}