import styled from "styled-components";
import { DashboardContentStyle, DashboardSubHeaderStyle } from "../Dashboard/Dashboard.styles";

export const SmartAnalyticsParentContainerStyle = styled.div`
    padding: 20px;
    background: #fff;
    border : 1px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    margin-top: 20px;
`

export const SmartAnalyticsHeaderStyle = styled(DashboardSubHeaderStyle)`
font-size: 15px;
`;

export const SmartAnalyticsHeaderFlexStyle = styled.div`
    display: flex;
    flex-direction: row;
    /* align-items: start; */
    column-gap: 8px;
`

export const SmartAnalyticsContentStyle = styled(DashboardContentStyle)``;

export const SmartAnalyticsChildContainerStyle = styled.div``;




