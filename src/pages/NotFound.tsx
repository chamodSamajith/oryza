import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="mx-auto max-w-[1600px] px-5 py-32 text-center">
    <h1 className="font-display text-3xl uppercase">404</h1>
    <p className="mt-3 text-sm text-neutral-500">The page you're looking for doesn't exist.</p>
    <Link to="/" className="mt-6 inline-block text-sm underline">
      Back home
    </Link>
  </div>
)

export default NotFound
