import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Layout from './assets/Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/contact Us/Contact.jsx'
import Github from './components/Github/Github.jsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { QueryClient } from '@tanstack/react-query'

const router = createBrowserRouter([
  {
    path:"/",
    Component:Home
  },
  {
    path:"/App",
    Component:App
  },

  {
    path:"/About",
    Component:Layout,
    children:[
      {
        index: true,
        Component: About
      },
      {
        path:"/About/Github",
        Component:Github
      },
      {
        path:"/About/Contact",
        Component:Contact
      }

    ]

  }
 
])
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}/>
    </QueryClientProvider>
  </StrictMode>,
)
