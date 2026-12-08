"use client";
import Link from "next/link";
import PatientTable from "@/components/PatientTable";
import { useStore } from "@/components/Store";

export default function Dashboard() {
  const { patients } = useStore();
  const count = (s: string) => patients.filter((p) => p.status === s).length;
  const stats = [
    ["👥", patients.length, "Total patients"],
    ["⏳", count("pending"), "Pending reports"],
    ["✅", count("ready"), "Ready to send"],
    ["📤", count("sent"), "Sent reports"],
  ] as const;
  return (
    <>
      <div className="stats">
        {stats.map(([icon, n, label]) => <div key={label}><span>{icon}</span><b>{n}</b>{label}</div>)}
      </div>
      <div className="bar"><h2>Recent patients</h2><Link className="btn" href="/dashboard/add-patient">+ Add Patient</Link></div>
      <PatientTable rows={patients.slice(0, 4)} />
    </>
  );
}
