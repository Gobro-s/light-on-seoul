import { useId, type ComponentProps } from "react";
import s from "./ui.module.css";

type Props = { label: string; hint?: string; error?: string } & ComponentProps<"input">;

/** 입력칸. 예시는 칸 안(placeholder)이 아니라 라벨 옆 hint에. 예: <TextField label="가게 이름" hint="예: 창동슈퍼" /> */
export function TextField({ label, hint, error, id, ...rest }: Props) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={s.field}>
      <label htmlFor={fid} className={s.fieldLabel}>
        {label}
        {hint && <span className={s.fieldHint}>{hint}</span>}
      </label>
      <input id={fid} className={s.input} aria-invalid={!!error} aria-describedby={error ? fid + "-e" : undefined} {...rest} />
      {error && <span id={fid + "-e"} className={s.fieldError}>{error}</span>}
    </div>
  );
}
