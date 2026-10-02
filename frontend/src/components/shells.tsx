import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "./Logo";

/** Layout das páginas públicas (landing, login, cadastro, aguardando). */
export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-marca-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/"><Logo /></Link>
          <nav className="flex items-center gap-2 text-sm font-semibold text-marca-700">
            <Link to="/login" className="rounded-xl px-3 py-2 hover:bg-marca-50">Entrar</Link>
            <Link to="/cadastro" className="rounded-xl bg-marca-600 px-3 py-2 text-white hover:bg-marca-700">Criar conta</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-marca-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-400">
          Sobra Boa · Protótipo — PI Programação Web · Grupo Prato Cheio · PUC-Campinas
        </div>
      </footer>
    </div>
  );
}

type NavItem = { to: string; label: string };

const navPorPerfil: Record<string, NavItem[]> = {
  doador: [
    { to: "/doador", label: "Painel" },
    { to: "/doador/publicar", label: "Publicar doação" },
    { to: "/doador/confirmar", label: "Confirmar retirada" },
    { to: "/impacto", label: "Histórico e impacto" },
  ],
  entidade: [
    { to: "/entidade/doacoes", label: "Doações disponíveis" },
    { to: "/entidade/reservas", label: "Minhas reservas" },
    { to: "/impacto", label: "Histórico e impacto" },
  ],
  admin: [
    { to: "/admin/entidades", label: "Aprovar entidades" },
    { to: "/impacto", label: "Painel de impacto" },
  ],
};

const perfilLabel: Record<string, string> = {
  doador: "Padaria Pão Nosso · doador",
  entidade: "Casa Mãos Dadas · entidade",
  admin: "Administração",
};

/** Layout das páginas internas (autenticadas), com navegação por perfil. */
export function AppShell({
  perfil,
  children,
}: {
  perfil: "doador" | "entidade" | "admin";
  children: ReactNode;
}) {
  const loc = useLocation();
  const items = navPorPerfil[perfil];
  return (
    <div className="min-h-screen md:flex">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-64 shrink-0 border-r border-marca-100 bg-white md:block">
        <div className="px-5 py-4"><Link to="/"><Logo /></Link></div>
        <nav className="flex flex-col gap-1 px-3">
          {items.map((it) => {
            const active = loc.pathname === it.to;
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                  active ? "bg-marca-600 text-white" : "text-slate-600 hover:bg-marca-50"
                }`}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1">
        {/* Topbar */}
        <header className="flex items-center justify-between border-b border-marca-100 bg-white px-4 py-3">
          <div className="md:hidden"><Logo size={30} /></div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:inline">{perfilLabel[perfil]}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-marca-100 font-bold text-marca-700">
              {perfil[0].toUpperCase()}
            </span>
          </div>
        </header>

        {/* Nav mobile (pills) */}
        <nav className="flex gap-2 overflow-x-auto border-b border-marca-100 bg-white px-4 py-2 md:hidden">
          {items.map((it) => (
            <Link key={it.to} to={it.to} className="whitespace-nowrap rounded-full bg-marca-50 px-3 py-1.5 text-xs font-semibold text-marca-700">
              {it.label}
            </Link>
          ))}
        </nav>

        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </div>
    </div>
  );
}
