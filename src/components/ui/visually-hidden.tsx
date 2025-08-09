import * as React from "react"
import { cn } from "@/lib/utils"

interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  asChild?: boolean
}

/**
 * VisuallyHidden component for accessibility
 * Hides content visually but keeps it available to screen readers
 */
export const VisuallyHidden = React.forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "span"
    
    return (
      <Comp
        ref={!asChild ? ref : undefined}
        className={cn(
          "absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0",
          className
        )}
        {...props}
      />
    )
  }
)

VisuallyHidden.displayName = "VisuallyHidden"