import React, { Children } from 'react'

export default function RootLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
        <div lang="en" className='max-w-7xl mt-3 mx-auto'>
            {children}
        </div>
    )
  }