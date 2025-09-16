import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Root from './Layouts/Root/Root.jsx';
import Login from './Components/Login/Login.jsx';
import AboutUs from './Components/About us/AboutUs.jsx';
import Tutorial from './Components/Tutorial/Tutorial.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: "/login",
        Component: Login
      },
      {
        path: "/about",
        Component: AboutUs
      },
      {
        path: "/tutorial",
        Component: Tutorial
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router} />,
  </StrictMode>,
)
