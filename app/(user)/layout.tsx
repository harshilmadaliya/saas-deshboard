import React from 'react'
import { Suspense } from 'react'
import Loading from './loading'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div lang="en" className=''>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </div>
  )
}