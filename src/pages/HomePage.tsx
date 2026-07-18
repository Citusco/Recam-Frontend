import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'

const workflowSteps = [
  'Create listing cases',
  'Upload property media',
  'Let agents review assets',
  'Deliver final selections',
]

function HomePage() {
  const navigate = useNavigate()

  return (
    <main>
      <section className="bg-brand-dark px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-primary">
            Simple snap, pro results
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            Real estate media workflow, simplified.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
            Recam helps photography teams create listing cases, manage media,
            and let agents review final property assets in one focused workflow.
          </p>
          <div className="mt-10">
            <Button onClick={() => navigate('/auth/login')}>Login</Button>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
              Workflow
            </p>
            <h2 className="mt-4 text-3xl font-bold text-brand-dark">
              From listing creation to final delivery
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <article
                className="rounded-lg border border-brand-primary/30 p-6 text-center"
                key={step}
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-dark">
                  {step}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
