"use client";

import { useState } from "react";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const send = () => {
    const msg = `Hi, I'm ${name}. Phone: ${phone}`;
    const url = `https://wa.me/972XXXXXXXXX?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />

      <button onClick={send}>Send to WhatsApp</button>
    </div>
  );
}
