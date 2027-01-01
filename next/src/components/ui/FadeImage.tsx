"use client";

import { useCallback, useState, type ComponentProps } from "react";
import styled from "styled-components";

/*
  다 받은 뒤에 부드럽게 나타나는 <img>.
  큰 이미지가 위에서부터 조금씩 그려지는(지직대는) 모습을 보이지 않게 한다.
  서버에서 그린 HTML 의 이미지가 hydration 전에 이미 로드됐으면 onLoad 가
  오지 않으므로, ref 가 붙을 때 complete 로 한 번 더 확인한다.
*/
export default function FadeImage({ onLoad, ...props }: ComponentProps<"img">) {
  const [loaded, setLoaded] = useState(false);

  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <Img
      ref={ref}
      data-loaded={loaded}
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      {...props}
    />
  );
}

const Img = styled.img`
  opacity: 0;
  transition: opacity 0.5s var(--ease);

  &[data-loaded="true"] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
