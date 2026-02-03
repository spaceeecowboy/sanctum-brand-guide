"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "relative border-[0.5px] border-[#C9A24A] bg-background text-white shadow-xs hover:bg-[#C9A24A]/10 hover:text-foreground dark:bg-input/30 dark:border-[#C9A24A] dark:hover:bg-[#C9A24A]/10 overflow-hidden",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"
  const [swipeProgress, setSwipeProgress] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const startXRef = React.useRef<number>(0)

  const handleStart = (clientX: number) => {
    if (variant !== "outline") return
    setIsDragging(true)
    startXRef.current = clientX
  }

  const handleMove = (clientX: number) => {
    if (variant !== "outline" || !isDragging || !buttonRef.current) return
    
    const rect = buttonRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const progress = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSwipeProgress(progress)
  }

  const handleEnd = () => {
    if (variant !== "outline") return
    setIsDragging(false)
    if (swipeProgress >= 90) {
      // Swipe completed - trigger click
      buttonRef.current?.click()
    }
    // Reset after a short delay
    setTimeout(() => setSwipeProgress(0), 300)
  }

  // Mouse events
  const onMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === "outline") {
      handleStart(e.clientX)
      const onMouseMove = (e: MouseEvent) => handleMove(e.clientX)
      const onMouseUp = () => {
        handleEnd()
        document.removeEventListener("mousemove", onMouseMove)
        document.removeEventListener("mouseup", onMouseUp)
      }
      document.addEventListener("mousemove", onMouseMove)
      document.addEventListener("mouseup", onMouseUp)
    }
    props.onMouseDown?.(e)
  }

  // Touch events
  const onTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    if (variant === "outline" && e.touches[0]) {
      handleStart(e.touches[0].clientX)
    }
    props.onTouchStart?.(e)
  }

  const onTouchMove = (e: React.TouchEvent<HTMLButtonElement>) => {
    if (variant === "outline" && e.touches[0]) {
      handleMove(e.touches[0].clientX)
    }
    props.onTouchMove?.(e)
  }

  const onTouchEnd = (e: React.TouchEvent<HTMLButtonElement>) => {
    if (variant === "outline") {
      handleEnd()
    }
    props.onTouchEnd?.(e)
  }

  return (
    <Comp
      ref={buttonRef}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      style={
        variant === "outline"
          ? {
              "--swipe-progress": swipeProgress,
            } as React.CSSProperties
          : undefined
      }
      {...props}
    />
  )
}

// Brand-standard button components matching brand page styles
function PrimaryButton({
  className,
  size,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <Button
      className={cn(
        "bg-[#C9A24A] text-white hover:bg-[#B8943A] print:bg-gray-900 print:text-white",
        className
      )}
      size={size}
      {...props}
    />
  )
}

function SecondaryButton({
  className,
  size,
  style,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <Button
      variant="outline"
      className={cn("!text-white hover:!text-white print:border-gray-900 print:text-gray-900", className)}
      size={size}
      style={{ color: 'white', ...style } as React.CSSProperties}
      {...props}
    />
  )
}

export { Button, buttonVariants, PrimaryButton, SecondaryButton }
