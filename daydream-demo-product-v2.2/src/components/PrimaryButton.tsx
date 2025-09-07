import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'accent' }
export default function PrimaryButton({ variant='primary', className='', ...props }: Props){
  const base = 'px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed'
  const styles = {
    primary: 'bg-brand text-white hover:bg-[var(--dd-brand-emphasis)]',
    secondary: 'bg-gray-100 text-text hover:bg-gray-200',
    accent: 'bg-emerald-500 text-white hover:bg-emerald-600'
  }[variant]
  return <button className={`${base} ${styles} ${className}`} {...props} />
}
