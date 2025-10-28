import React from "react";
import { Participant } from "../types/Participant";

interface Props {
  participants: Participant[];
}

export const ParticipantsTable: React.FC<Props> = ({ participants }) => (
  <div className="card p-3 mt-4 shadow-sm">
    <table className="table table-striped text-center">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Date of Birth</th>
          <th>Email</th>
          <th>Phone number</th>
        </tr>
      </thead>
      <tbody>
        {participants.length > 0 ? (
          participants.map((p, i) => (
            <tr key={p.id}>
              <td>{i + 1}</td>
              <td>{p.name}</td>
              <td>{p.dob}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={5}>No participants yet</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
