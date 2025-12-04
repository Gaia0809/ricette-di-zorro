"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { setUser, setIsAuthenticated } = useStore()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Inserisci email e password")
      return
    }

    // Mock authentication
    setUser({
      id: "1",
      name: "Marco Rossi",
      email: email,
      allergies: [],
      dietPreferences: "onnivoro",
    })
    setIsAuthenticated(true)
    router.push("/home")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-white">🍽️</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">RecipeApp</h1>
          <p className="text-muted-foreground">Gestisci le tue ricette</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">{error}</div>}

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tue@email.com"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2"
          >
            Accedi
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Non hai un account?{" "}
            <button
              type="button"
              onClick={() => router.push("/register")}
              className="text-secondary hover:underline font-medium"
            >
              Registrati
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
