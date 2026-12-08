"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useStore } from "@/components/Store";

function UploadForm() {
  const { patients, update } = useStore();
  const router = useRouter();
  const selected = useSearchParams().get("no") ?? undefined;
  const pending = patients.filter((p) => p.status === "pending");

  function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const file = f.get("file") as File;
    // Only the file name is kept. The file itself is not uploaded anywhere yet.
    update(String(f.get("no")), { status: "ready", file: file.name });
    router.push("/dashboard/reports");
  }

  if (!pending.length) return <div className="panel">No pending reports.</div>;

  return (
    <form className="panel" onSubmit={upload}>
      <div className="two">
        <label>Patient
          <select name="no" defaultValue={selected}>
            {pending.map((p) => <option key={p.no} value={p.no}>{p.no} - {p.name}</option>)}
          </select>
        </label>
        <label>Report date<input type="date" name="date" defaultValue="2026-12-08" /></label>
      </div>
      <label className="drop"><span>📁</span>Choose report file (PDF, JPG or PNG)<input type="file" name="file" required accept=".pdf,.jpg,.jpeg,.png" /></label>
      <label>Remarks<textarea name="remarks" rows={3} placeholder="Optional note" /></label>
      <button className="btn">Upload Report</button>
    </form>
  );
}

export default function UploadReport() {
  return <Suspense><UploadForm /></Suspense>;
}
