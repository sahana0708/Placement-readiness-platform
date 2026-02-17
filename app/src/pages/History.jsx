import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getHistory, clearHistory } from "../lib/storage"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, ArrowRight } from "lucide-react"

export default function History() {
    const navigate = useNavigate()
    const [history, setHistory] = useState([])

    useEffect(() => {
        setHistory(getHistory())
    }, [])

    const handleClear = () => {
        if (confirm("Are you sure you want to clear all history?")) {
            clearHistory()
            setHistory([])
        }
    }

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">History</h1>
                    <p className="text-muted-foreground">
                        View your past analysis reports.
                    </p>
                </div>
                {history.length > 0 && (
                    <Button variant="outline" onClick={handleClear} className="text-destructive hover:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Clear History
                    </Button>
                )}
            </div>

            {history.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center p-12 space-y-4">
                        <p className="text-muted-foreground">No history found.</p>
                        <Button onClick={() => navigate("/dashboard")}>Create New Analysis</Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {history.map((item) => (
                        <Card key={item.id} className="cursor-pointer hover:border-primary/50 transition-colors" onClick={() => navigate(`/results?id=${item.id}`)}>
                            <div className="flex items-center p-6">
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <CardTitle className="text-lg">{item.role}</CardTitle>
                                        <Badge variant={item.readinessScore > 70 ? "default" : "secondary"}>
                                            Score: {item.readinessScore}
                                        </Badge>
                                    </div>
                                    <CardDescription>
                                        {item.company} • {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString()}
                                    </CardDescription>
                                </div>
                                <div className="flex items-center text-primary font-medium text-sm">
                                    View Report <ArrowRight className="ml-2 h-4 w-4" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
