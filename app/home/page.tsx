"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { mockRecipes } from "@/lib/mock-data"
import { RecipeCard } from "@/components/recipe/recipe-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()
  const { user, isAuthenticated, favorites, important, recipes, toggleFavorite, toggleImportant, addRecipe } =
    useStore()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  // Initialize mock recipes on first load
  useEffect(() => {
    if (recipes.length === 0 && isClient) {
      mockRecipes.forEach((recipe) => addRecipe(recipe))
    }
  }, [isClient, recipes.length, addRecipe])

  if (!isClient || !user) {
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      {/* Welcome section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Benvenuto, {user.name.split(" ")[0]}!</h1>
        <p className="text-muted-foreground">Scopri ricette deliziose con gli ingredienti che hai a casa</p>
      </div>

      {/* Quick access cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link href="/recipes">
          <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-3xl mb-2">🔍</div>
            <h3 className="font-semibold text-foreground">Cerca Ricetta</h3>
            <p className="text-sm text-muted-foreground">Trova ricette facili da fare</p>
          </div>
        </Link>

        <Link href="/inventory">
          <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-3xl mb-2">🏠</div>
            <h3 className="font-semibold text-foreground">Cosa Ho in Casa</h3>
            <p className="text-sm text-muted-foreground">Gestisci i tuoi ingredienti</p>
          </div>
        </Link>

        <Link href="/shopping">
          <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-3xl mb-2">🛒</div>
            <h3 className="font-semibold text-foreground">Lista Spesa</h3>
            <p className="text-sm text-muted-foreground">Acquisti da fare</p>
          </div>
        </Link>
      </div>

      {/* Suggested recipes */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Ricette Suggerite di Oggi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockRecipes.slice(0, 3).map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.id)}
              isImportant={important.includes(recipe.id)}
              onFavoriteToggle={toggleFavorite}
              onImportantToggle={toggleImportant}
            />
          ))}
        </div>
      </div>

      {/* Important recipes section */}
      {important.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">Le Tue Ricette Importanti</h2>
            <Link href="/important">
              <Button variant="outline" className="text-sm bg-transparent">
                Vedi Tutte
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockRecipes
              .filter((r) => important.includes(r.id))
              .slice(0, 3)
              .map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  isImportant={true}
                  onFavoriteToggle={toggleFavorite}
                  onImportantToggle={toggleImportant}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
