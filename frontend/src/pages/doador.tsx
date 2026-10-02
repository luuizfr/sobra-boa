import { AppShell } from "../components/shells";
import { Card, Btn, Badge, StatCard, Field, inputCls, SectionTitle } from "../components/ui";
import { categorias, doacoes } from "../data/mock";

export function PainelDoador() {
  const meus = doacoes.filter((d) => d.doador === "Padaria Pão Nosso" || d.id <= 103);
  return (
    <AppShell perfil="doador">
      <SectionTitle sub="Acompanhe suas doações publicadas e o impacto gerado.">
        Painel do doador
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Doações no mês" value="9" hint="dados fictícios" />
        <StatCard label="Kg doados" value="142 kg" hint="dados fictícios" />
        <StatCard label="Lotes disponíveis" value="3" hint="agora" />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">Minhas publicações</h2>
        <Btn to="/doador/publicar" variant="primary">+ Publicar doação</Btn>
      </div>

      <Card className="mt-3 overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-marca-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Alimento</th>
              <th className="px-4 py-3 font-semibold">Categoria</th>
              <th className="px-4 py-3 font-semibold">Qtd.</th>
              <th className="px-4 py-3 font-semibold">Retirada</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {meus.map((d) => (
              <tr key={d.id} className="border-t border-marca-50">
                <td className="px-4 py-3 font-medium text-slate-700">{d.alimento}</td>
                <td className="px-4 py-3 text-slate-500">{d.categoria}</td>
                <td className="px-4 py-3 text-slate-500">{d.quantidade}</td>
                <td className="px-4 py-3 text-slate-500">{d.janela}</td>
                <td className="px-4 py-3"><Badge status={d.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}

export function PublicarDoacao() {
  return (
    <AppShell perfil="doador">
      <SectionTitle sub="Registre o excedente do dia. Leva menos de um minuto.">
        Publicar doação
      </SectionTitle>
      <Card>
        <form className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Alimento"><input className={inputCls} placeholder="Ex.: Pães do dia (francês e caseiro)" /></Field>
          </div>
          <Field label="Categoria">
            <select className={inputCls} defaultValue="">
              <option value="" disabled>Selecione…</option>
              {categorias.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Quantidade estimada"><input className={inputCls} placeholder="Ex.: ~8 kg / 15 porções" /></Field>
          <Field label="Validade"><input className={inputCls} placeholder="Ex.: hoje / 2 dias" /></Field>
          <Field label="Conservação">
            <select className={inputCls} defaultValue="Ambiente">
              <option>Ambiente</option><option>Refrigerado</option><option>Congelado</option>
            </select>
          </Field>
          <Field label="Janela de retirada (início)"><input className={inputCls} type="time" defaultValue="18:00" /></Field>
          <Field label="Janela de retirada (fim)"><input className={inputCls} type="time" defaultValue="20:00" /></Field>
          <div className="sm:col-span-2">
            <Field label="Observações (opcional)"><textarea className={inputCls} rows={3} placeholder="Instruções de retirada, ponto de referência…" /></Field>
          </div>
          <div className="sm:col-span-2 flex gap-3">
            <Btn to="/doador" variant="primary">Publicar doação</Btn>
            <Btn to="/doador" variant="ghost">Cancelar</Btn>
          </div>
        </form>
      </Card>
    </AppShell>
  );
}

export function ConfirmarRetirada() {
  const reservadas = doacoes.filter((d) => d.status === "reservada");
  return (
    <AppShell perfil="doador">
      <SectionTitle sub="Confirme a entrega no momento em que a entidade retira o lote.">
        Confirmar retirada
      </SectionTitle>
      {reservadas.length === 0 && (
        <Card>Nenhum lote reservado aguardando retirada.</Card>
      )}
      <div className="grid gap-3">
        {reservadas.map((d) => (
          <Card key={d.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{d.alimento}</span>
                <Badge status={d.status} />
              </div>
              <p className="text-sm text-slate-500">
                Reservado por <strong>Casa de Apoio Mãos Dadas</strong> · {d.quantidade} · retirada {d.janela}
              </p>
            </div>
            <div className="flex gap-2">
              <Btn to="/doador" variant="primary">Confirmar retirada</Btn>
              <Btn to="/doador" variant="ghost">Não retirado</Btn>
            </div>
          </Card>
        ))}
        {/* Exemplo com um lote reservado fixo para a tela nunca ficar vazia */}
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800">Iogurtes perto do vencimento</span>
              <Badge status="reservada" />
            </div>
            <p className="text-sm text-slate-500">
              Reservado por <strong>Banco de Alimentos Semear</strong> · ~6 kg · retirada 19h–21h
            </p>
          </div>
          <div className="flex gap-2">
            <Btn to="/doador" variant="primary">Confirmar retirada</Btn>
            <Btn to="/doador" variant="ghost">Não retirado</Btn>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
