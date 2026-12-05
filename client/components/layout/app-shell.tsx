import type { ReactNode } from "react"

import { AppHeader } from "./app-header"
import { AppSidebar } from "./app-sidebar"
import { SidebarInset, SidebarProvider } from "../ui/sidebar"
import { AppBottomNavigation } from "./app-bottom-navigation"

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <AppHeader />

        <main className="flex h-full flex-col gap-6 px-4 py-6 lg:px-6">
          {children}
        </main>

        <AppBottomNavigation />
      </SidebarInset>
    </SidebarProvider>
  )
}
