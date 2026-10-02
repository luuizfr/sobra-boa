import { useParams } from "react-router-dom";
import { AppShell } from "../components/shells";
import { Card, Btn, Badge, Field, inputCls, SectionTitle } from "../components/ui";
import { doacoes, categorias, bairros, minhasReservas } from "../data/mock";

export function DoacoesDisponiveis() {
  const disp = doacoes.filter((d) => d.status === "disponível");
  return (
    <AppShell perfil="entidade">
      <SectionTitle sub="Encontre lotes perto de você e reserve o que a entidade consegue buscar.">
        Doações disponíveis
      </SectionTitle>

      {/* Filtros */}
      <Card className="mb-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Bairro">
            <select className={inputCls} defaultValue="">
              <option value="">Todos os bairros</option>
              {bairros.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field label="Categoria">
            <select className={inputCls} defaultValue="">
              <option value="">Todas as categorias</option>
              {categorias.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Buscar"><input className={inputCls} placeholder="Ex.: pães, frutas…" /></Field>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {disp.map((d) => (
          <Card key={d.id} className="flex flex-col">
            <div className="flex items-start justify-between">
              <h3 className="font-bold text-slate-800">{d.alimento}</h3>
              <Badge status={d.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{d.doador} · {d.bairro}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">{d.categoria}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">{d.quantidade}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">Validade: {d.validade}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">Retirada {d.janela}</span>
            </div>
            <div className="mt-4"><Btn to={`/entidade/doacoes/${d.id}`} variant="primary" className="w-full">Ver e reservar</Btn></div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

export function DetalheLote() {
  const { id } = useParams();
  const d = doacoes.find((x) => String(x.id) === id) ?? doacoes[0];
  return (
    <AppShell perfil="entidade">
      <SectionTitle sub="Confira os detalhes e confirme a reserva do lote.">
        Detalhe do lote #{d.id}
      </SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="flex items-start justify-between">
            <h2 className="text-xl font-bold text-slate-800">{d.alimento}</h2>
            <Badge status={d.status} />
          </div>
          <p className="mt-1 text-slate-500">{d.doador} · {d.bairro}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-slate-400">Categoria</dt><dd className="font-medium text-slate-700">{d.categoria}</dd></div>
            <div><dt className="text-slate-400">Quantidade</dt><dd className="font-medium text-slate-700">{d.quantidade}</dd></div>
            <div><dt className="text-slate-400">Validade</dt><dd className="font-medium text-slate-700">{d.validade}</dd></div>
            <div><dt className="text-slate-400">Conservação</dt><dd className="font-medium text-slate-700">{d.conservacao}</dd></div>
            <div><dt className="text-slate-400">Janela de retirada</dt><dd className="font-medium text-slate-700">{d.janela}</dd></div>
            <div><dt className="text-slate-400">Endereço</dt><dd className="font-medium text-slate-700">Rua das Flores, 120 · {d.bairro}</dd></div>
          </dl>
        </Card>
        <Card className="h-fit">
          <h3 className="font-bold text-slate-800">Reservar este lote</h3>
          <p className="mt-1 text-sm text-slate-500">
            Ao reservar, o doador é avisado por e-mail e o lote deixa de aparecer para as outras entidades.
          </p>
          <div className="mt-4 space-y-2">
            <Btn to="/entidade/reservas" variant="primary" className="w-full">Confirmar reserva</Btn>
            <Btn to="/entidade/doacoes" variant="ghost" className="w-full">Voltar</Btn>
          </div>
          <p className="mt-3 rounded-xl bg-acolhe-400/10 p-3 text-xs text-acolhe-600">
            Combine a retirada dentro da janela informada para o alimento não se perder.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

export function MinhasReservas() {
  return (
    <AppShell perfil="entidade">
      <SectionTitle sub="Lotes que sua entidade reservou e o histórico de retiradas.">
        Minhas reservas
      </SectionTitle>
      <div className="grid gap-3">
        {minhasReservas.map((r) => (
          <Card key={r.id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{r.alimento}</span>
                <Badge status={r.status} />
              </div>
              <p className="text-sm text-slate-500">{r.doador} · {r.bairro} · retirada {r.janela}</p>
            </div>
            {r.status === "reservada" ? (
              <div className="flex gap-2">
                <Btn to="/entidade/reservas" variant="soft">Ver rota</Btn>
                <Btn to="/entidade/doacoes" variant="ghost">Cancelar</Btn>
              </div>
            ) : (
              <span className="text-sm text-slate-400">Concluída</span>
            )}
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
