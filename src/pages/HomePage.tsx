function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="max-w-xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
          Recam
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Frontend foundation is ready
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-300">
          React, Vite, routing, Tailwind CSS, Axios, and environment variables
          are configured.
        </p>
      </section>
    </main>
  )
}

export default HomePage
