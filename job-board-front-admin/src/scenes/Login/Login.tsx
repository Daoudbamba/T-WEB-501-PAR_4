import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useLogin } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

// Validation schema
const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

type LoginFormValues = z.infer<typeof loginSchema>

function Login() {
  const loginMutation = useLogin()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormValues) => {
    setErrorMessage(null)
    try {
      await loginMutation.mutateAsync(data)
    } catch (error: any) {
      setErrorMessage(error.message || "Login failed. Please try again.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-sm p-6 bg-gray-800 rounded-lg shadow">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">
            Sign in to JobBoard Admin
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Access the admin dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="email">Your email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="username"
              {...register("email")}
              className={errors.email ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="password">Your password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              {...register("password")}
              className={errors.password ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}
            />
            {errors.password && (
              <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          {errorMessage && (
            <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
              {errorMessage}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "Signing in..." : "Sign in to your account"}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Login
