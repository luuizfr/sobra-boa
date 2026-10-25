import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, getToken, setToken, clearToken, type Usuario } from "./api";

interface RegistroDados {
  nome: string;
  email: string;
  senha: string;
  perfil: "DOADOR" | "ENTIDADE";
  razaoSocial: string;
  cnpj: string;
  responsavel: string;
  telefone?: string;
  endereco: string;
  bairro: string;
}

interface AuthCtx {
  usuario: Usuario | null;
  carregando: boolean;
  entrar: (email: string, senha: string) => Promise<Usuario>;
  cadastrar: (dados: RegistroDados) => Promise<Usuario>;
  sair: () => void;
}

const Ctx = createContext<AuthCtx>(null as any);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  async function carregarMe() {
    const me = await api.get<Usuario>("/auth/me");
    setUsuario(me);
    return me;
  }

  useEffect(() => {
    if (!getToken()) {
      setCarregando(false);
      return;
    }
    carregarMe()
      .catch(() => clearToken())
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email: string, senha: string) {
    const r = await api.post<{ access_token: string }>("/auth/login", { email, senha });
    setToken(r.access_token);
    return carregarMe();
  }

  async function cadastrar(dados: RegistroDados) {
    const r = await api.post<{ access_token: string }>("/auth/register", dados);
    setToken(r.access_token);
    return carregarMe();
  }

  function sair() {
    clearToken();
    setUsuario(null);
  }

  return (
    <Ctx.Provider value={{ usuario, carregando, entrar, cadastrar, sair }}>
      {children}
    </Ctx.Provider>
  );
}
