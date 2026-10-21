/**
 * Restores the real URL after the GitHub Pages 404.html SPA fallback
 * encoded it into a `redirect` query param. No-op on any other host.
 * See public/404.html and https://github.com/rafgraph/spa-github-pages
 */
export const restoreGithubPagesRedirect = () => {
  const params = new URLSearchParams(window.location.search)
  const redirect = params.get('redirect')
  if (!redirect) return

  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  window.history.replaceState(null, '', base + redirect)
}
