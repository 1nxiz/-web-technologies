import React, { useState } from "react";
import { Participant } from "../types/Participant";

interface Props {
  onAdd: (p: Participant) => void;
}

export const RegisterForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const today = new Date().toISOString().split("T")[0];

  const validateEmail = (v: string) => /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(v);
  const validatePhone = (v: string) =>
    /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/.test(v);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name) errs.name = "Name is required";
    if (!dob) errs.dob = "Date of birth is required";
    else if (dob > today) errs.dob = "Date cannot be in the future";
    if (!email) errs.email = "Email is required";
    else if (!validateEmail(email)) errs.email = "Invalid email format";
    if (!phone) errs.phone = "Phone is required";
    else if (!validatePhone(phone)) errs.phone = "Invalid phone format";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const clearForm = () => {
    setName("");
    setDob("");
    setEmail("");
    setPhone("");
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const newP: Participant = {
      id: Date.now(),
      name,
      dob,
      email,
      phone,
    };
    onAdd(newP);
    clearForm();
  };

  return (
    <div className="card p-4 shadow-sm mt-3">
      <h5>REGISTER FORM</h5>
      <p className="text-muted">Please fill in all the fields.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter user name"
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className="form-control"
            max={today}
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
          {errors.dob && <small className="text-danger">{errors.dob}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Phone number</label>
          <input
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />
          {errors.phone && <small className="text-danger">{errors.phone}</small>}
        </div>

        <button className="btn btn-primary" type="submit">
          Save
        </button>
      </form>
    </div>
  );
};
