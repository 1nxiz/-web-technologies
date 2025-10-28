import React, { useState } from "react";
import { Participant } from "./types/Participant";
import { WinnersList } from "./components/WinnersList";
import { RegisterForm } from "./components/RegisterForm";
import { ParticipantsTable } from "./components/ParticipantsTable";

function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);

  const handleAdd = (p: Participant) => {
    setParticipants([...participants, p]);
  };

  return (
    <div className="container py-5">
      <WinnersList participants={participants} />
      <RegisterForm onAdd={handleAdd} />
      <ParticipantsTable participants={participants} />
    </div>
  );
}

export default App;

