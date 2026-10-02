import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-marca-100 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function Btn({
  children,
  to,
  variant = "primary",
  className = "",
  type = "button",
}: {
  children: ReactNode;
  to?: string;
  variant?: "primary" | "soft" | "ghost" | "amber";
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-marca-300";
  const styles = {
    primary: "bg-marca-600 text-white hover:bg-marca-700",
    soft: "bg-marca-100 text-marca-800 hover:bg-marca-200",
    ghost: "text-marca-700 hover:bg-marca-50",
    amber: "bg-acolhe-500 text-white hover:bg-acolhe-600",
  }[variant];
  const cls = `${base} ${styles} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <button type={type} className={cls}>{children}</button>;
}

export function Badge({ status }: { status: string }) {
  const map: Record<string, string> = {
    disponível: "bg-marca-100 text-marca-800",
    reservada: "bg-acolhe-400/20 text-acolhe-600",
    retirada: "bg-slate-200 text-slate-700",
    expirada: "bg-red-100 text-red-700",
    "aguardando aprovação": "bg-acolhe-400/20 text-acolhe-600",
    aprovada: "bg-marca-100 text-marca-800",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${map[status] ?? "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card className="flex flex-col gap-1">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-3xl font-extrabold text-marca-700">{value}</span>
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </Card>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-marca-500 focus:ring-2 focus:ring-marca-200";

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-bold text-slate-800">{children}</h1>
      {sub && <p className="text-sm text-slate-500">{sub}</p>}
    </div>
  );
}
