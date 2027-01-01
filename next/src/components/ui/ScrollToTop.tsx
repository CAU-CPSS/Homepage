"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  People 탭(Professor / Members / Alumni)처럼 같은 화면 안에서 보기만 바꾸는
  이동은 스크롤을 유지해야 한다. 이동할 경로를 미리 적어 두면 그 경로로
  도착했을 때 한 번만 맨 위로 올리지 않는다.
*/
let keepScrollFor: string | null = null;

export function keepScrollOnNavigate(href: string) {
  keepScrollFor = href;
}

/**
 * 페이지를 이동하면 항상 맨 위에서 시작하도록 한다.
 * 다만 `/research#cps-safety` 처럼 해시가 붙어 들어온 경우에는
 * 브라우저의 앵커 스크롤을 방해하지 않는다.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const keep = keepScrollFor === pathname;
    keepScrollFor = null;
    if (keep) return;

    if (window.location.hash) {
      const target = document.getElementById(
        decodeURIComponent(window.location.hash.slice(1))
      );

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}
