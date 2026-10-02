import { Link } from "react-router-dom";
import { PublicShell } from "../components/shells";
import { Card, Btn, Field, inputCls } from "../components/ui";
import { Logo } from "../components/Logo";
import { impacto } from "../data/mock";

export function Landing() {
  return (
    <PublicShell>
      {/* Hero */}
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

          {/* Contador de impacto (dados fictícios de demonstração) */}
          <div className="rounded-2xl bg-marca-600 p-6 text-white shadow-sm">
            <p className="text-sm text-marca-100">Já resgatamos</p>
            <p className="text-6xl font-extrabold">{impacto.kgResgatados.toLocaleString("pt-BR")} kg</p>
            <p className="text-marca-100">de alimento que iria para o lixo*</p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{impacto.doacoes}</div>
                <div className="text-xs text-marca-100">doações</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{impacto.entidades}</div>
                <div className="text-xs text-marca-100">entidades</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-2xl font-bold">{impacto.estabelecimentos}</div>
                <div className="text-xs text-marca-100">doadores</div>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-marca-100/80">*números ilustrativos do protótipo</p>
          </div>
        </div>
      </section>

      {/* Como funciona */}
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
  return (
    <PublicShell>
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
        <Card className="w-full">
          <div className="mb-5 text-center">
            <Logo size={40} />
            <h1 className="mt-3 text-xl font-bold text-slate-800">Entrar</h1>
            <p className="text-sm text-slate-500">Acesse sua conta Sobra Boa</p>
          </div>
          <form className="space-y-4">
            <Field label="E-mail"><input className={inputCls} type="email" placeholder="voce@exemplo.com" /></Field>
            <Field label="Senha"><input className={inputCls} type="password" placeholder="••••••••" /></Field>
            <Btn to="/doador" variant="primary" className="w-full">Entrar</Btn>
          </form>
          <p className="mt-4 text-center text-sm text-slate-500">
            Não tem conta? <Link to="/cadastro" className="font-semibold text-marca-700">Cadastre-se</Link>
          </p>
        </Card>
      </div>
    </PublicShell>
  );
}

export function Cadastro() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Card>
          <h1 className="text-xl font-bold text-slate-800">Criar conta</h1>
          <p className="text-sm text-slate-500">Escolha o perfil e preencha os dados</p>

          {/* Escolha de perfil */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="cursor-pointer rounded-2xl border-2 border-marca-500 bg-marca-50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-marca-700">Estabelecimento</span>
                <input type="radio" name="perfil" defaultChecked className="accent-marca-600" />
              </div>
              <p className="mt-1 text-xs text-slate-500">Padaria, mercado, restaurante que quer doar excedentes.</p>
            </label>
            <label className="cursor-pointer rounded-2xl border-2 border-slate-200 p-4 hover:border-acolhe-400">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Entidade social</span>
                <input type="radio" name="perfil" className="accent-acolhe-500" />
              </div>
              <p className="mt-1 text-xs text-slate-500">ONG, banco de alimentos, cozinha comunitária que recebe.</p>
            </label>
          </div>

          <form className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Razão social / Nome"><input className={inputCls} placeholder="Nome do estabelecimento ou entidade" /></Field>
            <Field label="CNPJ"><input className={inputCls} placeholder="00.000.000/0000-00" /></Field>
            <Field label="Responsável"><input className={inputCls} placeholder="Nome do responsável" /></Field>
            <Field label="Telefone"><input className={inputCls} placeholder="(19) 90000-0000" /></Field>
            <Field label="E-mail"><input className={inputCls} type="email" placeholder="contato@exemplo.com" /></Field>
            <Field label="Senha"><input className={inputCls} type="password" placeholder="••••••••" /></Field>
            <div className="sm:col-span-2"><Field label="Endereço"><input className={inputCls} placeholder="Rua, número, bairro, cidade" /></Field></div>
            <div className="sm:col-span-2 flex items-center justify-between rounded-xl bg-acolhe-400/10 p-3 text-xs text-acolhe-600">
              Entidades passam por aprovação do administrador antes de reservar doações.
            </div>
            <div className="sm:col-span-2">
              <Btn to="/entidade/aguardando" variant="primary" className="w-full">Criar conta</Btn>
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
            Avisaremos por e-mail.
          </p>
          <div className="mt-5"><Btn to="/" variant="soft">Voltar ao início</Btn></div>
        </Card>
      </div>
    </PublicShell>
  );
}
