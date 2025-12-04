"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()
  const { setUser, setIsAuthenticated } = useStore()

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name || !email || !password || !confirmPassword) {
      setError("Compila tutti i campi")
      return
    }

    if (password !== confirmPassword) {
      setError("Le password non corrispondono")
      return
    }

    // Mock registration
    setUser({
      id: Math.random().toString(),
      name,
      email,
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
            <span className="text-2xl font-bold">🍽️</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">RecipeApp</h1>
          <p className="text-muted-foreground">Crea il tuo account</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {error && <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">{error}</div>}

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Marco Rossi"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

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

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Conferma Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2"
          >
            Registrati
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Hai già un account?{" "}
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-secondary hover:underline font-medium"
            >
              Accedi
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
