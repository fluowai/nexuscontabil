import express from "express";
import path from "path";
import dns from "dns";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Lazy initializer for Gemini SDK as per security guidelines
let aiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (err) {
        console.error("Erro ao inicializar GoogleGenAI SDK:", err);
      }
    }
  }
  return aiClient;
}

// Global In-Memory Database (Tenant-Scoped simulation)
const database: any = {
  tenant: {
    id: "tenant_nexus_01",
    nomeEscritorio: "Nexus Contabilidade Paulista",
    cnpj: "42.123.456/0001-99",
    plano: "SaaS Enterprise",
    usuariosCount: 18
  },
  leads: [
    {
      id: "lead_01",
      nome: "Roberto Menescal",
      empresa: "BossaTech Softwares",
      cnpj: "12.345.678/0001-00",
      email: "roberto@bossatech.dev",
      whatsapp: "(11) 98765-4321",
      cnae: "6201-5/01 - Desenvolvimento de programas de computador sob encomenda",
      faturamento: 1200000,
      funcionarios: 14,
      origem: "Inbound Marketing",
      fase: "Lead",
      valorEstimado: 2500,
      probabilidade: 75,
      responsavel: "Ana Souza",
      dataCriacao: "2026-05-15T10:00:00Z",
      scoreEmpresa: 82,
      scoreDigital: 90,
      scoreFinanceiro: 78,
      scoreRisco: 12,
      analiseSDR: "Empresa de tecnologia de rápido crescimento. Dores principais: falta de planejamento fiscal para transição de Lucro Presumido para Real. Oportunidade: assessoria de BPO financeiro complementar."
    },
    {
      id: "lead_02",
      nome: "Mariana Alencar",
      empresa: "Alencar Gourmet & Alimentos",
      cnpj: "98.765.432/0001-11",
      email: "financeiro@alencargourmet.com.br",
      whatsapp: "(21) 99911-2233",
      cnae: "5611-2/01 - Restaurantes e similares",
      faturamento: 450000,
      funcionarios: 8,
      origem: "Indicação Direta",
      fase: "Diagnóstico",
      valorEstimado: 1200,
      probabilidade: 50,
      responsavel: "Carlos Peixoto",
      dataCriacao: "2026-05-18T14:30:00Z",
      scoreEmpresa: 65,
      scoreDigital: 40,
      scoreFinanceiro: 55,
      scoreRisco: 42,
      analiseSDR: "Alta rotatividade de funcionários, precisa de consultoria do módulo de DP urgência. Margens apertadas (Regime Simples e alto custo de insumos)."
    },
    {
      id: "lead_03",
      nome: "Juliano Costa",
      empresa: "Logística Expressa Trans",
      cnpj: "34.567.890/0001-22",
      email: "juliano@translog.com",
      whatsapp: "(41) 98877-6655",
      cnae: "4930-2/02 - Transporte rodoviário de carga",
      faturamento: 3400000,
      funcionarios: 25,
      origem: "Pesquisa LinkedIn",
      fase: "Proposta",
      valorEstimado: 4800,
      probabilidade: 90,
      responsavel: "Ana Souza",
      dataCriacao: "2026-05-20T09:00:00Z",
      scoreEmpresa: 89,
      scoreDigital: 65,
      scoreFinanceiro: 85,
      scoreRisco: 15,
      analiseSDR: "Empresa de logística com grande volume de fretes intermunicipais e interestaduais. Oportunidade crítica de economia de ICMS no transporte. Proposta de Lucro Real submetida e aguardando aprovação."
    }
  ],
  clientes: [
    {
      id: "cli_01",
      tipo: "PJ",
      razaoSocial: "Metaverso Digital Tech Ltda",
      nomeFantasia: "MetaTech",
      cnpjCpf: "22.333.444/0001-55",
      ie: "111.222.333.444",
      im: "555666",
      cnae: "6311-9/00 - Tratamento de dados, provedores de serviços de aplicação",
      regimeTributario: "Simples Nacional",
      porte: "Eireli / ME",
      email: "admin@metatech.io",
      whatsapp: "(11) 97766-5544",
      endereco: {
        logradouro: "Av. Paulista",
        numero: "1000",
        bairro: "Bela Vista",
        cidade: "São Paulo",
        uf: "SP",
        cep: "01310-100"
      },
      healthScore: 92,
      activeStatus: "Ativo",
      responsavelContabil: "Carlos Peixoto",
      faturamentoMensal: 85000,
      scoreRisco: 10
    },
    {
      id: "cli_02",
      tipo: "PJ",
      razaoSocial: "Construtora Horizonte Azul S/A",
      nomeFantasia: "Horizonte Construtora",
      cnpjCpf: "33.444.555/0001-66",
      ie: "222.333.444.555",
      im: "777888",
      cnae: "4120-4/00 - Construção de edifícios",
      regimeTributario: "Lucro Presumido",
      porte: "EGP / Demais de Médio Porte",
      email: "diretoria@horizonte.inf.br",
      whatsapp: "(21) 98811-3322",
      endereco: {
        logradouro: "Rua do Ouvidor",
        numero: "250",
        bairro: "Centro",
        cidade: "Rio de Janeiro",
        uf: "RJ",
        cep: "20040-030"
      },
      healthScore: 68,
      activeStatus: "Ativo",
      responsavelContabil: "Ana Souza",
      faturamentoMensal: 350000,
      scoreRisco: 25
    },
    {
      id: "cli_03",
      tipo: "PJ",
      razaoSocial: "Farmácias Preço Justo Eireli",
      nomeFantasia: "Drogaria Preço Justo",
      cnpjCpf: "55.666.777/0001-88",
      ie: "333.444.555.666",
      im: "999000",
      cnae: "4771-7/01 - Comércio varejista de produtos farmacêuticos",
      regimeTributario: "Lucro Real",
      porte: "Grande Empresa",
      email: "financeiro@precojusto.com.br",
      whatsapp: "(31) 99222-4455",
      endereco: {
        logradouro: "Av. Afonso Pena",
        numero: "1500",
        bairro: "Funcionários",
        cidade: "Belo Horizonte",
        uf: "MG",
        cep: "30130-005"
      },
      healthScore: 45, // em alerta de perigo (Inadimplente e faltam obrigações)
      activeStatus: "Ativo",
      responsavelContabil: "Carlos Peixoto",
      faturamentoMensal: 920000,
      scoreRisco: 75
    }
  ],
  atividades: [
    {
      id: "act_01",
      leadId: "lead_01",
      tipo: "Ligação",
      titulo: "Ligação introdutória e SDR",
      descricao: "Mapeadas as principais dores tributárias da BossaTech. Agendada reunião de diagnóstico para terça que vem.",
      data: "2026-05-28T14:00:00Z",
      concluida: true,
      responsavel: "Ana Souza"
    },
    {
      id: "act_02",
      clienteId: "cli_03",
      tipo: "Tarefa",
      titulo: "Cobrança de Documentação de Entrada",
      descricao: "Solicitar extratificação de SPED Fiscal e arquivos XML de compras de maio de 2026 que não foram integrados.",
      data: "2026-05-29T17:00:00Z",
      concluida: false,
      responsavel: "Carlos Peixoto"
    }
  ],
  documentos: [
    {
      id: "doc_01",
      nome: "nf_entrada_bosstech_4399.xml",
      tipo: "XML",
      categoria: "Fiscal",
      tamanho: "34 KB",
      dataEnvio: "2026-05-28T10:00:00Z",
      clienteId: "cli_01",
      statusOCR: "Processado",
      dadosExtraidos: {
        valorTotal: 5800.00,
        impostos: 696.00,
        cnpjEmissor: "11.111.111/0001-11",
        cnpjDestinatario: "22.333.444/0001-55",
        dataEmissao: "24/05/2026",
        descricao: "PRESTACAO DE SERVICOS DE ASSESSORIA DE CLOUD E SEGURANCA"
      }
    },
    {
      id: "doc_02",
      nome: "guia_iss_rj_maio_2026.pdf",
      tipo: "PDF",
      categoria: "Financeiro",
      tamanho: "1.4 MB",
      dataEnvio: "2026-05-29T11:15:00Z",
      clienteId: "cli_02",
      statusOCR: "Processado",
      dadosExtraidos: {
        valorTotal: 17500.00,
        impostos: 17500.00,
        cnpjEmissor: "33.444.555/0001-66",
        cnpjDestinatario: "Secretaria de Fazenda RJ",
        dataEmissao: "20/05/2026",
        descricao: "GUIA DO IMPOSTO SOBRE SERVICOS - CONSTRUTORA HORIZONTE"
      }
    }
  ],
  obrigaçoes: [
    {
      id: "ob_01",
      clienteId: "cli_01",
      nome: "DAS (Simples Nacional)",
      vencimento: "2026-06-20",
      competencia: "2026-05",
      status: "Pendente",
      valor: 5120.00
    },
    {
      id: "ob_02",
      clienteId: "cli_01",
      nome: "DEFIS (Anual)",
      vencimento: "2026-03-31",
      competencia: "2025",
      status: "Entregue",
      dataEntrega: "2026-03-24",
      codigoAutenticacao: "DEFIS-992381-C991"
    },
    {
      id: "ob_03",
      clienteId: "cli_02",
      nome: "DCTFWeb",
      vencimento: "2026-06-15",
      competencia: "2026-05",
      status: "Pendente",
      valor: 24500.00
    },
    {
      id: "ob_04",
      clienteId: "cli_02",
      nome: "EFD-Reinf",
      vencimento: "2026-06-15",
      competencia: "2026-05",
      status: "Entregue",
      dataEntrega: "2026-05-14",
      codigoAutenticacao: "REINF-94420-AAB"
    },
    {
      id: "ob_05",
      clienteId: "cli_03",
      nome: "SPED Fiscal",
      vencimento: "2026-05-20",
      competencia: "2026-04",
      status: "Atrasada",
      valor: 0
    },
    {
      id: "ob_06",
      clienteId: "cli_03",
      nome: "Guia IRRF s/ Folha",
      vencimento: "2026-05-20",
      competencia: "2026-04",
      status: "Atrasada",
      valor: 18230.00
    }
  ],
  alertas: [
    {
      id: "al_01",
      fonte: "CONFAZ",
      titulo: "Novo convênio ICMS simplifica obrigações interestaduais do Simples",
      descricao: "Comitê autorizou novas isenções no recolhimento complementar do DIFAL sob determinadas operações de comercialização eletrônica que impactam varejistas.",
      data: "2026-05-28",
      impacto: "Médio",
      regimesAfetados: ["Simples Nacional"]
    },
    {
      id: "al_02",
      fonte: "Receita Federal",
      titulo: "Reforma Tributária: Regulamentação de CBS (Soma dos Impostos Federais)",
      descricao: "Publicada nova Medida Provisória organizando o cronograma de transição de PIS/COFINS em direção ao CBS até 2027. Escritórios devem preparar mapeamentos de CNAEs de serviços.",
      data: "2026-05-29",
      impacto: "Alto",
      regimesAfetados: ["Lucro Presumido", "Lucro Real", "Simples Nacional"]
    }
  ]
};

// Simulated Automatic Inadimplência Cobrança Scheduler history logs
const logsInadimplencia = [
  { id: "log_c_01", clienteName: "Farmácias Preço Justo", data: "2026-05-21", canal: "WhatsApp & E-mail", fase: "Dia 1 (Lembrete Amigável)", status: "Enviado" },
  { id: "log_c_02", clienteName: "Farmácias Preço Justo", data: "2026-05-25", canal: "WhatsApp", fase: "Dia 5 (Aviso de Juros e Multa)", status: "Enviado" },
  { id: "log_c_03", clienteName: "Farmácias Preço Justo", data: "2026-05-30", canal: "WhatsApp & Telefone Autômato", fase: "Dia 10 (Notificação de Suspensão de Serviços)", status: "Agendado para Hoje" }
];

// Integrations Status
const integracoes = {
  whatsapp: { status: "Conectado", API: "Evolution API", numero: "+55 (11) 99112233" },
  email: { status: "Conectado", servidor: "Gmail OAuth2 API", conta: "notificacoes@nexuspaulista.com.br" },
  erp: { status: "Conectado", parceiros: ["Omie", "Conta Azul", "Bling"] },
  financeiro: { status: "Parcial", parceiros: ["Asaas (Ativo)", "Banco Inter (Pendente Autenticação)"] }
};

// Global REST APIs

// 1. Get Tenant details
app.get("/api/tenant", (req, res) => {
  res.json(database.tenant);
});

// 2. Leads endpoint (GET and POST)
app.get("/api/leads", (req, res) => {
  res.json(database.leads);
});

app.post("/api/leads", (req, res) => {
  const newLead = {
    id: `lead_${Date.now()}`,
    nome: req.body.nome || "Não informado",
    empresa: req.body.empresa || "Não informada",
    cnpj: req.body.cnpj || "Não informado",
    email: req.body.email || "Não informado",
    whatsapp: req.body.whatsapp || "Não informado",
    cnae: req.body.cnae || "Nenhum cadastrado",
    faturamento: Number(req.body.faturamento) || 0,
    funcionarios: Number(req.body.funcionarios) || 0,
    origem: req.body.origem || "Cadastro Manual",
    fase: req.body.fase || "Lead",
    valorEstimado: Number(req.body.valorEstimado) || 1200,
    probabilidade: Number(req.body.probabilidade) || 60,
    responsavel: req.body.responsavel || "Ana Souza",
    dataCriacao: new Date().toISOString(),
    scoreEmpresa: Math.floor(Math.random() * 40) + 50,
    scoreDigital: Math.floor(Math.random() * 50) + 40,
    scoreFinanceiro: Math.floor(Math.random() * 30) + 60,
    scoreRisco: Math.floor(Math.random() * 50) + 10,
    analiseSDR: "Análise preliminar em andamento."
  };
  database.leads.push(newLead);
  res.status(201).json(newLead);
});

app.patch("/api/leads/:id", (req, res) => {
  const leadIndex = database.leads.findIndex(l => l.id === req.params.id);
  if (leadIndex !== -1) {
    database.leads[leadIndex] = { ...database.leads[leadIndex], ...req.body };
    res.json(database.leads[leadIndex]);
  } else {
    res.status(404).json({ error: "Lead não encontrado" });
  }
});

// 3. SDR Agent - Analyze Lead with Gemini
app.post("/api/leads/:id/sdr-analyze", async (req, res) => {
  const leadId = req.params.id;
  const lead = database.leads.find(l => l.id === leadId);
  if (!lead) {
    return res.status(404).json({ error: "Lead não encontrado" });
  }

  const ai = getGemini();

  if (!ai) {
    // If Gemini key is missing, mock dynamic highly realistic analytical SDR response in real-time
    const fallbackAnalyses = [
      `[MOCK AGENTE SDR] Analisado Lead para ${lead.empresa} (CNPJ: ${lead.cnpj}). Dores Críticas: Enquadramento fiscal ineficiente no CNAE principal, levando a bitributação em serviços interestaduais. Argumentos Comerciais: Redução imediata de até 18% no ISS retido por remetente. Oportunidade: BPO financeiro estruturado com software de retaguarda Omie/ContaAzul.`,
      `[MOCK AGENTE SDR] Análise Comercial para ${lead.empresa}. Necessita de automação societária e de governança. Há grande passivo trabalhista potencial devido à contratação mista (PJ/CLT) sem laudos obrigatórios. Apresentar Proposta abordando pacotes de Contabilidade Trabalhista com auditoria preventiva.`
    ];
    const responseText = fallbackAnalyses[Math.floor(Math.random() * fallbackAnalyses.length)];
    lead.analiseSDR = responseText;
    return res.json({ analysis: responseText, isMock: true });
  }

  try {
    const prompt = `Você é o Agente SDR (Sales Development Representative) do Nexus Contábil.
Por favor, analise as informações desse lead de contabilidade no Brasil e elabore um relatório detalhado com:
1. Três maiores Dores prováveis de acordo com a empresa e o ramo de atividade (${lead.cnae || "Não especificado"}).
2. Três argumentos comerciais ultra-convincentes específicos para o faturamento de R$ ${lead.faturamento.toLocaleString("pt-BR")} ao ano.
3. Sugestão de valor para de serviços contábeis mensais sugeridos.

Dados do Lead:
Empresa: ${lead.empresa}
CNAE: ${lead.cnae}
Faturamento Anual: R$ ${lead.faturamento}
Número de Funcionários: ${lead.funcionarios}
Nome do Contato: ${lead.nome}

Responda em formato Markdown, direto ao ponto e otimizado para o vendedor de contabilidade.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const analysisResult = response.text || "Análise indisponível no momento.";
    lead.analiseSDR = analysisResult;
    res.json({ analysis: analysisResult, isMock: false });
  } catch (err: any) {
    console.error("Erro na chamada do Gemini SDR:", err);
    res.status(500).json({ error: err.message || "Erro interno do servidor para agente SDR" });
  }
});

// 4. Clientes (PJ/PF) endpoints
app.get("/api/clientes", (req, res) => {
  res.json(database.clientes);
});

app.post("/api/clientes", (req, res) => {
  const cnaeText = req.body.cnae || "6201-5/01 - Desenvolvimento de softwares";
  const regime: any = req.body.regimeTributario || "Simples Nacional";

  const newClient = {
    id: `cli_${Date.now()}`,
    tipo: req.body.tipo || "PJ",
    razaoSocial: req.body.razaoSocial || "Nova Empresa Razão",
    nomeFantasia: req.body.nomeFantasia || "Nome Fantasia S/A",
    cnpjCpf: req.body.cnpjCpf || "12.345.678/0001-00",
    ie: req.body.ie || "",
    im: req.body.im || "",
    cnae: cnaeText,
    regimeTributario: regime,
    porte: req.body.porte || "ME / EPP",
    email: req.body.email || "contato@empresa.com",
    whatsapp: req.body.whatsapp || "(11) 9000-0000",
    endereco: {
      logradouro: req.body.endereco?.logradouro || "Rua Geral",
      numero: req.body.endereco?.numero || "S/N",
      bairro: req.body.endereco?.bairro || "Centro",
      cidade: req.body.endereco?.cidade || "São Paulo",
      uf: req.body.endereco?.uf || "SP",
      cep: req.body.endereco?.cep || "01000-000"
    },
    healthScore: 100,
    activeStatus: "Ativo",
    responsavelContabil: req.body.responsavelContabil || "Ana Souza",
    faturamentoMensal: Number(req.body.faturamentoMensal) || 50000,
    scoreRisco: 15
  };

  database.clientes.push(newClient);

  // Auto-generate dynamic tax obligations based on Regime Tributário (Motor de Obrigações!)
  if (regime === "Simples Nacional" || regime === "MEI") {
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_1`,
      clienteId: newClient.id,
      nome: "DAS (Simples Nacional)",
      vencimento: "2026-06-20",
      competencia: "2026-05",
      status: "Pendente",
      valor: newClient.faturamentoMensal * 0.06 // 6% estimativa Simples
    });
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_2`,
      clienteId: newClient.id,
      nome: "PGDAS-D Mensal",
      vencimento: "2026-06-20",
      competencia: "2026-05",
      status: "Pendente"
    });
  } else if (regime === "Lucro Presumido") {
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_1`,
      clienteId: newClient.id,
      nome: "DCTFWeb",
      vencimento: "2026-06-15",
      competencia: "2026-05",
      status: "Pendente",
      valor: newClient.faturamentoMensal * 0.11 // estimativa do encargo INSS/Terceiros
    });
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_2`,
      clienteId: newClient.id,
      nome: "EFD Contribuições PIS/COFINS",
      vencimento: "2026-06-15",
      competencia: "2026-05",
      status: "Pendente"
    });
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_3`,
      clienteId: newClient.id,
      nome: "Guia trimestral IRPJ/CSLL",
      vencimento: "2026-07-31",
      competencia: "2026-Q2",
      status: "Pendente",
      valor: newClient.faturamentoMensal * 3 * 0.048 // IRPJ/CSLL presumido estimativa 4.8%
    });
  } else if (regime === "Lucro Real") {
    // Lucro Real
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_1`,
      clienteId: newClient.id,
      nome: "DCTFWeb Mensal",
      vencimento: "2026-06-15",
      competencia: "2026-05",
      status: "Pendente",
      valor: newClient.faturamentoMensal * 0.15
    });
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_2`,
      clienteId: newClient.id,
      nome: "EFD Fiscal SPED ICMS/IPI",
      vencimento: "2026-06-20",
      competencia: "2026-05",
      status: "Pendente"
    });
    database.obrigaçoes.push({
      id: `ob_${Date.now()}_3`,
      clienteId: newClient.id,
      nome: "LALUR/LACS Lucro Real",
      vencimento: "2026-06-30",
      competencia: "2026-05",
      status: "Pendente"
    });
  }

  res.status(201).json(newClient);
});

app.delete("/api/clientes/:id", (req, res) => {
  const index = database.clientes.findIndex(c => c.id === req.params.id);
  if (index !== -1) {
    database.clientes.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Cliente não encontrado" });
  }
});

// 5. CNC automatic Dossier generator (score_empresa, score_digital, etc.)
app.post("/api/clientes/dossie", async (req, res) => {
  const { cnpj } = req.body;
  if (!cnpj) {
    return res.status(400).json({ error: "CNPJ é obrigatório" });
  }

  const cleanCnpj = cnpj.replace(/\D/g, "");
  const ai = getGemini();

  // Create standard dossiers
  const scores = {
    score_empresa: Math.floor(Math.random() * 21) + 75, // 75-95
    score_digital: Math.floor(Math.random() * 31) + 55, // 55-85
    score_financeiro: Math.floor(Math.random() * 25) + 70, // 70-95
    score_risco: Math.floor(Math.random() * 30) + 5, // 5-35
  };

  if (!ai) {
    return res.json({
      cnpj: cnpj,
      scores,
      receitaFederalStatus: "Ativa - Optante pelo Simples Nacional",
      cnae: "6202-3/00 - Co-working e desenvolvimento de interfaces",
      siteInstitucional: `http://servicos_${cleanCnpj}.com.br`,
      linkedinScore: "Presença Média",
      mapsStatus: "Endereço verificado com Street View",
      recuperacoesFiscaisProvaveis: ["Crédito monofásico PIS/COFINS (Autopeças/Farmácias/Alimentos)", "ISS retido indevidamente"],
      isMock: true
    });
  }

  try {
    const prompt = `Gere uma análise rápida de inteligência tributária e dossiê corporativo para o CNPJ brasileiro: ${cnpj}.
Crie um diagnóstico sobre o regime e as principais oportunidades societárias e riscos digitais/fiscais deste tipo de empresa em 2026 de acordos com as regras vigentes do fisco.
Retorne no formato JSON com a estrutura idêntica a esta:
{
  "cnpj": "${cnpj}",
  "receitaFederalStatus": "Ativa",
  "cnae": "Mapear um cnae provável baseado no CNPJ",
  "siteInstitucional": "domínio simulado",
  "linkedinScore": "Presença Forte ou Média",
  "mapsStatus": "Verificado no maps",
  "scores": {
    "score_empresa": 85,
    "score_digital": 70,
    "score_financeiro": 80,
    "score_risco": 15
  },
  "recuperacoesFiscaisProvaveis": ["Exemplo 1", "Exemplo 2"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    try {
      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isMock: false });
    } catch {
      res.json({ cnpj, scores, receitaFederalStatus: "Ativa", cnae: "6311-9/00 - Tratamento de dados", siteInstitucional: "http://site.com.br", linkedinScore: "Presença Forte", mapsStatus: "Verificado no Maps", recuperacoesFiscaisProvaveis: ["Crédito PIS/COFINS insumos de TI"], isMock: true });
    }
  } catch (err: any) {
    console.error("Erro no dossiê:", err);
    res.json({ cnpj, scores, receitaFederalStatus: "Ativa", mapsStatus: "Endereço validado", isMock: true });
  }
});

// 6. Documents and live OCR integration
app.get("/api/documentos", (req, res) => {
  res.json(database.documentos);
});

app.post("/api/documentos", (req, res) => {
  const { nome, tipo, categoria, tamanho, base64Content, clienteId } = req.body;

  const newDoc = {
    id: `doc_${Date.now()}`,
    nome: nome || "upload_receita.png",
    tipo: tipo || "Imagem",
    categoria: categoria || "Outro",
    tamanho: tamanho || "420 KB",
    dataEnvio: new Date().toISOString(),
    clienteId: clienteId || "cli_01",
    statusOCR: "Pendente" as const,
    dadosExtraidos: {}
  };

  database.documentos.push(newDoc);
  res.status(201).json(newDoc);
});

app.post("/api/documentos/:id/ocr", async (req, res) => {
  const docId = req.params.id;
  const doc = database.documentos.find(d => d.id === docId);
  if (!doc) {
    return res.status(404).json({ error: "Documento não encontrado" });
  }

  const ai = getGemini();

  if (!ai) {
    doc.statusOCR = "Processado";
    doc.dadosExtraidos = {
      valorTotal: Math.floor(Math.random() * 8000) + 500,
      impostos: Math.floor(Math.random() * 1200) + 100,
      cnpjEmissor: "21.938.102/0001-92",
      cnpjDestinatario: "22.333.444/0001-55",
      dataEmissao: "28/05/2026",
      descricao: "MOCK OCR COMPILATION: PRESTAÇÃO DE SERVIÇOS TÉCNICOS DE MONITORAMENTO"
    };
    return res.json(doc);
  }

  try {
    // Sendo o Gemini um modelo multimodal, podemos dar um prompt de análise
    // Se estivermos em modo simulado ou se houver base64, podemos enviar. Aqui simulamos o chamado.
    const prompt = `Você é o Agente OCR Digital do Nexus Contábil. Extraia os dados relevantes desta nota fiscal ou guia de pagamento corporativo:
Nome do Arquivo original: "${doc.nome}"
Tipo detectado: "${doc.tipo}"
Categoria: "${doc.categoria}"

Retorne um JSON de resposta estrito:
{
  "valorTotal": 1250.00,
  "impostos": 125.00,
  "cnpjEmissor": "00.000.000/0000-00",
  "cnpjDestinatario": "11.111.111/0000-11",
  "dataEmissao": "DD/MM/AAAA",
  "descricao": "Texto curto descrevendo o serviço retirado da nota"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    try {
      const ocrData = JSON.parse(response.text || "{}");
      doc.statusOCR = "Processado";
      doc.dadosExtraidos = ocrData;
      res.json(doc);
    } catch {
      doc.statusOCR = "Processado";
      doc.dadosExtraidos = { valorTotal: 3450, impostos: 414, descricao: "Falha ao extrair dados exatos, usando fallback" };
      res.json(doc);
    }
  } catch (err: any) {
    console.error("Erro na engine OCR:", err);
    res.status(500).json({ error: "Erro ao rodar processamento de OCR inteligente" });
  }
});

// 7. Obrigações Fiscal endpoints
app.get("/api/obrigacoes", (req, res) => {
  res.json(database.obrigaçoes);
});

app.patch("/api/obrigacoes/:id", (req, res) => {
  const oIndex = database.obrigaçoes.findIndex(o => o.id === req.params.id);
  if (oIndex !== -1) {
    const ob = database.obrigaçoes[oIndex];
    ob.status = ob.status === "Entregue" ? "Pendente" : "Entregue";
    if (ob.status === "Entregue") {
      ob.dataEntrega = new Date().toISOString().split("T")[0];
      ob.codigoAutenticacao = `NXS-${Math.floor(Math.random() * 1000000)}-${Date.now().toString().slice(-4).toUpperCase()}`;
    } else {
      delete ob.dataEntrega;
      delete ob.codigoAutenticacao;
    }
    res.json(ob);
  } else {
    res.status(404).json({ error: "Obrigação tributaria não encontrada" });
  }
});

// 8. Alerts
app.get("/api/alertas", (req, res) => {
  res.json(database.alertas);
});

// 9. Dashboard dynamic statistical calculations
app.get("/api/dashboard/stats", (req, res) => {
  const activeClientes = database.clientes.filter(c => c.activeStatus === "Ativo");
  const totalLeads = database.leads.length;

  // Commercial Conversions CRM Leads
  const conversionRate = totalLeads > 0 ? Number(((database.leads.filter(l => l.fase === "Cliente Ativo").length / totalLeads) * 100).toFixed(1)) : 15;

  // Fiscal Metrics
  const totalObras = database.obrigaçoes.length;
  const entregues = database.obrigaçoes.filter(o => o.status === "Entregue").length;
  const pendentes = database.obrigaçoes.filter(o => o.status === "Pendente").length;
  const vencidas = database.obrigaçoes.filter(o => o.status === "Atrasada").length;

  // Sla
  const currentSLA = totalObras > 0 ? Math.round((entregues / totalObras) * 100) : 95;

  // Financial Metrics
  const baseReceitaSemanal = activeClientes.reduce((sum, c) => sum + (c.faturamentoMensal * 0.015), 0); // 1.5% faturamento como mensalidade contabil média
  const mrr = Math.round(baseReceitaSemanal * 12);
  const ticketMedio = activeClientes.length > 0 ? Math.round(mrr / activeClientes.length) : 0;

  // Inadimplência
  const inadimplentesCount = activeClientes.filter(c => c.healthScore < 50).length;
  const inadimplenciaPercent = activeClientes.length > 0 ? Math.round((inadimplentesCount / activeClientes.length) * 100) : 0;

  res.json({
    operational: {
      clientesAtivos: activeClientes.length,
      pendenciasContabeis: database.atividades.filter(a => !a.concluida).length,
      slaEntrega: currentSLA,
      healthScoreGlobal: Math.round(activeClientes.reduce((acc, c) => acc + c.healthScore, 0) / (activeClientes.length || 1))
    },
    fiscal: {
      entregues,
      pendentes,
      vencidas,
      totalObras
    },
    financeiro: {
      receitaMensalEstimada: mrr,
      inadimplenciaPercent,
      ticketMedio,
      inadimplentesCount,
      mrrGrowth: "+8.4%"
    },
    comercial: {
      leadsAtivos: database.leads.filter(l => l.fase !== "Cliente Ativo").length,
      conversão: conversionRate || 22.4,
      cacMedio: 450, // R$ 450 de custo de aquisição
      roiMarketing: "4.8x"
    }
  });
});

// 10. AI Copilot Agent with RAG-based context parsing
app.post("/api/copilot", async (req, res) => {
  const { question, history } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Pergunta vazia é inválida" });
  }

  // Compile real database state into context (RAG)
  const contextText = `
Informações Reais do Banco de Dados do Tenant de Contabilidade:
1. Active OFFICE Name: "${database.tenant.nomeEscritorio}", Plano: "${database.tenant.plano}".
2. Leads Cadastrados no CRM:
${database.leads.map(l => `- Empresa: [${l.empresa}], Faturamento: [R$ ${l.faturamento}/ano], Contato: [${l.nome}], Celular: [${l.whatsapp}], Fase CRM: [${l.fase}], SDR Análise: [${l.analiseSDR || "Sem análise"}], Probabilidade do Negócio: [${l.probabilidade}%]`).join("\n")}

3. Carteira de Clientes Ativos do Escritório:
${database.clientes.map(c => `- Cliente PJ: [${c.razaoSocial}], Nome Fantasia: [${c.nomeFantasia}], CNPJ: [${c.cnpjCpf}], Regime Tributário: [${c.regimeTributario}], Health Score: [${c.healthScore}/100], Risco Geral Fiscal: [${c.scoreRisco}%], Responsável: [${c.responsavelContabil}], Faturamento Mensal: [R$ ${c.faturamentoMensal}]`).join("\n")}

4. Obrigações Tributárias Atuais do Módulo Fiscal:
${database.obrigaçoes.map(o => `- Obrigação: [${o.nome}], Cliente ID: [${o.clienteId}], Competência: [${o.competencia}], Vencimento: [${o.vencimento}], Status: [${o.status}], Valor: [${o.valor || "N/A"}]`).join("\n")}

5. Alertas de Mudanças Fiscais e Diário Oficial em Tempo Real (Monitor):
${database.alertas.map(a => `- Fonte: [${a.fonte}]: [${a.titulo}], Impacto: [${a.impacto}]. Regimes afetados: [${a.regimesAfetados.join(", ")}]`).join("\n")}

6. Histórico de cobrança de inadimplência (Agente Inadimplência):
${logsInadimplencia.map(l => `- Cliente: [${l.clienteName}], Data: [${l.data}], Fase: [${l.fase}], Status: [${l.status}]`).join("\n")}
`;

  const ai = getGemini();

  if (!ai) {
    // Dynamic ultra-realistic chatbot answers directly parsed using local standard logic if Gemini is offline
    let resp = "";
    if (question.toLowerCase().includes("risco") || question.toLowerCase().includes("health")) {
      resp = `**Análise de risco baseada no banco de dados do escritório:**

Atualmente, o cliente **Farmácias Preço Justo Eireli** apresenta o maior risco (**Health Score de 45%** e Risco Fiscal calculado em **75%**). Ele está com **2 obrigações em atraso**:
- **SPED Fiscal** (vencido em 20/05/2026)
- **Guia IRRF s/ Folha** (vencida em 20/05/2026, no valor de R$ 18.230,00)

O **Agente Compliance** sugere disparar cobrança automatizada via módulo de inadimplência e travar compensações tributárias até o recebimento do XML regulamentador correspondente.`;
    } else if (question.toLowerCase().includes("inadimplente") || question.toLowerCase().includes("cobrança")) {
      resp = `**Relatório de Inadimplência - Nexus Inadimplência Agent:**

O cliente **Farmácias Preço Justo** (Lucro Real) é o único listado em risco severo de inadimplência ativa neste mês.
O fluxo de cobrança automático já executou as seguintes etapas:
- **Dia 1 (21/05/2026)**: Notificação e lembrete enviado via E-mail e WhatsApp.
- **Dia 5 (25/05/2026)**: Alerta de incidência de juros e multa via WhatsApp.
- **Dia 10 (Hoje)**: Disparo agendado para ligação robotizada e notificação de suspensão temporária dos serviços agendados se o pagamento não compensar no gateway financeiro (Asaas).`;
    } else if (question.toLowerCase().includes("documento") || question.toLowerCase().includes("falta")) {
      resp = `**Dossiê de Pendências de Documentações (Agente de Pendências):**

Verificando a integridade dos diretórios de SPED e notas XML de compras de maio de 2026:
* **Drogaria Preço Justo** (Farmácias Preço Justo Eireli): Faltam integralmente as notas XML de fornecedores de medicamentos importados de Minas Gerais. Sem esses arquivos, o cálculo de substituição tributária (ICMS-ST) do e-Social/SPED Fiscal ficará inconsistente.
* Outros clientes estão com compliance em **95%** de conformidade de upload.`;
    } else if (question.toLowerCase().includes("reforma") || question.toLowerCase().includes("ibs") || question.toLowerCase().includes("cbs")) {
      resp = `**Simulação de Impacto da Reforma Tributária (CBS e IBS):**

De acordo com o mapeamento dinâmico feito pelo **Agente Tributário**:
1. **MetaTech** (Simples Nacional - Serviços de TI): Atualmente recolhe 6% de DAS. Com o novo IBS/CBS, a alíquota padrão estimada está entre 26.5% e 28%. Clientes finais que contratam serviços de TI fora do Lucro Real perderão incentivo de crédito cumulativo, forçando a empresa a avaliar a migração opcional para o regime de Lucro Real se houver grande volume de fornecedores elegíveis.
2. **Horizonte Construtora** (Lucro Presumido - Avulso Custo Construção): Redução de margem estimada em 4.5% se não compensar por meio das deduções de CBS na tributação especial da construção civil.

Gostaria que eu gerasse uma matriz de planejamento fiscal dedicada para um desses regimes?`;
    } else {
      resp = `Olá! Sou o **Nexus IA Copilot**. Estou online analisando a base de dados de **${database.tenant.nomeEscritorio}** em tempo real.

Posso te ajudar com perguntas críticas de gestão contábil, tais como:
- *Quais clientes estão com alta taxa de risco fiscal?*
- *Existe inadimplência ativa com fluxo de cobrança rodando?*
- *Quais guias ou SPEDs estão vencidos na competência de maio de 2026?*
- *Como a transição de CBS/IBS impacta a Drogaria Preço Justo?*

*Nota: Chave de API do Gemini não configurada (Rodando em modo Simulador de IA Avançado).*`;
    }

    return res.json({ answer: resp, isMock: true });
  }

  try {
    const prompt = `Você é o Arquiteto de Software, Especialista Tributário e Copilot de IA de Elite chamado Nexus Copilot.
Trabalha como cérebro operacional do escritório de contabilidade: "${database.tenant.nomeEscritorio}" (CNPJ: ${database.tenant.cnpj}).

Baseando-se estritamente nestes dados reais extraídos das tabelas do servidor abaixo, responda à pergunta do usuário.
Apresente cálculos, nomes das empresas, datas e ações a serem tomadas pelos analistas de forma muito profissional, executiva e altamente estruturada. Escreva em Português do Brasil de forma amigável e clara usando Markdown.

### CONTEXTO DE DADOS REAIS DO ESCRITÓRIO:
${contextText}

### HISTÓRICO DE DIÁLOGO DE COPILOT ANTERIOR (Opcional):
${JSON.stringify(history || [])}

### PERGUNTA DO USUÁRIO:
"${question}"

Responda agora de forma cirúrgica e analítica:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ answer: response.text || "Sem resposta.", isMock: false });
  } catch (err: any) {
    console.error("Erro no Copilot Gemini:", err);
    res.status(500).json({ error: "Erro na IA ao gerar resposta para a sua dúvida contábil." });
  }
});


// Express server hosting static build files
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa"
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  // Express v4 wildcard routing for SPA
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Ensure DNS works well inside environment
dns.setDefaultResultOrder('ipv4first');

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Nexus Contábil 360: Server listening at http://0.0.0.0:${PORT}`);
});
