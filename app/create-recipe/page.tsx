"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

export default function CreateRecipePage() {
  const router = useRouter()
  const { isAuthenticated, addRecipe } = useStore()
  const [formData, setFormData] = useState({
    title: "",
    time: 30,
    difficulty: "facile" as const,
    servings: 4,
    ingredients: [{ name: "", quantity: "" }],
    instructions: [""],
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      alert("Inserisci il titolo della ricetta")
      return
    }

    addRecipe({
      id: Math.random().toString(),
      title: formData.title,
      time: formData.time,
      difficulty: formData.difficulty,
      servings: formData.servings,
      ingredients: formData.ingredients.filter((ing) => ing.name.trim()).map((ing) => ({ ...ing, available: false })),
      instructions: formData.instructions.filter((inst) => inst.trim()),
      calories: formData.calories ? Number.parseInt(formData.calories) : undefined,
      protein: formData.protein ? Number.parseInt(formData.protein) : undefined,
      carbs: formData.carbs ? Number.parseInt(formData.carbs) : undefined,
      fat: formData.fat ? Number.parseInt(formData.fat) : undefined,
      isUserCreated: true,
    })

    router.push("/recipes")
  }

  const addIngredientField = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: "", quantity: "" }],
    })
  }

  const addInstructionField = () => {
    setFormData({
      ...formData,
      instructions: [...formData.instructions, ""],
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Crea una Nuova Ricetta</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">Informazioni Base</h2>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Titolo Ricetta</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Es. Pasta Carbonara"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tempo (min)</label>
              <input
                type="number"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: Number.parseInt(e.target.value) })}
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Difficoltà</label>
              <select
                value={formData.difficulty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    difficulty: e.target.value as any,
                  })
                }
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="facile">Facile</option>
                <option value="medio">Medio</option>
                <option value="difficile">Difficile</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Porzioni</label>
              <input
                type="number"
                value={formData.servings}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    servings: Number.parseInt(e.target.value),
                  })
                }
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">Ingredienti</h2>

          {formData.ingredients.map((ing, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={ing.name}
                onChange={(e) => {
                  const newIng = [...formData.ingredients]
                  newIng[idx].name = e.target.value
                  setFormData({ ...formData, ingredients: newIng })
                }}
                placeholder="Nome ingrediente"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="text"
                value={ing.quantity}
                onChange={(e) => {
                  const newIng = [...formData.ingredients]
                  newIng[idx].quantity = e.target.value
                  setFormData({ ...formData, ingredients: newIng })
                }}
                placeholder="Quantità"
                className="w-24 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          ))}

          <Button type="button" onClick={addIngredientField} variant="outline" className="w-full bg-transparent">
            + Aggiungi Ingrediente
          </Button>
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">Preparazione</h2>

          {formData.instructions.map((inst, idx) => (
            <div key={idx} className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Passo {idx + 1}</label>
              <textarea
                value={inst}
                onChange={(e) => {
                  const newInst = [...formData.instructions]
                  newInst[idx] = e.target.value
                  setFormData({ ...formData, instructions: newInst })
                }}
                placeholder="Descrivi il passo..."
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          ))}

          <Button type="button" onClick={addInstructionField} variant="outline" className="w-full bg-transparent">
            + Aggiungi Passo
          </Button>
        </div>

        {/* Nutrition */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-foreground">Informazioni Nutrizionali (opzionale)</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Calorie</label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                placeholder="kcal"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Proteine (g)</label>
              <input
                type="number"
                value={formData.protein}
                onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                placeholder="g"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Carboidrati (g)</label>
              <input
                type="number"
                value={formData.carbs}
                onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                placeholder="g"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Grassi (g)</label>
              <input
                type="number"
                value={formData.fat}
                onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                placeholder="g"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            Salva Ricetta
          </Button>
          <Button type="button" onClick={() => router.push("/recipes")} variant="outline" className="flex-1">
            Annulla
          </Button>
        </div>
      </form>
    </div>
  )
}
