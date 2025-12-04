# RecipeApp AI Agent Instructions

## Project Overview
**ricette-di-zorro** is an Italian recipe management web app built with Next.js 16, React 19, and Zustand. Users manage recipes, track inventory ingredients, create shopping lists, and maintain favorites/important items. The app uses mock authentication and client-side storage with Zustand persistence.

## Architecture

### Data Flow
- **Global State**: `lib/store.ts` uses Zustand with `persist` middleware, storing all app data in browser localStorage under key `"recipe-app-storage"`
- **Components**: Client-side ("use client") components directly consume store with `useStore()` hook
- **Auth Pattern**: Mock authentication in `components/auth/login-form.tsx` sets user and `isAuthenticated` flag. All protected routes check `isAuthenticated` in `useEffect` and redirect to "/" if false
- **Layout System**: `app/layout-wrapper.tsx` conditionally renders header/nav based on auth state (hides for "/" and "/register")

### Key Entities (from `lib/store.ts`)
- **User**: id, name, email, allergies, dietPreferences (onnivoro|vegetariano|vegano)
- **Recipe**: id, title, image, time, difficulty (facile|medio|difficile), servings, ingredients array with availability flags, instructions, optional nutrition data, isUserCreated flag
- **Ingredient**: id, name, category, quantity, notes
- **ShoppingItem**: id, name, category, completed flag, quantity

### Component Structure
- **`components/ui/`**: Radix UI component wrappers styled with Tailwind (accordion, dialog, form, etc.)
- **`components/recipe/recipe-card.tsx`**: Reusable card showing title, image, time, difficulty badge, ingredient completion bar, favorite/important toggles
- **`components/auth/`**: Login form with mock auth
- **`components/layout/`**: Header, BottomNav (mobile nav at bottom with emoji icons), analytics
- **`app/` routes**: home, recipes/[id], favorites, important, inventory, shopping, profile, create-recipe, register

## Styling & UI Patterns

### Tailwind + CSS Classes
- Uses standard Tailwind utilities with custom CSS variables for theming (--background, --foreground, --primary, --muted-foreground, --border, etc.)
- Dark mode support via `next-themes` provider in `components/theme-provider.tsx`
- Responsive breakpoints: `sm:`, `md:`, `lg:` prefixes
- Utility function `cn()` from `lib/utils.ts` merges Tailwind classes with clsx+tailwind-merge

### Common Patterns
- **Conditional rendering**: `{isClient && ...}` after `useState+useEffect` to handle hydration mismatch
- **Link navigation**: Use `Link` from "next/link" for internal routes; `useRouter().push()` for programmatic navigation
- **Card layouts**: Grid with `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6` spacing
- **Color badges**: Difficulty uses `difficultyColors` object mapping to bg/text Tailwind classes
- **Status indicators**: Progress bars, completion percentages, emoji icons for quick visual feedback

## Development Workflow

### Commands
```bash
pnpm dev        # Start dev server (localhost:3000)
pnpm build      # Build for production
pnpm start      # Run production server
pnpm lint       # Run ESLint
```

### Key Configuration Files
- `next.config.mjs`: Sets `ignoreBuildErrors: true` (bypass TypeScript errors on build) and `images.unoptimized: true` (disable Next.js image optimization)
- `tsconfig.json`: Path alias `@/*` maps to workspace root; `strict: true`
- `components.json`: UI component registry
- Fonts: Geist + Inter from `next/font/google`

## Critical Patterns & Conventions

### Store Mutations
Always use store actions; never mutate state directly. Example:
```tsx
const { toggleFavorite, addRecipe, updateProfile } = useStore()
toggleFavorite(recipeId)  // Zustand handle immutability
```

### Protected Routes
Check auth in useEffect before rendering:
```tsx
useEffect(() => {
  if (!isAuthenticated) router.push("/")
}, [isAuthenticated, router])
```

### Ingredient Availability
Recipe ingredients track `available: boolean`. On recipe pages, calculate completion:
```tsx
const availableIngredients = recipe.ingredients.filter(ing => ing.available).length
const completionPercent = (availableIngredients / totalIngredients) * 100
```

### Mock Data Initialization
Home page calls `addRecipe` for each `mockRecipes` item on first load (recipe.length === 0 check). Remove mock init when adding real backend.

### Hydration Handling
Mobile nav and auth-dependent components use:
```tsx
const [isClient, setIsClient] = useState(false)
useEffect(() => setIsClient(true), [])
if (!isClient) return null
```

## Integration Points & External Dependencies

- **@radix-ui/react-***: Headless UI components (buttons, dialogs, forms, selects, etc.)
- **react-hook-form + zod**: Form validation (in UI form component)
- **recharts**: Charts for nutrition display
- **sonner**: Toast notifications
- **next-themes**: Dark mode switching
- **lucide-react**: Icon library
- **embla-carousel**: Carousel component

## When Adding Features

1. **New page route**: Add under `app/` with auth check in useEffect
2. **New store entity**: Add interface + actions to `lib/store.ts`, persist middleware handles serialization
3. **New ingredient category**: Add to mock data or inventory page logic (uses string categories)
4. **New UI component**: Wrap Radix UI in `components/ui/` with Tailwind styling
5. **Form with validation**: Import `Form` from components/ui/form, use react-hook-form + zod resolver
