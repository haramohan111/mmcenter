"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/components/Store";
import { LABEL } from "@/lib/demo";

const SEX: Record<string, string> = { F: "Female", M: "Male", O: "Other" };

export default function PatientView() {
  const { id } = useParams<{ id: string }>();
  const { patients, update } = useStore();
  const p = patients.find((x) => x.no.toLowerCase() === id.toLowerCase());

  if (!p) {
    return (
      <div className="panel">
        <p>No patient found with ID {id}.</p>
        <Link className="btn" href="/dashboard/patients">Back to patients</Link>
      </div>
    );
  }

  const details = [
    ["Patient ID", p.no],
    ["Name", p.name],
    ["Mobile", p.mobile || "-"],
    ["Age / Sex", `${p.age} / ${SEX[p.sex] ?? p.sex}`],
    ["Referred by", p.doctor || "-"],
    ["Address", p.address || "-"],
    ["Test", p.test],
    ["Date", p.date],
  ];

  return (
    <>
      <div className="bar">
        <Link className="small" href="/dashboard/patients">← Back to patients</Link>
        <span className={`tag ${p.status}`}>{LABEL[p.status]}</span>
      </div>
      <div className="panel">
        <h2>{p.name}</h2>
        <dl className="details">
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <h2>Report</h2>
        <p>{p.file ?? "Not uploaded yet."}</p>
        {p.status === "pending" && <Link className="btn" href={`/dashboard/upload-report?no=${p.no}`}>Upload Report</Link>}
        {p.status === "ready" && <button className="btn" onClick={() => update(p.no, { status: "sent" })}>Mark as sent</button>}
      </div>
    </>
  );
}
