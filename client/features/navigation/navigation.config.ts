import {
  ArrowLeftRight,
  FolderTree,
  HandCoins,
  Home,
  LayoutDashboard,
  ReceiptText,
  Settings,
  UserGroup,
  Users,
} from "lucide-react"

export type NavigationItem = {
  label: string
  href: string
  icon: typeof LayoutDashboard
  enabled: boolean
}

export type NavigationGroup = {
  title?: string
  items: NavigationItem[]
}

export const navigationGroups: NavigationGroup[] = [
  {
    items: [
      {
        label: "Overview",
        href: "/overview",
        icon: LayoutDashboard,
        enabled: true,
      },
    ],
  },
  {
    title: "Household",
    items: [
      {
        label: "Expenses",
        href: "/expenses",
        icon: ReceiptText,
        enabled: true,
      },
      {
        label: "Debts",
        href: "/debts",
        icon: HandCoins,
        enabled: true,
      },
      {
        label: "Settlements",
        href: "/settlements",
        icon: ArrowLeftRight,
        enabled: true,
      },
      {
        label: "Categories",
        href: "/categories",
        icon: FolderTree,
        enabled: true,
      },
      {
        label: "Members",
        href: "/members",
        icon: UserGroup,
        enabled: true,
      },
    ],
  },
  {
    title: "General",
    items: [
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        enabled: false,
      },
    ],
  },
]

export const bottomNavigation: NavigationItem[] = [
  {
    label: "Overview",
    href: "/overview",
    icon: Home,
    enabled: true,
  },
  {
    label: "Expenses",
    href: "/expenses",
    icon: ReceiptText,
    enabled: true,
  },
  {
    label: "Debts",
    href: "/debts",
    icon: HandCoins,
    enabled: true,
  },
  {
    label: "Settlements",
    href: "/settlements",
    icon: ArrowLeftRight,
    enabled: true,
  },
]
