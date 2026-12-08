import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function DashboardHeader() {
  return (
    <header className="topnav">
      <Link href="/dashboard" className="logo"><b>MM</b> <span>Admin</span></Link>
      <div className="head-tools">
        {/* plain link: the website uses a different root layout */}
        <a className="head-link" href="/" target="_blank" rel="noopener" title="View website">🌐 <span>View website</span></a>
        <ThemeToggle />
        <span className="user" title="Demo user">👤 <span>Admin</span></span>
        <Link className="head-link" href="/admin" title="Logout">🚪 <span>Logout</span></Link>
      </div>
    </header>
  );
}
