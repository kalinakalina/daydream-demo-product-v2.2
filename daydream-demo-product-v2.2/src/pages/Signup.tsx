import Stepper from '../components/Stepper'
import InputField from '../components/InputField'
import PrimaryButton from '../components/PrimaryButton'
import Modal from '../components/Modal'
import { useState } from 'react'

export default function Signup(){
  const [step, setStep] = useState(1)
  const [termsOpen, setTermsOpen] = useState(false)

  const steps = ['Account','Profile','Terms','Confirm']

  const next = ()=>{
    if(step === 2){ setTermsOpen(true); return }
    setStep(s=> Math.min(4, s+1))
  }
  const back = ()=> setStep(s=> Math.max(1, s-1))

  return (
    <div className="bg-white rounded-lg shadow-card p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Create your account</h2>
      <Stepper steps={steps} current={step} />

      {step === 1 && <div className="grid gap-3 mt-4">
        <InputField label="Email" placeholder="you@example.com"/>
        <InputField label="Password" type="password" placeholder="••••••••"/>
      </div>}

      {step === 2 && <div className="grid gap-3 mt-4">
        <InputField label="Full name" placeholder="Ada Lovelace"/>
        <InputField label="Company" placeholder="Acme Inc."/>
      </div>}

      {step === 3 && <div className="mt-4 text-sm text-muted">
        Review your details and click Finish.
      </div>}

      {step === 4 && <div className="mt-4 text-sm text-muted">
        All set! Click Finish to create your account.
      </div>}

      <div className="mt-6 flex justify-between">
        <PrimaryButton variant="secondary" onClick={back}>Back</PrimaryButton>
        <PrimaryButton onClick={next}>{step < 4 ? 'Continue' : 'Finish'}</PrimaryButton>
      </div>

      <Modal open={termsOpen} onClose={()=>{ setTermsOpen(false); setStep(3) }} title="Terms & Conditions">
        <p className="text-sm text-muted mb-3">
          Please review and accept our terms to continue.
        </p>
        <div className="flex justify-end gap-2">
          <PrimaryButton variant="secondary" onClick={()=>{ setTermsOpen(false); setStep(2) }}>Cancel</PrimaryButton>
          <PrimaryButton onClick={()=>{ setTermsOpen(false); setStep(3) }}>Accept terms</PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
