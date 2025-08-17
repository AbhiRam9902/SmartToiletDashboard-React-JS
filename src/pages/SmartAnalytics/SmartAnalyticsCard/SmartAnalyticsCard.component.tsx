import { FC } from "react";
import { SmartAnalytic } from "../../../data/dashboardData.interface";
import { SmartAnalyticsBodyStyle, SmartAnalyticsCardStyle, SmartAnalyticsDescriptionStyle, SmartAnalyticsTitleStyle } from "./SmartAnalyticsCard.styles";
import { IconWrapperStyle } from "../../ExcecutiveSummary/ExecutiveSummaryCard/ExecutiveSummaryCard.styles";
import { Tag } from "antd";
import { GlobalIcons } from "../../../styles/GlobalIcons";

type SmartAnalyticsCardProps = {
    data: SmartAnalytic
}

const SmartAnalyticsCard: FC<SmartAnalyticsCardProps> = ({ data }) => {

    const getIcon = (severity: string) => {
        if (severity === undefined || severity === null) {
            return;
        }
        // Define common size
        const baseStyle: React.CSSProperties = {
            fontSize: "16px",
        };

        // Custom styles
        const styles = {
            descriptive: { ...baseStyle, color: "#52c41a" },   // green
            predictive: { ...baseStyle, color: "#722ed1" },    // purple
            correlated: { ...baseStyle, color: "#1890ff" },    // blue
            actionable: { ...baseStyle, color: "#fa8c16" },    // orange
            high: { ...baseStyle, color: "#ff4d4f" },          // red
            medium: { ...baseStyle, color: "#faad14" },        // yellow / amber
            low: { ...baseStyle, color: "#1890ff" },           // light blue
            "4x in 3 days": { ...baseStyle, color: "#fa8c16" }, // cyan / teal
            "3x this week": { ...baseStyle, color: "#fa8c16" }, // deep blue
            "5x this month": { ...baseStyle, color: "#fa8c16" } // pink / magenta
        };

        switch (severity.toLowerCase()) {
            case "descriptive":
                return GlobalIcons(styles.descriptive).file;
            case "predictive":
                return GlobalIcons(styles.predictive).rise;
            case "correlated":
                return GlobalIcons(styles.correlated).bulb;
            case "actionable":
                return GlobalIcons(styles.actionable).warning;
            case "high":
                return GlobalIcons(styles.high).exclamationCircle;
            case "medium":
                return GlobalIcons(styles.medium).fall;
            case "low":
                return GlobalIcons(styles.low).warning;
            case "4x in 3 days":
                return GlobalIcons(styles["4x in 3 days"]).reload;
            case "3x this week":
                return GlobalIcons(styles["3x this week"]).clock;
            case "5x this month":
                return GlobalIcons(styles["5x this month"]).warning;
            default:
                return;
        }
    };


    const getTagColor = (severity: string) => {
        switch (severity.toLowerCase()) {
            case "descriptive":
                return "green";
            case "predictive":
                return "purple";
            case "correlated":
                return "volcano";
            case "actionable":
                return "orange";
            case "high":
                return "red";
            case "medium":
                return "orange";
            case "low":
                return "gold";
            case "4x in 3 days":
                return "orange";
            case "3x this week":
                return "orange";
            case "5x this month":
                return "orange";
            default:
                return "grey";
        }
    };


    return (
        <>
            <SmartAnalyticsCardStyle>
                <IconWrapperStyle bg="#eeeff2">
                    {getIcon(data.severity)}
                </IconWrapperStyle>

                <SmartAnalyticsBodyStyle>
                    <Tag style={{ fontWeight: '700' }} autoFocus color={getTagColor(data.severity)}>{data.severity}</Tag>
                    <SmartAnalyticsTitleStyle>
                        {data.title}
                    </SmartAnalyticsTitleStyle>
                    <SmartAnalyticsDescriptionStyle>
                        {data.description}
                    </SmartAnalyticsDescriptionStyle>
                </SmartAnalyticsBodyStyle>
            </SmartAnalyticsCardStyle>
        </>
    )
}

export default SmartAnalyticsCard;