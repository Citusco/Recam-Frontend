import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
}

function Button({ children, className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex h-[52px] min-w-48 items-center justify-center rounded-md bg-brand-primary px-8 text-base font-bold leading-none text-white transition-colors hover:bg-brand-primary-hover ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
