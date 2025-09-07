import { useState } from 'react'
import PrimaryButton from './PrimaryButton'
export default function Banner(){
  const [show, setShow] = useState(true)
  if(!show) return null
  return (
    <div className="rounded-lg bg-white shadow-card p-4 flex items-center justify-between">
      <div>
        <div className="font-medium">We use cookies to improve your experience.</div>
        <div className="text-sm text-muted">Heads up: small files, big vibes.</div>
      </div>
      <div className="flex gap-2">
        <PrimaryButton variant="secondary" onClick={()=> setShow(false)}>Decline</PrimaryButton>
        <PrimaryButton onClick={()=> setShow(false)}>Accept</PrimaryButton>
      </div>
    </div>
  )
}
