"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = pathname === "/" || pathname === "/register"

  if (isAuthPage) {
    return children
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-4">{children}</main>
      <BottomNav />
    </>
  )
}
