import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: string
  name: string
  email: string
  allergies: string[]
  dietPreferences: "onnivoro" | "vegetariano" | "vegano"
}

export interface Ingredient {
  id: string
  name: string
  category: string
  quantity?: string
  notes?: string
}

export interface Recipe {
  id: string
  title: string
  image?: string
  time: number
  difficulty: "facile" | "medio" | "difficile"
  servings: number
  ingredients: Array<{ name: string; quantity: string; available: boolean }>
  instructions: string[]
  calories?: number
  protein?: number
  carbs?: number
  fat?: number
  isUserCreated?: boolean
}

export interface ShoppingItem {
  id: string
  name: string
  category: string
  completed: boolean
  quantity?: string
}

interface AppStore {
  user: User | null
  isAuthenticated: boolean
  inventory: Ingredient[]
  recipes: Recipe[]
  favorites: string[]
  important: string[]
  shoppingList: ShoppingItem[]

  setUser: (user: User | null) => void
  setIsAuthenticated: (value: boolean) => void
  addIngredient: (ingredient: Ingredient) => void
  removeIngredient: (id: string) => void
  updateIngredient: (id: string, ingredient: Partial<Ingredient>) => void
  addRecipe: (recipe: Recipe) => void
  toggleFavorite: (recipeId: string) => void
  toggleImportant: (recipeId: string) => void
  addShoppingItem: (item: ShoppingItem) => void
  removeShoppingItem: (id: string) => void
  toggleShoppingItem: (id: string) => void
  clearShoppingList: () => void
  updateProfile: (updates: Partial<User>) => void
}

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      inventory: [],
      recipes: [],
      favorites: [],
      important: [],
      shoppingList: [],

      setUser: (user) => set({ user }),
      setIsAuthenticated: (value) => set({ isAuthenticated: value }),

      addIngredient: (ingredient) =>
        set((state) => ({
          inventory: [...state.inventory, ingredient],
        })),

      removeIngredient: (id) =>
        set((state) => ({
          inventory: state.inventory.filter((item) => item.id !== id),
        })),

      updateIngredient: (id, updates) =>
        set((state) => ({
          inventory: state.inventory.map((item) => (item.id === id ? { ...item, ...updates } : item)),
        })),

      addRecipe: (recipe) =>
        set((state) => ({
          recipes: [...state.recipes, recipe],
        })),

      toggleFavorite: (recipeId) =>
        set((state) => ({
          favorites: state.favorites.includes(recipeId)
            ? state.favorites.filter((id) => id !== recipeId)
            : [...state.favorites, recipeId],
        })),

      toggleImportant: (recipeId) =>
        set((state) => ({
          important: state.important.includes(recipeId)
            ? state.important.filter((id) => id !== recipeId)
            : [...state.important, recipeId],
        })),

      addShoppingItem: (item) =>
        set((state) => ({
          shoppingList: [...state.shoppingList, item],
        })),

      removeShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => item.id !== id),
        })),

      toggleShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item,
          ),
        })),

      clearShoppingList: () => set({ shoppingList: [] }),

      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    {
      name: "recipe-app-storage",
    },
  ),
)
