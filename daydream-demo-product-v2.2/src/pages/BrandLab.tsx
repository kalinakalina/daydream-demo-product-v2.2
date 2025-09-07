export default function BrandLab(){
  const set = (k:string, v:string)=> document.documentElement.setAttribute(k, v)
  return (
    <div className="bg-white rounded-lg shadow-card p-6 grid gap-4">
      <h2 className="text-xl font-semibold">BrandLab</h2>
      <div className="grid grid-cols-3 gap-2">
        <button className="px-3 py-2 rounded-md bg-brand text-white" onClick={()=>set('data-theme','blue')}>Blue</button>
        <button className="px-3 py-2 rounded-md bg-brand text-white" onClick={()=>set('data-theme','orange')}>Orange</button>
        <button className="px-3 py-2 rounded-md bg-brand text-white" onClick={()=>set('data-theme','purple')}>Purple</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="px-3 py-2 rounded-md border" onClick={()=>set('data-radius','')}>Rounded</button>
        <button className="px-3 py-2 rounded-md border" onClick={()=>set('data-radius','sharp')}>Sharp</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="px-3 py-2 rounded-md border" onClick={()=>set('data-elevation','')}>Lifted</button>
        <button className="px-3 py-2 rounded-md border" onClick={()=>set('data-elevation','flat')}>Flat</button>
      </div>
      <p className="text-sm text-muted">Use this page to show instant brand morphing via tokens (color, radius, elevation).</p>
    </div>
  )
}
