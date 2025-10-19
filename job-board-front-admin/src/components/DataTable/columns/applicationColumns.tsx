import { ColumnDef } from "@tanstack/react-table"
import { Application, ApplicationStatus } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import { getEnumLabel } from "services/enumHelpers"

interface ApplicationActionsProps {
  onEdit: (application: Application) => void
  onDelete: (application: Application) => void
}

export function getApplicationColumns({
  onEdit,
  onDelete,
}: ApplicationActionsProps): ColumnDef<Application>[] {
  return [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <span className="text-gray-300">#{row.original.id}</span>,
    },
    {
      accessorKey: "candidate",
      header: "Candidate",
      cell: ({ row }) => {
        const candidate = row.original.candidate
        if (candidate) {
          return (
            <span className="text-white">
              {candidate.first_name} {candidate.last_name}
            </span>
          )
        }
        const personalInfo = row.original.personal_info
        return (
          <span className="text-white">
            {personalInfo?.first_name} {personalInfo?.last_name}
          </span>
        )
      },
    },
    {
      accessorKey: "job_offer",
      header: "Job Offer",
      cell: ({ row }) => {
        const jobOffer = row.original.job_offer
        return <span className="text-white">{jobOffer?.title || "N/A"}</span>
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.status
        const statusLabel = getEnumLabel(ApplicationStatus, status)
        const statusColors = {
          PENDING: "bg-yellow-900/20 text-yellow-400 border-yellow-900/50",
          ACCEPTED: "bg-green-900/20 text-green-400 border-green-900/50",
          REJECTED: "bg-red-900/20 text-red-400 border-red-900/50",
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
      accessorKey: "applied_at",
      header: "Applied At",
      cell: ({ row }) => {
        const date = new Date(row.original.applied_at)
        return <span className="text-gray-300">{date.toLocaleDateString()}</span>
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
                <Edit className="h-4 w-4"/>
              </Button>
              <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(row.original)}
                  className="h-8 w-8 p-0"
              >
                <Trash2 className="h-4 w-4 text-red-500"/>
              </Button>
            </div>
        )
      },
    },
  ]
}
