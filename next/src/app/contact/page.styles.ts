"use client";

import styled from "styled-components";

import { revealChildren, revealSelf } from "@/components/ui/Reveal";

/*
  다른 페이지(Professor·News)와 같은 어휘로 맞춘다.
  섹션 제목은 ListSection, 정보는 "왼쪽 남색 라벨 열 + 오른쪽 내용" 행으로 둔다.
*/

/* ---------------- 오시는 길 ---------------- */

export const Location = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 40px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

export const MapBox = styled.div`
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  overflow: hidden;
  background: var(--surface);
  ${revealSelf("soft", 100)}

  iframe {
    width: 100%;
    height: 340px;
    border: 0;
    display: block;
  }

  @media (max-width: 900px) {
    iframe {
      height: 280px;
    }
  }
`;

export const EmailChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Note = styled.p`
  margin-top: 12px;
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--muted);
`;

/* ---------------- 모집 안내 ---------------- */

export const Lead = styled.p`
  max-width: 720px;
  margin-bottom: 24px;
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--body);
  ${revealSelf("soft", 100)}
`;

/* ---------------- 공통 행 ---------------- */

/** 라벨·값이 번갈아 오는 dl. 라벨 열은 Professor·News 의 날짜 열과 같은 폭이다. */
export const Rows = styled.dl`
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 18px 24px;
  align-items: baseline;
  ${revealChildren("soft", { start: 160, step: 60 })}

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 4px;

    dd + dt {
      margin-top: 14px;
    }
  }
`;

export const Label = styled.dt`
  font-family: var(--font-montserrat), var(--font-pretendard), sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--navy-600);
  white-space: nowrap;
`;

export const Value = styled.dd`
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--ink);
`;

export const Footnote = styled.p`
  margin-top: 24px;
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--subtle);
  ${revealSelf("soft", 400)}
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

/* 바로 위 섹션의 아래 여백이 이미 있으므로 따로 띄우지 않는다 */
export const UpdateNote = styled.p`
  font-size: 0.82rem;
  color: var(--subtle);

  ${revealSelf("soft")}
`;
