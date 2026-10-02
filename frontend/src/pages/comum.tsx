import { AppShell } from "../components/shells";
import { Card, StatCard, Badge, SectionTitle } from "../components/ui";
import { impacto } from "../data/mock";

const porMes = [
  { mes: "Mai", kg: 140 },
  { mes: "Jun", kg: 190 },
  { mes: "Jul", kg: 210 },
  { mes: "Ago", kg: 248 },
  { mes: "Set", kg: 268 },
  { mes: "Out", kg: 192 },
];
const maxKg = Math.max(...porMes.map((m) => m.kg));

const historico = [
  { data: "28/09", alimento: "Pães do dia", qtd: "8 kg", parceiro: "Casa Mãos Dadas", status: "retirada" },
  { data: "27/09", alimento: "Hortifrúti variado", qtd: "12 kg", parceiro: "Banco Semear", status: "retirada" },
  { data: "27/09", alimento: "Marmitas", qtd: "15 porções", parceiro: "Cozinha Partilha", status: "retirada" },
  { data: "26/09", alimento: "Bolos e tortas", qtd: "5 kg", parceiro: "Casa Mãos Dadas", status: "expirada" },
];

export function HistoricoImpacto() {
  return (
    <AppShell perfil="doador">
      <SectionTitle sub="Acompanhe os quilos resgatados e o histórico de doações por período.">
        Histórico e painel de impacto
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Kg resgatados" value={`${impacto.kgResgatados.toLocaleString("pt-BR")} kg`} hint="acumulado*" />
        <StatCard label="Doações" value={String(impacto.doacoes)} hint="concluídas*" />
        <StatCard label="Entidades" value={String(impacto.entidades)} hint="ativas*" />
        <StatCard label="Doadores" value={String(impacto.estabelecimentos)} hint="ativos*" />
      </div>

      <Card className="mt-4">
        <h2 className="mb-4 text-lg font-bold text-slate-800">Kg resgatados por mês <span className="text-xs font-normal text-slate-400">(dados fictícios)</span></h2>
        <div className="flex items-end gap-4 px-2" style={{ height: 180 }}>
          {porMes.map((m) => (
            <div key={m.mes} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-lg bg-marca-500"
                style={{ height: `${(m.kg / maxKg) * 140}px` }}
                title={`${m.kg} kg`}
              />
              <span className="text-xs font-medium text-slate-500">{m.mes}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-4 overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-marca-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Data</th>
              <th className="px-4 py-3 font-semibold">Alimento</th>
              <th className="px-4 py-3 font-semibold">Quantidade</th>
              <th className="px-4 py-3 font-semibold">Parceiro</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {historico.map((h, i) => (
              <tr key={i} className="border-t border-marca-50">
                <td className="px-4 py-3 text-slate-500">{h.data}</td>
                <td className="px-4 py-3 font-medium text-slate-700">{h.alimento}</td>
                <td className="px-4 py-3 text-slate-500">{h.qtd}</td>
                <td className="px-4 py-3 text-slate-500">{h.parceiro}</td>
                <td className="px-4 py-3"><Badge status={h.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="mt-2 text-xs text-slate-400">*Valores ilustrativos do protótipo (seed fictício).</p>
    </AppShell>
  );
}
