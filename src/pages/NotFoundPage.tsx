import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-white">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
        404
      </p>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link className="text-sky-400 underline underline-offset-4" to="/">
        Return home
      </Link>
    </main>
  )
}

export default NotFoundPage
