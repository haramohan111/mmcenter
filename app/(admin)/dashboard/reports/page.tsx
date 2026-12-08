"use client";
import Link from "next/link";
import { useStore } from "@/components/Store";
import { LABEL } from "@/lib/demo";

export default function Reports() {
  const { patients, update } = useStore();
  const reports = patients.filter((p) => p.status !== "pending");
  return (
    <>
      <div className="bar"><h2>Uploaded reports</h2><Link className="btn" href="/dashboard/upload-report">+ Upload Report</Link></div>
      <div className="reports">
        {reports.map((p) => (
          <article key={p.no}>
            <span className="pdf">FILE</span>
            <div>
              <b>{p.name}</b>
              <p>{p.no} · {p.test} · {p.date}<br />{p.file}</p>
              <span className={`tag ${p.status}`}>{LABEL[p.status]}</span>{" "}
              {p.status === "ready" && <button className="small" onClick={() => update(p.no, { status: "sent" })}>Mark as sent</button>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
