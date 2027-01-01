"use client";

import { useEffect, useRef, useState, type ComponentProps, type ElementType } from "react";
import { css, keyframes } from "styled-components";

/*
  등장 애니메이션 규칙
  - 트리거는 섹션 단위로 한 번만 잡는다. <Reveal> 이 화면에 들어오면 data-revealed 를 켠다.
    `as` 로 기존 styled 컴포넌트를 넘기면 div 를 하나 더 감싸지 않아 레이아웃이 그대로다.
  - 실제 움직임은 그 안의 요소가 revealSelf / revealChildren 으로 각자 정한다.
    그래서 "섹션 제목 → 항목들이 차례로" 라는 순서가 모든 페이지에서 같고,
    움직임의 모양만 페이지 성격에 맞게 고른다.
  - transition 대신 fill-mode: backwards 인 keyframes 를 쓴다. 끝나면 원래 스타일로
    돌아가므로 카드 hover 의 transform·transition 과 부딪히지 않는다.
*/

type RevealProps = ComponentProps<"div"> & { as?: ElementType };

export default function Reveal({ as: Tag = "div", children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      // 비율(threshold)로 잡으면 화면보다 긴 섹션은 영영 나타나지 않으므로
      // 상단이 화면 아래 12% 지점을 넘는 순간을 기준으로 한다.
      { rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-revealed={revealed} {...rest}>
      {children}
    </Tag>
  );
}

export const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION = "0.9s";

const FROM = {
  /** 카드·문단: 아래에서 떠오름 */
  up: "translateY(20px)",
  /** 글 목록: 짧게만 떠올라 여러 줄이 동시에 움직여도 어지럽지 않게 */
  soft: "translateY(8px)",
  /** 옆에서 들어옴 (research 이미지 등) */
  left: "translateX(-32px)",
  right: "translateX(32px)",
  /** 사진·지도: 살짝 크게 보였다가 제자리로 */
  zoom: "scale(1.04)",
};

export type RevealMotion = keyof typeof FROM;

const frames = Object.fromEntries(
  Object.entries(FROM).map(([name, transform]) => [
    name,
    keyframes`
      from { opacity: 0; transform: ${transform}; }
      to { opacity: 1; transform: none; }
    `,
  ])
) as Record<RevealMotion, ReturnType<typeof keyframes>>;

/* 드러나기 전에는 숨겨 두고, 드러나면 keyframes 로 원래 모습까지 움직인다 */
const motion = (name: RevealMotion) => css`
  opacity: 0;

  &[data-revealed="true"],
  [data-revealed="true"] & {
    opacity: 1;
    animation: ${frames[name]} ${DURATION} ${REVEAL_EASE} backwards;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;

    &[data-revealed="true"],
    [data-revealed="true"] & {
      animation: none;
    }
  }
`;

/** 요소 하나를 섹션이 드러날 때 움직인다. delay 로 섹션 안 순서를 맞춘다. */
export const revealSelf = (name: RevealMotion = "up", delay = 0) => css`
  ${motion(name)}

  &[data-revealed="true"],
  [data-revealed="true"] & {
    animation-delay: ${delay}ms;
  }
`;

/**
 * 직계 자식들을 순서대로 움직인다. 앞의 max 개까지만 간격을 두고
 * 그 뒤는 한꺼번에 나와서, 긴 목록이라도 오래 기다리게 하지 않는다.
 */
export const revealChildren = (
  name: RevealMotion = "up",
  { start = 0, step = 90, max = 8 }: { start?: number; step?: number; max?: number } = {}
) => css`
  /*
    motion() 을 "> *" 안에 중첩하면 트리거가 자식의 조상에서만 찾아져서,
    이 요소 자신이 <Reveal> 인 경우(News 목록 등) 자식이 영영 보이지 않는다.
    그래서 "자신이 트리거" 와 "조상이 트리거" 두 경우를 직접 적는다.
  */
  > * {
    opacity: 0;
  }

  &[data-revealed="true"] > *,
  [data-revealed="true"] & > * {
    opacity: 1;
    animation: ${frames[name]} ${DURATION} ${REVEAL_EASE} backwards;
  }

  ${Array.from(
    { length: max },
    (_, i) =>
      `&[data-revealed="true"] > *:nth-child(${i + 1}), [data-revealed="true"] & > *:nth-child(${i + 1}) { animation-delay: ${start + i * step}ms; }`
  ).join("\n")}

  &[data-revealed="true"] > *:nth-child(n + ${max + 1}),
  [data-revealed="true"] & > *:nth-child(n + ${max + 1}) {
    animation-delay: ${start + max * step}ms;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      opacity: 1;
    }

    &[data-revealed="true"] > *,
    [data-revealed="true"] & > * {
      animation: none;
    }
  }
`;
