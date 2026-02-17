import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Landing from './pages/Landing.jsx'
import DashboardLayout from './shell/DashboardLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Analyze from './pages/Analyze.jsx'
import Proof from './pages/Proof.jsx'
import Practice from './pages/Practice.jsx'
import Assessments from './pages/Assessments.jsx'
import Resources from './pages/Resources.jsx'
import Profile from './pages/Profile.jsx'
import Results from './pages/Results.jsx'
import History from './pages/History.jsx'
import TestChecklist from './pages/TestChecklist.jsx'
import Ship from './pages/Ship.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    element: <DashboardLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/analyze', element: <Analyze /> },
      { path: '/prp/proof', element: <Proof /> },
      { path: '/practice', element: <Practice /> },
      { path: '/assessments', element: <Assessments /> },
      { path: '/resources', element: <Resources /> },
      { path: '/profile', element: <Profile /> },
      { path: '/results', element: <Results /> },
      { path: '/history', element: <History /> },
      { path: '/prp/07-test', element: <TestChecklist /> },
      { path: '/prp/08-ship', element: <Ship /> },
    ],
  },
])

import ErrorBoundary from './components/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </React.StrictMode>,
)
