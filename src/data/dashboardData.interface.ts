export interface ExecutiveSummaryData {
    name: string;
    title: string;
    value: number | string;
    desciption: string;
    status?: string;
}

export interface CleaningMetrics {
    schedule: string; // e.g., "Every 4 hours"
    lastCleaned: string; // timestamp or time string
    status: "Completed" | "Pending" | "In Progress";
    alerts: string[]; // list of cleaning-related alerts
}


export interface SmartAnalytic {
    severity: string;
    title: string;
    description: string;
}

export interface DashboardData {
    executiveSummary: ExecutiveSummaryData[];
    smartInsights: SmartAnalytic[];
    smartAnomalies: SmartAnalytic[];
    repeatIssues: SmartAnalytic[];
}
