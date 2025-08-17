import { RiseOutlined, FallOutlined } from "@ant-design/icons";
import styled from "styled-components";

const TrendWrapper = styled.span<{ color: string }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${(p) => p.color};
`;

const Percent = styled.span`
  font-weight: 600;
  margin: 0 4px;
`;

const RenderTrendFromDescription = (desc?: string) => {
    if (!desc) return null;

    const lower = desc.toLowerCase();
    let color = "gray";
    let icon = null;
    let percent = "";
    let restText = desc;

    // extract % number
    const match = desc.match(/(\d+%)/);
    if (match) {
        percent = match[1];
        restText = desc.replace(percent, "").trim();
    }

    if (lower.includes("higher") || lower.includes("increase")) {
        color = "green";
        icon = <RiseOutlined />;
        // remove "higher"/"increase" words from rest
        restText = restText.replace(/higher|increase/i, "").trim();
    } else if (lower.includes("lower") || lower.includes("decrease")) {
        color = "red";
        icon = <FallOutlined />;
        restText = restText.replace(/lower|decrease/i, "").trim();
    }

    return (
        <TrendWrapper color={color}>
            {icon}
            <Percent>{percent}</Percent>
            {restText}
        </TrendWrapper>
    );
}


export default RenderTrendFromDescription;