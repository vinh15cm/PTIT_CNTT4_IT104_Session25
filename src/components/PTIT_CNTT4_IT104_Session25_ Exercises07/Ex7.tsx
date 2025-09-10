import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CustomLink from './CustomLink'
import HomePage from './HomePage'
import NotFound from './NotFound'

export default function Ex07() {
    const routers = createBrowserRouter([
        {
            path:"/",
            element:<CustomLink></CustomLink>
        },
        {
            path:"/home-page",
            element:<HomePage></HomePage>
        },
        {
            path:"*",
            element:<NotFound></NotFound>
        },
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
