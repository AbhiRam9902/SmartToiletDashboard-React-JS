import React from "react";

import { ExecutiveSummaryCardStyle, ExecutiveSummaryHeaderStyle, ExecutiveSummaryTitleStyle, ExecutiveSummaryDescriptiveStyle, ExecutiveSummaryContentStyle, ExecutiveSummaryPercentageStyle, ExecutiveSummaryValueStyle, ExecutiveSummaryBodyStyle, IconWrapperStyle } from "./ExecutiveSummaryCard.styles";
import { ExecutiveSummaryData } from "../../../data/dashboardData.interface";
import { GlobalIcons } from "../../../styles/GlobalIcons";
import { Tag } from "antd";
import RenderTrendFromDescription from "./RenderTextFromDescription.component";

type ExecutiveSummaryCardProps = {
    data: ExecutiveSummaryData
}


const ExecutiveSummaryCard: React.FC<ExecutiveSummaryCardProps> = ({
    data }) => {


    const getIcon = (name: string) => {
        // Define style objects for each icon
        const starIconStyle: React.CSSProperties = {
            color: "#faad14",
            fontSize: 16,
        };

        const cloudIconStyle: React.CSSProperties = {
            color: "#52c41a",
            fontSize: 16,
        };

        const teamIconStyle: React.CSSProperties = {
            color: "#1677ff",
            fontSize: 16,
        };

        const clockIconStyle: React.CSSProperties = {
            color: "#9254de",
            fontSize: 16,
        };

        const warningIconStyle: React.CSSProperties = {
            color: "#ff4d4f",
            fontSize: 16,
        };

        switch (name) {
            case "feedback-rating":
                return GlobalIcons(starIconStyle).star;
            case "air-quality":
                return GlobalIcons(cloudIconStyle).cloud;
            case "footfall-today":
                return GlobalIcons(teamIconStyle).team;
            case "peak-usage":
                return GlobalIcons(clockIconStyle).clock;
            case "incidents":
                return GlobalIcons(warningIconStyle).warning;
            default:
                return GlobalIcons({ color: "#6b7280", fontSize: 20 }).star; // fallback
        }
    };


    return (
        <ExecutiveSummaryCardStyle>
            <ExecutiveSummaryHeaderStyle>
                <IconWrapperStyle bg="#eeeff2">
                    {getIcon(data.name)}
                </IconWrapperStyle>
                {data.status &&
                    <Tag style={{ fontWeight: '700' }} color="green">{data.status}</Tag>
                }
            </ExecutiveSummaryHeaderStyle>

            <ExecutiveSummaryBodyStyle>
                <ExecutiveSummaryTitleStyle>
                    {data.title}
                </ExecutiveSummaryTitleStyle>
                <ExecutiveSummaryValueStyle>
                    {data.value}
                </ExecutiveSummaryValueStyle>
                {RenderTrendFromDescription(data.desciption)}
            </ExecutiveSummaryBodyStyle>
        </ExecutiveSummaryCardStyle>
    );
};

export default ExecutiveSummaryCard;
