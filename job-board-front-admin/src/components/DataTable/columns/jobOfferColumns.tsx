import { ColumnDef } from "@tanstack/react-table"
import { JobOffer, JobOfferStatus, ContractType } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import { getEnumLabel } from "services/enumHelpers"

interface JobOfferActionsProps {
  onEdit: (jobOffer: JobOffer) => void
  onDelete: (jobOffer: JobOffer) => void
}

export function getJobOfferColumns({
  onEdit,
  onDelete,
}: JobOfferActionsProps): ColumnDef<JobOffer>[] {
  return [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <span className="text-gray-300">#{row.original.id}</span>,
    },
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => <span className="text-white">{row.original.title}</span>,
    },
    {
      accessorKey: "company",
      header: "Company",
      cell: ({ row }) => {
        const company = row.original.company
        return <span className="text-white">{company?.name || "N/A"}</span>
      },
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => {
        const category = row.original.category
        return category ? (
          <span className="text-white">{category.name}</span>
        ) : (
          <span className="text-gray-500">N/A</span>
        )
      },
    },
    {
      accessorKey: "contract_type",
      header: "Contract Type",
      cell: ({ row }) => {
        const contractType = row.original.contract_type
        const label = getEnumLabel(ContractType, contractType)
        return <span className="text-gray-300">{label}</span>
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.status
        const statusLabel = getEnumLabel(JobOfferStatus, status)
        const statusColors = {
          ACTIVE: "bg-green-900/20 text-green-400 border-green-900/50",
          EXPIRED: "bg-red-900/20 text-red-400 border-red-900/50",
          SUSPENDED: "bg-yellow-900/20 text-yellow-400 border-yellow-900/50",
          UNKNOWN: "bg-gray-900/20 text-gray-400 border-gray-900/50",
        }
        const color = statusColors[statusLabel as keyof typeof statusColors] || statusColors.UNKNOWN

        return (
          <span className={`px-2 py-1 rounded text-xs border ${color}`}>
            {statusLabel}
          </span>
        )
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(row.original)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.original)}
              className="h-8 w-8 p-0"
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        )
      },
    },
  ]
}
