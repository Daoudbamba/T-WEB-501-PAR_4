import { ColumnDef } from "@tanstack/react-table"
import { User } from "@/types/database"
import { Button } from "@/components/ui/button"
import {Edit, Trash2} from "lucide-react"

interface UserActionsProps {
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export function getUserColumns({
 onEdit,
 onDelete,
}: UserActionsProps): ColumnDef<User>[] {
  return [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <span className="text-gray-300">#{row.original.id}</span>,
    },
    {
      accessorKey: "first_name",
      header: "First Name",
      cell: ({row}) => <span className="text-white">{row.original.first_name}</span>,
    },
    {
      accessorKey: "last_name",
      header: "Last Name",
      cell: ({row}) => <span className="text-white">{row.original.last_name}</span>,
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({row}) => <span className="text-white">{row.original.email}</span>,
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({row}) => <span className="text-white">{row.original.phone}</span>,
    },
    {
      accessorKey: "company",
      header: "Company",
      cell: ({ row }) => {
        const company = row.original.company
        return company ? company.name : "-"
      },
    },
    {
      accessorKey: "is_admin",
      header: "Admin",
      cell: ({ row }) => {
        return row.original.is_admin ? (
          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
            Yes
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
            No
          </span>
        )
      },
    },
    {
      accessorKey: "created_at",
      header: "Created At",
      cell: ({ row }) => {
        const date = new Date(row.original.created_at)
        return date.toLocaleDateString()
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
