"use client";

import type { ReactNode } from "react";
import styled from "styled-components";

import Reveal, { revealSelf } from "@/components/ui/Reveal";
import {
  Section,
  SectionCount,
  SectionHeader,
  SectionLabel,
} from "@/components/ui/Common.styles";

interface ListSectionProps {
  label: ReactNode;
  /** 제목 옆에 붙는 항목 수. 없으면 표시하지 않는다. */
  count?: number;
  /** 제목 줄 오른쪽 끝에 붙는 조작 요소 (정렬 선택 등) */
  actions?: ReactNode;
  id?: string;
  /** 섹션 사이 간격을 좁게 (카드 목록처럼 섹션이 짧은 페이지) */
  compact?: boolean;
  children: ReactNode;
}

/**
 * 제목 줄(이름 · 개수 · 조작)과 내용으로 된 목록 섹션.
 * 화면에 들어오면 제목이 먼저 나오고, 내용은 각 페이지가 정한 움직임으로 뒤따른다.
 */
export default function ListSection({
  label,
  count,
  actions,
  id,
  compact,
  children,
}: ListSectionProps) {
  return (
    <Reveal as={compact ? CompactSection : Section} id={id}>
      <Header>
        <SectionLabel>{label}</SectionLabel>
        {count !== undefined && <SectionCount>{count}</SectionCount>}
        {actions}
      </Header>

      {children}
    </Reveal>
  );
}

const CompactSection = styled(Section)`
  margin-bottom: 56px;
`;

const Header = styled(SectionHeader)`
  ${revealSelf("soft")}
`;
