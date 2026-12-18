"use client";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "./icons";
import s from "./ui.module.css";

/** 화면 머리줄. back이면 이전 화면 단추, end는 오른쪽 칸. 예: <Header title="가게" back /> */
export function Header({ title, back = false, end }: { title: string; back?: boolean; end?: ReactNode }) {
  const router = useRouter();
  return (
    <header className={s.header}>
      {back && (
        <button type="button" className={s.back} aria-label="이전 화면" onClick={() => router.back()}>
          <Icon name="이전" />
        </button>
      )}
      <h1>{title}</h1>
      {end && <div className={s.headerEnd}>{end}</div>}
    </header>
  );
}
