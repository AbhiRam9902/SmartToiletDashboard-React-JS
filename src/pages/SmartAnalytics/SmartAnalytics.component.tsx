import { FC } from "react"
import { SmartAnalytic } from "../../data/dashboardData.interface"
import { Col, Divider, Row } from "antd"
import SmartAnalyticsCard from "./SmartAnalyticsCard/SmartAnalyticsCard.component"
import { SmartAnalyticsHeaderFlexStyle, SmartAnalyticsHeaderStyle, SmartAnalyticsParentContainerStyle } from "./SmartAnalytics.styles"
import { GlobalIcons } from "../../styles/GlobalIcons"


type SmartAnalyticsProps = {
    smartInsights: SmartAnalytic[]
    smartAnomalies: SmartAnalytic[]
    repeatIssues: SmartAnalytic[]
}

const SmartAnalytics: FC<SmartAnalyticsProps> = ({ repeatIssues, smartAnomalies, smartInsights }) => {

    return (
        <>
            <SmartAnalyticsParentContainerStyle>
                <SmartAnalyticsHeaderFlexStyle>
                    {GlobalIcons({ fontSize: '16px', color: 'blue' }).bulb}
                    <SmartAnalyticsHeaderStyle>
                        Smart Insights
                    </SmartAnalyticsHeaderStyle>
                </SmartAnalyticsHeaderFlexStyle>
                <Row gutter={[16, 16]} justify={'start'}  >
                    {smartInsights.map((smartInsight, index) => (
                        <Col key={index} >
                            <SmartAnalyticsCard key={index} data={smartInsight} />
                        </Col>
                    ))}
                </Row>

                <Divider />

                <SmartAnalyticsHeaderFlexStyle>
                    {GlobalIcons({ fontSize: '16px', color: 'red' }).warning}
                    <SmartAnalyticsHeaderStyle>
                        Smart Anomalies
                    </SmartAnalyticsHeaderStyle>
                </SmartAnalyticsHeaderFlexStyle>
                <Row gutter={[16, 16]} justify={'start'}  >
                    {smartAnomalies.map((smartAnomaly, index) => (
                        <Col key={index}  >
                            <SmartAnalyticsCard key={index} data={smartAnomaly} />
                        </Col>
                    ))}
                </Row>

                <Divider />

                <SmartAnalyticsHeaderFlexStyle>
                    {GlobalIcons({ fontSize: '16px', color: 'orange' }).reload}
                    <SmartAnalyticsHeaderStyle>
                        Repeat Issues
                    </SmartAnalyticsHeaderStyle>
                </SmartAnalyticsHeaderFlexStyle>
                <Row gutter={[16, 16]} justify={'start'}  >
                    {repeatIssues.map((repeatIssue, index) => (
                        <Col key={index}  >
                            <SmartAnalyticsCard key={index} data={repeatIssue} />
                        </Col>
                    ))}
                </Row>
            </SmartAnalyticsParentContainerStyle>

        </>
    )
}

export default SmartAnalytics