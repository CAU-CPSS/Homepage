"use client";

import { useSyncExternalStore } from "react";
import * as S from "./Footer.styles";
import { site } from "@/content/site";
import { useT } from "@/lib/i18n";
import { REQUIRED_TAPS, tap, useTapCount } from "@/components/easter-egg/secretTap";

const noopSubscribe = () => () => {};

const Footer = () => {
  const t = useT();

  const taps = useTapCount();

  // 정적 빌드 시 연도가 고정되지 않도록 hydration 후 현재 연도로 갱신
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <S.FooterOuter>
      <S.FooterInner>
        <S.FooterGrid>
          <S.Brand>
            <S.Title onClick={tap} $armed={taps >= REQUIRED_TAPS - 2}>
              {site.shortName}
            </S.Title>
          </S.Brand>

          <S.ContactCol>
            <S.Info>
              {t(site.address)}
              <br />
              TEL. {site.tel}
            </S.Info>
          </S.ContactCol>
        </S.FooterGrid>

        <S.Divider />

        <S.Copyright>
          © <span suppressHydrationWarning>{year ?? new Date().getFullYear()}</span> CPSS Lab. All rights reserved.
          <br />
          Designed by{" "}
          <S.Link_
            href="https://github.com/xaerinoo"
            target="_blank"
            rel="noopener noreferrer"
          >
            xaerinoo
          </S.Link_>
          .
        </S.Copyright>
      </S.FooterInner>
    </S.FooterOuter>
  );
};

export default Footer;
