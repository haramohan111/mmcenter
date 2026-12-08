"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DashboardHeader from "@/components/DashboardHeader";

const NAV = [
  ["/dashboard", "📊", "Dashboard"],
  ["/dashboard/patients", "👥", "Patients"],
  ["/dashboard/add-patient", "➕", "Add Patient"],
  ["/dashboard/upload-report", "⬆️", "Upload Report"],
  ["/dashboard/reports", "📄", "Reports"],
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const title = NAV.find(([href]) => href === path)?.[2] ?? "Patient Details";
  return (
    <div className="app">
      <DashboardHeader />
      <aside>
        <nav>
          {NAV.map(([href, icon, name]) => (
            <Link key={href} href={href} className={path === href ? "on" : undefined} aria-current={path === href ? "page" : undefined}>
              <span>{icon}</span>{name}
            </Link>
          ))}
        </nav>
      </aside>
      <main>
        <div className="page-head"><h1>{title}</h1><span className="demo">Demo data: resets on refresh</span></div>
        {children}
      </main>
    </div>
  );
}
