/**
 * 요소가 화면에 보이는 동안에만 frame 을 매 프레임 호출한다.
 * 홈의 캔버스 배경들은 스크롤해서 화면 밖으로 나가도 계속 그리면
 * CPU·배터리만 쓰므로, 보이지 않을 때는 루프를 멈춘다.
 * (탭이 가려졌을 때는 브라우저가 requestAnimationFrame 을 알아서 멈춘다)
 *
 * 반환값은 정리 함수다. useEffect 의 cleanup 에서 호출한다.
 */
export function animateWhileVisible(el: Element, frame: () => void) {
  let raf = 0;
  let running = false;

  const loop = () => {
    frame();
    raf = requestAnimationFrame(loop);
  };

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      running = true;
      raf = requestAnimationFrame(loop);
    } else if (!entry.isIntersecting && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  });
  observer.observe(el);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
  };
}
