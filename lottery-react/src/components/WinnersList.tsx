import type { Participant } from "../types/participant";
import WinnerCard from "./WinnerCard";
import s from "./WinnersList.module.scss";

export default function WinnersList({ winners }: { winners: Participant[] }) {
  if (!winners.length) return null;
  return (
    <section>
      <h3>Переможці</h3>
      <div className={s.list}>
        {winners.map((p) => (
          <WinnerCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
