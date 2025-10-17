import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getCategoryColumns } from "@/components/DataTable/columns/categoryColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { CategoryForm, CategoryFormValues } from "../CategoryForm/CategoryForm"
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from "@/hooks/useCategories"
import { Category } from "@/types/database"

export function CategoriesTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const { data, isLoading, error } = useCategories({ page, limit: pageSize })
  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()

  const handleCreate = () => {
    setSelectedCategory(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (category: Category) => {
    setSelectedCategory(category)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (category: Category) => {
    setSelectedCategory(category)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: CategoryFormValues) => {
    setFormError(null)

    try {
      if (selectedCategory) {
        await updateMutation.mutateAsync({
          categoryId: selectedCategory.id,
          data: formData,
        })
      } else {
        await createMutation.mutateAsync(formData)
      }

      setIsEditDialogOpen(false)
      setSelectedCategory(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the category"
      setFormError(errorMessage)
      console.error("Failed to save category:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!selectedCategory) return

    try {
      await deleteMutation.mutateAsync(selectedCategory.id)
      setIsDeleteDialogOpen(false)
      setSelectedCategory(null)
    } catch (error) {
      console.error("Failed to delete category:", error)
    }
  }

  const columns = getCategoryColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  })

  if (error) {
    return (
      <div className="p-4">
        <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          Error loading categories: {error.message}
        </div>
      </div>
    )
  }

  const categories = data?.result || []
  const total = data?.count || 0
  const pageCount = Math.ceil(total / pageSize)

  return (
    <div className="pt-4 space-y-4">
      <ServerDataTable
        columns={columns}
        data={categories}
        pageCount={pageCount}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        isLoading={isLoading}
        searchKey="name"
        toolbar={
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        }
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedCategory ? "Edit Category" : "Create Category"}
            </DialogTitle>
          </DialogHeader>
          <CategoryForm
            category={selectedCategory}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setIsEditDialogOpen(false)
              setSelectedCategory(null)
              setFormError(null)
            }}
            isLoading={selectedCategory ? updateMutation.isPending : createMutation.isPending}
            error={formError}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Category"
        description={
          selectedCategory
            ? `Are you sure you want to delete "${selectedCategory.name}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setSelectedCategory(null)
        }}
        isLoading={deleteMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}
