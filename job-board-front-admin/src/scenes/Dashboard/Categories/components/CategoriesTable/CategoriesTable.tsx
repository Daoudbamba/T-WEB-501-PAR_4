import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getCategoryColumns } from "@/components/DataTable/columns/categoryColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { CategoryForm, CategoryFormValues } from "../CategoryForm/CategoryForm"
import { useCategories, useCategory, useCreateCategory, useUpdateCategory, useDeleteCategory } from "@/hooks/useCategories"
import { Category } from "@/types/database"

export function CategoriesTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const { data, isLoading, error } = useCategories({ page, limit: pageSize })
  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()

  const { data: selectedCategoryDetails, isLoading: isLoadingCategoryDetails } = useCategory(selectedCategoryId || -1)

  const handleCreate = () => {
    setSelectedCategoryId(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (category: Category) => {
    setSelectedCategoryId(category.id)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (category: Category) => {
    setCategoryToDelete(category)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: CategoryFormValues) => {
    setFormError(null)

    try {
      if (selectedCategoryId) {
        await updateMutation.mutateAsync({
          categoryId: selectedCategoryId,
          data: formData,
        })
      } else {
        await createMutation.mutateAsync(formData)
      }

      setIsEditDialogOpen(false)
      setSelectedCategoryId(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the category"
      setFormError(errorMessage)
      console.error("Failed to save category:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return

    try {
      await deleteMutation.mutateAsync(categoryToDelete.id)
      setIsDeleteDialogOpen(false)
      setCategoryToDelete(null)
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
              {selectedCategoryId ? "Edit Category" : "Create Category"}
            </DialogTitle>
          </DialogHeader>
          {isLoadingCategoryDetails && selectedCategoryId ? (
            <div className="p-4 text-center text-gray-400">Loading category details...</div>
          ) : (
            <CategoryForm
              category={selectedCategoryId ? selectedCategoryDetails : null}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsEditDialogOpen(false)
                setSelectedCategoryId(null)
                setFormError(null)
              }}
              isLoading={selectedCategoryId ? updateMutation.isPending : createMutation.isPending}
              error={formError}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Category"
        description={
          categoryToDelete
            ? `Are you sure you want to delete "${categoryToDelete.name}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setCategoryToDelete(null)
        }}
        isLoading={deleteMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}
