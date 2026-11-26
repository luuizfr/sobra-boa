import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { PublicShell } from "../components/shells";
import { Card, Btn, Field, inputCls } from "../components/ui";
import { Logo } from "../components/Logo";
import { useAuth } from "../lib/auth";
import { homeDoUsuario } from "../components/ProtectedRoute";
import { api, type Estatisticas } from "../lib/api";

// ----- Máscaras de CNPJ e telefone (apenas dígitos) -----
const soDigitos = (v: string) => v.replace(/\D/g, "");
function mascaraCnpj(v: string) {
  const d = soDigitos(v).slice(0, 14);
  let r = d;
  if (d.length > 2) r = d.slice(0, 2) + "." + d.slice(2);
  if (d.length > 5) r = d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5);
  if (d.length > 8) r = d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8);
  if (d.length > 12) r = d.slice(0, 2) + "." + d.slice(2, 5) + "." + d.slice(5, 8) + "/" + d.slice(8, 12) + "-" + d.slice(12);
  return r;
}
function mascaraTelefone(v: string) {
  const d = soDigitos(v).slice(0, 11);
  if (!d) return "";
  const ddd = d.slice(0, 2);
  const num = d.slice(2);
  if (d.length <= 2) return `(${d}`;
  if (num.length <= 4) return `(${ddd}) ${num}`;
  const corte = num.length >= 9 ? 5 : 4;
  return `(${ddd}) ${num.slice(0, corte)}-${num.slice(corte)}`;
}

export function Landing() {
  const [stats, setStats] = useState<Estatisticas | null>(null);
  useEffect(() => {
    api.get<Estatisticas>("/stats").then(setStats).catch(() => setStats(null));
  }, []);

  return (
    <PublicShell>
      <section className="bg-gradient-to-b from-marca-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-marca-100 px-3 py-1 text-xs font-semibold text-marca-700">
              Comida boa não vira lixo
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Conectamos quem tem <span className="text-marca-600">sobra de alimento</span> a quem{" "}
              <span className="text-acolhe-500">precisa</span>.
            </h1>
            <p className="mt-4 max-w-md text-slate-600">
              O Sobra Boa liga estabelecimentos com excedentes de alimentos a entidades sociais da
              mesma cidade — com registro do início ao fim de cada doação.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn to="/cadastro?perfil=doador" variant="primary">Sou estabelecimento</Btn>
              <Btn to="/cadastro?perfil=entidade" variant="amber">Sou entidade</Btn>
            </div>
          </div>

          {/* Contador de impacto — dados REAIS vindos da API (/stats) */}
          <div className="rounded-2xl bg-marca-600 p-6 text-white shadow-sm">
            <p className="text-sm text-marca-100">Já resgatamos</p>
            <p className="text-6xl font-extrabold">{stats ? stats.kgResgatados.toLocaleString("pt-BR") : "—"} kg</p>
            <p className="text-marca-100">de alimento que iria para o lixo</p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{stats?.doacoes ?? "—"}</div>
                <div className="text-xs text-marca-100">doações</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{stats?.entidades ?? "—"}</div>
                <div className="text-xs text-marca-100">entidades</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{stats?.estabelecimentos ?? "—"}</div>
                <div className="text-xs text-marca-100">doadores</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-2xl font-bold text-slate-800">Como funciona</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["1. Publicar", "O estabelecimento registra o que sobrou: alimento, quantidade, validade e janela de retirada."],
            ["2. Reservar", "A entidade (já aprovada) encontra a doação por bairro e categoria e reserva o lote."],
            ["3. Retirar", "A retirada é confirmada e tudo fica registrado — quilos resgatados viram impacto medido."],
          ].map(([t, d]) => (
            <Card key={t}>
              <h3 className="text-lg font-bold text-marca-700">{t}</h3>
              <p className="mt-2 text-sm text-slate-600">{d}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-marca-100 bg-marca-50 p-5 text-center text-sm text-slate-600">
          Amparado pela <strong>Lei nº 14.016/2020</strong>, que autoriza a doação de alimentos
          não comercializados e ainda próprios para consumo.
        </div>
      </section>
    </PublicShell>
  );
}

export function Login() {
  const { entrar } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      const u = await entrar(email, senha);
      navigate(homeDoUsuario(u));
    } catch (err) {
      setErro((err as Error).message || "Não foi possível entrar.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <PublicShell>
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
        <Card className="w-full">
          <div className="mb-5 text-center">
            <Logo size={40} />
            <h1 className="mt-3 text-xl font-bold text-slate-800">Entrar</h1>
            <p className="text-sm text-slate-500">Acesse sua conta Sobra Boa</p>
          </div>
          <form className="space-y-4" onSubmit={onSubmit}>
            <Field label="E-mail">
              <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com" required />
            </Field>
            <Field label="Senha">
              <input className={inputCls} type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="••••••••" required />
            </Field>
            {erro && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{erro}</p>}
            <button type="submit" disabled={enviando} className="w-full rounded-xl bg-marca-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-60">
              {enviando ? "Entrando…" : "Entrar"}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-slate-400">
            Teste: contato@paonosso.com · contato@maosdadas.org · admin@sobraboa.org (senha: senha123)
          </p>
          <p className="mt-2 text-center text-sm text-slate-500">
            Não tem conta? <Link to="/cadastro" className="font-semibold text-marca-700">Cadastre-se</Link>
          </p>
        </Card>
      </div>
    </PublicShell>
  );
}

export function Cadastro() {
  const { cadastrar } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [perfil, setPerfil] = useState<"DOADOR" | "ENTIDADE">(params.get("perfil") === "entidade" ? "ENTIDADE" : "DOADOR");
  const [form, setForm] = useState({
    nome: "", razaoSocial: "", cnpj: "", responsavel: "", telefone: "", email: "", senha: "", endereco: "", bairro: "",
  });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");
    if (soDigitos(form.cnpj).length !== 14) {
      setErro("CNPJ incompleto: informe os 14 dígitos.");
      return;
    }
    setEnviando(true);
    try {
      const u = await cadastrar({ ...form, perfil });
      navigate(homeDoUsuario(u));
    } catch (err) {
      setErro((err as Error).message || "Não foi possível cadastrar.");
    } finally {
      setEnviando(false);
    }
  }

  const opcao = (valor: "DOADOR" | "ENTIDADE", titulo: string, desc: string) => (
    <label className={`cursor-pointer rounded-2xl border-2 p-4 ${perfil === valor ? "border-marca-500 bg-marca-50" : "border-slate-200 hover:border-acolhe-400"}`}>
      <div className="flex items-center justify-between">
        <span className={`font-semibold ${perfil === valor ? "text-marca-700" : "text-slate-700"}`}>{titulo}</span>
        <input type="radio" name="perfil" checked={perfil === valor} onChange={() => setPerfil(valor)} className="accent-marca-600" />
      </div>
      <p className="mt-1 text-xs text-slate-500">{desc}</p>
    </label>
  );

  return (
    <PublicShell>
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Card>
          <h1 className="text-xl font-bold text-slate-800">Criar conta</h1>
          <p className="text-sm text-slate-500">Escolha o perfil e preencha os dados</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {opcao("DOADOR", "Estabelecimento", "Padaria, mercado, restaurante que quer doar excedentes.")}
            {opcao("ENTIDADE", "Entidade social", "ONG, banco de alimentos, cozinha comunitária que recebe.")}
          </div>

          <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
            <Field label="Nome de exibição"><input className={inputCls} value={form.nome} onChange={set("nome")} required placeholder="Nome curto" /></Field>
            <Field label="Razão social / Nome"><input className={inputCls} value={form.razaoSocial} onChange={set("razaoSocial")} required placeholder="Nome completo" /></Field>
            <Field label="CNPJ"><input className={inputCls} value={form.cnpj} onChange={(e) => setForm({ ...form, cnpj: mascaraCnpj(e.target.value) })} inputMode="numeric" maxLength={18} required placeholder="00.000.000/0000-00" /></Field>
            <Field label="Responsável"><input className={inputCls} value={form.responsavel} onChange={set("responsavel")} required placeholder="Nome do responsável" /></Field>
            <Field label="Telefone"><input className={inputCls} value={form.telefone} onChange={(e) => setForm({ ...form, telefone: mascaraTelefone(e.target.value) })} inputMode="tel" maxLength={15} placeholder="(19) 90000-0000" /></Field>
            <Field label="Bairro"><input className={inputCls} value={form.bairro} onChange={set("bairro")} required placeholder="Ex.: Cambuí" /></Field>
            <div className="sm:col-span-2"><Field label="Endereço"><input className={inputCls} value={form.endereco} onChange={set("endereco")} required placeholder="Rua, número, cidade" /></Field></div>
            <Field label="E-mail"><input className={inputCls} type="email" value={form.email} onChange={set("email")} required placeholder="contato@exemplo.com" /></Field>
            <Field label="Senha"><input className={inputCls} type="password" value={form.senha} onChange={set("senha")} required minLength={6} placeholder="mín. 6 caracteres" /></Field>

            {perfil === "ENTIDADE" && (
              <div className="sm:col-span-2 rounded-xl bg-acolhe-400/10 p-3 text-xs text-acolhe-600">
                Entidades passam por aprovação do administrador antes de reservar doações.
              </div>
            )}
            {erro && <p className="sm:col-span-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{erro}</p>}
            <div className="sm:col-span-2">
              <button type="submit" disabled={enviando} className="w-full rounded-xl bg-marca-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-60">
                {enviando ? "Criando…" : "Criar conta"}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </PublicShell>
  );
}

export function AguardandoAprovacao() {
  return (
    <PublicShell>
      <div className="mx-auto grid min-h-[70vh] max-w-lg place-items-center px-4 py-10">
        <Card className="text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-acolhe-400/20 text-3xl">⏳</div>
          <h1 className="mt-4 text-xl font-bold text-slate-800">Cadastro em análise</h1>
          <p className="mt-2 text-sm text-slate-600">
            Sua entidade foi cadastrada e está <strong>aguardando aprovação</strong> do administrador.
            Assim que for aprovada, você poderá ver e reservar as doações disponíveis.
          </p>
          <div className="mt-5"><Btn to="/" variant="soft">Voltar ao início</Btn></div>
        </Card>
      </div>
    </PublicShell>
  );
}
