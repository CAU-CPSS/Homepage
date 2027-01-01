"use client";

import { useCallback, useState, type ComponentProps } from "react";
import styled, { css, keyframes } from "styled-components";

/*
  다 받은 뒤에 부드럽게 나타나는 <img>.
  큰 이미지가 위에서부터 조금씩 그려지는(지직대는) 모습을 보이지 않게 한다.
  서버에서 그린 HTML 의 이미지가 hydration 전에 이미 로드됐으면 onLoad 가
  오지 않으므로, ref 가 붙을 때 complete 로 한 번 더 확인한다.
  다 받은 뒤에도 그림을 푸는(decode) 동안은 화면에 아무것도 그려지지 않으므로,
  decode() 가 끝난 뒤에 보이게 해야 스켈레톤이 빠진 자리에 빈칸이 생기지 않는다.
*/

function whenDecoded(img: HTMLImageElement, done: () => void) {
  img.decode().catch(() => {}).finally(done);
}
export default function FadeImage({ onLoad, ...props }: ComponentProps<"img">) {
  const [loaded, setLoaded] = useState(false);

  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) whenDecoded(img, () => setLoaded(true));
  }, []);

  return (
    <Img
      ref={ref}
      data-loaded={loaded}
      decoding="async"
      onLoad={(e) => {
        whenDecoded(e.currentTarget, () => setLoaded(true));
        onLoad?.(e);
      }}
      {...props}
    />
  );
}

const Img = styled.img`
  /* 스켈레톤 층(::before) 위에 놓이도록 */
  position: relative;
  opacity: 0;
  transition: opacity 0.5s var(--ease);

  &[data-loaded="true"] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const shimmer = keyframes`
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
`;

/**
 * 이미지 자리 스켈레톤. FadeImage 를 감싸는 액자에 넣는다.
 * 이미지를 받는 동안 액자 안쪽이 은은하게 반짝이고,
 * 다 받으면(data-loaded) 사진이 그 위로 나타나면서 반짝임 층은 사라진다.
 * 액자 자체에 등장 애니메이션(revealSelf)이 걸려 있어도 부딪히지 않도록
 * 반짝임은 별도 층(::before)에서 돈다.
 */
export const imageSkeleton = css`
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: #eceef1;
    background-image: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.65) 50%,
      transparent 100%
    );
    background-size: 200% 100%;
    background-repeat: no-repeat;
    animation: ${shimmer} 1.4s ease-in-out infinite;
  }

  &:has(img[data-loaded="true"])::before {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none;
    }
  }
`;
