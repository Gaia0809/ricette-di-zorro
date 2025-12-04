"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { RecipeCard } from "@/components/recipe/recipe-card"
import { Button } from "@/components/ui/button"

export default function FavoritesPage() {
  const router = useRouter()
  const { isAuthenticated, recipes, favorites, important, toggleFavorite, toggleImportant } = useStore()
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id))

  if (favoriteRecipes.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Le Tue Ricette Preferite</h1>

        <div className="text-center py-12">
          <div className="text-4xl mb-4">❤️</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Nessuna ricetta preferita</h3>
          <p className="text-muted-foreground mb-4">Salva le ricette che ami per trovarle facilmente</p>
          <Button
            onClick={() => router.push("/recipes")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Scopri Ricette
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Le Tue Ricette Preferite</h1>
          <p className="text-muted-foreground">{favoriteRecipes.length} ricette salvate</p>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setViewMode("grid")}
            className={`${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
          >
            ⊞ Grid
          </Button>
          <Button
            onClick={() => setViewMode("list")}
            className={`${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
          >
            ≡ List
          </Button>
        </div>
      </div>

      <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
        {favoriteRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={true}
            isImportant={important.includes(recipe.id)}
            onFavoriteToggle={toggleFavorite}
            onImportantToggle={toggleImportant}
          />
        ))}
      </div>
    </div>
  )
}
