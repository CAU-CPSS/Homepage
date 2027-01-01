"use client";

import styled from "styled-components";

import { SectionHeader as BaseSectionHeader } from "@/components/ui/Common.styles";
import { revealChildren, revealSelf } from "@/components/ui/Reveal";

export const Section = styled.section`
  margin-bottom: 72px;

  &:last-child {
    margin-bottom: 0;
  }
`;

/* 섹션(<Reveal>)이 드러나면 제목이 먼저 나온다 */
export const SectionHeader = styled(BaseSectionHeader)`
  ${revealSelf("soft")}
`;

/* 글 목록: 줄이 많으므로 짧게 떠오르고 간격도 촘촘하게 */
export const List = styled.ol`
  list-style: none;
  ${revealChildren("soft", { start: 100, step: 60 })}
`;

export const Item = styled.li`
  padding: 22px 0;
  border-bottom: 1px solid var(--line);

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    padding: 20px 0;
  }
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
`;

export const Title = styled.h3`
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.55;
  letter-spacing: -0.01em;
  text-wrap: pretty;
`;

export const People = styled.p`
  font-size: 0.86rem;
  color: var(--muted);
  line-height: 1.55;
`;

export const Details = styled.p`
  font-size: 0.86rem;
  color: var(--navy-700);
  line-height: 1.55;
`;
