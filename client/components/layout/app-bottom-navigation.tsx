"use client"

import { usePathname } from "next/navigation"
import { Home } from "lucide-react"

import { Button } from "@/components/ui/button"
import { bottomNavigation } from "@/features/navigation/navigation.config"
import Link from "next/link"

export function AppBottomNavigation() {
  const pathname = usePathname()

  return (
    <footer className="sticky bottom-0 z-50 p-4 pt-0">
      <nav className="grid grid-cols-4 rounded-4xl border bg-linear-to-b from-transparent to-foreground/5 p-0.5 backdrop-blur-md">
        {bottomNavigation.map((navItem) => {
          const Icon = navItem.icon
          const isActive =
            navItem.enabled &&
            (pathname === navItem.href ||
              pathname.startsWith(`${navItem.href}/`))

          return (
            <Button
              key={navItem.label}
              variant={isActive ? "default" : "ghost"}
              disabled={!navItem.enabled}
              size="lg"
              className="py-6"
              asChild
            >
              <Link href={navItem.href}>
                <Icon className="size-5" />
              </Link>
            </Button>
          )
        })}
      </nav>
    </footer>
  )
}
