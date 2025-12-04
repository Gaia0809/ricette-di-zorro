"use client"

import { useRouter, useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore, type Recipe } from "@/lib/store"
import { Button } from "@/components/ui/button"

export default function RecipeDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { isAuthenticated, recipes, favorites, important, toggleFavorite, toggleImportant, addShoppingItem } =
    useStore()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    const recipeId = params.id as string
    const found = recipes.find((r) => r.id === recipeId)
    setRecipe(found || null)
  }, [isAuthenticated, recipes, params, router])

  if (!isClient || !recipe) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
        <div className="text-center">
          <p className="text-muted-foreground">Ricetta non trovata</p>
          <Button
            onClick={() => router.push("/recipes")}
            className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Torna alle Ricette
          </Button>
        </div>
      </div>
    )
  }

  const isFavorite = favorites.includes(recipe.id)
  const isImportant = important.includes(recipe.id)
  const missingIngredients = recipe.ingredients.filter((ing) => !ing.available)

  const handleAddToShopping = () => {
    missingIngredients.forEach((ing) => {
      addShoppingItem({
        id: Math.random().toString(),
        name: ing.name,
        category: "Vario",
        completed: false,
        quantity: ing.quantity,
      })
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      {/* Image */}
      <div className="mb-6 rounded-lg overflow-hidden">
        <img
          src={recipe.image || "/placeholder.svg?query=recipe"}
          alt={recipe.title}
          className="w-full h-96 object-cover"
        />
      </div>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{recipe.title}</h1>

        {/* Info badges */}
        <div className="flex gap-3 mb-4 flex-wrap">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm font-medium">
            ⏱️ {recipe.time} minuti
          </span>
          <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-lg text-sm font-medium">
            👥 {recipe.servings} porzioni
          </span>
          <span
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              recipe.difficulty === "facile"
                ? "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100"
                : recipe.difficulty === "medio"
                  ? "bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100"
                  : "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100"
            }`}
          >
            {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => toggleFavorite(recipe.id)}
            className={`${
              isFavorite
                ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                : "bg-muted hover:bg-muted/80 text-foreground"
            }`}
          >
            {isFavorite ? "❤️ Saved" : "🤍 Salva"}
          </Button>
          <Button
            onClick={() => toggleImportant(recipe.id)}
            className={`${
              isImportant
                ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                : "bg-muted hover:bg-muted/80 text-foreground"
            }`}
          >
            {isImportant ? "⭐ Importante" : "☆ Importante"}
          </Button>
          {missingIngredients.length > 0 && (
            <Button onClick={handleAddToShopping} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              🛒 Aggiungi a Spesa
            </Button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Ingredients */}
        <div className="md:col-span-1">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Ingredienti</h2>

            <div className="space-y-3">
              {recipe.ingredients.map((ing, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 p-2 rounded ${
                    ing.available ? "bg-green-50 dark:bg-green-950" : "bg-red-50 dark:bg-red-950"
                  }`}
                >
                  <span className="text-lg">{ing.available ? "✓" : "✗"}</span>
                  <div className="flex-grow">
                    <p
                      className={`text-sm font-medium ${
                        ing.available ? "text-green-900 dark:text-green-100" : "text-red-900 dark:text-red-100"
                      }`}
                    >
                      {ing.quantity} {ing.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition */}
          {recipe.calories && (
            <div className="bg-card border border-border rounded-lg p-6 mt-4">
              <h2 className="text-xl font-bold text-foreground mb-4">Informazioni Nutrizionali</h2>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Calorie:</span>
                  <span className="font-semibold text-foreground">{recipe.calories} kcal</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Proteine:</span>
                  <span className="font-semibold text-foreground">{recipe.protein}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Carboidrati:</span>
                  <span className="font-semibold text-foreground">{recipe.carbs}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Grassi:</span>
                  <span className="font-semibold text-foreground">{recipe.fat}g</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="md:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Preparazione</h2>

            <div className="space-y-4">
              {recipe.instructions.map((instruction, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-foreground leading-relaxed">{instruction}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="flex justify-center">
        <Button onClick={() => router.push("/recipes")} variant="outline" className="px-6">
          Torna alle Ricette
        </Button>
      </div>
    </div>
  )
}
