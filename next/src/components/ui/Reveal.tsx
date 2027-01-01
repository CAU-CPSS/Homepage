"use client";

import { useEffect, useRef, useState, type ComponentProps, type ElementType } from "react";
import styled from "styled-components";

/*
  화면에 들어오면 아래에서 떠오르며 나타나는 래퍼. Research 페이지와 같은 값을 쓴다.
  `as` 로 기존 styled 컴포넌트를 넘기면 div 를 하나 더 감싸지 않으므로
  `:last-child` 같은 선택자가 그대로 유지된다.
*/
type RevealProps = ComponentProps<"div"> & { as?: ElementType };

export default function Reveal({ as, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // 비율(threshold)로 잡으면 화면보다 훨씬 긴 섹션은 영영 나타나지 않으므로
      // 상단이 화면 아래 12% 지점을 넘는 순간을 기준으로 한다.
      { rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box as={as} ref={ref} $visible={visible} {...rest}>
      {children}
    </Box>
  );
}

const Box = styled.div<{ $visible: boolean }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? "0" : "28px")});
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;
