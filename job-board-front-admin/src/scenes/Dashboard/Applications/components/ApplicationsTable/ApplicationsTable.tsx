import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getApplicationColumns } from "@/components/DataTable/columns/applicationColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { ApplicationForm, ApplicationFormValues } from "../ApplicationForm/ApplicationForm"
import { useApplications, useCreateApplication, useUpdateApplication, useDeleteApplication } from "@/hooks/useApplications"
import { Application } from "@/types/database"

function ApplicationsTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)

  const { data, isLoading, error } = useApplications({ page, limit: pageSize })

  const createApplicationMutation = useCreateApplication()
  const updateApplicationMutation = useUpdateApplication()
  const deleteApplicationMutation = useDeleteApplication()

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const handleCreate = () => {
    setSelectedApplication(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (application: Application) => {
    setSelectedApplication(application)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (application: Application) => {
    setSelectedApplication(application)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: ApplicationFormValues & { send_notification?: boolean }) => {
    setFormError(null)

    console.log(formData)

    try {
      const applicationData = {
        ...formData,
        job_offer_id: parseInt(formData.job_offer_id),
        candidate_id: formData.candidate_id || undefined,
      }

      if (selectedApplication) {
        await updateApplicationMutation.mutateAsync({
          applicationId: selectedApplication.id,
          data: applicationData,
        })
      } else {
        await createApplicationMutation.mutateAsync({
          ...applicationData,
          user_id: applicationData.candidate_id,
          send_notification: formData.send_notification || false,
        })
      }

      setIsEditDialogOpen(false)
      setSelectedApplication(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the application"
      setFormError(errorMessage)
      console.error("Failed to save application:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!selectedApplication) return

    try {
      await deleteApplicationMutation.mutateAsync(selectedApplication.id)
      setIsDeleteDialogOpen(false)
      setSelectedApplication(null)
    } catch (error) {
      console.error("Failed to delete application:", error)
    }
  }

  const columns = getApplicationColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  })

  if (error) {
    return (
      <div className="p-4">
        <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          Error loading applications: {error.message}
        </div>
      </div>
    )
  }

  const applications = data?.result || []
  const total = data?.count || 0
  const pageCount = Math.ceil(total / pageSize)

  return (
    <div className="pt-4 space-y-4">
      <ServerDataTable
        columns={columns}
        data={applications}
        pageCount={pageCount}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        isLoading={isLoading}
        searchKey="id"
        toolbar={
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Application
          </Button>
        }
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedApplication ? "Edit Application" : "Create Application"}
            </DialogTitle>
          </DialogHeader>
          <ApplicationForm
            application={selectedApplication}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setIsEditDialogOpen(false)
              setSelectedApplication(null)
              setFormError(null)
            }}
            isLoading={selectedApplication ? updateApplicationMutation.isPending : createApplicationMutation.isPending}
            error={formError}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Application"
        description={
          selectedApplication
            ? `Are you sure you want to delete this application? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setSelectedApplication(null)
        }}
        isLoading={deleteApplicationMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}

export default ApplicationsTable
