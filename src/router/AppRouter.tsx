import { Suspense } from 'react'
import { BrowserRouter, useRoutes } from 'react-router-dom'
import { appRoutes } from './routes.tsx'
import { Preloader } from '../layout/preloader'
const Routes = () => {
  return useRoutes(appRoutes)
}

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Preloader/>}>
        <Routes />
      </Suspense>
    </BrowserRouter>
  )
}

