import { ColumnDef } from "@tanstack/react-table"
import { Company } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"

interface CompanyActionsProps {
  onEdit: (company: Company) => void
  onDelete: (company: Company) => void
}

export function getCompanyColumns({
  onEdit,
  onDelete,
}: CompanyActionsProps): ColumnDef<Company>[] {
  return [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <span className="text-gray-300">#{row.original.id}</span>,
    },
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => <span className="text-white">{row.original.name}</span>,
    },
    {
      accessorKey: "website",
      header: "Website",
      cell: ({ row }) => {
        const website = row.original.website
        return website ? (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            {website}
          </a>
        ) : (
          <span className="text-gray-500">N/A</span>
        )
      },
    },
    {
      accessorKey: "siret",
      header: "Siret",
      cell: ({row}) => <span className="text-white">{row.original.siret}</span>,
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
