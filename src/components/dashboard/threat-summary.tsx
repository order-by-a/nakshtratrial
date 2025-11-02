"use client"

import { useEffect, useState } from "react"
import { summarizeDetectedThreats } from "@/ai/flows/summarize-detected-threats"
import { logData } from "@/lib/data"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Bot } from "lucide-react"

export function ThreatSummary() {
    const [summary, setSummary] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchSummary = async () => {
            setLoading(true)
            try {
                const threatData = logData.filter(log => log.status === 'Threat' || log.status === 'Blocked');
                const result = await summarizeDetectedThreats({
                    timeframe: "past day",
                    threatData: JSON.stringify(threatData),
                })
                setSummary(result.summary)
            } catch (error) {
                console.error("Failed to fetch threat summary:", error)
                setSummary("Could not generate summary at this time.")
            } finally {
                setLoading(false)
            }
        }
        fetchSummary()
    }, [])

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bot className="h-5 w-5 text-accent" />
                    AI Threat Summary
                </CardTitle>
                <CardDescription>Generated summary for the last 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">{summary}</p>
                )}
            </CardContent>
        </Card>
    )
}
