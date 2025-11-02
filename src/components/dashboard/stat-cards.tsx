import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Ban, ShieldCheck, Cpu } from "lucide-react"

const stats = [
    { title: "Threats (24h)", value: "142", icon: AlertTriangle, color: "text-destructive" },
    { title: "IPs Blocked", value: "31", icon: Ban, color: "text-orange-500" },
    { title: "Health", value: "99.8%", icon: ShieldCheck, color: "text-green-500" },
    { title: "CPU Load", value: "15%", icon: Cpu, color: "text-primary" },
]

export function StatCards() {
    return (
        <>
            {stats.map((stat) => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-xs sm:text-sm font-medium">
                            {stat.title}
                        </CardTitle>
                        <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">+2 from yesterday</p>
                    </CardContent>
                </Card>
            ))}
        </>
    )
}
