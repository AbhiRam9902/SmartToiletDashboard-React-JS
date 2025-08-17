import styled from "styled-components";

export const ExecutiveSummaryCardStyle = styled.div`
display: flex;
flex-direction: column;
justify-content: space-between;
row-gap: 8px;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0px 2px 6px rgba(5, 4, 4, 0.1);
  width: 200px;
  min-height: 90px;
  position: relative;
`;

export const ExecutiveSummaryHeaderStyle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
`;

export const ExecutiveSummaryBodyStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  row-gap: 6px;
`

export const ExecutiveSummaryTitleStyle = styled.p`
  margin: 0;
  font-size: 0.7rem;
  color: gray;
`;

export const ExecutiveSummaryDescriptiveStyle = styled.span`
  font-size: 0.7rem;
  color: #888;
`;

export const ExecutiveSummaryContentStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
`;

export const ExecutiveSummaryValueStyle = styled.span`
  font-size: 1.2rem;
  font-weight: bold;
  color: #111;
`;

export const ExecutiveSummaryPercentageStyle = styled.span<{ color?: string }>`
  font-size: 1rem;
  font-weight: 500;
  color: ${(props) => props.color || "#1890ff"};
`;

export const IconWrapperStyle = styled.div<{ bg: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  padding: 4px;
  height: 20px;
  border-radius: 8px;   
  background-color: ${(p) => p.bg};
  font-size: 18px;
  color: #000;
`;
