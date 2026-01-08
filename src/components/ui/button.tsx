import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
    size?: 'sm' | 'md' | 'lg'
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"

        /* 
          Clean Light Theme:
          - Primary: Solid Black/Ink
          - Secondary: Pale Grey
          - Outline: Thin borders
        */
        const variants = {
            primary: 'bg-ink-900 text-white hover:bg-ink-500 border border-transparent shadow-sm',
            secondary: 'bg-clean-200 text-ink-900 hover:bg-clean-300 border border-transparent',
            outline: 'border border-clean-300 text-ink-900 bg-transparent hover:bg-clean-200',
            ghost: 'text-ink-500 hover:text-ink-900 hover:bg-clean-200',
            link: 'text-ink-900 underline-offset-4 hover:underline px-0 h-auto font-normal',
        }

        const sizes = {
            sm: 'h-8 px-3 text-xs uppercase tracking-wider font-bold',
            md: 'h-10 px-6 text-sm font-medium',
            lg: 'h-12 px-8 text-base font-medium',
        }

        // Override for link variant to have no height padding
        const sizeClasses = variant === 'link' ? '' : sizes[size]

        return (
            <Comp
                className={cn(
                    'inline-flex items-center justify-center whitespace-nowrap rounded-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 disabled:pointer-events-none disabled:opacity-50',
                    variants[variant],
                    sizeClasses,
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
