import { LogFeedTable } from "@/components/dashboard/log-feed-table";

export default function ThreatsPage() {
    return (
        <div className="space-y-8">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Detected Threats</h1>
             <p className="text-muted-foreground">
                Review and analyze all potential security threats identified by the system.
            </p>
            <LogFeedTable />
        </div>
    );
}
