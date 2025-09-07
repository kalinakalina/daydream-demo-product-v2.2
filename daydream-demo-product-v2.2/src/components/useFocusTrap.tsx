import { useEffect, useRef } from 'react'
export function useFocusTrap(open:boolean){
  const ref = useRef<HTMLDivElement|null>(null)
  useEffect(()=>{
    if(!open || !ref.current) return
    const container = ref.current
    const focusable = container.querySelectorAll<HTMLElement>('a,button,input,textarea,select,[tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last = focusable[focusable.length-1]
    const onKey = (e:KeyboardEvent)=>{
      if(e.key!=='Tab') return
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); (last as HTMLElement)?.focus() }
      else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); (first as HTMLElement)?.focus() }
    }
    document.addEventListener('keydown', onKey)
    ;(first as HTMLElement)?.focus()
    return ()=> document.removeEventListener('keydown', onKey)
  }, [open])
  return ref
}
