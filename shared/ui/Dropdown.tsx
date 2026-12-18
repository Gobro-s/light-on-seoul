import { useId, type ComponentProps } from "react";
import s from "./ui.module.css";

type Option = string | { value: string; label: string };
type Props = { label?: string; options: readonly Option[] } & Omit<ComponentProps<"select">, "children">;

/** 고르기. 휴대폰에서는 기기 기본 선택 창이 뜹니다. 예: <Dropdown label="가게 종류" options={["음식점", "카페"]} /> */
export function Dropdown({ label, options, id, ...rest }: Props) {
  const auto = useId();
  const fid = id ?? auto;
  const select = (
    <select id={fid} className={s.select} aria-label={label ? undefined : rest["aria-label"]} {...rest}>
      {options.map((o) => {
        const { value, label: text } = typeof o === "string" ? { value: o, label: o } : o;
        return <option key={value} value={value}>{text}</option>;
      })}
    </select>
  );
  if (!label) return select;
  return (
    <div className={s.field}>
      <label htmlFor={fid} className={s.fieldLabel}>{label}</label>
      {select}
    </div>
  );
}
