import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAppDispatch } from '../hooks/useAppDispatch'
import { registerAgent } from '../services/authService'
import { setCredentials } from '../store/slices/authSlice'
import type { ProblemDetails } from '../types/auth'

function RegisterAgentPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agentFirstName, setAgentFirstName] = useState('')
  const [agentLastName, setAgentLastName] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const auth = await registerAgent({
        email,
        password,
        agentFirstName,
        agentLastName,
        avatarUrl: avatarUrl || undefined,
      })

      dispatch(setCredentials(auth))
      navigate('/agent')
    } catch (error) {
      if (isAxiosError<ProblemDetails>(error)) {
        setErrorMessage(
          error.response?.data.detail ??
            error.response?.data.title ??
            'Registration failed. Please try again.',
        )
      } else {
        setErrorMessage('Registration failed. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="px-6 py-16 md:px-10 md:py-24">
      <section className="mx-auto max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
          Agent sign up
        </p>
        <h1 className="mt-4 text-3xl font-bold text-brand-dark">
          Sign up for Recam
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Create an agent account to review listing media and manage final
          selections.
        </p>
        <p className="mt-4 text-sm text-slate-600">
          Already have an account?{' '}
          <Link className="font-bold text-brand-primary" to="/auth/login">
            Login
          </Link>
        </p>

        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label
                className="block text-base font-bold text-brand-dark"
                htmlFor="agentFirstName"
              >
                First name
              </label>
              <input
                className="mt-3 h-[52px] w-full rounded-md bg-slate-100 px-4 text-base text-brand-dark outline-none"
                id="agentFirstName"
                name="agentFirstName"
                onChange={(event) => setAgentFirstName(event.target.value)}
                placeholder="First name"
                type="text"
                value={agentFirstName}
              />
            </div>

            <div>
              <label
                className="block text-base font-bold text-brand-dark"
                htmlFor="agentLastName"
              >
                Last name
              </label>
              <input
                className="mt-3 h-[52px] w-full rounded-md bg-slate-100 px-4 text-base text-brand-dark outline-none"
                id="agentLastName"
                name="agentLastName"
                onChange={(event) => setAgentLastName(event.target.value)}
                placeholder="Last name"
                type="text"
                value={agentLastName}
              />
            </div>
          </div>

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
              placeholder="Create a password"
              type="password"
              value={password}
            />
          </div>

          <div>
            <label
              className="block text-base font-bold text-brand-dark"
              htmlFor="avatarUrl"
            >
              Avatar URL
            </label>
            <input
              className="mt-3 h-[52px] w-full rounded-md bg-slate-100 px-4 text-base text-brand-dark outline-none"
              id="avatarUrl"
              name="avatarUrl"
              onChange={(event) => setAvatarUrl(event.target.value)}
              placeholder="Optional"
              type="url"
              value={avatarUrl}
            />
          </div>

          {errorMessage && (
            <p className="text-sm font-semibold text-red-600">{errorMessage}</p>
          )}

          <Button className="w-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Signing up...' : 'Sign up'}
          </Button>
        </form>
      </section>
    </main>
  )
}

export default RegisterAgentPage
