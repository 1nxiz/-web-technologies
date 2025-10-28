import React, { useState } from "react";
import { Participant } from "../types/Participant";

interface Props {
  participants: Participant[];
}

export const WinnersList: React.FC<Props> = ({ participants }) => {
  const [winners, setWinners] = useState<Participant[]>([]);

  const addWinner = () => {
    if (winners.length >= 3 || participants.length === 0) return;
    const remaining = participants.filter(
      (p) => !winners.some((w) => w.id === p.id)
    );
    const random =
      remaining[Math.floor(Math.random() * remaining.length)];
    if (random) setWinners([...winners, random]);
  };

  const removeWinner = (id: number) => {
    setWinners(winners.filter((w) => w.id !== id));
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <input
          className="form-control w-75"
          placeholder="Winners"
          readOnly
          value={winners.map((w) => w.name).join(", ")}
        />
        <button
          className="btn btn-info text-white"
          onClick={addWinner}
          disabled={winners.length >= 3 || participants.length === 0}
        >
          New winner
        </button>
      </div>

      {winners.length > 0 && (
        <div className="d-flex flex-wrap gap-2">
          {winners.map((w) => (
            <span
              key={w.id}
              className="badge bg-primary fs-6 p-2 d-flex align-items-center gap-2"
            >
              {w.name}
              <button
                onClick={() => removeWinner(w.id)}
                className="btn-close btn-close-white btn-sm"
              ></button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
