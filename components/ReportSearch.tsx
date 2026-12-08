"use client";
import { useState } from "react";
import { findReports } from "@/lib/demoReports";

const WHATSAPP = "https://wa.me/917008528405";

const nice = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export default function ReportSearch() {
  const [value, setValue] = useState("");
  const [searched, setSearched] = useState("");

  const reports = findReports(searched);
  // newest date first
  const dates = [...new Set(reports?.map((r) => r.date))].sort().reverse();

  function search(e: React.FormEvent) {
    e.preventDefault();
    setSearched(value.trim());
  }

  return (
    <section className="report" id="report">
      <div className="wrap">
        <h2>Get Your Report</h2>
        <p className="sub">Enter your mobile number or patient ID to find your report.</p>
        <form onSubmit={search}>
          <label htmlFor="pno">Mobile number or patient ID</label>
          <div>
            <input id="pno" type="text" required maxLength={40} autoComplete="off" placeholder="Mobile number or patient ID" value={value} onChange={(e) => setValue(e.target.value)} />
            <button type="submit" className="btn">Get Report</button>
          </div>
        </form>

        <div aria-live="polite">
          {reports && (
            <div className="results">
              <p className="sample">Sample test data, not real reports</p>
              {dates.map((date, i) => (
                <div key={date} className={i === 0 ? "day latest" : "day"}>
                  <h3>{nice(date)}{i === 0 && <span className="badge">★ Latest</span>}</h3>
                  <ul>
                    {reports.filter((r) => r.date === date).map((r) => <li key={r.test}>
                        <span>📄 {r.test}</span>
                        <span className="file-actions">
                          <a href={r.file} target="_blank" rel="noopener" aria-label={`View ${r.test}`}>👁 View</a>
                          <a href={r.file} download aria-label={`Download ${r.test}`}>⬇ Download</a>
                        </span>
                      </li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {searched && !reports && (
            <div className="results">
              <p>No report shown online for this mobile number or patient ID.</p>
              <a className="btn" href={`${WHATSAPP}?text=${encodeURIComponent(`Please send my report. Mobile number or patient ID: ${searched}`)}`} target="_blank" rel="noopener">Request on WhatsApp</a>
            </div>
          )}
        </div>
        <p className="note">We check your identity before sending any report.</p>
      </div>
    </section>
  );
}
