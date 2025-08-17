import { DashboardData, ExecutiveSummaryData, SmartAnalytic } from "./dashboardData.interface";

export const mockSmartInsights: SmartAnalytic[] = [
    {
        severity: "Descriptive",
        title: "Wednesday Peak Pattern",
        description: "Wednesdays show 22% higher average footfall in Lobby Zones"
    },
    {
        severity: "Predictive",
        title: "Tomorrow's Peak Forecast",
        description: "75% chance of >150 people/hour in Lobby L1 at 3 PM tomorrow"
    },
    {
        severity: "Correlated",
        title: "Usage Correlation",
        description: "Footfall in Lobby L1 strongly correlates with Washroom M1 (r = 0.70)"
    },
    {
        severity: "Actionable",
        title: "Cleaning Alert",
        description: "High Footfall Expected at 2PM – Suggest Cleaning Prep"
    }
];

export const mockSmartAnomalies: SmartAnalytic[] = [
    {
        severity: "High",
        title: "Ammonia Spike Without Footfall",
        description: "Washroom L2 - 2:15 PM",
    },
    {
        severity: "Medium",
        title: "Soap Dispensed Despite No Occupancy",
        description: "Washroom M1 - 10:30 AM"
    },
    {
        severity: "Low",
        title: "No Feedback Despite Heavy Usage",
        description: "Lobby L1 - 1:45 PM"
    }
];

export const mockExecutiveSummaryData: ExecutiveSummaryData[] = [
    {
        name: "feedback-rating",
        title: "Average Feedback Rating",
        value: "4.2/5",
        desciption: "16% higher vs last week"
    },
    {
        name: "air-quality",
        title: "Air Quality Compliance %",
        value: "92%",
        desciption: "3% higher vs last week",
        status: "Excellent"
    },
    {
        name: "footfall-today",
        title: "Total Footfall Today",
        value: 1247,
        desciption: "12% vs yesterday"
    },
    {
        name: "peak-usage",
        title: "Peak Usage Hours",
        value: "12-2 PM",
        desciption: "166/hr max today"
    },
    {
        name: "incidents",
        title: "Total Incidents",
        value: 23,
        desciption: "16% lower vs last week"
    }
]

export const mockRepeatIssuesData: SmartAnalytic[] = [
    {
        severity: "4x in 3 Days",
        title: "Bin Overflow Recurring",
        description: "Lobby M1 - This Week"
    },
    {
        severity: "3x This Week",
        title: "No Paper Detected",
        description: "Washroom F2 - Last 7 Days"
    },
    {
        severity: "5x This Month",
        title: "Air Quality Alerts",
        description: "Office O3 - Last 30 Days"
    }
]


export const mockDashboardData: DashboardData = {
    executiveSummary: mockExecutiveSummaryData,
    smartInsights: mockSmartInsights,
    smartAnomalies: mockSmartAnomalies,
    repeatIssues: mockRepeatIssuesData
};
