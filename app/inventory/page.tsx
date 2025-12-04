"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { IngredientCategory } from "@/components/inventory/ingredient-category"
import { Button } from "@/components/ui/button"

const CATEGORIES = ["Frutta e Verdura", "Latticini", "Carni e Pesce", "Pasta e Riso", "Pantry", "Condimenti", "Bevande"]

export default function InventoryPage() {
  const router = useRouter()
  const { isAuthenticated, inventory, addIngredient, removeIngredient, updateIngredient } = useStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    category: CATEGORIES[0],
    quantity: "",
    notes: "",
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) return

    if (editingId) {
      updateIngredient(editingId, formData)
      setEditingId(null)
    } else {
      addIngredient({
        id: Math.random().toString(),
        ...formData,
      })
    }

    setFormData({ name: "", category: CATEGORIES[0], quantity: "", notes: "" })
    setShowForm(false)
  }

  const handleEdit = (id: string) => {
    const ingredient = inventory.find((i) => i.id === id)
    if (ingredient) {
      setFormData(ingredient)
      setEditingId(id)
      setShowForm(true)
    }
  }

  const groupedByCategory = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = inventory.filter(
        (item) => item.category === cat && item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      return acc
    },
    {} as Record<string, typeof inventory>,
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Cosa Ho in Casa</h1>
        <p className="text-muted-foreground">Gestisci l'inventario dei tuoi ingredienti</p>
      </div>

      {/* Search and Add */}
      <div className="flex gap-4 mb-6 flex-col sm:flex-row">
        <input
          type="text"
          placeholder="Cerca ingrediente..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setFormData({ name: "", category: CATEGORIES[0], quantity: "", notes: "" })
          }}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          + Aggiungi Ingrediente
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            {editingId ? "Modifica Ingrediente" : "Aggiungi Ingrediente"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nome Ingrediente</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Es. Pomodori"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Categoria</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Quantità</label>
                <input
                  type="text"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="Es. 500g"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Note</label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Es. Scadenza domani"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                {editingId ? "Salva Modifiche" : "Aggiungi"}
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                  setFormData({ name: "", category: CATEGORIES[0], quantity: "", notes: "" })
                }}
                variant="outline"
                className="flex-1"
              >
                Annulla
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div>
        {Object.entries(groupedByCategory).map(([category, ingredients]) => (
          <IngredientCategory
            key={category}
            category={category}
            ingredients={ingredients}
            onRemove={removeIngredient}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {/* Empty State */}
      {Object.values(groupedByCategory).every((cats) => cats.length === 0) && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🏠</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Nessun ingrediente ancora</h3>
          <p className="text-muted-foreground">Inizia ad aggiungere ingredienti che hai in casa</p>
        </div>
      )}
    </div>
  )
}
