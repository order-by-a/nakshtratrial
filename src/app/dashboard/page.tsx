import { StatCards } from "@/components/dashboard/stat-cards";
import { ThreatSummary } from "@/components/dashboard/threat-summary";
import { LogFeedTable } from "@/components/dashboard/log-feed-table";
import { ThreatsChart } from "@/components/dashboard/threats-chart";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <h1 className="font-headline text-3xl font-bold tracking-tight">System Overview</h1>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-6">
                <StatCards />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <div className="lg:col-span-3">
                    <ThreatsChart />
                </div>
                <div className="lg:col-span-2">
                    <ThreatSummary />
                </div>
            </div>
            <div>
                <LogFeedTable />
            </div>
        </div>
    );
}
