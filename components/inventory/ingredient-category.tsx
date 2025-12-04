"use client"

import type { Ingredient } from "@/lib/store"
import { useState } from "react"

interface IngredientCategoryProps {
  category: string
  ingredients: Ingredient[]
  onRemove: (id: string) => void
  onEdit: (id: string) => void
}

const categoryEmojis: Record<string, string> = {
  "Frutta e Verdura": "🥕",
  Latticini: "🧀",
  "Carni e Pesce": "🍖",
  "Pasta e Riso": "🍝",
  Pantry: "🏠",
  Condimenti: "🧂",
  Bevande: "🥤",
}

export function IngredientCategory({ category, ingredients, onRemove, onEdit }: IngredientCategoryProps) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{categoryEmojis[category] || "📦"}</span>
          <span className="font-semibold text-foreground">{category}</span>
          <span className="text-sm text-muted-foreground">({ingredients.length})</span>
        </div>
        <span className="text-lg">{isOpen ? "▼" : "▶"}</span>
      </button>

      {isOpen && (
        <div className="mt-2 space-y-2">
          {ingredients.length === 0 ? (
            <p className="text-sm text-muted-foreground p-3 italic">Nessun ingrediente in questa categoria</p>
          ) : (
            ingredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="flex-grow">
                  <p className="font-medium text-foreground">{ingredient.name}</p>
                  {ingredient.quantity && (
                    <p className="text-sm text-muted-foreground">
                      {ingredient.quantity}
                      {ingredient.notes && ` - ${ingredient.notes}`}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(ingredient.id)}
                    className="px-3 py-1 text-sm hover:bg-primary hover:text-primary-foreground rounded transition-colors"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => onRemove(ingredient.id)}
                    className="px-3 py-1 text-sm hover:bg-destructive hover:text-destructive-foreground rounded transition-colors"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
