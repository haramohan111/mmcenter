export type Status = "pending" | "ready" | "sent";
export type Patient = { no: string; name: string; mobile: string; age: number; sex: string; test: string; date: string; status: Status; file?: string; doctor?: string; address?: string };

export const TESTS = ["CBC", "Blood Sugar", "HbA1c", "Lipid Profile", "Thyroid Profile", "Liver Function Test", "Kidney Function Test"];
export const LABEL: Record<Status, string> = { pending: "Pending", ready: "Ready", sent: "Sent" };

const p = (n: number, age: number, sex: string, test: string, date: string, status: Status): Patient => ({
  no: `MM-${1000 + n}`, name: `Demo Patient ${n}`, mobile: "", age, sex, test, date, status,
  file: status === "pending" ? undefined : `demo-report-${n}.pdf`,
});

export const DEMO: Patient[] = [
  p(1, 34, "F", "CBC", "2026-12-08", "ready"),
  p(2, 52, "M", "Lipid Profile", "2026-12-08", "pending"),
  p(3, 45, "F", "Thyroid Profile", "2026-12-07", "sent"),
  p(4, 61, "M", "HbA1c", "2026-12-07", "pending"),
  p(5, 29, "M", "Liver Function Test", "2026-12-06", "ready"),
];
