import { LogFeedTable } from "@/components/dashboard/log-feed-table";

export default function LogsPage() {
    return (
        <div className="space-y-8">
            <h1 className="font-headline text-3xl font-bold tracking-tight">System Logs</h1>
            <p className="text-muted-foreground">
                A comprehensive view of all system log entries. Use the filters to narrow down your search.
            </p>
            <LogFeedTable />
        </div>
    );
}
