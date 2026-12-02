import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { AdminLogin, ADMIN_SESSION_KEY } from '@/pages/admin/AdminLogin'
import { cn } from '@/utils/cn'

const AdminLayout = () => {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true')

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />
  }

  const logout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY)
    setAuthed(false)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-6">
          <span className="font-display text-sm tracking-[0.2em] uppercase">ORYZA Admin</span>
          <nav className="flex items-center gap-4 text-xs uppercase tracking-wide">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                cn('text-ink/70 hover:text-accent', isActive && 'text-accent')
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/admin/categories"
              className={({ isActive }) =>
                cn('text-ink/70 hover:text-accent', isActive && 'text-accent')
              }
            >
              Categories
            </NavLink>
          </nav>
        </div>
        <button
          type="button"
          onClick={logout}
          className="cursor-pointer text-xs uppercase tracking-wide text-muted hover:text-accent"
        >
          Log out
        </button>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
