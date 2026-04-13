import { CategoryForm } from '../components/CategoryForm'
import { CategoryList } from '../components/CategoryList'

export function CategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Categories</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Organize documents into categories to scope your chat sessions
          </p>
        </div>
        <CategoryForm />
      </div>
      <CategoryList />
    </div>
  )
}
