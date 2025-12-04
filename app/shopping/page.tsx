"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"

const CATEGORIES = ["Frutta e Verdura", "Latticini", "Carni e Pesce", "Pasta e Riso", "Pantry", "Condimenti", "Bevande"]

export default function ShoppingPage() {
  const router = useRouter()
  const { isAuthenticated, shoppingList, addShoppingItem, removeShoppingItem, toggleShoppingItem, clearShoppingList } =
    useStore()

  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    category: CATEGORIES[0],
    quantity: "",
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) return

    addShoppingItem({
      id: Math.random().toString(),
      name: formData.name,
      category: formData.category,
      quantity: formData.quantity,
      completed: false,
    })

    setFormData({ name: "", category: CATEGORIES[0], quantity: "" })
    setShowForm(false)
  }

  const filteredList = shoppingList.filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const groupedByCategory = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = filteredList.filter((item) => item.category === cat)
      return acc
    },
    {} as Record<string, typeof shoppingList>,
  )

  const completedCount = shoppingList.filter((item) => item.completed).length
  const completionPercent = shoppingList.length > 0 ? Math.round((completedCount / shoppingList.length) * 100) : 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Lista della Spesa</h1>
        <p className="text-muted-foreground">
          {completedCount} di {shoppingList.length} articoli
        </p>
      </div>

      {/* Progress Bar */}
      {shoppingList.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progresso</span>
            <span>{completionPercent}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div className="bg-primary h-3 rounded-full transition-all" style={{ width: `${completionPercent}%` }} />
          </div>
        </div>
      )}

      {/* Search and Add */}
      <div className="flex gap-4 mb-6 flex-col sm:flex-row">
        <input
          type="text"
          placeholder="Cerca articolo..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          + Aggiungi Articolo
        </Button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Aggiungi alla Lista</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Articolo</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Es. Latte"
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
                  placeholder="Es. 2 litri"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                Aggiungi
              </Button>
              <Button type="button" onClick={() => setShowForm(false)} variant="outline" className="flex-1">
                Annulla
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="space-y-4">
        {Object.entries(groupedByCategory).map(
          ([category, items]) =>
            items.length > 0 && (
              <div key={category} className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-3">{category}</h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 hover:bg-muted/50 rounded transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-grow">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleShoppingItem(item.id)}
                          className="w-5 h-5 cursor-pointer rounded border-border accent-primary"
                        />
                        <div className="flex-grow">
                          <p
                            className={`font-medium ${
                              item.completed ? "line-through text-muted-foreground" : "text-foreground"
                            }`}
                          >
                            {item.name}
                          </p>
                          {item.quantity && <p className="text-sm text-muted-foreground">{item.quantity}</p>}
                        </div>
                      </div>
                      <button
                        onClick={() => removeShoppingItem(item.id)}
                        className="px-3 py-1 text-sm hover:bg-destructive/20 hover:text-destructive rounded transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ),
        )}
      </div>

      {/* Empty State */}
      {shoppingList.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🛒</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Lista vuota</h3>
          <p className="text-muted-foreground mb-4">
            Aggiungi articoli o scegli una ricetta per aggiungere ingredienti
          </p>
        </div>
      )}

      {/* Actions */}
      {shoppingList.length > 0 && (
        <div className="flex gap-2 mt-6 justify-center">
          <Button onClick={() => clearShoppingList()} variant="outline" className="px-6">
            Svuota Lista
          </Button>
          <Button
            onClick={() => window.print()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
          >
            Stampa
          </Button>
        </div>
      )}
    </div>
  )
}
