import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, Rocket, CheckCircle2 } from "lucide-react"

export default function Ship() {
    const [isLocked, setIsLocked] = useState(true)

    useEffect(() => {
        // Check verification status
        const saved = localStorage.getItem("prp_test_checklist")
        if (saved) {
            const items = JSON.parse(saved)
            // Hardcoded list length matching TestChecklist.jsx (10 items)
            // Better to check if all values are true
            // If items is object { id: true, ... }
            const completedCount = Object.values(items).filter(Boolean).length
            if (completedCount >= 10) {
                setIsLocked(false)
            }
        }
    }, [])

    if (isLocked) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-in fade-in zoom-in duration-500">
                <div className="bg-muted p-6 rounded-full">
                    <Lock className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="space-y-2 max-w-md">
                    <h1 className="text-2xl font-bold tracking-tight">Shipment Locked</h1>
                    <p className="text-muted-foreground">
                        You must complete the verification checklist before you can ship this release.
                    </p>
                </div>
                <Button asChild size="lg">
                    <Link to="/prp/07-test">
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Go to Checklist
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 text-center animate-in fade-in zoom-in duration-700">
            {/* Simple celebratory background effect could go here */}

            <div className="bg-green-100 dark:bg-green-900/30 p-8 rounded-full shadow-lg shadow-green-200 dark:shadow-green-900/20">
                <Rocket className="h-16 w-16 text-green-600 dark:text-green-400" />
            </div>

            <div className="space-y-4 max-w-lg">
                <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    Ready for Takeoff!
                </h1>
                <p className="text-lg text-muted-foreground">
                    All systems go. The Placement Readiness Platform is verified and ready for deployment.
                </p>
            </div>

            <div className="grid gap-4 w-full max-w-sm">
                <Button size="lg" className="w-full text-lg h-12">
                    <Rocket className="mr-2 h-5 w-5" /> Trigger Deployment
                </Button>
                <p className="text-xs text-muted-foreground">
                    Build v1.0.0-rc1
                </p>
            </div>
        </div>
    )
}
