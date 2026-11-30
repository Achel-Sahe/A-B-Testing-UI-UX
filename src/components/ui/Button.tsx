import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'quiet'
}

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={`${className} button button-${variant}`} {...props}>{children}</button>
}
