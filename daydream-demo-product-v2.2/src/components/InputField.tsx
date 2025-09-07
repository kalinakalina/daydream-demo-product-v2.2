import React from 'react'
type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string }
export default function InputField({ label, className='', ...props }: Props){
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <input className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand ${className}`} {...props} />
    </label>
  )
}
