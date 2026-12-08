// TEST DATA ONLY. Remove before going live and replace with an OTP-protected API.
export type Report = { date: string; test: string; file: string };

export const DEMO_REPORTS: Record<string, Report[]> = {
  "0000000000": [
    { date: "2026-09-14", test: "Complete Blood Count (CBC)", file: "/sample-reports/0000000000-2026-09-14-complete-blood-count-cbc.pdf" },
    { date: "2026-12-05", test: "Thyroid Profile", file: "/sample-reports/0000000000-2026-12-05-thyroid-profile.pdf" },
    { date: "2026-11-02", test: "Lipid Profile", file: "/sample-reports/0000000000-2026-11-02-lipid-profile.pdf" },
    { date: "2026-12-05", test: "HbA1c", file: "/sample-reports/0000000000-2026-12-05-hba1c.pdf" },
  ],
  "1111111111": [
    { date: "2026-10-21", test: "Liver Function Test", file: "/sample-reports/1111111111-2026-10-21-liver-function-test.pdf" },
    { date: "2026-12-07", test: "Kidney Function Test", file: "/sample-reports/1111111111-2026-12-07-kidney-function-test.pdf" },
    { date: "2026-08-30", test: "Blood Sugar", file: "/sample-reports/1111111111-2026-08-30-blood-sugar.pdf" },
  ],
};

// Test patient ID -> mobile number
export const DEMO_IDS: Record<string, string> = {
  "MM-1001": "0000000000",
  "MM-1002": "1111111111",
};

// Accepts a mobile number (with or without +91 and spaces) or a patient ID (MM-1001, mm1001)
export function findReports(input: string): Report[] | undefined {
  const text = input.replace(/[\s-]/g, "").toUpperCase();
  const id = Object.keys(DEMO_IDS).find((k) => k.replace("-", "") === text);
  const mobile = id ? DEMO_IDS[id] : text.replace(/^\+91/, "");
  return DEMO_REPORTS[mobile];
}
