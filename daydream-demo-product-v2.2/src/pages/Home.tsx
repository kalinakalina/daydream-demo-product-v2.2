import Banner from '../components/Banner'
export default function Home(){
  return (
    <div className="grid gap-6">
      <Banner />
      <section className="bg-white rounded-lg shadow-card p-6">
        <h1 className="text-2xl font-semibold mb-2">Welcome</h1>
        <p className="text-muted">This is the demo product used to show Daydream PRs in action.</p>
      </section>
    </div>
  )
}
