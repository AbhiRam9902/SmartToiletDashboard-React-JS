import { FC } from "react"
import { ExecutiveSummaryData } from "../../data/dashboardData.interface"
import ExecutiveSummaryCard from "./ExecutiveSummaryCard/ExecutiveSummaryCard.component"
import { Col, Row } from "antd"

type ExecutiveSummaryProps = {
    data: ExecutiveSummaryData[]
}

const ExecutiveSummary: FC<ExecutiveSummaryProps> = ({ data }) => {
    return (
        <>
            <Row gutter={[16, 16]} justify={'start'}  >
                {data.map((executiveSummary, index) => (
                    <Col key={index}  >
                        <ExecutiveSummaryCard key={index} data={executiveSummary} />
                    </Col>
                ))}
            </Row>
        </>
    )
}

export default ExecutiveSummary