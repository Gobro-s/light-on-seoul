import type { ReactNode } from "react";
import s from "./ui.module.css";

/** 화면 틀. header(Header)와 nav(BottomNav)를 받아 휴대폰·PC 배치를 맞춥니다. 관리자 표처럼 넓게 쓸 화면은 wide.
 *  예: <Page header={<Header title="가게" back />} nav={<BottomNav role="visitor" active="가게" />}>…</Page> */
export function Page({ header, nav, wide = false, children }: { header?: ReactNode; nav?: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`${s.page} ${wide ? s.pageWide : ""}`}>
      <div className={s.pageInner}>
        {header}
        <main className={s.pageBody}>{children}</main>
      </div>
      {nav}
    </div>
  );
}
