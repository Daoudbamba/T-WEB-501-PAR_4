import { ColumnDef } from "@tanstack/react-table"
import { Category } from "@/types/database"
import { Button } from "@/components/ui/button"
import {Edit, Pencil, Trash2} from "lucide-react"

interface CategoryActionsProps {
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}

export function getCategoryColumns({
  onEdit,
  onDelete,
}: CategoryActionsProps): ColumnDef<Category>[] {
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
