"use client";

import styled from "styled-components";

import { SectionHeader as BaseSectionHeader } from "@/components/ui/Common.styles";
import { revealChildren, revealSelf } from "@/components/ui/Reveal";

export const Section = styled.section`
  margin-bottom: 56px;

  &:last-child {
    margin-bottom: 0;
  }
`;

/* 섹션(<Reveal>)이 드러나면 제목이 먼저 나온다 */
export const SectionHeader = styled(BaseSectionHeader)`
  ${revealSelf("soft")}
`;

export const Grid = styled.div<{ $single?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $single }) =>
    $single ? "minmax(0, 560px)" : "repeat(2, minmax(0, 1fr))"};
  gap: 18px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }

  /* 사람 카드: 섹션 제목 다음에 한 장씩 떠오른다 */
  ${revealChildren("up", { start: 120, step: 90 })}
`;
