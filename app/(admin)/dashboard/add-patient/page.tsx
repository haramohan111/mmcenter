"use client";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Store";
import { TESTS } from "@/lib/demo";

export default function AddPatient() {
  const { addPatient } = useStore();
  const router = useRouter();

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    addPatient({ name: get("name"), mobile: get("mobile"), age: Number(get("age")), sex: get("sex"), test: get("test"), doctor: get("doctor"), address: get("address"), date: new Date().toLocaleDateString("en-CA") });
    router.push("/dashboard/patients");
  }

  return (
    <form className="panel" onSubmit={save}>
      <div className="two">
        <label>Patient name<input name="name" required placeholder="Full name" /></label>
        <label>Mobile number<input name="mobile" type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile" /></label>
        <label>Age<input name="age" type="number" min={0} max={120} required /></label>
        <label>Sex<select name="sex"><option value="F">Female</option><option value="M">Male</option><option value="O">Other</option></select></label>
        <label>Test<select name="test">{TESTS.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Referred by<input name="doctor" placeholder="Doctor name (optional)" /></label>
      </div>
      <label>Address<textarea name="address" rows={3} /></label>
      <button className="btn">Save Patient</button>
    </form>
  );
}
