"use client";

import styled from "styled-components";

import { revealChildren, revealSelf } from "@/components/ui/Reveal";

/*
  섹션 제목은 다른 페이지와 같은 ListSection 을 쓰고, 안의 내용만 여기서 꾸민다.
  - 오시는 길: 지도 옆에 연구실 정보를 라벨 없이 글의 위계로만 정리
  - 모집 안내: 항목을 2열 격자에 두고 위쪽 얇은 선으로만 나눈다
*/

/* ---------------- 오시는 길 ---------------- */

export const Location = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;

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
      height: 260px;
    }
  }
`;

export const LabInfo = styled.div`
  ${revealChildren("soft", { start: 180, step: 90 })}
`;

export const LabName = styled.h3`
  font-family: var(--font-montserrat), var(--font-pretendard), sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.01em;
`;

export const Address = styled.p`
  margin-top: 14px;
  font-size: 0.94rem;
  line-height: 1.7;
  color: var(--body);
`;

export const Tel = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  font-size: 0.94rem;
  color: var(--body);

  svg {
    color: var(--navy-600);
  }
`;

export const EmailBlock = styled.div`
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
`;

export const Note = styled.p`
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--muted);
`;

export const EmailChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;

/* ---------------- 모집 안내 ---------------- */

export const Lead = styled.p`
  max-width: 760px;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--ink);
  ${revealSelf("soft", 100)}
`;

/* 항목을 2열로 채우고, 각 칸은 위쪽 선 + 작은 남색 라벨 + 내용 */
export const Facts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 48px;
  margin-top: 28px;
  ${revealChildren("soft", { start: 180, step: 80 })}

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const Fact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 0;
  border-top: 1px solid var(--line);
`;

export const Label = styled.span`
  font-family: var(--font-montserrat), var(--font-pretendard), sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--navy-600);
`;

export const Value = styled.p`
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--ink);
`;

export const Footnote = styled.p`
  margin-top: 12px;
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--subtle);
  ${revealSelf("soft", 500)}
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
