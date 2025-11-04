import { useMemo, useState } from "react";
import s from "./App.module.scss";
import type { Participant } from "./types/participant";
import { useLocalStorage } from "./hooks/useLocalStorage";
import RegistrationForm from "./components/RegistrationForm";
import ParticipantsTable from "./components/ParticipantsTable";
import WinnersList from "./components/WinnersList";
import Button from "./ui/Button";
import SearchBar from "./components/SearchBar";

const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export default function App() {
  const [participants, setParticipants] = useLocalStorage<Participant[]>("participants", []);
  const [winners, setWinners] = useLocalStorage<Participant[]>("winners", []);
  const [filterName, setFilterName] = useState("");

  const addParticipant = (p: Omit<Participant, "id">) => {
    setParticipants((prev) => [{ id: uid(), ...p }, ...prev]);
  };

  const updateParticipant = (p: Participant) => {
    setParticipants((prev) => prev.map((x) => (x.id === p.id ? p : x)));
    setWinners((prev) => prev.map((x) => (x.id === p.id ? p : x)));
  };

  const deleteParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((x) => x.id !== id));
    setWinners((prev) => prev.filter((x) => x.id !== id));
  };

  const drawWinner = () => {
    const pool = filteredList;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!winners.some((w) => w.id === pick.id)) setWinners([pick, ...winners]);
  };

  const filteredList = useMemo(() => {
    const q = filterName.trim().toLowerCase();
    return q ? participants.filter((p) => p.name.toLowerCase().includes(q)) : participants;
  }, [participants, filterName]);

  return (
  <div className={s.page}>
    <h1>Lottery App</h1>

    <div className={s.section}>
      <RegistrationForm onAdd={addParticipant} existing={participants} />
      <WinnersList winners={winners} />
    </div>

    <div className={s.section}>
      <SearchBar value={filterName} onChange={setFilterName} />
      <Button onClick={drawWinner}>Обрати переможця</Button>
    </div>

    <div className={s.section}>
      <ParticipantsTable
        data={participants}
        onUpdate={updateParticipant}
        onDelete={deleteParticipant}
        filterName={filterName}
      />
    </div>
  </div>
 );
}
