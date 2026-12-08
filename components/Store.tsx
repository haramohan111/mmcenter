"use client";
// Demo data kept in memory only. A page refresh resets it. Replace with API calls later.
import { createContext, useContext, useState } from "react";
import { DEMO, type Patient } from "@/lib/demo";

type Store = {
  patients: Patient[];
  addPatient: (p: Omit<Patient, "no" | "status">) => void;
  update: (no: string, change: Partial<Patient>) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState(DEMO);
  const addPatient: Store["addPatient"] = (p) =>
    setPatients((list) => [{ ...p, no: `MM-${1001 + list.length}`, status: "pending" }, ...list]);
  const update: Store["update"] = (no, change) =>
    setPatients((list) => list.map((x) => (x.no === no ? { ...x, ...change } : x)));
  return <Ctx.Provider value={{ patients, addPatient, update }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const store = useContext(Ctx);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
