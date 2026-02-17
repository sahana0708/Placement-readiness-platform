import { useState, useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, Code2, ClipboardCheck, BookOpen, User, ShieldCheck } from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/prp/proof', label: 'Proof & Submit', Icon: ShieldCheck }, // Added Proof link
  { to: '/practice', label: 'Practice', Icon: Code2 },
  { to: '/assessments', label: 'Assessments', Icon: ClipboardCheck },
  { to: '/resources', label: 'Resources', Icon: BookOpen },
  { to: '/history', label: 'History', Icon: BookOpen },
  { to: '/profile', label: 'Profile', Icon: User },
]

export default function DashboardLayout() {
  const [isShipped, setIsShipped] = useState(false)

  useEffect(() => {
    const checkStatus = () => {
      const shipped = localStorage.getItem("prp_shipped_status") === "true"
      setIsShipped(shipped)
    }

    // Initial check
    checkStatus()

    // Listen for storage events (cross-tab) and custom window events (same-tab)
    window.addEventListener("storage", checkStatus)
    window.addEventListener("itemInserted", checkStatus) // If we used custom event

    return () => {
      window.removeEventListener("storage", checkStatus)
      window.removeEventListener("itemInserted", checkStatus)
    }
  }, [])

  return (
    <div className="min-h-full grid md:grid-cols-[240px_1fr]">
      <aside className="border-r bg-white h-screen sticky top-0 overflow-y-auto">
        <div className="p-4 border-b font-semibold flex items-center gap-2">
          <div className="h-6 w-6 bg-primary rounded flex items-center justify-center text-white font-bold text-xs">P</div>
          Placement Prep
        </div>
        <nav className="p-2 space-y-1">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  'flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors',
                  isActive ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100',
                ].join(' ')
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className={`text-xs font-semibold px-2 py-1 rounded border text-center ${isShipped
              ? "bg-green-100 text-green-700 border-green-200"
              : "bg-slate-100 text-slate-500 border-slate-200"
            }`}>
            Status: {isShipped ? "SHIPPED" : "IN PROGRESS"}
          </div>
        </div>
      </aside>
      <div className="min-h-full flex flex-col">
        <header className="border-b bg-white/50 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="font-semibold text-sm text-muted-foreground">
              Dashboard / Overview
            </div>

            <div className="flex items-center gap-4">
              {isShipped && (
                <span className="text-xs font-bold text-green-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                  <ShieldCheck size={12} /> PROOF VERIFIED
                </span>
              )}
              <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                JD
              </div>
            </div>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
