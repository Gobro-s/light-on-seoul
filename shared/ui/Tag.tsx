import type { ReactNode } from "react";
import s from "./ui.module.css";

/** 상태 표시. 예: <Tag tone="accent">가능</Tag> */
export function Tag({ tone = "default", children }: { tone?: "default" | "accent" | "muted" | "inverse"; children: ReactNode }) {
  return <span className={`${s.tag} ${s[`tag-${tone}`]}`}>{children}</span>;
}
