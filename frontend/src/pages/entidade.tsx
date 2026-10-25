import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../components/shells";
import { Card, Btn, Badge, Field, inputCls, SectionTitle } from "../components/ui";
import { api, type Doacao, type Reserva } from "../lib/api";

const categorias = ["Pães e massas", "Hortifrúti", "Refeição pronta", "Laticínios", "Mercearia"];
const rotuloStatus: Record<string, string> = {
  DISPONIVEL: "disponível", RESERVADA: "reservada", RETIRADA: "retirada", EXPIRADA: "expirada",
};

export function DoacoesDisponiveis() {
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [bairro, setBairro] = useState("");
  const [categoria, setCategoria] = useState("");
  const [busca, setBusca] = useState("");

  function carregar() {
    setCarregando(true);
    const qs = new URLSearchParams();
    if (bairro) qs.set("bairro", bairro);
    if (categoria) qs.set("categoria", categoria);
    api.get<Doacao[]>("/donations" + (qs.toString() ? "?" + qs.toString() : ""))
      .then(setDoacoes)
      .finally(() => setCarregando(false));
  }
  useEffect(carregar, [bairro, categoria]);

  const bairros = Array.from(new Set(doacoes.map((d) => d.bairro)));
  const filtradas = doacoes.filter((d) => d.alimento.toLowerCase().includes(busca.toLowerCase()));

  return (
    <AppShell perfil="ENTIDADE">
      <SectionTitle sub="Encontre lotes perto de você e reserve o que a entidade consegue buscar.">Doações disponíveis</SectionTitle>

      <Card className="mb-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Bairro">
            <select className={inputCls} value={bairro} onChange={(e) => setBairro(e.target.value)}>
              <option value="">Todos os bairros</option>
              {bairros.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field label="Categoria">
            <select className={inputCls} value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="">Todas as categorias</option>
              {categorias.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Buscar"><input className={inputCls} value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Ex.: pães, frutas…" /></Field>
        </div>
      </Card>

      {carregando && <Card>Carregando…</Card>}
      {!carregando && filtradas.length === 0 && <Card>Nenhuma doação disponível no momento.</Card>}

      <div className="grid gap-3 sm:grid-cols-2">
        {filtradas.map((d) => (
          <Card key={d.id} className="flex flex-col">
            <div className="flex items-start justify-between">
              <h3 className="font-bold text-slate-800">{d.alimento}</h3>
              <Badge status={rotuloStatus[d.status]} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{d.establishment?.razaoSocial} · {d.bairro}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">{d.categoria}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">{d.quantidade}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">Validade: {d.validade}</span>
              <span className="rounded-full bg-marca-50 px-2 py-1 text-marca-700">Retirada {d.janelaInicio}–{d.janelaFim}</span>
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
  const navigate = useNavigate();
  const [doacao, setDoacao] = useState<Doacao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [reservando, setReservando] = useState(false);

  useEffect(() => {
    api.get<Doacao[]>("/donations").then((lista) => {
      setDoacao(lista.find((d) => d.id === id) ?? null);
    }).finally(() => setCarregando(false));
  }, [id]);

  async function reservar() {
    setErro("");
    setReservando(true);
    try {
      await api.post("/reservations", { donationId: id });
      navigate("/entidade/reservas");
    } catch (err) {
      setErro((err as Error).message);
      setReservando(false);
    }
  }

  if (carregando) return <AppShell perfil="ENTIDADE"><Card>Carregando…</Card></AppShell>;
  if (!doacao) return (
    <AppShell perfil="ENTIDADE">
      <Card>Este lote não está mais disponível. <Btn to="/entidade/doacoes" variant="ghost">Voltar</Btn></Card>
    </AppShell>
  );

  const d = doacao;
  return (
    <AppShell perfil="ENTIDADE">
      <SectionTitle sub="Confira os detalhes e confirme a reserva do lote.">Detalhe do lote</SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="flex items-start justify-between">
            <h2 className="text-xl font-bold text-slate-800">{d.alimento}</h2>
            <Badge status={rotuloStatus[d.status]} />
          </div>
          <p className="mt-1 text-slate-500">{d.establishment?.razaoSocial} · {d.bairro}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-slate-400">Categoria</dt><dd className="font-medium text-slate-700">{d.categoria}</dd></div>
            <div><dt className="text-slate-400">Quantidade</dt><dd className="font-medium text-slate-700">{d.quantidade}{d.pesoKg ? ` (${d.pesoKg} kg)` : ""}</dd></div>
            <div><dt className="text-slate-400">Validade</dt><dd className="font-medium text-slate-700">{d.validade}</dd></div>
            <div><dt className="text-slate-400">Conservação</dt><dd className="font-medium text-slate-700">{d.conservacao}</dd></div>
            <div><dt className="text-slate-400">Janela de retirada</dt><dd className="font-medium text-slate-700">{d.janelaInicio}–{d.janelaFim}</dd></div>
            <div><dt className="text-slate-400">Bairro</dt><dd className="font-medium text-slate-700">{d.bairro}</dd></div>
          </dl>
        </Card>
        <Card className="h-fit">
          <h3 className="font-bold text-slate-800">Reservar este lote</h3>
          <p className="mt-1 text-sm text-slate-500">
            Ao reservar, o lote deixa de aparecer para as outras entidades.
          </p>
          {erro && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{erro}</p>}
          <div className="mt-4 space-y-2">
            <button onClick={reservar} disabled={reservando} className="w-full rounded-xl bg-marca-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-60">
              {reservando ? "Reservando…" : "Confirmar reserva"}
            </button>
            <Btn to="/entidade/doacoes" variant="ghost" className="w-full">Voltar</Btn>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

export function MinhasReservas() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    api.get<Reserva[]>("/reservations/mine").then(setReservas).finally(() => setCarregando(false));
  }, []);

  return (
    <AppShell perfil="ENTIDADE">
      <SectionTitle sub="Lotes que sua entidade reservou e o histórico de retiradas.">Minhas reservas</SectionTitle>
      {carregando && <Card>Carregando…</Card>}
      {!carregando && reservas.length === 0 && <Card>Você ainda não reservou nenhum lote.</Card>}
      <div className="grid gap-3">
        {reservas.map((r) => (
          <Card key={r.id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">{r.donation.alimento}</span>
                <Badge status={rotuloStatus[r.status]} />
              </div>
              <p className="text-sm text-slate-500">
                {r.donation.establishment?.razaoSocial} · {r.donation.bairro} · retirada {r.donation.janelaInicio}–{r.donation.janelaFim}
              </p>
            </div>
            <span className="text-sm text-slate-400">{r.status === "RETIRADA" ? "Concluída" : "Reservada"}</span>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
