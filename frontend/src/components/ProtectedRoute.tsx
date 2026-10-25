import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../lib/auth";
import type { Perfil, Usuario } from "../lib/api";

export function homeDoUsuario(u: Usuario): string {
  if (u.perfil === "DOADOR") return "/doador";
  if (u.perfil === "ADMIN") return "/admin/entidades";
  if (u.perfil === "ENTIDADE")
    return u.entity?.statusAprov === "APROVADA" ? "/entidade/doacoes" : "/entidade/aguardando";
  return "/";
}

export function ProtectedRoute({ perfis, children }: { perfis: Perfil[]; children: ReactNode }) {
  const { usuario, carregando } = useAuth();
  if (carregando) return <div className="p-10 text-center text-slate-400">Carregando…</div>;
  if (!usuario) return <Navigate to="/login" replace />;
  if (!perfis.includes(usuario.perfil)) return <Navigate to={homeDoUsuario(usuario)} replace />;
  return <>{children}</>;
}
