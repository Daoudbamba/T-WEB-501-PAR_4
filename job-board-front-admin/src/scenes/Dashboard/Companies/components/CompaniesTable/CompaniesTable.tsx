import { useState } from "react"
import { Plus } from "lucide-react"
import { ServerDataTable } from "@/components/DataTable/ServerDataTable"
import { getCompanyColumns } from "@/components/DataTable/columns/companyColumns"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog"
import { CompanyForm, CompanyFormValues } from "../CompanyForm/CompanyForm"
import { useCompanies, useCompany, useCreateCompany, useUpdateCompany, useDeleteCompany } from "@/hooks/useCompanies"
import { Company } from "@/types/database"

function CompaniesTable() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)

  const { data, isLoading, error } = useCompanies({ page, limit: pageSize })

  const createCompanyMutation = useCreateCompany()
  const updateCompanyMutation = useUpdateCompany()
  const deleteCompanyMutation = useDeleteCompany()

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null)
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const { data: selectedCompanyDetails, isLoading: isLoadingCompanyDetails } = useCompany(selectedCompanyId || -1)

  const handleCreate = () => {
    setSelectedCompanyId(null)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleEdit = (company: Company) => {
    setSelectedCompanyId(company.id)
    setFormError(null)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (company: Company) => {
    setCompanyToDelete(company)
    setIsDeleteDialogOpen(true)
  }

  const handleFormSubmit = async (formData: CompanyFormValues) => {
    setFormError(null)

    try {
      if (selectedCompanyId) {
        await updateCompanyMutation.mutateAsync({
          companyId: selectedCompanyId,
          data: formData,
        })
      } else {
        await createCompanyMutation.mutateAsync(formData)
      }

      setIsEditDialogOpen(false)
      setSelectedCompanyId(null)
      setFormError(null)
    } catch (error: any) {
      const errorMessage = error?.message || "An error occurred while saving the company"
      setFormError(errorMessage)
      console.error("Failed to save company:", error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!companyToDelete) return

    try {
      await deleteCompanyMutation.mutateAsync(companyToDelete.id)
      setIsDeleteDialogOpen(false)
      setCompanyToDelete(null)
    } catch (error) {
      console.error("Failed to delete company:", error)
    }
  }

  const columns = getCompanyColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  })

  if (error) {
    return (
      <div className="p-4">
        <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
          Error loading companies: {error.message}
        </div>
      </div>
    )
  }

  const companies = data?.result || []
  const total = data?.count || 0
  const pageCount = Math.ceil(total / pageSize)

  return (
    <div className="pt-4 space-y-4">
      <ServerDataTable
        columns={columns}
        data={companies}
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
            Add Company
          </Button>
        }
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedCompanyId ? "Edit Company" : "Create Company"}
            </DialogTitle>
          </DialogHeader>
          {isLoadingCompanyDetails && selectedCompanyId ? (
            <div className="p-4 text-center text-gray-400">Loading company details...</div>
          ) : (
            <CompanyForm
              company={selectedCompanyId ? selectedCompanyDetails : null}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsEditDialogOpen(false)
                setSelectedCompanyId(null)
                setFormError(null)
              }}
              isLoading={selectedCompanyId ? updateCompanyMutation.isPending : createCompanyMutation.isPending}
              error={formError}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Company"
        description={
          companyToDelete
            ? `Are you sure you want to delete "${companyToDelete.name}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteDialogOpen(false)
          setCompanyToDelete(null)
        }}
        isLoading={deleteCompanyMutation.isPending}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  )
}

export default CompaniesTable
