import type { InputHTMLAttributes } from "react";
import s from "./InputField.module.scss";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function InputField({ label, error, ...rest }: Props) {
  return (
    <div className={s.wrap}>
      <label className={s.label}>{label}</label>
      <input className={s.input} {...rest} />
      {error && <span className={s.error}>{error}</span>}
    </div>
  );
}
