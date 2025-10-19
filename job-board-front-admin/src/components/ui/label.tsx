import * as React from "react"
import { cn } from "services/utils"

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "block mb-2 text-sm font-medium text-white",
        className
      )}
      {...props}
    />
  )
)
Label.displayName = "Label"

export { Label }
