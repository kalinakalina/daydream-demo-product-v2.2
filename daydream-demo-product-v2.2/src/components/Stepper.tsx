type Props = { steps: string[], current: number }
export default function Stepper({ steps, current }: Props){
  return (
    <ol className="flex items-center gap-3 text-sm">
      {steps.map((s, i)=>{
        const idx = i+1
        const active = idx <= current
        return (
          <li key={s} className="flex items-center gap-2">
            <span className={`h-6 w-6 grid place-items-center rounded-full border ${active ? 'bg-brand text-white border-brand' : 'bg-white text-muted'}`}>{idx}</span>
            <span className={active ? 'font-medium' : 'text-muted'}>{s}</span>
            {idx < steps.length && <span className="w-8 h-px bg-gray-200 mx-2" />}
          </li>
        )
      })}
    </ol>
  )
}
