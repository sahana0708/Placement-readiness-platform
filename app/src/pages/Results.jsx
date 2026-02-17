import { useEffect, useState, useMemo } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { getAnalysis, getHistory, updateAnalysis } from "../lib/storage"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
} from "recharts"
import { CheckCircle2, CalendarDays, ArrowLeft, Download, Copy, Play, XCircle, CheckCircle, Building, Info, Milestone, Lightbulb, Sparkles } from "lucide-react"

export default function Results() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [skillConfidence, setSkillConfidence] = useState({}) // { skillName: "know" | "practice" }
    const [currentScore, setCurrentScore] = useState(0)

    useEffect(() => {
        const id = searchParams.get("id")
        let result = null

        if (id) {
            result = getAnalysis(id)
        } else {
            const history = getHistory()
            if (history.length > 0) result = history[0]
        }

        if (result) {
            setData(result)
            // Initialize confidence from storage
            // Schema guarantees this field exists even if empty
            const initialConfidence = result.skillConfidenceMap || {}

            // Fallback for older data without new schema (optional migration logic could go here)

            setSkillConfidence(initialConfidence)
            // Use finalScore from storage, or fallback to baseScore
            setCurrentScore(result.finalScore ?? result.baseScore ?? result.readinessScore)
        }
        setLoading(false)
    }, [searchParams])

    // Save changes whenever confidence or score changes
    const updatePersistence = (newConfidence, newScore) => {
        if (!data) return
        updateAnalysis(data.id, {
            skillConfidenceMap: newConfidence,
            finalScore: newScore,
            updatedAt: new Date().toISOString()
        })
    }

    const toggleSkill = (skill) => {
        setSkillConfidence(prev => {
            const newVal = prev[skill] === "know" ? "practice" : "know"
            const newConf = { ...prev, [skill]: newVal }

            // Deterministic Score Calculation
            // Start from Base Score
            const base = data.baseScore ?? data.readinessScore ?? 35

            // Calculate modifier based on ALL confidence votes
            // +2 for know, -2 for practice
            let modifier = 0
            Object.values(newConf).forEach(status => {
                if (status === "know") modifier += 2
                if (status === "practice") modifier -= 2
            })

            let newScore = Math.max(0, Math.min(100, base + modifier))

            setCurrentScore(newScore)
            updatePersistence(newConf, newScore)

            return newConf
        })
    }

    const handleCopy = (text, label) => {
        navigator.clipboard.writeText(text)
        alert(`Copied ${label} to clipboard!`)
    }

    const handleDownload = () => {
        if (!data) return
        const content = `Analysis for ${data.role} @ ${data.company}
Date: ${new Date(data.createdAt).toLocaleString()}
readiness Score: ${currentScore}/100

-- Skills --
${Object.entries(data.extractedSkills).map(([cat, skills]) =>
            `${cat}: ${skills.map(s => `${s} [${skillConfidence[s]}]`).join(', ')}`
        ).join('\n')}

-- 7-Day Plan --
-- 7-Day Plan --
${(data.plan7Days || data.plan).map(d => `${d.day}\n${d.tasks.map(t => `- ${t}`).join('\n')}`).join('\n\n')}

-- Round Mapping --
${data.roundMap
                ? data.roundMap.map(r => `${r.name}\n${r.description}\n(Focus: ${r.whyItMatters})`).join('\n\n')
                : Object.entries(data.checklist).map(([r, items]) => `${r}\n${items.join('\n')}`).join('\n\n')}

-- Questions --
${data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
`
        const blob = new Blob([content], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `Placement_Plan_${data.company}_${data.role}.txt`
        a.click()
        URL.revokeObjectURL(url)
    }

    // Top 3 weak skills
    const weakSkills = Object.keys(skillConfidence).filter(s => skillConfidence[s] === "practice").slice(0, 3)

    if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>
    if (!data) return <div className="p-8">No analysis found.</div>

    // Prepare strings for copy
    // Prepare strings for copy
    const planText = (data.plan7Days || data.plan).map(d => `${d.day}:\n${d.tasks.map(t => `- ${t}`).join('\n')}`).join('\n\n')
    const checklistText = data.roundMap
        ? data.roundMap.map(r => `[${r.name}]\n${r.description}\n(Why: ${r.whyItMatters})`).join('\n\n')
        : Object.entries(data.checklist).map(([r, items]) => `${r}:\n${items.join('\n')}`).join('\n\n')
    const questionsText = data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Button variant="ghost" size="sm" className="pl-0 gap-1 text-muted-foreground hover:text-foreground" onClick={() => navigate(-1)}>
                        <ArrowLeft size={16} /> Back
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">{data.role} @ {data.company}</h1>
                    <p className="text-muted-foreground flex items-center gap-2">
                        Created {new Date(data.createdAt).toLocaleDateString()}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" /> Download Report
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Score & Skills */}
                <Card className="col-span-4 lg:col-span-4 border-primary/10 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <Sparkles size={100} />
                    </div>
                    <CardHeader>
                        <CardTitle>Skill Assessment & Score</CardTitle>
                        <CardDescription>Toggle skills to update your live readiness score.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="flex items-center justify-center py-4">
                            <div className="relative flex items-center justify-center">
                                <svg className="h-48 w-48 transform -rotate-90">
                                    <circle className="text-muted/20" strokeWidth="12" stroke="currentColor" fill="transparent" r="85" cx="96" cy="96" />
                                    <circle
                                        className="text-primary transition-all duration-700 ease-out"
                                        strokeWidth="12"
                                        strokeDasharray={2 * Math.PI * 85}
                                        strokeDashoffset={(2 * Math.PI * 85) * ((100 - currentScore) / 100)}
                                        strokeLinecap="round"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="85" cx="96" cy="96"
                                    />
                                </svg>
                                <div className="absolute flex flex-col items-center">
                                    <span className="text-5xl font-bold tracking-tighter">{currentScore}</span>
                                    <span className="text-xs text-muted-foreground uppercase font-semibold">Live Score</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Key Skills Extracted</h4>
                            <div className="flex flex-wrap gap-3">
                                {Object.entries(data.extractedSkills).flatMap(([cat, skills]) =>
                                    skills.map(s => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => toggleSkill(s)}
                                            className={`
                                cursor-pointer group flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all select-none hover:scale-105 active:scale-95
                                ${skillConfidence[s] === "know"
                                                    ? "bg-primary/10 border-primary text-primary hover:bg-primary/20"
                                                    : "bg-muted border-transparent text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                                                }
                            `}
                                        >
                                            {skillConfidence[s] === "know" ? <CheckCircle size={14} /> : <XCircle size={14} />}
                                            <span className="text-sm font-medium">{s}</span>
                                        </button>
                                    ))
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground text-center pt-2">
                                Tap tags: <CheckCircle className="inline h-3 w-3" /> I know this (+2 score) &nbsp;|&nbsp; <XCircle className="inline h-3 w-3" /> Need practice (-2 score)
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Company Intel & Radar */}
                <div className="col-span-4 lg:col-span-3 space-y-6">
                    {/* Company Intel Card */}
                    <Card className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border-indigo-100 dark:border-indigo-900">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Building size={18} className="text-indigo-600" />
                                Company Intelligence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Type</span>
                                <Badge variant="outline" className="font-semibold">{data.companyIntel?.type || "Unknown"}</Badge>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Size</span>
                                <span className="font-medium">{data.companyIntel?.size || "Unknown"}</span>
                            </div>
                            <div className="space-y-1">
                                <span className="text-xs text-muted-foreground uppercase tracking-wider">Hiring Focus</span>
                                <p className="text-sm font-medium leading-normal text-slate-700 dark:text-slate-300">
                                    {data.companyIntel?.focus || "General generic hiring process."}
                                </p>
                            </div>
                            <div className="pt-2">
                                <span className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                                    <Info size={12} /> Algo-generated intel based on company name heuristics.
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Radar */}
                    <Card className="border-none bg-transparent shadow-none">
                        <CardContent className="h-full flex items-center justify-center p-0">
                            <div className="h-[250px] w-full bg-card rounded-xl border shadow-sm p-4">
                                <h3 className="font-semibold mb-4 text-center">Skill Balance</h3>
                                <ResponsiveContainer width="100%" height="80%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={
                                        Object.keys(data.extractedSkills || {}).map(cat => ({
                                            subject: cat,
                                            A: Math.min(100, ((data.extractedSkills[cat]?.length || 0) * 20) + 40),
                                            fullMark: 100
                                        }))
                                    }>
                                        <PolarGrid className="stroke-muted" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                                        <Radar name="Skills" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Plan */}
                <Card className="flex flex-col h-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <CalendarDays className="h-5 w-5 text-primary" />
                            7-Day Plan
                        </CardTitle>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(planText, "Plan")}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6 flex-1">
                        <CardContent className="pt-6 space-y-6 flex-1">
                            {(() => {
                                const currentPlan = data.plan7Days || data.plan || []
                                return currentPlan.map((day, i) => (
                                    <div key={i} className="flex gap-4 group">
                                        <div className="flex flex-col items-center">
                                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 ring-offset-background group-hover:ring-2 ring-primary/20 transition-all">
                                                {i + 1}
                                            </div>
                                            {i < currentPlan.length - 1 && <div className="w-px h-full bg-border my-1" />}
                                        </div>
                                        <div className="pb-4">
                                            <h4 className="font-semibold text-sm">{day.day}</h4>
                                            <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
                                                {day.tasks.map((t, idx) => <li key={idx}>{t}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                ))
                            })()}
                        </CardContent>
                    </CardContent>
                </Card>

                {/* Round Mapping (Replaces Checklist) */}
                <Card className="flex flex-col h-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Milestone className="h-5 w-5 text-primary" />
                            Round Mapping
                        </CardTitle>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(checklistText, "Rounds")}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-8 flex-1">
                        {data.roundMap ? (
                            data.roundMap.map((round, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-muted hover:border-primary transition-colors pb-1 last:pb-0 group">
                                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-background border-2 border-muted group-hover:border-primary transition-colors" />
                                    <div className="space-y-1">
                                        <h4 className="font-semibold text-sm">{round.name}</h4>
                                        <p className="text-sm text-muted-foreground">{round.description}</p>
                                        <p className="text-xs bg-muted/50 p-2 rounded text-muted-foreground mt-2 italic flex gap-1">
                                            <Lightbulb size={12} className="shrink-0 mt-0.5" /> {round.whyItMatters}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            // Fallback for old data
                            Object.entries(data.checklist || {}).map(([r, items], i) => (
                                <div key={i}>
                                    <h4 className="font-semibold text-sm">{r}</h4>
                                    <p className="text-sm text-muted-foreground">{items.join(", ")}</p>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Questions */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div className="space-y-1">
                        <CardTitle>Interview Questions</CardTitle>
                        <CardDescription>Tailored to your skill set</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(questionsText, "Questions")}>
                        <Copy className="h-4 w-4 mr-2" /> Copy All
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                        {data.questions.map((q, i) => (
                            <div key={i} className="p-4 rounded-lg bg-muted/30 border hover:bg-muted/50 transition-colors">
                                <p className="font-medium text-sm flex gap-2">
                                    <span className="text-primary font-bold">{i + 1}.</span>
                                    {q}
                                </p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Action Next Box */}
            {weakSkills.length > 0 && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Play className="h-5 w-5 fill-primary text-primary" />
                            Action Next: Focus on Weak Areas
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            You marked <strong>{weakSkills.join(", ")}</strong> as needing practice.
                        </p>
                    </div>
                    <Button size="lg" className="shadow-lg shadow-primary/20">
                        Start Day 1 Plan Now
                    </Button>
                </div>
            )}

        </div>
    )
}
