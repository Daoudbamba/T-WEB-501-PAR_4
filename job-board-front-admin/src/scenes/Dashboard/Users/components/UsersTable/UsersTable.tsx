import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getUserColumns } from "@/components/DataTable/columns/userColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { UserForm, UserFormValues } from "../UserForm/UserForm"
import { useUsers, useUser, useCreateUser, useUpdateUser, useDeleteUser } from "@/hooks/useUsers"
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
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const { data: selectedUserDetails, isLoading: isLoadingUserDetails } = useUser(selectedUserId || "")


  const handleCreate = () => {
    setSelectedUserId(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (user: User) => {
    setSelectedUserId(user.id)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (user: User) => {
    setUserToDelete(user)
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

      if (selectedUserId) {
        await updateUserMutation.mutateAsync({
          userId: selectedUserId,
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
      setSelectedUserId(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the user"
      setFormError(errorMessage)
      console.error("Failed to save user:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return

    try {
      await deleteUserMutation.mutateAsync(userToDelete.id)
      setIsDeleteDialogOpen(false)
      setUserToDelete(null)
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
              {selectedUserId ? "Edit User" : "Create User"}
            </DialogTitle>
          </DialogHeader>
          {isLoadingUserDetails && selectedUserId ? (
            <div className="p-4 text-center text-gray-400">Loading user details...</div>
          ) : (
            <UserForm
              user={selectedUserId ? selectedUserDetails : null}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsEditDialogOpen(false)
                setSelectedUserId(null)
                setFormError(null)
              }}
              isLoading={selectedUserId ? updateUserMutation.isPending : createUserMutation.isPending}
              error={formError}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete User"
        description={
          userToDelete
            ? `Are you sure you want to delete ${userToDelete.first_name} ${userToDelete.last_name}? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setUserToDelete(null)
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
