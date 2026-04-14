"use client";

import { useState } from "react";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Treatment");

  const send = () => {
    const message =
      `Hi, my name is ${name}.` +
      ` I’m interested in: ${service}.` +
      ` My phone: ${phone}`;

    const url = `https://wa.me/972584117148?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />

      <select onChange={(e) => setService(e.target.value)}>
        <option>Treatment</option>
        <option>Consultation</option>
      </select>

      <button onClick={send}>Send to WhatsApp</button>
    </div>
  );
}
