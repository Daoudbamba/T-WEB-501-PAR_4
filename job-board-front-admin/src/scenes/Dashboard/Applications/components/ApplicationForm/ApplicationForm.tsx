import { useEffect, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Application, ApplicationStatus } from "@/types/database"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { useJobOffers } from "@/hooks/useJobOffers"
import { useUsers } from "@/hooks/useUsers"
import { useScrollToError } from "@/hooks/useScrollToError"

const applicationSchema = z.object({
  candidate_id: z.string().optional(),
  job_offer_id: z.string().min(1, "Job offer is required"),
  cover_letter: z.string().optional(),
  status: z.union([z.string(), z.number()]).transform((val) => {
    return typeof val === 'string' ? parseInt(val) : val
  }),
  send_notification: z.boolean().optional(),
  resume: z.string().optional(),
  personal_info: z.object({
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
  }).optional(),
})

export type ApplicationFormValues = z.infer<typeof applicationSchema>

interface ApplicationFormProps {
  application?: Application | null
  onSubmit: (data: ApplicationFormValues & { send_notification?: boolean }) => void
  onCancel: () => void
  isLoading?: boolean
  error?: string | null
}

export function ApplicationForm({ application, onSubmit, onCancel, isLoading, error }: ApplicationFormProps) {
  const isEditMode = !!application
  const formRef = useScrollToError(error)

  const { data: jobOffersData, isLoading: jobOffersLoading } = useJobOffers({ limit: 1000 })
  const { data: usersData, isLoading: usersLoading } = useUsers({ limit: 1000 })

  const jobOffers = useMemo(() => jobOffersData?.result || [], [jobOffersData])
  const users = useMemo(() => usersData?.result || [], [usersData])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: application
      ? {
          candidate_id: application.candidate?.id || "",
          job_offer_id: application.job_offer?.id.toString() || "",
          cover_letter: application.cover_letter || "",
          resume: application.resume || "",
          status: application.status,
          personal_info: {
            first_name: application.personal_info?.first_name || "",
            last_name: application.personal_info?.last_name || "",
            email: application.personal_info?.email || "",
            phone: application.personal_info?.phone || "",
            address: application.personal_info?.address || "",
          },
        }
      : {
          candidate_id: "",
          job_offer_id: "",
          cover_letter: "",
          resume: "",
          status: ApplicationStatus.PENDING,
          personal_info: {
            first_name: "",
            last_name: "",
            email: "",
            phone: "",
            address: "",
          },
        },
  })

  // Fix issue with selected value not show on first load of page
  useEffect(() => {
    if (application) {
      if (!jobOffersLoading && jobOffers.length > 0) {
        const jobOfferId = application.job_offer?.id.toString() || ""
        setValue("job_offer_id", jobOfferId)
      }
      if (!usersLoading && users.length > 0) {
        const candidateId = application.candidate?.id || ""
        setValue("candidate_id", candidateId)
      }
    }
  }, [application, jobOffersLoading, jobOffers, usersLoading, users, setValue])

  // Watch value to show/hide personal info fields on candidate selected or not
  const candidateId = watch("candidate_id")
  const hasCandidate = !!(candidateId && candidateId !== "")

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="p-4 text-sm text-red-400 rounded-lg bg-red-900/20 border border-red-900/50">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="job_offer_id">Job Offer *</Label>
        <Select id="job_offer_id" {...register("job_offer_id")} disabled={jobOffersLoading}>
          <option value="">Select a job offer</option>
          {jobOffers.map((jobOffer) => (
            <option key={jobOffer.id} value={jobOffer.id.toString()}>
              #{jobOffer.id} - {jobOffer.title}
            </option>
          ))}
        </Select>
        {errors.job_offer_id && (
          <p className="text-sm text-red-500">{errors.job_offer_id.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="candidate_id">Candidate (optional)</Label>
        <Select id="candidate_id" {...register("candidate_id")} disabled={usersLoading}>
          <option value="">None (Anonymous application)</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.first_name} {user.last_name} ({user.email})
            </option>
          ))}
        </Select>
        {errors.candidate_id && (
          <p className="text-sm text-red-500">{errors.candidate_id.message}</p>
        )}
        {hasCandidate && (
          <p className="text-sm text-gray-400">
            Personal info and resume will be automatically filled from the selected candidate
          </p>
        )}
      </div>

      {!hasCandidate && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="personal_info.first_name">First Name *</Label>
              <Input id="personal_info.first_name" {...register("personal_info.first_name")} />
              {errors.personal_info?.first_name && (
                <p className="text-sm text-red-500">{errors.personal_info.first_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="personal_info.last_name">Last Name *</Label>
              <Input id="personal_info.last_name" {...register("personal_info.last_name")} />
              {errors.personal_info?.last_name && (
                <p className="text-sm text-red-500">{errors.personal_info.last_name.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="personal_info.email">Email *</Label>
            <Input id="personal_info.email" type="email" {...register("personal_info.email")} />
            {errors.personal_info?.email && (
              <p className="text-sm text-red-500">{errors.personal_info.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="personal_info.phone">Phone *</Label>
            <Input id="personal_info.phone" {...register("personal_info.phone")} />
            {errors.personal_info?.phone && (
              <p className="text-sm text-red-500">{errors.personal_info.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="personal_info.address">Address</Label>
            <Input id="personal_info.address" {...register("personal_info.address")} />
            {errors.personal_info?.address && (
              <p className="text-sm text-red-500">{errors.personal_info.address.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume">Resume URL *</Label>
            <Input id="resume" {...register("resume")} />
            {errors.resume && (
              <p className="text-sm text-red-500">{errors.resume.message}</p>
            )}
          </div>
        </>
      )}

      <div className="space-y-2">
        <Label htmlFor="cover_letter">Cover Letter</Label>
        <Input id="cover_letter" {...register("cover_letter")} />
        {errors.cover_letter && (
          <p className="text-sm text-red-500">{errors.cover_letter.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select id="status" {...register("status")}>
          <option value={ApplicationStatus.PENDING}>Pending</option>
          <option value={ApplicationStatus.ACCEPTED}>Accepted</option>
          <option value={ApplicationStatus.REJECTED}>Rejected</option>
        </Select>
        {errors.status && (
          <p className="text-sm text-red-500">{errors.status.message}</p>
        )}
      </div>

      {!isEditMode && (
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="send_notification"
            {...register("send_notification" as any)}
            className="w-4 h-4 text-primary-600 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
          />
          <Label htmlFor="send_notification" className="cursor-pointer">
            Send notification email
          </Label>
        </div>
      )}

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : application ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}
