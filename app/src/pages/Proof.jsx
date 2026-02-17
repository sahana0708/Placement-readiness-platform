import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Circle, Copy, ExternalLink, Trophy, AlertTriangle, ShieldCheck } from "lucide-react"


const STEPS = [
    { id: "step1", label: "Project Setup & configuration" },
    { id: "step2", label: "Prepare Layout & Design System" },
    { id: "step3", label: "Mock Data & UI Components" },
    { id: "step4", label: "Authentication & User Profile" }, // If applicable
    { id: "step5", label: "Core Feature: JD Analysis" },
    { id: "step6", label: "Core Feature: Dashboard & Visualization" },
    { id: "step7", label: "Testing & Refinement" },
    { id: "step8", label: "Final Polish & Deployment" }
]

const STORAGE_KEY_STEPS = "prp_proof_steps"
const STORAGE_KEY_LINKS = "prp_final_submission"
const STORAGE_KEY_CHECKLIST = "prp_test_checklist"

export default function Proof() {
    const [steps, setSteps] = useState({})
    const [links, setLinks] = useState({ project: "", repo: "", deploy: "" })
    const [checklistPassed, setChecklistPassed] = useState(false)
    const [isShipped, setIsShipped] = useState(false)
    // Simple toast fallback
    const toast = (msg) => alert(msg)

    useEffect(() => {
        // Load steps
        const savedSteps = localStorage.getItem(STORAGE_KEY_STEPS)
        if (savedSteps) setSteps(JSON.parse(savedSteps))

        // Load links
        const savedLinks = localStorage.getItem(STORAGE_KEY_LINKS)
        if (savedLinks) setLinks(JSON.parse(savedLinks))

        // Check checklist status
        const savedChecklist = localStorage.getItem(STORAGE_KEY_CHECKLIST)
        if (savedChecklist) {
            const items = JSON.parse(savedChecklist)
            const count = Object.values(items).filter(Boolean).length
            setChecklistPassed(count >= 10)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_STEPS, JSON.stringify(steps))
        localStorage.setItem(STORAGE_KEY_LINKS, JSON.stringify(links))

        // Calculate Shipped Status
        const allSteps = STEPS.every(s => steps[s.id])
        const allLinks = Boolean(links.project && links.repo && links.deploy)

        // URL Validation (simple check)
        const validUrls = [links.project, links.repo, links.deploy].every(url =>
            url?.startsWith("http://") || url?.startsWith("https://")
        )

        const shipped = allSteps && checklistPassed && allLinks && validUrls
        setIsShipped(shipped)

        // We could store this status globally if needed, but for now we calculate it
        localStorage.setItem("prp_shipped_status", shipped)

        // Trigger a custom event for the layout to update immediately
        window.dispatchEvent(new Event("storage"))

    }, [steps, links, checklistPassed])

    const toggleStep = (id) => {
        setSteps(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const handleLinkChange = (e) => {
        const { name, value } = e.target
        setLinks(prev => ({ ...prev, [name]: value }))
    }

    const handleCopy = () => {
        const text = `
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.project}
GitHub Repository: ${links.repo}
Live Deployment: ${links.deploy}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------
`.trim()

        navigator.clipboard.writeText(text)
        toast("Final submission copied to clipboard!")
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">

            {/* Header & Status */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Proof of Work</h1>
                    <p className="text-muted-foreground">
                        Construct your final submission and verify your build.
                    </p>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 border ${isShipped
                    ? "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900"
                    : "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-900"
                    }`}>
                    {isShipped ? <ShieldCheck className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                    {isShipped ? "SHIPPED" : "IN PROGRESS"}
                </div>
            </div>

            {isShipped && (
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/10 border-green-200 dark:border-green-900">
                    <CardContent className="flex flex-col items-center text-center py-10 space-y-4">
                        <div className="h-16 w-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mb-2">
                            <Trophy className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-800 dark:text-green-300">
                            You built a real product.
                        </h2>
                        <div className="max-w-md text-green-700 dark:text-green-400/90 text-lg">
                            <p>Not a tutorial. Not a clone.</p>
                            <p>A structured tool that solves a real problem.</p>
                            <p className="mt-4 font-medium">This is your proof of work.</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-8 md:grid-cols-2">
                {/* Step Completion */}
                <Card>
                    <CardHeader>
                        <CardTitle>Build Steps</CardTitle>
                        <CardDescription>Mark steps as you complete them.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {STEPS.map((step) => (
                            <div
                                key={step.id}
                                onClick={() => toggleStep(step.id)}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                            >
                                <div className={steps[step.id] ? "text-green-600" : "text-muted-foreground"}>
                                    {steps[step.id] ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                </div>
                                <span className={`text-sm font-medium ${steps[step.id] ? "line-through opacity-70" : ""}`}>
                                    {step.label}
                                </span>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Artifact Submission */}
                <div className="space-y-6">
                    <Card className={!isShipped ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-green-500"}>
                        <CardHeader>
                            <CardTitle>Artifact Submission</CardTitle>
                            <CardDescription>
                                {checklistPassed ? "Checklist Passed (10/10)" : "Complete Checklist first!"}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="project">Lovable Project Link *</Label>
                                <div className="relative">
                                    <Input
                                        id="project"
                                        name="project"
                                        placeholder="https://lovable.dev/..."
                                        value={links.project}
                                        onChange={handleLinkChange}
                                        className="pl-9"
                                    />
                                    <ExternalLink className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="repo">GitHub Repository Link *</Label>
                                <div className="relative">
                                    <Input
                                        id="repo"
                                        name="repo"
                                        placeholder="https://github.com/..."
                                        value={links.repo}
                                        onChange={handleLinkChange}
                                        className="pl-9"
                                    />
                                    <ExternalLink className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="deploy">Deployed URL *</Label>
                                <div className="relative">
                                    <Input
                                        id="deploy"
                                        name="deploy"
                                        placeholder="https://vercel.app/..."
                                        value={links.deploy}
                                        onChange={handleLinkChange}
                                        className="pl-9"
                                    />
                                    <ExternalLink className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                onClick={handleCopy}
                                disabled={!isShipped}
                                variant={isShipped ? "default" : "secondary"}
                            >
                                <Copy className="mr-2 h-4 w-4" />
                                {isShipped ? "Copy Final Submission" : "Complete Requirements to Copy"}
                            </Button>
                        </CardFooter>
                    </Card>

                    {!isShipped && (
                        <div className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                            <p className="font-semibold mb-2">To reach "Shipped" status:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li className={Object.values(steps).filter(Boolean).length === 8 ? "text-green-600 line-through" : ""}>
                                    Complete all 8 build steps
                                </li>
                                <li className={checklistPassed ? "text-green-600 line-through" : ""}>
                                    Pass all 10 checklist items
                                </li>
                                <li className={(links.project && links.repo && links.deploy) ? "text-green-600 line-through" : ""}>
                                    Provide 3 valid artifact links
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
