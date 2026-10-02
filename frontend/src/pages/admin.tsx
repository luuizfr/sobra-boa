import { AppShell } from "../components/shells";
import { Card, Btn, Badge, StatCard, SectionTitle } from "../components/ui";
import { entidadesPendentes } from "../data/mock";

export function AdminAprovarEntidades() {
  const pendentes = entidadesPendentes.filter((e) => e.status === "aguardando aprovação");
  return (
    <AppShell perfil="admin">
      <SectionTitle sub="Valide o cadastro das entidades antes de elas poderem reservar doações.">
        Aprovar entidades
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Aguardando" value={String(pendentes.length)} />
        <StatCard label="Aprovadas" value="12" hint="dados fictícios" />
        <StatCard label="Doadores" value="23" hint="dados fictícios" />
      </div>

      <h2 className="mt-6 mb-3 text-lg font-bold text-slate-800">Entidades aguardando aprovação</h2>
      <div className="grid gap-3">
        {entidadesPendentes.map((e) => (
          <Card key={e.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{e.nome}</span>
                <Badge status={e.status} />
              </div>
              <p className="text-sm text-slate-500">
                CNPJ {e.cnpj} · Responsável: {e.responsavel} · {e.bairro}
              </p>
            </div>
            {e.status === "aguardando aprovação" ? (
              <div className="flex gap-2">
                <Btn to="/admin/entidades" variant="primary">Aprovar</Btn>
                <Btn to="/admin/entidades" variant="ghost">Recusar</Btn>
              </div>
            ) : (
              <span className="text-sm text-marca-700">✓ Aprovada</span>
            )}
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
