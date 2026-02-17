import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { analyzeJD } from "../lib/analysis"
import { saveAnalysis } from "../lib/storage"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Loader2, Sparkles, History as HistoryIcon } from "lucide-react"

export default function Analyze() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        company: "",
        role: "",
        jdText: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleAnalyze = async (e) => {
        e.preventDefault()
        if (!formData.jdText.trim()) return

        setLoading(true)

        // Simulate a brief processing delay for better UX
        await new Promise(resolve => setTimeout(resolve, 800))

        const result = analyzeJD(formData.jdText, formData.company, formData.role)
        saveAnalysis(result)

        setLoading(false)
        navigate(`/results?id=${result.id}`)
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">JD Analyzer</h1>
                <p className="text-muted-foreground">
                    Analyze job descriptions to create a personalized preparation plan.
                </p>
            </div>

            <div className="grid gap-6">
                <Card className="border-primary/20 shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            New Analysis
                        </CardTitle>
                        <CardDescription>
                            Paste a Job Description (JD) to generate a readiness score, checklist, and interview questions.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAnalyze} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="company">Company Name <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                                    <Input
                                        id="company"
                                        name="company"
                                        placeholder="e.g. Google, Amazon"
                                        value={formData.company}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role / Title <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                                    <Input
                                        id="role"
                                        name="role"
                                        placeholder="e.g. Frontend Engineer"
                                        value={formData.role}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label htmlFor="jdText">Job Description / Requirements *</Label>
                                    {formData.jdText.length > 0 && formData.jdText.length < 200 && (
                                        <span className="text-xs text-amber-500 font-medium animate-pulse">
                                            Too short for deep analysis ({formData.jdText.length}/200 chars)
                                        </span>
                                    )}
                                </div>
                                <Textarea
                                    id="jdText"
                                    name="jdText"
                                    placeholder="Paste the full job description here..."
                                    className={`min-h-[200px] font-mono text-sm ${formData.jdText.length > 0 && formData.jdText.length < 200 ? "border-amber-300 focus-visible:ring-amber-300" : ""}`}
                                    value={formData.jdText}
                                    onChange={handleChange}
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    Paste the full JD including responsibilities and requirements for best results.
                                </p>
                            </div>

                            <div className="flex gap-4 pt-2">
                                <Button type="submit" disabled={loading || formData.jdText.length < 50} className="w-full md:w-auto">
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {loading ? "Analyzing..." : "Analyze JD"}
                                </Button>
                                <Button type="button" variant="outline" onClick={() => navigate("/history")}>
                                    <HistoryIcon className="mr-2 h-4 w-4" /> View History
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
