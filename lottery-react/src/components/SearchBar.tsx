import type { ChangeEvent } from "react";
import s from "./SearchBar.module.scss";
import InputField from "../ui/InputField";

interface Props {
  value: string;
  onChange: (v: string) => void; 
}

export default function SearchBar({ value, onChange }: Props) {
  const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value);
  return (
    <div className={s.row}>
      <InputField
        label="Пошук за іменем"
        placeholder="Введіть ім'я..."
        value={value}
        onChange={handle}
      />
    </div>
  );
}
