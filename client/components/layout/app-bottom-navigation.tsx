"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { bottomNavigation } from "@/features/navigation/navigation.config"
import { useIsMobile } from "@/hooks/use-mobile"
import { ExpenseFormButton } from "@/features/expenses"
import { Plus } from "lucide-react"

export function AppBottomNavigation() {
  const pathname = usePathname()
  const isMobile = useIsMobile()

  return (
    <footer
      className={`${isMobile ? "" : "hidden"} sticky bottom-0 z-50 p-4 pt-0`}
    >
      <nav className="flex items-center gap-3">
        <div className="grid w-full grid-cols-4 rounded-4xl border bg-linear-to-b from-transparent to-foreground/5 p-0.5 backdrop-blur-md">
          {bottomNavigation.map((navItem) => {
            const Icon = navItem.icon
            const isActive =
              navItem.enabled &&
              (pathname === navItem.href ||
                pathname.startsWith(`${navItem.href}/`))

            return (
              <Button
                key={navItem.label}
                variant={isActive ? "outline" : "ghost"}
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
        </div>

        <div className="rounded-full border bg-linear-to-b from-transparent to-foreground/5 backdrop-blur-md">
          <ExpenseFormButton>
            <Button size="icon-lg" className="p-6.5">
              <Plus className="size-6" />
            </Button>
          </ExpenseFormButton>
        </div>
      </nav>
    </footer>
  )
}
