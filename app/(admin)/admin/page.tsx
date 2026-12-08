"use client";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function AdminLogin() {
  const router = useRouter();
  return (
    <div className="login">
      <ThemeToggle />
      {/* No authentication yet: design preview only */}
      <form onSubmit={(e) => { e.preventDefault(); router.push("/dashboard"); }}>
        <div className="logo"><b>MM</b> Diagnostic Center</div>
        <h1>Admin Login</h1>
        <label>Username<input type="text" placeholder="Enter username" autoComplete="off" /></label>
        <label>Password<input type="password" placeholder="Enter password" autoComplete="off" /></label>
        <button className="btn">Login</button>
        <p className="demo">Design preview: no password check yet</p>
      </form>
    </div>
  );
}
