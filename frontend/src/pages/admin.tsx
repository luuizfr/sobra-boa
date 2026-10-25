import { useEffect, useState } from "react";
import { AppShell } from "../components/shells";
import { Card, Badge, StatCard, SectionTitle } from "../components/ui";
import { api, type EntidadeAdmin } from "../lib/api";

const rotuloAprov: Record<string, string> = {
  PENDENTE: "aguardando aprovação", APROVADA: "aprovada", RECUSADA: "expirada",
};

export function AdminAprovarEntidades() {
  const [entidades, setEntidades] = useState<EntidadeAdmin[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [msg, setMsg] = useState("");

  function carregar() {
    api.get<EntidadeAdmin[]>("/entities").then(setEntidades).finally(() => setCarregando(false));
  }
  useEffect(carregar, []);

  async function agir(id: string, acao: "aprovar" | "recusar") {
    setMsg("");
    try {
      await api.patch(`/entities/${id}/${acao}`);
      setMsg(acao === "aprovar" ? "Entidade aprovada." : "Entidade recusada.");
      carregar();
    } catch (err) {
      setMsg((err as Error).message);
    }
  }

  const pendentes = entidades.filter((e) => e.statusAprov === "PENDENTE");
  const aprovadas = entidades.filter((e) => e.statusAprov === "APROVADA");

  return (
    <AppShell perfil="ADMIN">
      <SectionTitle sub="Valide o cadastro das entidades antes de elas poderem reservar doações.">
        Aprovar entidades
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Aguardando" value={String(pendentes.length)} />
        <StatCard label="Aprovadas" value={String(aprovadas.length)} />
        <StatCard label="Total" value={String(entidades.length)} />
      </div>

      {msg && <p className="mt-4 rounded-lg bg-marca-50 px-3 py-2 text-sm font-medium text-marca-700">{msg}</p>}

      <h2 className="mt-6 mb-3 text-lg font-bold text-slate-800">Entidades cadastradas</h2>
      {carregando && <Card>Carregando…</Card>}
      <div className="grid gap-3">
        {entidades.map((e) => (
          <Card key={e.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{e.razaoSocial}</span>
                <Badge status={rotuloAprov[e.statusAprov]} />
              </div>
              <p className="text-sm text-slate-500">
                CNPJ {e.cnpj} · Responsável: {e.responsavel} · {e.bairro}
              </p>
            </div>
            {e.statusAprov === "PENDENTE" ? (
              <div className="flex gap-2">
                <button onClick={() => agir(e.id, "aprovar")} className="rounded-xl bg-marca-600 px-4 py-2 text-sm font-semibold text-white hover:bg-marca-700">Aprovar</button>
                <button onClick={() => agir(e.id, "recusar")} className="rounded-xl px-4 py-2 text-sm font-semibold text-marca-700 hover:bg-marca-50">Recusar</button>
              </div>
            ) : (
              <span className="text-sm text-slate-400">{e.statusAprov === "APROVADA" ? "✓ Aprovada" : "Recusada"}</span>
            )}
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
