import { useState } from 'react'
import { Button } from '@/components/common/Button'

export const ADMIN_SESSION_KEY = 'oryza-admin-session'

export const AdminLogin = ({ onSuccess }: { onSuccess: () => void }) => {
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const expected = import.meta.env.VITE_ADMIN_PASSCODE
    if (!expected) {
      setError('No admin passcode is configured (VITE_ADMIN_PASSCODE is unset).')
      return
    }
    if (passcode === expected) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true')
      onSuccess()
    } else {
      setError('Incorrect passcode.')
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5 text-ink">
      <h1 className="font-display text-xl tracking-wide uppercase">Admin Access</h1>
      <p className="mt-2 text-xs text-muted">
        This passcode is a basic gate, not real security — it&apos;s visible in the public build.
        Replace it with real authentication once a backend exists.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <input
          type="password"
          autoFocus
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          placeholder="Passcode"
          className="w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
        />
        {error && <p className="text-xs text-accent">{error}</p>}
        <Button type="submit" fullWidth>
          Enter
        </Button>
      </form>
    </div>
  )
}
