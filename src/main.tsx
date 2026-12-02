import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { createRouter } from '@/router'
import { restoreGithubPagesRedirect } from '@/utils/githubPagesRedirect'

restoreGithubPagesRedirect()
const router = createRouter()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
