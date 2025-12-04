"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { useState } from "react"

export function Header() {
  const router = useRouter()
  const { user, setIsAuthenticated, setUser } = useStore()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    router.push("/")
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/home" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🍽️</span>
          <span className="hidden sm:inline text-primary">RecipeApp</span>
        </Link>

        <div className="flex items-center gap-4">
          {user && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted"
              >
                <span className="text-sm">{user.name.split(" ")[0]}</span>
                <span>👤</span>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm hover:bg-muted"
                    onClick={() => setShowMenu(false)}
                  >
                    Il Mio Profilo
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-destructive"
                  >
                    Esci
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
