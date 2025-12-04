"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { RecipeCard } from "@/components/recipe/recipe-card"
import { Button } from "@/components/ui/button"

export default function RecipesPage() {
  const router = useRouter()
  const { isAuthenticated, recipes, favorites, important, toggleFavorite, toggleImportant } = useStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = !selectedDifficulty || recipe.difficulty === selectedDifficulty
    const matchesTime =
      !selectedTime ||
      (selectedTime === "30" && recipe.time <= 30) ||
      (selectedTime === "60" && recipe.time > 30 && recipe.time <= 60) ||
      (selectedTime === "60+" && recipe.time > 60)

    return matchesSearch && matchesDifficulty && matchesTime
  })

  const userRecipes = filteredRecipes.filter((r) => r.isUserCreated)
  const onlineRecipes = filteredRecipes.filter((r) => !r.isUserCreated)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Scopri Ricette</h1>
        <p className="text-muted-foreground">{filteredRecipes.length} ricette trovate</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Cerca ricetta..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button onClick={() => setShowFilters(!showFilters)} variant="outline" className="px-4">
            ⚙️ Filtri
          </Button>
          <Button
            onClick={() => router.push("/create-recipe")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            + Nuova
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-card border border-border rounded-lg p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Difficoltà</label>
              <div className="flex gap-2 flex-wrap">
                {["facile", "medio", "difficile"].map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() => setSelectedDifficulty(selectedDifficulty === difficulty ? "" : difficulty)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedDifficulty === difficulty
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tempo di Preparazione</label>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: "Fino a 30 min", value: "30" },
                  { label: "30-60 min", value: "60" },
                  { label: "Più di 60 min", value: "60+" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedTime(selectedTime === option.value ? "" : option.value)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedTime === option.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedDifficulty("")
                setSelectedTime("")
              }}
              variant="outline"
              className="w-full"
            >
              Azzera Filtri
            </Button>
          </div>
        )}
      </div>

      {/* Online Recipes */}
      {onlineRecipes.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ricette Online</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineRecipes.map((recipe) => (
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
      )}

      {/* User Recipes */}
      {userRecipes.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Le Mie Ricette</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userRecipes.map((recipe) => (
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
      )}

      {/* Empty State */}
      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Nessuna ricetta trovata</h3>
          <p className="text-muted-foreground mb-4">Prova a modificare i filtri o la ricerca</p>
          <Button
            onClick={() => router.push("/create-recipe")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Crea una nuova ricetta
          </Button>
        </div>
      )}
    </div>
  )
}
