import { type FormEvent, useMemo, useState } from "react";
import type { Participant } from "../types/participant";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import s from "./RegistrationForm.module.scss";
import { isEmail, isIsoDate, notEmpty } from "../utils/validators";

interface Props {
  onAdd: (p: Omit<Participant, "id">) => void;
  existing: Participant[]; 
}

export default function RegistrationForm({ onAdd, existing }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");

  const emailTaken = useMemo(
    () => existing.some((x) => x.email.toLowerCase() === email.trim().toLowerCase()),
    [existing, email],
  );

  const errors = {
    name: notEmpty(name) ? "" : "Введіть ім’я (мін. 2 символи)",
    email: isEmail(email) ? (emailTaken ? "Такий e-mail вже існує" : "") : "Невалідний e-mail",
    birthDate: isIsoDate(birthDate) ? "" : "Дата у форматі YYYY-MM-DD",
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (hasErrors) return; 
    onAdd({ name: name.trim(), email: email.trim(), birthDate });
    setName("");
    setEmail("");
    setBirthDate("");
  };

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <h3>Реєстрація учасника</h3>

      <InputField
        label="Ім’я"
        value={name}
        onChange={(e) => setName(e.currentTarget.value)}
        error={errors.name}
        onKeyDown={(e) => e.key === "Enter" && onSubmit(e as unknown as FormEvent)}
      />

      <InputField
        label="E-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.currentTarget.value)}
        error={errors.email}
        onKeyDown={(e) => e.key === "Enter" && onSubmit(e as unknown as FormEvent)}
      />

      <div className={s.row}>
        <InputField
          label="Дата народження"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.currentTarget.value)}
          error={errors.birthDate}
          onKeyDown={(e) => e.key === "Enter" && onSubmit(e as unknown as FormEvent)}
        />
      </div>

      <Button type="submit" variant="primary" disabled={hasErrors}>
        Додати учасника
      </Button>
    </form>
  );
}
