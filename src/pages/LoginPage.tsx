import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAppDispatch } from '../hooks/useAppDispatch'
import { login } from '../services/authService'
import { setCredentials } from '../store/slices/authSlice'
import type { ProblemDetails } from '../types/auth'

function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const auth = await login({ email, password })
      dispatch(setCredentials(auth))
      navigate(auth.role === 'Admin' ? '/admin' : '/agent')
    } catch (error) {
      if (isAxiosError<ProblemDetails>(error)) {
        setErrorMessage(
          error.response?.data.detail ??
            error.response?.data.title ??
            'Login failed. Please try again.',
        )
      } else {
        setErrorMessage('Login failed. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="px-6 py-16 md:px-10 md:py-24">
      <section className="mx-auto max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
          Welcome back
        </p>
        <h1 className="mt-4 text-3xl font-bold text-brand-dark">
          Login to Recam
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Use your Recam account to manage listing cases, review media, and
          continue your workflow.
        </p>
        <p className="mt-4 text-sm text-slate-600">
          New agent?{' '}
          <Link className="font-bold text-brand-primary" to="/auth/register">
            Sign up
          </Link>
        </p>

        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              className="block text-base font-bold text-brand-dark"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="mt-3 h-[52px] w-full rounded-md bg-slate-100 px-4 text-base text-brand-dark outline-none"
              id="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              type="email"
              value={email}
            />
          </div>

          <div>
            <label
              className="block text-base font-bold text-brand-dark"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="mt-3 h-[52px] w-full rounded-md bg-slate-100 px-4 text-base text-brand-dark outline-none"
              id="password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              type="password"
              value={password}
            />
          </div>

          {errorMessage && (
            <p className="text-sm font-semibold text-red-600">{errorMessage}</p>
          )}

          <Button className="w-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
