import { useEffect, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { JobOffer, ContractType, JobOfferStatus } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { useCategories } from "@/hooks/useCategories"
import { useCompanies } from "@/hooks/useCompanies"
import { useScrollToError } from "@/hooks/useScrollToError"

const jobOfferSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required"),
  contract_type: z.union([z.string(), z.number()]).transform((val) => {
    return typeof val === 'string' ? parseInt(val) : val
  }),
  company_id: z.string().min(1, "Company is required"),
  category_id: z.string().min(1, "Category is required"),
  salary: z.string().optional().or(z.literal("")),
  status: z.union([z.string(), z.number()]).transform((val) => {
    return typeof val === 'string' ? parseInt(val) : val
  }),
})

export type JobOfferFormValues = z.infer<typeof jobOfferSchema>

interface JobOfferFormProps {
  jobOffer?: JobOffer | null
  onSubmit: (data: JobOfferFormValues) => void
  onCancel: () => void
  isLoading?: boolean
  error?: string | null
}

export function JobOfferForm({ jobOffer, onSubmit, onCancel, isLoading, error }: JobOfferFormProps) {
  const formRef = useScrollToError(error)

  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 1000 })
  const { data: companiesData, isLoading: companiesLoading } = useCompanies({ limit: 1000 })

  const categories = useMemo(() => categoriesData?.result || [], [categoriesData])
  const companies = useMemo(() => companiesData?.result || [], [companiesData])

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<JobOfferFormValues>({
    resolver: zodResolver(jobOfferSchema),
    defaultValues: jobOffer
      ? {
          title: jobOffer.title,
          description: jobOffer.description,
          location: jobOffer.location,
          contract_type: jobOffer.contract_type,
          company_id: jobOffer.company?.id.toString() || jobOffer.company_id?.toString() || "",
          category_id: jobOffer.category?.id.toString() || jobOffer.category_id?.toString() || "",
          salary: jobOffer.salary?.toString() || "",
          status: jobOffer.status,
        }
      : {
          title: "",
          description: "",
          location: "",
          contract_type: ContractType.PERMANENT,
          company_id: "",
          category_id: "",
          salary: "",
          status: JobOfferStatus.ACTIVE,
        },
  })

  // Fix issue with selected value not show on first load of page
  useEffect(() => {
    if (jobOffer) {
      if (!categoriesLoading && categories.length > 0) {
        const categoryId = jobOffer.category?.id.toString() || jobOffer.category_id?.toString() || ""
        setValue("category_id", categoryId)
      }
      if (!companiesLoading && companies.length > 0) {
        const companyId = jobOffer.company?.id.toString() || jobOffer.company_id?.toString() || ""
        setValue("company_id", companyId)
      }
    }
  }, [jobOffer, categoriesLoading, categories, companiesLoading, companies, setValue])

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="p-4 text-sm text-red-400 rounded-lg bg-red-900/20 border border-red-900/50">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input id="title" {...register("title")} />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Input id="description" {...register("description")} />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location *</Label>
        <Input id="location" {...register("location")} />
        {errors.location && (
          <p className="text-sm text-red-500">{errors.location.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="company_id">Company *</Label>
        <Select id="company_id" {...register("company_id")} disabled={companiesLoading}>
          <option value="">Select a company</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id.toString()}>
              {company.name}
            </option>
          ))}
        </Select>
        {errors.company_id && (
          <p className="text-sm text-red-500">{errors.company_id.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category_id">Category *</Label>
        <Select id="category_id" {...register("category_id")} disabled={categoriesLoading}>
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id.toString()}>
              {category.name}
            </option>
          ))}
        </Select>
        {errors.category_id && (
          <p className="text-sm text-red-500">{errors.category_id.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contract_type">Contract Type *</Label>
        <Select id="contract_type" {...register("contract_type")}>
          <option value={ContractType.PERMANENT}>Permanent</option>
          <option value={ContractType.FIXED_TERM}>Fixed Term</option>
          <option value={ContractType.INTERNSHIP}>Internship</option>
          <option value={ContractType.FREELANCE}>Freelance</option>
        </Select>
        {errors.contract_type && (
          <p className="text-sm text-red-500">{errors.contract_type.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="salary">Salary</Label>
        <Input id="salary" type="number" {...register("salary")} />
        {errors.salary && (
          <p className="text-sm text-red-500">{errors.salary.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select id="status" {...register("status")}>
          <option value={JobOfferStatus.ACTIVE}>Active</option>
          <option value={JobOfferStatus.EXPIRED}>Expired</option>
          <option value={JobOfferStatus.SUSPENDED}>Suspended</option>
        </Select>
        {errors.status && (
          <p className="text-sm text-red-500">{errors.status.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : jobOffer ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
