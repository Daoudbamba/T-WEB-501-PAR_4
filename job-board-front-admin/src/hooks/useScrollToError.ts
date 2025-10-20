import { useEffect, useRef } from "react"

// Used to scroll on top when error appears for creation or modification form
export function useScrollToError(error: string | null | undefined) {
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (error && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [error])

  return formRef
}
