"use client"

import type { Recipe } from "@/lib/store"
import Link from "next/link"

interface RecipeCardProps {
  recipe: Recipe
  onFavoriteToggle?: (id: string) => void
  onImportantToggle?: (id: string) => void
  isFavorite?: boolean
  isImportant?: boolean
}

export function RecipeCard({ recipe, onFavoriteToggle, onImportantToggle, isFavorite, isImportant }: RecipeCardProps) {
  const difficultyColors = {
    facile: "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100",
    medio: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100",
    difficile: "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100",
  }

  const availableIngredients = recipe.ingredients.filter((ing) => ing.available).length
  const totalIngredients = recipe.ingredients.length
  const completionPercent = Math.round((availableIngredients / totalIngredients) * 100)

  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="w-full h-32 sm:h-40 bg-muted overflow-hidden">
          <img
            src={recipe.image || "/placeholder.svg?query=recipe"}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2">{recipe.title}</h3>

          {/* Info badges */}
          <div className="flex gap-2 mb-3 flex-wrap">
            <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">⏱️ {recipe.time}min</span>
            <span className={`text-xs px-2 py-1 rounded ${difficultyColors[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
          </div>

          {/* Ingredients completion bar */}
          <div className="mb-3 flex-grow">
            <div className="text-xs text-muted-foreground mb-1">
              Ingredienti: {availableIngredients}/{totalIngredients}
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2 border-t border-border">
            <button
              onClick={(e) => {
                e.preventDefault()
                onFavoriteToggle?.(recipe.id)
              }}
              className={`text-lg transition-colors ${isFavorite ? "text-secondary" : "text-muted-foreground"}`}
            >
              ❤️
            </button>
            <button
              onClick={(e) => {
                e.preventDefault()
                onImportantToggle?.(recipe.id)
              }}
              className={`text-lg transition-colors ${isImportant ? "text-secondary" : "text-muted-foreground"}`}
            >
              ⭐
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
