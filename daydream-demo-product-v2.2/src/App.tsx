import { Link, Outlet, useLocation } from 'react-router-dom'
export default function App(){
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b">
        <nav className="mx-auto max-w-5xl flex items-center justify-between p-4">
          <div className="font-bold">Demo Product</div>
          <div className="flex gap-4 text-sm">
            <Link to="/" className={nav(pathname === '/')}>Home</Link>
            <Link to="/signup" className={nav(pathname === '/signup')}>Signup</Link>
            <Link to="/dashboard" className={nav(pathname === '/dashboard')}>Dashboard</Link>
            <Link to="/brand" className={nav(pathname === '/brand')}>BrandLab</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-6"><Outlet/></main>
      <footer className="mx-auto max-w-5xl p-6 text-xs text-muted">Built for the Daydream demo.</footer>
    </div>
  )
}
function nav(active:boolean){ return `px-3 py-1.5 rounded-md ${active ? 'bg-brand text-white' : 'hover:bg-gray-100'}` }
