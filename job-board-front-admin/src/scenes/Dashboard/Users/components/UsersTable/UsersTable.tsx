import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getUserColumns } from "@/components/DataTable/columns/userColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { UserForm, UserFormValues } from "../UserForm/UserForm"
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from "@/hooks/useUsers"
import { User } from "@/types/database"

function UsersTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)

  const { data, isLoading, error } = useUsers({ page, limit: pageSize })

  const createUserMutation = useCreateUser()
  const updateUserMutation = useUpdateUser()
  const deleteUserMutation = useDeleteUser()

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [formError, setFormError] = useState<string | null>(null)


  const handleCreate = () => {
    setSelectedUser(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (user: User) => {
    setSelectedUser(user)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: UserFormValues) => {
    setFormError(null)

    try {
      const userData = {
        ...formData,
        is_admin: formData.is_admin === true || formData.is_admin === "true",
        company_id: formData.company_id ? parseInt(formData.company_id) : undefined,
      }

      if (selectedUser) {
        await updateUserMutation.mutateAsync({
          userId: selectedUser.id,
          data: userData,
        })
      } else {
        if (!formData.password) {
          throw new Error("Password is required for new users")
        }
        await createUserMutation.mutateAsync({
          ...userData,
          password: formData.password,
        })
      }

      setIsEditDialogOpen(false)
      setSelectedUser(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the user"
      setFormError(errorMessage)
      console.error("Failed to save user:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return

    try {
      await deleteUserMutation.mutateAsync(selectedUser.id)
      setIsDeleteDialogOpen(false)
      setSelectedUser(null)
    } catch (error) {
      console.error("Failed to delete user:", error)
    }
  }

  const columns = getUserColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  })

  if (error) {
    return (
      <div className="p-4">
        <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          Error loading users: {error.message}
        </div>
      </div>
    )
  }

  const users = data?.result || []
  const total = data?.count || 0
  const pageCount = Math.ceil(total / pageSize)

  return (
    <div className="pt-4 space-y-4">
      <ServerDataTable
        columns={columns}
        data={users}
        pageCount={pageCount}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        isLoading={isLoading}
        searchKey="email"
        toolbar={
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        }
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedUser ? "Edit User" : "Create User"}
            </DialogTitle>
          </DialogHeader>
          <UserForm
            user={selectedUser}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setIsEditDialogOpen(false)
              setSelectedUser(null)
              setFormError(null)
            }}
            isLoading={selectedUser ? updateUserMutation.isPending : createUserMutation.isPending}
            error={formError}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete User"
        description={
          selectedUser
            ? `Are you sure you want to delete ${selectedUser.first_name} ${selectedUser.last_name}? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setSelectedUser(null)
        }}
        isLoading={deleteUserMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}

export default UsersTable
