import Link from "next/link";
import { LABEL, type Patient } from "@/lib/demo";

export default function PatientTable({ rows }: { rows: Patient[] }) {
  return (
    <div className="table">
      <table>
        <thead>
          <tr><th>Patient No.</th><th>Name</th><th>Age / Sex</th><th>Test</th><th>Date</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.no} className={p.status}>
              <td data-label="Patient No."><Link href={`/dashboard/patients/${p.no}`}>{p.no}</Link></td><td data-label="Name">{p.name}</td><td data-label="Age / Sex">{p.age} / {p.sex}</td><td data-label="Test">{p.test}</td><td data-label="Date">{p.date}</td>
              <td data-label="Status"><span className="tag">{LABEL[p.status]}</span></td>
              <td data-label="Action">
                <Link className="small" href={`/dashboard/patients/${p.no}`}>View</Link>{" "}
                {p.status === "pending" && <Link className="small" href={`/dashboard/upload-report?no=${p.no}`}>Upload</Link>}
              </td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={7}>No patients found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
