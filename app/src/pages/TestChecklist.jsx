import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle, AlertTriangle, RotateCcw } from "lucide-react"

const CHECKLIST_ITEMS = [
    { id: "jd_req", label: "JD required validation works", hint: "Try submitting empty JD on Analyze page" },
    { id: "short_jd", label: "Short JD warning shows for <200 chars", hint: "Enter a very short text in JD box" },
    { id: "skill_extract", label: "Skills extraction groups correctly", hint: "Check Results page for proper categorization" },
    { id: "round_map", label: "Round mapping changes based on company + skills", hint: "Compare Enterprise vs Startup rounds" },
    { id: "score_calc", label: "Score calculation is deterministic", hint: "Reload page, score should stay same" },
    { id: "skill_toggle", label: "Skill toggles update score live", hint: "Click badges on Results page" },
    { id: "persist", label: "Changes persist after refresh", hint: "Toggle, refresh, check if saved" },
    { id: "history", label: "History saves and loads correctly", hint: "Check /history page" },
    { id: "export", label: "Export buttons copy the correct content", hint: "Use Copy/Download buttons" },
    { id: "no_console", label: "No console errors on core pages", hint: "Check Developer Tools Console" }
]

const STORAGE_KEY = "prp_test_checklist"

export default function TestChecklist() {
    const [checkedItems, setCheckedItems] = useState({})
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) {
            setCheckedItems(JSON.parse(saved))
        }
    }, [])

    useEffect(() => {
        const count = Object.values(checkedItems).filter(Boolean).length
        setProgress(Math.round((count / CHECKLIST_ITEMS.length) * 100))
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems))
    }, [checkedItems])

    const toggleItem = (id) => {
        setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const handleReset = () => {
        if (confirm("Are you sure you want to reset the checklist?")) {
            setCheckedItems({})
        }
    }

    const isComplete = progress === 100

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Pre-Shipment Checklist</h1>
                <p className="text-muted-foreground">
                    Verify all functionality before unlocking the shipping route.
                </p>
            </div>

            <Card className="border-2 border-primary/10">
                <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                        <CardTitle>Tests Passed: {Object.values(checkedItems).filter(Boolean).length} / {CHECKLIST_ITEMS.length}</CardTitle>
                        <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground hover:text-destructive">
                            <RotateCcw className="mr-2 h-4 w-4" /> Reset
                        </Button>
                    </div>
                    <Progress value={progress} className="h-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    {!isComplete && (
                        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3 flex items-center gap-3 text-sm text-amber-800 dark:text-amber-200 mb-4">
                            <AlertTriangle className="h-4 w-4 shrink-0" />
                            Fix functionality issues before marking them as complete.
                        </div>
                    )}

                    <div className="grid gap-3">
                        {CHECKLIST_ITEMS.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => toggleItem(item.id)}
                                className={`
                                    flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all
                                    ${checkedItems[item.id]
                                        ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900"
                                        : "hover:bg-muted/50 border-transparent hover:border-border"
                                    }
                                `}
                            >
                                <div className={`mt-0.5 ${checkedItems[item.id] ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}`}>
                                    {checkedItems[item.id] ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                </div>
                                <div>
                                    <h4 className={`font-medium ${checkedItems[item.id] ? "text-green-900 dark:text-green-100 line-through opacity-70" : ""}`}>
                                        {item.label}
                                    </h4>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Hint: {item.hint}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
                <CardFooter className="bg-muted/30 flex justify-between items-center border-t py-4">
                    <span className="text-xs text-muted-foreground">
                        Progress is saved automatically.
                    </span>
                    {isComplete ? (
                        <div className="text-sm font-bold text-green-600 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" /> Ready to Ship!
                        </div>
                    ) : (
                        <span className="text-sm text-muted-foreground">
                            Complete all items to unlock shipping.
                        </span>
                    )}
                </CardFooter>
            </Card>
        </div>
    )
}
