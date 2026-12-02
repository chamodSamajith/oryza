import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCurrentUser, register, login, logout, loginWithProvider } from '@/data/userRepository'
import { useAllProducts } from '@/data/productRepository'
import { formatPrice } from '@/utils/format'
import { Button } from '@/components/common/Button'

const inputClass =
  'w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent'
const labelClass = 'mb-2 block text-xs font-medium tracking-[0.1em] uppercase text-muted'

const Profile = () => {
  const user = useCurrentUser()
  const allProducts = useAllProducts()
  if (!user) return null

  const purchased = allProducts.filter((p) => user.purchasedProductIds.includes(p.id))

  return (
    <div className="mx-auto max-w-lg px-5 py-28 text-ink">
      <h1 className="font-display text-2xl tracking-wide uppercase">My Account</h1>
      <p className="mt-4 text-sm">{user.name}</p>
      <p className="text-sm text-muted">{user.email}</p>
      {user.provider !== 'local' && (
        <p className="mt-1 text-xs text-muted capitalize">Signed in with {user.provider}</p>
      )}

      <div className="mt-10">
        <p className={labelClass}>Your Purchases</p>
        {purchased.length === 0 ? (
          <p className="text-sm text-muted">
            Nothing yet — items you check out via WhatsApp while signed in show up here, and unlock
            leaving a review on that product.
          </p>
        ) : (
          <ul className="space-y-2">
            {purchased.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.slug}`} className="text-sm text-ink/90 hover:text-accent">
                  {p.name} — {formatPrice(p.price, p.currency)}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button variant="ghost" className="mt-10" onClick={logout}>
        Log Out
      </Button>
    </div>
  )
}

const AuthForm = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) return setError('Email and password are required.')

    const result =
      mode === 'signup'
        ? name.trim()
          ? register(name, email, password)
          : { ok: false, error: 'Name is required.' }
        : login(email, password)

    if (!result.ok) setError(result.error ?? 'Something went wrong.')
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-28 text-ink">
      <h1 className="font-display text-2xl tracking-wide uppercase">
        {mode === 'login' ? 'Log In' : 'Create Account'}
      </h1>
      <p className="mt-2 text-xs text-muted">
        Demo accounts only — stored in this browser, not a real backend yet.
      </p>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={() => loginWithProvider('google')}
          className="flex w-full cursor-pointer items-center justify-center gap-2 border border-line py-3 text-xs font-medium tracking-[0.1em] uppercase text-ink hover:border-accent hover:text-accent"
        >
          Continue with Google
        </button>
        <button
          type="button"
          onClick={() => loginWithProvider('facebook')}
          className="flex w-full cursor-pointer items-center justify-center gap-2 border border-line py-3 text-xs font-medium tracking-[0.1em] uppercase text-ink hover:border-accent hover:text-accent"
        >
          Continue with Facebook
        </button>
        <p className="text-xs text-muted">
          Social login is a placeholder for now — it signs you into a shared demo account. Real Google/
          Facebook sign-in arrives with the backend.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {mode === 'signup' && (
          <div>
            <label className={labelClass} htmlFor="acc-name">Name</label>
            <input id="acc-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <div>
          <label className={labelClass} htmlFor="acc-email">Email</label>
          <input
            id="acc-email"
            type="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="acc-password">Password</label>
          <input
            id="acc-password"
            type="password"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="text-xs text-accent">{error}</p>}
        <Button type="submit" fullWidth>
          {mode === 'login' ? 'Log In' : 'Sign Up'}
        </Button>
      </form>

      <button
        type="button"
        onClick={() => {
          setMode(mode === 'login' ? 'signup' : 'login')
          setError('')
        }}
        className="mt-4 cursor-pointer text-xs text-muted underline hover:text-accent"
      >
        {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
      </button>
    </div>
  )
}

const Account = () => {
  const user = useCurrentUser()
  return user ? <Profile /> : <AuthForm />
}

export default Account
