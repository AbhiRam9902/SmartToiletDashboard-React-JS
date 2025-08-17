
import styled from "styled-components";

interface FlexProps {
    direction?: "row" | "column";
    gap?: string;
    align?: string;
    justify?: string;
}

export const FlexStyle = styled.div<FlexProps>`
  display: flex;
  flex-direction: ${({ direction }) => direction || "row"};
  gap: ${({ gap }) => gap || "0"};
  align-items: ${({ align }) => align || "stretch"};
  justify-content: ${({ justify }) => justify || "flex-start"};
`;


interface GridProps {
    columns?: number;
    smColumns?: number;
    mdColumns?: number;
    lgColumns?: number;
    gap?: string;
}

export const GridStyle = styled.div<GridProps>`
  display: grid;
  grid-template-columns: repeat(${({ columns }) => columns || 1}, 1fr);
  gap: ${({ gap }) => gap || "0"};

  @media (min-width: 600px) {
    grid-template-columns: repeat(${({ smColumns, columns }) => smColumns || columns || 1}, 1fr);
  }
  @media (min-width: 900px) {
    grid-template-columns: repeat(${({ mdColumns, smColumns, columns }) => mdColumns || smColumns || columns || 1}, 1fr);
  }
  @media (min-width: 1200px) {
    grid-template-columns: repeat(${({ lgColumns, mdColumns, smColumns, columns }) => lgColumns || mdColumns || smColumns || columns || 1}, 1fr);
  }
`;