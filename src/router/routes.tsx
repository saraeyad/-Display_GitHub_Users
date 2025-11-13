import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
import { MainLayout } from '@/layout/MainLayout'
import { PageNotFound } from '@/views/users/screens/PageNotFound'

const UsersListScreen = lazy(
  () => import('@/views/users/screens/UsersListScreen'),
)
const UserDetailScreen = lazy(
  () => import('@/views/users/screens/UserDetailScreen'),
)

export const appRoutes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      {
        path: '/Display_GitHub_Users',
        element: <UsersListScreen />,
      },
      {
        path: '/',
        element: <UsersListScreen />,
      },
      {
        path: '/users',
        element: <UsersListScreen />,
      },
      {
        path: '/users/:login',
        element: <UserDetailScreen />,
      },
      {
        path: '*',
        element: <PageNotFound />,
      },
    ],
  },
]
