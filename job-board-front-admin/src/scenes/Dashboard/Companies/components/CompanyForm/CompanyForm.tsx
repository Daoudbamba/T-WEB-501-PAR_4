import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Company } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useScrollToError } from "@/hooks/useScrollToError"

const companySchema = z.object({
  name: z.string().min(1, "Name is required"),
  address: z.string().min(1, "Address is required"),
  siret: z.string().min(1, "SIRET is required"),
  website: z.url("Must be a valid URL").optional().or(z.literal("")),
  logo: z.url("Must be a valid URL").optional().or(z.literal("")),
  description: z.string().optional(),
})

export type CompanyFormValues = z.infer<typeof companySchema>

interface CompanyFormProps {
  company?: Company | null
  onSubmit: (data: CompanyFormValues) => void
  onCancel: () => void
  isLoading?: boolean
  error?: string | null
}

export function CompanyForm({ company, onSubmit, onCancel, isLoading, error }: CompanyFormProps) {
  const formRef = useScrollToError(error)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: company
      ? {
          name: company.name,
          address: company.address,
          siret: company.siret,
          website: company.website || "",
          logo: company.logo || "",
          description: company.description || "",
        }
      : {
          name: "",
          address: "",
          siret: "",
          website: "",
          logo: "",
          description: "",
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

      <div className="space-y-2">
        <Label htmlFor="address">Address *</Label>
        <Input id="address" {...register("address")} />
        {errors.address && (
          <p className="text-sm text-red-500">{errors.address.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="siret">SIRET *</Label>
        <Input id="siret" {...register("siret")} />
        {errors.siret && (
          <p className="text-sm text-red-500">{errors.siret.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website</Label>
        <Input id="website" type="url" {...register("website")} />
        {errors.website && (
          <p className="text-sm text-red-500">{errors.website.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="logo">Logo URL</Label>
        <Input id="logo" type="url" {...register("logo")} />
        {errors.logo && (
          <p className="text-sm text-red-500">{errors.logo.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input id="description" {...register("description")} />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : company ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
