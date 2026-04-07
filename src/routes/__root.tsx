/// <reference types="vite/client" />
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import * as React from 'react'
import appCss from 'src/styles/app.css?url'
import { DefaultCatchBoundary } from 'src/components/DefaultCatchBoundary'
import { NotFound } from 'src/components/NotFound'
import { seo } from 'lib/utils/seo'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    // Logika ini akan berjalan di setiap perpindahan halaman
    console.log('User sedang menuju ke:', location.pathname)

    // Contoh proteksi:
    // const isLoggedIn = await checkSession()
    // if (!isLoggedIn && location.pathname !== '/login') {
    //   throw redirect({ to: '/login' })
    // }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      ...seo({
        title:
          'TanStack Start | Type-Safe, Client-First, Full-Stack React Framework',
        description: `TanStack Start is a type-safe, client-first, full-stack React framework. `,
      }),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest', color: '#fffff' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
    scripts: [
      {
        src: '/customScript.js',
        type: 'text/javascript',
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        staleTime: 1000 * 60 * 5
      },
      mutations: {
        retry: 1
      }
    }
  });

  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <div className="p-2 flex gap-2 text-lg">
            <Link
              to="/"
              activeProps={{
                className: 'font-bold',
              }}
              activeOptions={{ exact: true }}
            >
              Home
            </Link>{' '}
            <Link
              to="/test"
              activeProps={{
                className: 'font-bold',
              }}
              activeOptions={{ exact: true }}
            >
              Test
            </Link>{' '}
            <Link
              to="/cabang"
              activeProps={{
                className: 'font-bold',
              }}
              activeOptions={{ exact: true }}
            >
              Cabang
            </Link>{' '}
            <Link
              to="/posts"
              activeProps={{
                className: 'font-bold',
              }}
            >
              Posts
            </Link>{' '}
            <Link
              to="/prospek"
              activeProps={{
                className: 'font-bold',
              }}
            >
              Prospek
            </Link>{' '}
            <Link
              to="/route-a"
              activeProps={{
                className: 'font-bold',
              }}
            >
              Pathless Layout
            </Link>{' '}
            <Link
              to="/deferred"
              activeProps={{
                className: 'font-bold',
              }}
            >
              Deferred
            </Link>{' '}
            <Link
              // @ts-expect-error
              to="/this-route-does-not-exist"
              activeProps={{
                className: 'font-bold',
              }}
            >
              This Route Does Not Exist
            </Link>
          </div>
          <hr />
          {children}
          <TanStackRouterDevtools position="bottom-right" />
          <Scripts />
        </QueryClientProvider>
      </body>
    </html>
  )
}
