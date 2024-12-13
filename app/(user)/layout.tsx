import React, { Children } from 'react'
import { Suspense } from 'react'
import Loading from './loading'

export default function RootLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
        <div lang="en" className='max-w-6xl mt-5 mx-auto'>
            <Suspense fallback={<Loading />}>{children}</Suspense>
        </div>
    )
  }