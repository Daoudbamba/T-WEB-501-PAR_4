import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "services/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "text-white bg-primary-600 hover:bg-primary-700 focus:ring-primary-800",
        destructive:
          "text-white bg-red-600 hover:bg-red-700 focus:ring-red-900",
        outline:
          "text-white bg-transparent border border-gray-600 hover:bg-gray-600 focus:ring-gray-700",
        light:
          "text-gray-900 bg-white border border-gray-300 hover:bg-gray-100 focus:ring-gray-700",
        dark:
          "text-white bg-gray-800 hover:bg-gray-700 focus:ring-gray-700 border border-gray-600",
        ghost: "text-gray-400 hover:text-white hover:bg-gray-800 focus:ring-gray-700",
        link: "text-primary-500 hover:underline focus:ring-0",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "px-3 py-2 text-xs",
        lg: "px-5 py-3 text-base",
        xl: "px-6 py-3.5 text-base",
        icon: "p-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
