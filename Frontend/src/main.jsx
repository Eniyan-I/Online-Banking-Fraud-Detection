import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from './Login.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'

import Layout from "./Layout";
import Dashboard from "./Dashboard";
import Transfer from "./Transfer"
import History from "./History.jsx"


const router = createBrowserRouter([
  {
    path:'/',
    element:<Login />
  },
  {
    path: '/home/:id',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "transfer", element: <Transfer />},
      { path: "history", element: <History />},
    ],
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
