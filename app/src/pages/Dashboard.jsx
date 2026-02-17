import { useNavigate } from "react-router-dom"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import {
  ArrowRight,
  Target,
  Trophy,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Brain,
  Rocket,
  Sparkles
} from "lucide-react"

// Mock data for the dashboard
const SKILLS_DATA = [
  { subject: "Technical", A: 85, fullMark: 100 },
  { subject: "Communication", A: 65, fullMark: 100 },
  { subject: "Problem Solving", A: 75, fullMark: 100 },
  { subject: "Leadership", A: 50, fullMark: 100 },
  { subject: "System Design", A: 60, fullMark: 100 },
  { subject: "Algorithms", A: 90, fullMark: 100 },
]

const UPCOMING_ASSESSMENTS = [
  { id: 1, name: "Google Mock Interview", date: "Tomorrow, 10:00 AM", type: "Technical" },
  { id: 2, name: "Amazon OA Practice", date: "Feb 20, 2:00 PM", type: "Assessment" },
  { id: 3, name: "System Design Prep", date: "Feb 22, 11:00 AM", type: "Study" },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const weeklyGoalProgress = 65

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Track your progress, skills, and upcoming goals.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Overall Readiness */}
        <Card className="col-span-1 border-primary/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Overall Readiness
            </CardTitle>
            <CardDescription>Your preparedness for target roles</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  className="text-muted/20"
                  strokeWidth="10"
                  stroke="currentColor"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
                <circle
                  className="text-primary transition-all duration-1000 ease-out"
                  strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.72)}`}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-bold">72%</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Ready</span>
              </div>
            </div>
            <div className="mt-6 w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Target Role</span>
                <span className="font-medium">SDE II</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Est. Time</span>
                <span className="font-medium">3 Weeks</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card className="col-span-1 lg:col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-indigo-500" />
              Skill Breakdown
            </CardTitle>
            <CardDescription>Strengths and areas for improvement</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILLS_DATA}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Goals & Progress */}
        <div className="col-span-1 space-y-6">
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4 text-green-500" />
                Weekly Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <span className="text-sm font-medium">13 / 20 Tasks Completed</span>
                  <span className="text-xs text-muted-foreground">{weeklyGoalProgress}%</span>
                </div>
                <Progress value={weeklyGoalProgress} className="h-2" />
                <div className="flex justify-between pt-2">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] ${i < 4 ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                        i === 4 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                    >
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md bg-gradient-to-br from-primary/5 to-transparent border-primary/10">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Rocket className="h-4 w-4 text-purple-500" />
                Continue Practice
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm">Dynamic Programming</h4>
                  <p className="text-xs text-muted-foreground">Last practiced 2 hours ago</p>
                </div>
                <Button onClick={() => navigate("/practice")} size="sm" className="w-full gap-2">
                  Resume Session <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Upcoming & Actions */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" />
              Upcoming Assessments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {UPCOMING_ASSESSMENTS.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                      {item.date.split(" ")[1]}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">Details</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 shadow-md flex flex-col justify-center items-center p-6 space-y-4 text-center">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Start New Analysis</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Analyze a new job description to get a tailored plan.
            </p>
          </div>
          <Button onClick={() => navigate("/analyze")} className="w-full">
            Go to Analyzer
          </Button>
        </Card>
      </div>
    </div>
  )
}
