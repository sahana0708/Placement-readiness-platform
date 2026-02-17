import { Link } from 'react-router-dom'
import { Code2, Video, BarChart3 } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-full flex flex-col">
      <header className="border-b">
        <div className="container-max py-4">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Placement Readiness Platform</div>
            <Link to="/dashboard" className="btn btn-outline">Dashboard</Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container-max py-16 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Ace Your Placement
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Practice, assess, and prepare for your dream job.
            </p>
            <div className="mt-8">
              <Link to="/dashboard" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 border-y">
          <div className="container-max py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard
                Icon={Code2}
                title="Practice Problems"
                desc="Sharpen your skills with curated challenges."
              />
              <FeatureCard
                Icon={Video}
                title="Mock Interviews"
                desc="Simulate real interviews and get feedback."
              />
              <FeatureCard
                Icon={BarChart3}
                title="Track Progress"
                desc="Measure growth with clean, clear metrics."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container-max py-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ Icon, title, desc }) {
  return (
    <div className="rounded-lg border bg-white p-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-primary/10 text-primary">
          <Icon size={20} />
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-3 text-slate-600 text-sm">{desc}</p>
    </div>
  )
}
