import type { Participant } from "../types/participant";
import s from "./WinnerCard.module.scss";

export default function WinnerCard({ p }: { p: Participant }) {
  return (
    <div className={s.card} role="article" aria-label="Переможець">
      <div>
        <strong>{p.name}</strong>
      </div>
      <div className={s.meta}>
        {p.email} · {p.birthDate}
      </div>
    </div>
  );
}
