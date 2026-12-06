import type { InputHTMLAttributes } from 'react'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

// Input con su label, para no repetirlo en los formularios
export function TextField({ label, id, ...props }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="h-11 w-full rounded-xl border border-line px-4 outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  )
}
