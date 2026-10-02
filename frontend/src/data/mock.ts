// Dados FICTÍCIOS de demonstração (seed do protótipo).
// Não são números reais do projeto — servem só para ilustrar as telas.

export type Status = "disponível" | "reservada" | "retirada" | "expirada";

export interface Doacao {
  id: number;
  alimento: string;
  categoria: string;
  quantidade: string;
  validade: string;
  conservacao: string;
  bairro: string;
  doador: string;
  janela: string;
  status: Status;
}

export const categorias = ["Pães e massas", "Hortifrúti", "Refeição pronta", "Laticínios", "Mercearia"];
export const bairros = ["Centro", "Cambuí", "Taquaral", "Barão Geraldo", "Jardim Chapadão"];

export const doacoes: Doacao[] = [
  { id: 101, alimento: "Pães do dia (francês e caseiro)", categoria: "Pães e massas", quantidade: "~8 kg", validade: "Hoje", conservacao: "Ambiente", bairro: "Cambuí", doador: "Padaria Pão Nosso", janela: "18h–20h", status: "disponível" },
  { id: 102, alimento: "Bananas e maçãs fora do padrão", categoria: "Hortifrúti", quantidade: "~12 kg", validade: "2 dias", conservacao: "Ambiente", bairro: "Taquaral", doador: "Hortifrúti Vale Verde", janela: "17h–19h", status: "disponível" },
  { id: 103, alimento: "Marmitas de almoço não vendidas", categoria: "Refeição pronta", quantidade: "15 porções", validade: "Hoje", conservacao: "Refrigerado", bairro: "Centro", doador: "Restaurante Sabor & Cia", janela: "15h–16h", status: "disponível" },
  { id: 104, alimento: "Iogurtes perto do vencimento", categoria: "Laticínios", quantidade: "~6 kg", validade: "3 dias", conservacao: "Refrigerado", bairro: "Barão Geraldo", doador: "Mercado Bom Preço", janela: "19h–21h", status: "reservada" },
  { id: 105, alimento: "Bolos e tortas do dia", categoria: "Pães e massas", quantidade: "~5 kg", validade: "Hoje", conservacao: "Ambiente", bairro: "Centro", doador: "Confeitaria Doce Lar", janela: "18h–19h", status: "disponível" },
];

export interface Reserva {
  id: number;
  doacaoId: number;
  alimento: string;
  doador: string;
  bairro: string;
  janela: string;
  status: Status;
}

export const minhasReservas: Reserva[] = [
  { id: 9001, doacaoId: 104, alimento: "Iogurtes perto do vencimento", doador: "Mercado Bom Preço", bairro: "Barão Geraldo", janela: "19h–21h", status: "reservada" },
  { id: 9000, doacaoId: 98, alimento: "Pães integrais", doador: "Padaria Pão Nosso", bairro: "Cambuí", janela: "18h–20h", status: "retirada" },
];

export interface EntidadePendente {
  id: number;
  nome: string;
  cnpj: string;
  responsavel: string;
  bairro: string;
  status: "aguardando aprovação" | "aprovada";
}

export const entidadesPendentes: EntidadePendente[] = [
  { id: 1, nome: "Casa de Apoio Mãos Dadas", cnpj: "12.345.678/0001-90", responsavel: "Marina Alves", bairro: "Centro", status: "aguardando aprovação" },
  { id: 2, nome: "Banco de Alimentos Semear", cnpj: "98.765.432/0001-10", responsavel: "Rafael Souza", bairro: "Taquaral", status: "aguardando aprovação" },
  { id: 3, nome: "Cozinha Comunitária Partilha", cnpj: "45.111.222/0001-33", responsavel: "Dona Cléia", bairro: "Jardim Chapadão", status: "aprovada" },
];

// Painel de impacto — valores ILUSTRATIVOS (seed fictício).
export const impacto = {
  kgResgatados: 1248,
  doacoes: 86,
  entidades: 14,
  estabelecimentos: 23,
};
