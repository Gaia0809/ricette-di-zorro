"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

const ALLERGIES = ["Glutine", "Lattosio", "Arachidi", "Uova", "Pesce", "Frutti di mare", "Frutta secca", "Sesamo"]

const DIETS = [
  { value: "onnivoro", label: "Onnivoro" },
  { value: "vegetariano", label: "Vegetariano" },
  { value: "vegano", label: "Vegano" },
]

export default function ProfilePage() {
  const router = useRouter()
  const { isAuthenticated, user, recipes, inventory, shoppingList, updateProfile } = useStore()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    allergies: [] as string[],
    dietPreferences: "onnivoro" as const,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        allergies: user.allergies,
        dietPreferences: user.dietPreferences,
      })
    }
  }, [user])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({
      name: formData.name,
      email: formData.email,
      allergies: formData.allergies,
      dietPreferences: formData.dietPreferences,
    })
    alert("Profilo aggiornato!")
  }

  const toggleAllergy = (allergy: string) => {
    setFormData({
      ...formData,
      allergies: formData.allergies.includes(allergy)
        ? formData.allergies.filter((a) => a !== allergy)
        : [...formData.allergies, allergy],
    })
  }

  const userRecipes = recipes.filter((r) => r.isUserCreated)

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Il Mio Profilo</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="md:col-span-2 space-y-6">
          {/* User Card */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <span className="text-3xl">👤</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Edit Profile */}
          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-bold text-foreground mb-4">Modifica Profilo</h2>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Allergies */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Allergie e Intolleranze</label>
              <div className="grid grid-cols-2 gap-2">
                {ALLERGIES.map((allergy) => (
                  <button
                    key={allergy}
                    type="button"
                    onClick={() => toggleAllergy(allergy)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.allergies.includes(allergy)
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {allergy}
                  </button>
                ))}
              </div>
            </div>

            {/* Diet Preferences */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Preferenze Dietetiche</label>
              <div className="space-y-2">
                {DIETS.map((diet) => (
                  <label key={diet.value} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="diet"
                      value={diet.value}
                      checked={formData.dietPreferences === diet.value}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dietPreferences: e.target.value as any,
                        })
                      }
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-foreground">{diet.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Salva Modifiche
            </Button>
          </form>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Statistiche</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Ricette Create</p>
                <p className="text-2xl font-bold text-primary">{userRecipes.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ingredienti Tracciati</p>
                <p className="text-2xl font-bold text-primary">{inventory.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Articoli in Lista Spesa</p>
                <p className="text-2xl font-bold text-primary">{shoppingList.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Azioni</h3>
            <Button
              onClick={() => {
                localStorage.clear()
                router.push("/")
              }}
              className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Esci
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
