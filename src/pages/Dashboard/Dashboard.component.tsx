import { useEffect, useState } from "react";
import { mockDashboardData } from "../../data/dashboardData";
import { DashboardData } from "../../data/dashboardData.interface";
import { DashboardContainerStyle, DashboardContentStyle, DashboardHeaderStyle, DashboardSubHeaderStyle } from "./Dashboard.styles";
import ExecutiveSummary from "../ExcecutiveSummary/ExecutiveSummary.component";
import { Divider } from "antd";
import SmartAnalytics from "../SmartAnalytics/SmartAnalytics.component";



const Dashboard = () => {

    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

    useEffect(() => {
        // Simulate fetching data
        setDashboardData(mockDashboardData);
    }, []);


    return (
        <>
            <DashboardContainerStyle>
                <DashboardHeaderStyle>
                    Smart Toilet Dashboard
                </DashboardHeaderStyle>

                <DashboardContentStyle>
                    Matrix - Enterprise Facilities Management - Real time insights for operational excellence
                </DashboardContentStyle>

                <DashboardSubHeaderStyle>
                    Executive Summary
                </DashboardSubHeaderStyle>

                <DashboardContentStyle>
                    Mission-critical KPis at a glance
                </DashboardContentStyle>

                {dashboardData != null &&
                    <ExecutiveSummary data={dashboardData.executiveSummary} />
                }
                <Divider />

                <DashboardSubHeaderStyle>
                    Smart Analytics
                </DashboardSubHeaderStyle>

                <DashboardContentStyle>
                    AI-powered insights, anomaly detection, and operational intelligence
                </DashboardContentStyle>

                {(dashboardData?.repeatIssues != null && dashboardData?.smartAnomalies != null && dashboardData?.smartInsights != null) &&
                    <SmartAnalytics repeatIssues={dashboardData.repeatIssues} smartAnomalies={dashboardData.smartAnomalies} smartInsights={dashboardData.smartInsights} />
                }

            </DashboardContainerStyle>
        </>
    )
}

export default Dashboard;