import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Category } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useScrollToError } from "@/hooks/useScrollToError"

const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
})

export type CategoryFormValues = z.infer<typeof categorySchema>

interface CategoryFormProps {
  category?: Category | null
  onSubmit: (data: CategoryFormValues) => void
  onCancel: () => void
  isLoading?: boolean
  error?: string | null
}

export function CategoryForm({ category, onSubmit, onCancel, isLoading, error }: CategoryFormProps) {
  const formRef = useScrollToError(error)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: category
      ? {
          name: category.name,
        }
      : {
          name: "",
        },
  })

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="p-4 text-sm text-red-400 rounded-lg bg-red-900/20 border border-red-900/50">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Name *</Label>
        <Input id="name" {...register("name")} />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : category ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
