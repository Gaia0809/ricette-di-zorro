"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { RecipeCard } from "@/components/recipe/recipe-card"
import { Button } from "@/components/ui/button"

export default function ImportantPage() {
  const router = useRouter()
  const { isAuthenticated, recipes, favorites, important, toggleFavorite, toggleImportant } = useStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const importantRecipes = recipes.filter((r) => important.includes(r.id))

  if (importantRecipes.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Le Tue Ricette Importanti</h1>

        <div className="text-center py-12">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Nessuna ricetta importante</h3>
          <p className="text-muted-foreground mb-4">Marca le ricette importanti per accedervi rapidamente</p>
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
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Le Tue Ricette Importanti</h1>
        <p className="text-muted-foreground">{importantRecipes.length} ricette marcate come importanti</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {importantRecipes.map((recipe) => (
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
  )
}
