import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getJobOfferColumns } from "@/components/DataTable/columns/jobOfferColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { JobOfferForm, JobOfferFormValues } from "../JobOfferForm/JobOfferForm"
import { useJobOffers, useJobOffer, useCreateJobOffer, useUpdateJobOffer, useDeleteJobOffer } from "@/hooks/useJobOffers"
import { JobOffer } from "@/types/database"

function JobOffersTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)

  const { data, isLoading, error } = useJobOffers({ page, limit: pageSize })

  const createJobOfferMutation = useCreateJobOffer()
  const updateJobOfferMutation = useUpdateJobOffer()
  const deleteJobOfferMutation = useDeleteJobOffer()

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedJobOfferId, setSelectedJobOfferId] = useState<number | null>(null)
  const [jobOfferToDelete, setJobOfferToDelete] = useState<JobOffer | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const { data: selectedJobOfferDetails, isLoading: isLoadingJobOfferDetails } = useJobOffer(selectedJobOfferId || -1)

  const handleCreate = () => {
    setSelectedJobOfferId(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (jobOffer: JobOffer) => {
    setSelectedJobOfferId(jobOffer.id)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (jobOffer: JobOffer) => {
    setJobOfferToDelete(jobOffer)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: JobOfferFormValues) => {
    setFormError(null)

    try {
      const jobOfferData = {
        ...formData,
        company_id: parseInt(formData.company_id),
        category_id: parseInt(formData.category_id),
        salary: formData.salary ? parseFloat(formData.salary) : undefined,
      }

      if (selectedJobOfferId) {
        await updateJobOfferMutation.mutateAsync({
          jobOfferId: selectedJobOfferId,
          data: jobOfferData,
        })
      } else {
        await createJobOfferMutation.mutateAsync(jobOfferData)
      }

      setIsEditDialogOpen(false)
      setSelectedJobOfferId(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the job offer"
      setFormError(errorMessage)
      console.error("Failed to save job offer:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!jobOfferToDelete) return

    try {
      await deleteJobOfferMutation.mutateAsync(jobOfferToDelete.id)
      setIsDeleteDialogOpen(false)
      setJobOfferToDelete(null)
    } catch (error) {
      console.error("Failed to delete job offer:", error)
    }
  }

  const columns = getJobOfferColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  })

  if (error) {
    return (
      <div className="p-4">
        <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          Error loading job offers: {error.message}
        </div>
      </div>
    )
  }

  const jobOffers = data?.result || []
  const total = data?.count || 0
  const pageCount = Math.ceil(total / pageSize)

  return (
    <div className="pt-4 space-y-4">
      <ServerDataTable
        columns={columns}
        data={jobOffers}
        pageCount={pageCount}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        isLoading={isLoading}
        searchKey="title"
        toolbar={
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Job Offer
          </Button>
        }
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedJobOfferId ? "Edit Job Offer" : "Create Job Offer"}
            </DialogTitle>
          </DialogHeader>
          {isLoadingJobOfferDetails && selectedJobOfferId ? (
            <div className="p-4 text-center text-gray-400">Loading job offer details...</div>
          ) : (
            <JobOfferForm
              jobOffer={selectedJobOfferId ? selectedJobOfferDetails : null}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsEditDialogOpen(false)
                setSelectedJobOfferId(null)
                setFormError(null)
              }}
              isLoading={selectedJobOfferId ? updateJobOfferMutation.isPending : createJobOfferMutation.isPending}
              error={formError}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Job Offer"
        description={
          jobOfferToDelete
            ? `Are you sure you want to delete "${jobOfferToDelete.title}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setJobOfferToDelete(null)
        }}
        isLoading={deleteJobOfferMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}

export default JobOffersTable
