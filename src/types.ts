/**
 * Types and schemas for NEXUS CONTÁBIL 360
 */

export enum RegimeTributario {
  SimplesNacional = "Simples Nacional",
  LucroPresumido = "Lucro Presumido",
  LucroReal = "Lucro Real",
  MEI = "MEI"
}

export enum CRMStage {
  Lead = "Lead",
  Contato = "Contato",
  Diagnostico = "Diagnóstico",
  Proposta = "Proposta",
  Negociacao = "Negociação",
  Contrato = "Contrato",
  Onboarding = "Onboarding",
  ClienteAtivo = "Cliente Ativo"
}

export interface Lead {
  id: string;
  nome: string;
  empresa: string;
  cnpj: string;
  email: string;
  whatsapp: string;
  cnae: string;
  faturamento: number;
  funcionarios: number;
  origem: string;
  fase: CRMStage;
  valorEstimado: number;
  probabilidade: number; // 0 - 100
  responsavel: string;
  dataCriacao: string;
  scoreEmpresa: number; // 0 - 100
  scoreDigital: number; // 0 - 100
  scoreFinanceiro: number; // 0 - 100
  scoreRisco: number; // 0 - 100
  analiseSDR?: string;
}

export interface Cliente {
  id: string;
  tipo: "PJ" | "PF";
  razaoSocial: string;
  nomeFantasia: string;
  cnpjCpf: string;
  ie?: string; // Inscricao Estadual
  im?: string; // Inscricao Municipal
  cnae?: string;
  regimeTributario: RegimeTributario;
  porte: string;
  email: string;
  whatsapp: string;
  endereco: {
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep: string;
  };
  healthScore: number; // 0 - 100 (CS Agent)
  activeStatus: "Ativo" | "Inativo" | "Suspenso";
  responsavelContabil: string;
  faturamentoMensal: number;
  scoreRisco: number;
}

export interface AtividadeCRM {
  id: string;
  leadId?: string;
  clienteId?: string;
  tipo: "Ligação" | "E-mail" | "Reunião" | "Tarefa";
  titulo: string;
  descricao: string;
  data: string;
  concluida: boolean;
  responsavel: string;
}

export interface Documento {
  id: string;
  nome: string;
  tipo: "XML" | "PDF" | "XLSX" | "CSV" | "Imagem";
  categoria: "Fiscal" | "Financeiro" | "Trabalhista" | "Contrato" | "Outro";
  tamanho: string;
  dataEnvio: string;
  clienteId: string;
  statusOCR: "Pendente" | "Processado" | "Erro";
  dadosExtraidos?: {
    valorTotal?: number;
    impostos?: number;
    cnpjEmissor?: string;
    cnpjDestinatario?: string;
    dataEmissao?: string;
    descricao?: string;
  };
}

export interface ObrigacaoFiscal {
  id: string;
  clienteId: string;
  nome: string; // DAS, DCTFWeb, EFD-Reinf, SPED, etc.
  vencimento: string;
  competencia: string;
  status: "Entregue" | "Pendente" | "Atrasada";
  valor?: number;
  dataEntrega?: string;
  codigoAutenticacao?: string;
}

export interface AlertaLegislativo {
  id: string;
  fonte: "Receita Federal" | "Portal SPED" | "CONFAZ" | "Diário Oficial";
  titulo: string;
  descricao: string;
  data: string;
  impacto: "Alto" | "Médio" | "Baixo";
  regimesAfetados: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  agentRef?: string; // Reference to one of the multiagents
}

export interface Tenant {
  id: string;
  nomeEscritorio: string;
  cnpj: string;
  plano: "SaaS Enterprise" | "Professional" | "Growth";
  usuariosCount: number;
}
