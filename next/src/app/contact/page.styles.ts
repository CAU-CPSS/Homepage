"use client";

import styled from "styled-components";

import { revealChildren, revealSelf } from "@/components/ui/Reveal";

export const Top = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 48px;
  align-items: start;
  margin-bottom: 80px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-bottom: 56px;
  }
`;

export const MapBox = styled.div`
  border-radius: var(--r-md);
  overflow: hidden;
  background: var(--surface);

  iframe {
    width: 100%;
    height: 360px;
    border: 0;
    display: block;
  }

  @media (max-width: 900px) {
    iframe {
      height: 280px;
    }
  }

  /* 지도가 먼저 자리 잡고 */
  ${revealSelf("soft")}
`;

/* 카드로 감싸지 않고 지도 옆에 글로만 둔다 */
export const ContactBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;

  /* 연구실 정보 → 이메일 순으로 뒤따른다 */
  ${revealChildren("soft", { start: 180, step: 140 })}
`;

export const LabInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const LabName = styled.h2`
  font-family: var(--font-montserrat), var(--font-pretendard), sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.02em;
`;

export const InfoLine = styled.p`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--body);

  svg {
    flex-shrink: 0;
    margin-top: 4px;
    color: var(--navy-600);
  }
`;

export const EmailBlock = styled.div`
  padding-top: 24px;
  border-top: 1px solid var(--line);
`;

export const EmailNotice = styled.p`
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--muted);
`;

export const EmailChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`;

export const EmailChip = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: var(--r-full);
  border: 1px solid var(--line);
  background: #ffffff;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--body);
  text-decoration: none;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease),
    color 0.2s var(--ease);

  &:hover {
    border-color: var(--line-strong);
    background: var(--surface-2);
    color: var(--ink);
  }
`;

export const Sections = styled.div`
  border-bottom: 1px solid var(--line);
`;

/*
  모집 안내 한 건. 카드 대신 위쪽 선으로만 나누고,
  제목은 왼쪽 열에 두고 나머지 내용은 오른쪽 열에 쌓는다.
*/
export const Section = styled.section`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  column-gap: 48px;
  padding: 40px 0;
  border-top: 1px solid var(--line);

  > * {
    grid-column: 2;
  }

  > h3 {
    grid-column: 1;
    grid-row: 1 / span 4;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 32px 0;

    > h3 {
      grid-column: 1;
      grid-row: auto;
    }

    > * {
      grid-column: 1;
    }
  }

  /* 모집 제목 → 설명 → 표 → 주석 순서로 */
  ${revealChildren("soft", { step: 90 })}
`;

export const SectionTitle = styled.h3`
  margin-bottom: 12px;
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.01em;
`;

export const Desc = styled.p`
  font-size: 0.94rem;
  line-height: 1.7;
  color: var(--muted);
  margin-bottom: 20px;
`;

export const InfoGrid = styled.dl`
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 12px 16px;
  align-items: baseline;
`;

export const InfoLabel = styled.dt`
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--subtle);
  letter-spacing: 0.02em;
`;

export const InfoValue = styled.dd`
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--body);
`;

export const Footnote = styled.p`
  margin-top: 20px;
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--subtle);
`;

export const DownloadLink = styled.a`
  color: var(--navy-700);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: var(--navy-600);
  }
`;

export const UpdateNote = styled.p`
  margin-top: 24px;
  font-size: 0.82rem;
  color: var(--subtle);

  ${revealSelf("soft")}
`;
