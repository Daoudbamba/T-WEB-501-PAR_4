import { useEffect, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { User } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { useCompanies } from "@/hooks/useCompanies"
import { useScrollToError } from "@/hooks/useScrollToError"

// Validation schema for edit mode (password optional)
const userEditSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.email("Invalid email address"),
  phone: z.string().min(1, "Phone is required"),
  password: z.string().optional(),
  bio: z.string().optional(),
  address: z.string().optional(),
  resume: z.url("Must be a valid URL").min(1, "Resume URL is required"),
  is_admin: z.union([z.boolean(), z.string()]).transform(val => val === true || val === "true"),
  company_id: z.string().optional(),
})

// Validation schema for create mode (password required)
const userCreateSchema = userEditSchema.extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
})

export type UserFormValues = z.infer<typeof userEditSchema>

interface UserFormProps {
  user?: User | null
  onSubmit: (data: UserFormValues) => void
  onCancel: () => void
  isLoading?: boolean
  error?: string | null
}

export function UserForm({ user, onSubmit, onCancel, isLoading, error }: UserFormProps) {
  const isEditMode = !!user
  const formRef = useScrollToError(error)

  // Fetch companies for the select dropdown
  const { data: companiesData, isLoading: companiesLoading } = useCompanies({ limit: 1000 })
  const companies = useMemo(() => companiesData?.result || [], [companiesData])

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(isEditMode ? userEditSchema : userCreateSchema),
    defaultValues: user
      ? {
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
          phone: user.phone,
          bio: user.bio || "",
          address: user.address || "",
          resume: user.resume || "",
          is_admin: user.is_admin,
          company_id: user.company?.id.toString() || "",
        }
      : {
          first_name: "",
          last_name: "",
          email: "",
          phone: "",
          password: "",
          bio: "",
          address: "",
          resume: "",
          is_admin: false,
          company_id: "",
        },
  })

  // Fix issue with selected value not show on first load of page
  useEffect(() => {
    if (user && !companiesLoading && companies.length > 0) {
      const companyId = user.company?.id.toString() || ""
      setValue("company_id", companyId)
    }
  }, [user, companiesLoading, companies, setValue])

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="p-4 text-sm text-red-400 rounded-lg bg-red-900/20 border border-red-900/50">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="first_name">First Name *</Label>
          <Input id="first_name" {...register("first_name")} />
          {errors.first_name && (
            <p className="text-sm text-red-500">{errors.first_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="last_name">Last Name *</Label>
          <Input id="last_name" {...register("last_name")} />
          {errors.last_name && (
            <p className="text-sm text-red-500">{errors.last_name.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone *</Label>
        <Input id="phone" {...register("phone")} />
        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      {!user && (
        <div className="space-y-2">
          <Label htmlFor="password">Password {!user && "*"}</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Input id="bio" {...register("bio")} />
        {errors.bio && (
          <p className="text-sm text-red-500">{errors.bio.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" {...register("address")} />
        {errors.address && (
          <p className="text-sm text-red-500">{errors.address.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="resume">Resume URL *</Label>
        <Input id="resume" {...register("resume")} />
        {errors.resume && (
          <p className="text-sm text-red-500">{errors.resume.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="is_admin">Admin</Label>
        <Select id="is_admin" {...register("is_admin")}>
          <option value="false">No</option>
          <option value="true">Yes</option>
        </Select>
        {errors.is_admin && (
          <p className="text-sm text-red-500">{errors.is_admin.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="company_id">Company</Label>
        <Select id="company_id" {...register("company_id")} disabled={companiesLoading}>
          <option value="">None</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id.toString()}>
              {
                  company.name
              }
            </option>
          ))}
        </Select>
        {errors.company_id && (
          <p className="text-sm text-red-500">{errors.company_id.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : user ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
