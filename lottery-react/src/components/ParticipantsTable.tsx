import { useMemo, useState } from "react";
import type { Participant } from "../types/participant";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import InputField from "../ui/InputField";
import s from "./ParticipantsTable.module.scss";
import { isEmail, isIsoDate, notEmpty } from "../utils/validators";

type SortKey = "name" | "birthDate";
type SortDir = "asc" | "desc";

interface Props {
  data: Participant[];
  onUpdate: (p: Participant) => void;
  onDelete: (id: string) => void;
  filterName: string;
}

export default function ParticipantsTable({
  data, onUpdate, onDelete, filterName,
}: Props) {
  
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const toggleSort = (key: SortKey) => {
    if (sortKey !== key) { setSortKey(key); setSortDir("asc"); return; }
    setSortDir((d) => (d === "asc" ? "desc" : "asc"));
  };

  const filteredSorted = useMemo(() => {
    const q = filterName.trim().toLowerCase();
    const filtered = q ? data.filter((p) => p.name.toLowerCase().includes(q)) : data.slice();
    filtered.sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey];
      return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return filtered;
  }, [data, filterName, sortDir, sortKey]);

 
  const [editing, setEditing] = useState<Participant | null>(null);
  const [confirmDel, setConfirmDel] = useState<Participant | null>(null);

  
  const [eName, setEName] = useState("");
  const [eEmail, setEEmail] = useState("");
  const [eBirth, setEBirth] = useState("");

  const openEdit = (p: Participant) => {
    setEditing(p);
    setEName(p.name); setEEmail(p.email); setEBirth(p.birthDate);
  };

  const editErrors = {
    name: notEmpty(eName) ? "" : "Введіть ім’я",
    email: isEmail(eEmail) ? "" : "Невалідний e-mail",
    birthDate: isIsoDate(eBirth) ? "" : "Дата у форматі YYYY-MM-DD",
  };
  const hasEditErrors = Object.values(editErrors).some(Boolean);

  const submitEdit = () => {
    if (!editing || hasEditErrors) return;
    onUpdate({ ...editing, name: eName.trim(), email: eEmail.trim(), birthDate: eBirth });
    setEditing(null);
  };

  return (
    <section>
      <h3>Учасники</h3>

      <div className={s.tools}>
        <span className={s.sort} onClick={() => toggleSort("name")} aria-label="Сортувати за ім’ям">
          Ім’я {sortKey==="name" ? (sortDir==="asc" ? "▲" : "▼") : "⇵"}
        </span>
        <span className={s.sort} onClick={() => toggleSort("birthDate")} aria-label="Сортувати за датою нар.">
          Дата нар. {sortKey==="birthDate" ? (sortDir==="asc" ? "▲" : "▼") : "⇵"}
        </span>
      </div>

      {filteredSorted.length === 0 ? (
        <div className={s.empty}>Немає учасників</div>
      ) : (
        <table className={s.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Ім’я</th>
              <th>E-mail</th>
              <th>Дата нар.</th>
              <th colSpan={2}>Дії</th>
            </tr>
          </thead>
          <tbody>
            {filteredSorted.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.birthDate}</td>
                <td className={s.actions}>
                  <Button variant="ghost" onClick={() => openEdit(p)}>Редагувати</Button>
                </td>
                <td className={s.actions}>
                  <Button variant="danger" onClick={() => setConfirmDel(p)}>Видалити</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      
      <Modal
        open={Boolean(editing)}
        title="Редагування учасника"
        onClose={() => setEditing(null)}
        footer={
          <>
            <Button onClick={() => setEditing(null)}>Скасувати</Button>
            <Button variant="primary" onClick={submitEdit} disabled={hasEditErrors}>
              Оновити дані
            </Button>
          </>
        }
      >
        <div style={{ display: "grid", gap: ".5rem" }}>
          <InputField label="Ім’я" value={eName} onChange={(e) => setEName(e.currentTarget.value)} error={editErrors.name} />
          <InputField label="E-mail" value={eEmail} onChange={(e) => setEEmail(e.currentTarget.value)} error={editErrors.email} />
          <InputField label="Дата народження" type="date" value={eBirth} onChange={(e) => setEBirth(e.currentTarget.value)} error={editErrors.birthDate} />
        </div>
      </Modal>

      <Modal
        open={Boolean(confirmDel)}
        title="Підтвердження видалення"
        onClose={() => setConfirmDel(null)}
        footer={
          <>
            <Button onClick={() => setConfirmDel(null)}>Ні</Button>
            <Button
              variant="danger"
              onClick={() => { if (confirmDel) onDelete(confirmDel.id); setConfirmDel(null); }}
            >
              Так
            </Button>
          </>
        }
      >
        {confirmDel && (
          <p>
            Ви дійсно бажаєте видалити учасника “{confirmDel.name}”, “{confirmDel.email}”?
          </p>
        )}
      </Modal>
    </section>
  );
}
