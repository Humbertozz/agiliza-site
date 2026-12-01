import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './components/layout/Shell.tsx'
import { AboutPage } from './pages/AboutPage.tsx'
import { CatalogPage } from './pages/CatalogPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'
import { DevelopmentPage } from './pages/DevelopmentPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Shell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'empreendimentos', element: <CatalogPage /> },
      { path: 'empreendimentos/:slug', element: <DevelopmentPage /> },
      { path: 'sobre', element: <AboutPage /> },
      { path: 'contato', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
