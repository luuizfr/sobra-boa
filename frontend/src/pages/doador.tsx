import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/shells";
import { Card, Btn, Badge, StatCard, Field, inputCls, SectionTitle } from "../components/ui";
import { api, type Doacao } from "../lib/api";

const categorias = ["Pães e massas", "Hortifrúti", "Refeição pronta", "Laticínios", "Mercearia"];
const rotuloStatus: Record<string, string> = {
  DISPONIVEL: "disponível", RESERVADA: "reservada", RETIRADA: "retirada", EXPIRADA: "expirada",
};

export function PainelDoador() {
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    api.get<Doacao[]>("/donations/mine").then(setDoacoes).finally(() => setCarregando(false));
  }, []);

  const kgDoados = doacoes.filter((d) => d.status === "RETIRADA").reduce((s, d) => s + (d.pesoKg ?? 0), 0);
  const disponiveis = doacoes.filter((d) => d.status === "DISPONIVEL").length;

  return (
    <AppShell perfil="DOADOR">
      <SectionTitle sub="Acompanhe suas doações publicadas e o impacto gerado.">Painel do doador</SectionTitle>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Doações publicadas" value={String(doacoes.length)} />
        <StatCard label="Kg já retirados" value={`${kgDoados} kg`} />
        <StatCard label="Disponíveis agora" value={String(disponiveis)} />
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
            {carregando && <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-400">Carregando…</td></tr>}
            {!carregando && doacoes.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-400">Nenhuma doação publicada ainda.</td></tr>
            )}
            {doacoes.map((d) => (
              <tr key={d.id} className="border-t border-marca-50">
                <td className="px-4 py-3 font-medium text-slate-700">{d.alimento}</td>
                <td className="px-4 py-3 text-slate-500">{d.categoria}</td>
                <td className="px-4 py-3 text-slate-500">{d.quantidade}</td>
                <td className="px-4 py-3 text-slate-500">{d.janelaInicio}–{d.janelaFim}</td>
                <td className="px-4 py-3"><Badge status={rotuloStatus[d.status]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}

export function PublicarDoacao() {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => {
    const d = new Date(Date.now() + 2 * 86400_000);
    const pad = (n: number) => String(n).padStart(2, "0");
    const limite = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return { alimento: "", categoria: "", quantidade: "", pesoKg: "", validade: "", conservacao: "Ambiente", bairro: "", janelaInicio: "18:00", janelaFim: "20:00", expiraEm: limite };
  });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      await api.post("/donations", {
        ...form,
        pesoKg: form.pesoKg ? Number(form.pesoKg) : undefined,
        expiraEm: form.expiraEm ? new Date(form.expiraEm).toISOString() : undefined,
      });
      navigate("/doador");
    } catch (err) {
      setErro((err as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <AppShell perfil="DOADOR">
      <SectionTitle sub="Registre o excedente do dia. Leva menos de um minuto.">Publicar doação</SectionTitle>
      <Card>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <div className="sm:col-span-2"><Field label="Alimento"><input className={inputCls} value={form.alimento} onChange={set("alimento")} required placeholder="Ex.: Pães do dia" /></Field></div>
          <Field label="Categoria">
            <select className={inputCls} value={form.categoria} onChange={set("categoria")} required>
              <option value="" disabled>Selecione…</option>
              {categorias.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Quantidade (texto)"><input className={inputCls} value={form.quantidade} onChange={set("quantidade")} required placeholder="Ex.: ~8 kg / 15 porções" /></Field>
          <Field label="Peso estimado (kg)"><input className={inputCls} type="number" min="0" step="0.5" value={form.pesoKg} onChange={set("pesoKg")} placeholder="Ex.: 8" /></Field>
          <Field label="Validade"><input className={inputCls} value={form.validade} onChange={set("validade")} required placeholder="Ex.: hoje / 2 dias" /></Field>
          <Field label="Conservação">
            <select className={inputCls} value={form.conservacao} onChange={set("conservacao")}>
              <option>Ambiente</option><option>Refrigerado</option><option>Congelado</option>
            </select>
          </Field>
          <Field label="Bairro"><input className={inputCls} value={form.bairro} onChange={set("bairro")} required placeholder="Ex.: Cambuí" /></Field>
          <Field label="Retirada (início)"><input className={inputCls} type="time" value={form.janelaInicio} onChange={set("janelaInicio")} /></Field>
          <Field label="Retirada (fim)"><input className={inputCls} type="time" value={form.janelaFim} onChange={set("janelaFim")} /></Field>
          <div className="sm:col-span-2"><Field label="Limite para retirada (após isso o lote expira)"><input className={inputCls} type="datetime-local" value={form.expiraEm} onChange={set("expiraEm")} /></Field></div>
          {erro && <p className="sm:col-span-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{erro}</p>}
          <div className="sm:col-span-2 flex gap-3">
            <button type="submit" disabled={enviando} className="rounded-xl bg-marca-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-60">
              {enviando ? "Publicando…" : "Publicar doação"}
            </button>
            <Btn to="/doador" variant="ghost">Cancelar</Btn>
          </div>
        </form>
      </Card>
    </AppShell>
  );
}

export function ConfirmarRetirada() {
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [msg, setMsg] = useState("");

  function carregar() {
    api.get<Doacao[]>("/donations/mine").then(setDoacoes).finally(() => setCarregando(false));
  }
  useEffect(carregar, []);

  async function confirmar(id: string) {
    setMsg("");
    try {
      await api.patch(`/donations/${id}/confirmar`);
      setMsg("Retirada confirmada com sucesso.");
      carregar();
    } catch (err) {
      setMsg((err as Error).message);
    }
  }

  const reservadas = doacoes.filter((d) => d.status === "RESERVADA");

  return (
    <AppShell perfil="DOADOR">
      <SectionTitle sub="Confirme a entrega no momento em que a entidade retira o lote.">Confirmar retirada</SectionTitle>
      {msg && <p className="mb-3 rounded-lg bg-marca-50 px-3 py-2 text-sm font-medium text-marca-700">{msg}</p>}
      {carregando && <Card>Carregando…</Card>}
      {!carregando && reservadas.length === 0 && <Card>Nenhum lote reservado aguardando retirada.</Card>}
      <div className="grid gap-3">
        {reservadas.map((d) => (
          <Card key={d.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{d.alimento}</span>
                <Badge status="reservada" />
              </div>
              <p className="text-sm text-slate-500">
                Reservado por <strong>{d.reservation?.entity?.razaoSocial ?? "entidade"}</strong> · {d.quantidade} · retirada {d.janelaInicio}–{d.janelaFim}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => confirmar(d.id)} className="rounded-xl bg-marca-600 px-4 py-2 text-sm font-semibold text-white hover:bg-marca-700">
                Confirmar retirada
              </button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
