// Cliente HTTP simples para consumir a API do Sobra Boa.
const BASE: string =
  (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";

const CHAVE_TOKEN = "sb_token";

export const getToken = () => localStorage.getItem(CHAVE_TOKEN);
export const setToken = (t: string) => localStorage.setItem(CHAVE_TOKEN, t);
export const clearToken = () => localStorage.removeItem(CHAVE_TOKEN);

async function requisicao<T>(metodo: string, caminho: string, corpo?: unknown): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(BASE + caminho, {
      method: metodo,
      headers,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o servidor está no ar (http://localhost:3000).");
  }

  const texto = await res.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!res.ok) {
    const msg = dados?.message ?? dados?.error ?? `Erro ${res.status}`;
    throw new Error(Array.isArray(msg) ? msg.join(", ") : String(msg));
  }
  return dados as T;
}

export const api = {
  get: <T,>(caminho: string) => requisicao<T>("GET", caminho),
  post: <T,>(caminho: string, corpo?: unknown) => requisicao<T>("POST", caminho, corpo),
  patch: <T,>(caminho: string, corpo?: unknown) => requisicao<T>("PATCH", caminho, corpo),
};

// ----- Tipos compartilhados -----
export type Perfil = "DOADOR" | "ENTIDADE" | "ADMIN";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: Perfil;
  establishment?: { id: string; razaoSocial: string; bairro: string } | null;
  entity?: { id: string; razaoSocial: string; statusAprov: "PENDENTE" | "APROVADA" | "RECUSADA" } | null;
}

export interface Doacao {
  id: string;
  alimento: string;
  categoria: string;
  quantidade: string;
  pesoKg?: number | null;
  validade: string;
  conservacao: string;
  bairro: string;
  janelaInicio: string;
  janelaFim: string;
  status: "DISPONIVEL" | "RESERVADA" | "RETIRADA" | "EXPIRADA";
  establishment?: { razaoSocial: string };
  reservation?: { entity?: { razaoSocial: string } } | null;
}

export interface Reserva {
  id: string;
  status: "DISPONIVEL" | "RESERVADA" | "RETIRADA" | "EXPIRADA";
  createdAt: string;
  donation: Doacao & { establishment?: { razaoSocial: string } };
}

export interface EntidadeAdmin {
  id: string;
  razaoSocial: string;
  cnpj: string;
  responsavel: string;
  bairro: string;
  statusAprov: "PENDENTE" | "APROVADA" | "RECUSADA";
  user?: { email: string };
}

export interface Estatisticas {
  kgResgatados: number;
  doacoes: number;
  retiradas: number;
  entidades: number;
  estabelecimentos: number;
}
