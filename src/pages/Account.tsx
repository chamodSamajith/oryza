import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCurrentUser, register, login, logout, loginWithProvider } from '@/data/userRepository'
import { useAllProducts } from '@/data/productRepository'
import { formatPrice } from '@/utils/format'
import { Button } from '@/components/common/Button'

const inputClass =
  'w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent'
const labelClass = 'mb-2 block text-xs font-medium tracking-[0.1em] uppercase text-muted'

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12 c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24 c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039 l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36 c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571 c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
)

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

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
          className="flex w-full cursor-pointer items-center justify-center gap-2 border border-line bg-white py-3 text-xs font-medium tracking-[0.1em] uppercase text-black/80 hover:border-accent hover:text-black"
        >
          <GoogleIcon />
          Continue with Google
        </button>
        <button
          type="button"
          onClick={() => loginWithProvider('facebook')}
          className="flex w-full cursor-pointer items-center justify-center gap-2 border border-line py-3 text-xs font-medium tracking-[0.1em] uppercase text-ink hover:border-accent hover:text-accent"
        >
          <FacebookIcon />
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
