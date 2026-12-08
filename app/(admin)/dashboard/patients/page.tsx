"use client";
import Link from "next/link";
import { useState } from "react";
import PatientTable from "@/components/PatientTable";
import { useStore } from "@/components/Store";

export default function Patients() {
  const { patients } = useStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const q = query.trim().toLowerCase();
  const rows = patients.filter(
    (p) => (filter === "all" || p.status === filter) && `${p.no} ${p.name}`.toLowerCase().includes(q),
  );
  return (
    <>
      <div className="bar">
        <input type="search" placeholder="Search by patient number or name" aria-label="Search patients" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Link className="btn" href="/dashboard/add-patient">+ Add Patient</Link>
      </div>
      <div className="filter">
        {["all", "pending", "ready", "sent"].map((f) => (
          <span key={f}>
            <input type="radio" name="filter" id={`f-${f}`} checked={filter === f} onChange={() => setFilter(f)} />
            <label htmlFor={`f-${f}`}>{f[0].toUpperCase() + f.slice(1)}</label>
          </span>
        ))}
      </div>
      <PatientTable rows={rows} />
    </>
  );
}
