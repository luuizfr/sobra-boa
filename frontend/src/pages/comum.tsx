import { useEffect, useState } from "react";
import { AppShell } from "../components/shells";
import { Card, StatCard, Badge, SectionTitle } from "../components/ui";
import { useAuth } from "../lib/auth";
import { api, type Doacao, type Estatisticas } from "../lib/api";

const rotuloStatus: Record<string, string> = {
  DISPONIVEL: "disponível", RESERVADA: "reservada", RETIRADA: "retirada", EXPIRADA: "expirada",
};

export function HistoricoImpacto() {
  const { usuario } = useAuth();
  const [stats, setStats] = useState<Estatisticas | null>(null);
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);

  useEffect(() => {
    api.get<Estatisticas>("/stats").then(setStats).catch(() => {});
    api.get<Doacao[]>("/donations").then(setDoacoes).catch(() => {});
  }, []);

  const perfil = (usuario?.perfil ?? "DOADOR") as "DOADOR" | "ENTIDADE" | "ADMIN";

  return (
    <AppShell perfil={perfil}>
      <SectionTitle sub="Indicadores reais do banco de dados e as doações mais recentes.">
        Histórico e painel de impacto
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Kg resgatados" value={`${stats?.kgResgatados ?? "—"} kg`} hint="total retirado" />
        <StatCard label="Doações" value={String(stats?.doacoes ?? "—")} hint="publicadas" />
        <StatCard label="Retiradas" value={String(stats?.retiradas ?? "—")} hint="concluídas" />
        <StatCard label="Entidades" value={String(stats?.entidades ?? "—")} hint="aprovadas" />
      </div>

      <h2 className="mt-6 mb-3 text-lg font-bold text-slate-800">Doações disponíveis agora</h2>
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-marca-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Alimento</th>
              <th className="px-4 py-3 font-semibold">Estabelecimento</th>
              <th className="px-4 py-3 font-semibold">Bairro</th>
              <th className="px-4 py-3 font-semibold">Qtd.</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {doacoes.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-400">Sem doações disponíveis.</td></tr>}
            {doacoes.map((d) => (
              <tr key={d.id} className="border-t border-marca-50">
                <td className="px-4 py-3 font-medium text-slate-700">{d.alimento}</td>
                <td className="px-4 py-3 text-slate-500">{d.establishment?.razaoSocial}</td>
                <td className="px-4 py-3 text-slate-500">{d.bairro}</td>
                <td className="px-4 py-3 text-slate-500">{d.quantidade}</td>
                <td className="px-4 py-3"><Badge status={rotuloStatus[d.status]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
