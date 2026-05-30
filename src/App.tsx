import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar.tsx";
import { 
  RegimeTributario, 
  CRMStage, 
  Lead, 
  Cliente, 
  AtividadeCRM, 
  Documento, 
  ObrigacaoFiscal, 
  AlertaLegislativo, 
  ChatMessage, 
  Tenant 
} from "./types";
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  FileText, 
  ShieldAlert, 
  Zap, 
  Percent, 
  CornerDownRight, 
  Plus, 
  Search, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Send, 
  Sparkles, 
  Code, 
  Database, 
  GitCommit, 
  Coins, 
  ArrowRight,
  Eye,
  Check,
  RotateCw,
  ExternalLink,
  BookOpen
} from "lucide-react";

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<string>("dashboard");

  // Core Entity data states
  const [tenant, setTenant] = useState<Tenant>({
    id: "tenant_nexus_01",
    nomeEscritorio: "Nexus Paulista Contabilidade",
    cnpj: "42.123.456/0001-99",
    plano: "SaaS Enterprise",
    usuariosCount: 18
  });

  const [leads, setLeads] = useState<Lead[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [obrigacoes, setObrigacoes] = useState<ObrigacaoFiscal[]>([]);
  const [alertas, setAlertas] = useState<AlertaLegislativo[]>([]);
  const [dashboardStats, setDashboardStats] = useState<any>(null);

  // Interaction / Loading Indicators
  const [loadingStats, setLoadingStats] = useState<boolean>(true);
  const [submittingLead, setSubmittingLead] = useState<boolean>(false);
  const [sdrLoading, setSdrLoading] = useState<string | null>(null);
  const [dossierLoading, setDossierLoading] = useState<boolean>(false);
  const [ocrLoading, setOcrLoading] = useState<string | null>(null);

  // OCR selected file preview simulation state
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [uploadedFileType, setUploadedFileType] = useState<string>("XML");
  const [uploadedFileCategory, setUploadedFileCategory] = useState<string>("Fiscal");
  const [uploadedFileSize, setUploadedFileSize] = useState<string>("45 KB");

  // Add Lead form State
  const [leadForm, setLeadForm] = useState({
    nome: "",
    empresa: "",
    cnpj: "",
    email: "",
    whatsapp: "",
    cnae: "6201-5/01 - Desenvolvimento de softwares",
    faturamento: 450000,
    funcionarios: 10,
    origem: "Inbound Marketing",
    fase: CRMStage.Lead,
    valorEstimado: 1200,
    responsavel: "Ana Souza"
  });

  // Add Cliente form State
  const [clienteForm, setClienteForm] = useState({
    tipo: "PJ" as "PJ" | "PF",
    razaoSocial: "",
    nomeFantasia: "",
    cnpjCpf: "",
    ie: "",
    im: "",
    cnae: "4771-7/01 - Comércio varejista de medicamentos",
    regimeTributario: RegimeTributario.SimplesNacional,
    porte: "ME / EPP",
    email: "",
    whatsapp: "",
    logradouro: "",
    numero: "",
    bairro: "",
    cidade: "São Paulo",
    uf: "SP",
    cep: "01000-000",
    faturamentoMensal: 65000,
    responsavelContabil: "Carlos Peixoto"
  });

  // CNPJ Dossier simulation scanner state
  const [searchCnpjDossier, setSearchCnpjDossier] = useState<string>("22.333.444/0001-55");
  const [dossierResult, setDossierResult] = useState<any>(null);

  // Copilot Chat Interface State
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init_msg",
      sender: "bot",
      text: "Olá! Sou o **Nexus Copilot**. Estou plugado às tabelas de dados fiscais, CRM e inadimplência do escritório em tempo real. Como posso te auxiliar hoje?\n\nExperimente clicar em uma das sugestões abaixo ou digite sua dúvida!",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // Fetch all entities on load
  const fetchData = async () => {
    try {
      setLoadingStats(true);
      
      const resTenant = await fetch("/api/tenant");
      if (resTenant.ok) setTenant(await resTenant.json());

      const resLeads = await fetch("/api/leads");
      if (resLeads.ok) setLeads(await resLeads.json());

      const resClientes = await fetch("/api/clientes");
      if (resClientes.ok) setClientes(await resClientes.json());

      const resDocs = await fetch("/api/documentos");
      if (resDocs.ok) setDocumentos(await resDocs.json());

      const resObs = await fetch("/api/obrigacoes");
      if (resObs.ok) setObrigacoes(await resObs.json());

      const resAlertas = await fetch("/api/alertas");
      if (resAlertas.ok) setAlertas(await resAlertas.json());

      const resStats = await fetch("/api/dashboard/stats");
      if (resStats.ok) setDashboardStats(await resStats.json());

      setLoadingStats(false);
    } catch (err) {
      console.error("Erro ao puxar dados do servidor:", err);
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Submit Lead CRM Handler
  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingLead(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadForm)
      });
      if (response.ok) {
        // Success
        setLeadForm({
          nome: "",
          empresa: "",
          cnpj: "",
          email: "",
          whatsapp: "",
          cnae: "6201-5/01 - Desenvolvimento de softwares",
          faturamento: 450000,
          funcionarios: 10,
          origem: "Inbound Marketing",
          fase: CRMStage.Lead,
          valorEstimado: 1200,
          responsavel: "Ana Souza"
        });
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmittingLead(false);
    }
  };

  // Submit Cliente (PJ/PF) Handler with automated obligation engines mapping
  const handleCreateCliente = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...clienteForm,
        endereco: {
          logradouro: clienteForm.logradouro,
          numero: clienteForm.numero,
          bairro: clienteForm.bairro,
          cidade: clienteForm.cidade,
          uf: clienteForm.uf,
          cep: clienteForm.cep
        }
      };

      const response = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setClienteForm({
          tipo: "PJ",
          razaoSocial: "",
          nomeFantasia: "",
          cnpjCpf: "",
          ie: "",
          im: "",
          cnae: "4771-7/01 - Comércio varejista de medicamentos",
          regimeTributario: RegimeTributario.SimplesNacional,
          porte: "ME / EPP",
          email: "",
          whatsapp: "",
          logradouro: "",
          numero: "",
          bairro: "",
          cidade: "São Paulo",
          uf: "SP",
          cep: "01000-000",
          faturamentoMensal: 65000,
          responsavelContabil: "Carlos Peixoto"
        });
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Drag and drop and file upload stimulation mock action
  const handleSimulatedFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFileName) return;
    try {
      const response = await fetch("/api/documentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: uploadedFileName,
          tipo: uploadedFileType,
          categoria: uploadedFileCategory,
          tamanho: uploadedFileSize,
          clienteId: clientes[0]?.id || "cli_01"
        })
      });
      if (response.ok) {
        setUploadedFileName("");
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Lead stage updater through API
  const handleUpdateLeadStage = async (leadId: string, nextStage: CRMStage) => {
    try {
      const response = await fetch(`/api/leads/${leadId}`, {
         method: "PATCH",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ fase: nextStage })
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // SDR Intelligent Analysis generator call
  const triggerSDRAnalysis = async (leadId: string) => {
    setSdrLoading(leadId);
    try {
      const response = await fetch(`/api/leads/${leadId}/sdr-analyze`, {
        method: "POST"
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSdrLoading(null);
    }
  };

  // CNPJ Dossier Scanner trigger
  const runCnpjDossierScanner = async () => {
    setDossierLoading(true);
    setDossierResult(null);
    try {
      const response = await fetch("/api/clientes/dossie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ cnpj: searchCnpjDossier })
      });
      if (response.ok) {
        const data = await response.json();
        setDossierResult(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDossierLoading(false);
    }
  };

  // OCR single scanning trigger
  const triggerOCRScan = async (docId: string) => {
    setOcrLoading(docId);
    try {
      const response = await fetch(`/api/documentos/${docId}/ocr`, {
        method: "POST"
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setOcrLoading(null);
    }
  };

  // Toggle single obligation status (Pendente / Entregue)
  const toggleObligation = async (obId: string) => {
    try {
      const response = await fetch(`/api/obrigacoes/${obId}`, {
        method: "PATCH"
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Delete client PJ/PF
  const deleteClient = async (cliId: string) => {
    try {
      const response = await fetch(`/api/clientes/${cliId}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // AI Copilot prompt submissions with history preservation
  const handleCopilotSend = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!customText) setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: textToSend,
          history: chatMessages.slice(-6).map(m => ({ role: m.sender === "user" ? "user" : "model", text: m.text }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botMsg: ChatMessage = {
          id: `bot_${Date.now()}`,
          sender: "bot",
          text: data.answer,
          timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
        };
        setChatMessages(prev => [...prev, botMsg]);
      } else {
        throw new Error();
      }
    } catch {
      setChatMessages(prev => [...prev, {
        id: `err_${Date.now()}`,
        sender: "bot",
        text: "Desculpe, ocorreu uma instabilidade ao conectar no servidor de inteligência contábil.",
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      
      {/* Sidebar navigation component */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        tenantName={tenant.nomeEscritorio} 
        tenantPlano={tenant.plano} 
      />

      {/* Main workspace arena scrollable */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Header Bar */}
        <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 sticky top-0 z-10 shadow-sm">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-emerald-600 font-bold uppercase">NEXUS CONTÁBIL 360 v1.0 Enterprise</span>
            <div className="flex items-center space-x-2">
              <h2 className="font-display font-extrabold text-2xl bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">
                {currentTab === "dashboard" && "Painel Operacional & Financeiro"}
                {currentTab === "crm" && "Pipeline Multicanal / CRM Contábil"}
                {currentTab === "clientes" && "Diretório de Dossiês de Clientes"}
                {currentTab === "documentos" && "Upload de Arquivos & Motor OCR"}
                {currentTab === "legislativo" && "Monitor de Legislação & Alertas"}
                {currentTab === "agentes" && "Central de Multiagentes de IA Sênior"}
                {currentTab === "blueprint" && "Planificação Geral da Arquitetura & Roadmaps"}
              </h2>
            </div>
          </div>
          
          {/* Quick Stats trigger or Sync button */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={fetchData} 
              className="flex items-center space-x-2 bg-white hover:bg-slate-50 transition text-slate-700 font-mono text-xs px-3.5 py-2 rounded-lg border border-slate-200 shadow-sm"
              title="Recarregar base de dados simulada real-time"
            >
              <RotateCw size={14} className={loadingStats ? "animate-spin text-emerald-500" : ""} />
              <span>Sincronizar Banco</span>
            </button>
            <div className="bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-xs py-1.5 px-3 rounded-lg flex items-center space-x-1.5 font-semibold shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold font-mono">100% ONLINE</span>
            </div>
          </div>
        </header>

        {/* Global Loading overlay */}
        {loadingStats && (
          <div className="bg-amber-50 p-2 text-center text-xs font-mono text-amber-700 border-b border-amber-200 flex items-center justify-center space-x-2 animate-pulse">
            <RotateCw size={12} className="animate-spin text-amber-600 animate-duration-1000" />
            <span>Varrendo o banco de dados multi-tenant...</span>
          </div>
        )}

        {/* Tab content switcher container */}
        <div className="p-6 md:p-8 flex-1 space-y-8">
          
          {/* TAB 1: CONTROL DASHBOARD */}
          {currentTab === "dashboard" && (
            <div className="space-y-8 animate-fade-in">
              
              {/* Dashboard metrics widgets cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Metric 1 */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-900/40 hover:border-emerald-500/10 transition-all duration-200 shadow-xl group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">Clientes Ativos</span>
                    <div className="bg-emerald-500/10 p-2.5 rounded-xl group-hover:bg-emerald-500/20 transition-all">
                      <Users size={18} className="text-emerald-400" />
                    </div>
                  </div>
                  <div className="text-3xl font-display font-medium text-white tracking-tight">
                    {dashboardStats?.operational?.clientesAtivos || 0}
                  </div>
                  <div className="mt-2 text-xs font-sans text-slate-400 flex items-center space-x-1">
                    <span className="text-emerald-400 font-mono font-medium">+12% este mês</span>
                    <span>• SLA Global: {dashboardStats?.operational?.slaEntrega || 95}%</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-900/40 hover:border-emerald-500/10 transition-all duration-200 shadow-xl group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">Receita (MRR Recorrente)</span>
                    <div className="bg-emerald-500/10 p-2.5 rounded-xl group-hover:bg-emerald-500/20 transition-all">
                      <Coins size={18} className="text-emerald-400" />
                    </div>
                  </div>
                  <div className="text-3xl font-display font-medium text-white tracking-tight">
                    R$ {(dashboardStats?.financeiro?.receitaMensalEstimada || 0).toLocaleString("pt-BR")}
                  </div>
                  <div className="mt-2 text-xs font-sans text-slate-400 flex items-center space-x-1">
                    <span className="text-emerald-400 font-mono font-medium">{dashboardStats?.financeiro?.mrrGrowth || "+8.4%"}</span>
                    <span>• Ticket Médio: R$ {dashboardStats?.financeiro?.ticketMedio || 0}</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-900/40 hover:border-emerald-500/10 transition-all duration-200 shadow-xl group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">Inadimplência Ativa</span>
                    <div className="bg-rose-500/10 p-2.5 rounded-xl group-hover:bg-rose-500/20 transition-all">
                      <AlertTriangle size={18} className="text-rose-400" />
                    </div>
                  </div>
                  <div className="text-3xl font-display font-medium text-white tracking-tight">
                    {dashboardStats?.financeiro?.inadimplenciaPercent || 0}%
                  </div>
                  <div className="mt-2 text-xs font-sans text-slate-400 flex items-center space-x-1">
                    <span className="text-rose-400 font-mono font-medium">{dashboardStats?.financeiro?.inadimplentesCount || 0} clientes</span>
                    <span>• Cobrança Ativa no Dia 10</span>
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-900/40 hover:border-emerald-500/10 transition-all duration-200 shadow-xl group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">Compromissos Fiscais</span>
                    <div className="bg-amber-500/10 p-2.5 rounded-xl group-hover:bg-amber-500/20 transition-all">
                      <Clock size={18} className="text-amber-400" />
                    </div>
                  </div>
                  <div className="text-3xl font-display font-medium text-white tracking-tight">
                    {dashboardStats?.fiscal?.totalObras || 0} obrig.
                  </div>
                  <div className="mt-2 text-xs font-sans text-slate-400 flex items-center space-x-1">
                    <span className="text-emerald-400 font-mono font-medium">{dashboardStats?.fiscal?.entregues || 0} Entregues</span>
                    <span>• {dashboardStats?.fiscal?.vencidas || 0} em atraso</span>
                  </div>
                </div>

              </div>

              {/* Grid 2-column: Dynamic Charts and Interactive Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left col: Urgent Tax Monitor & Warnings */}
                <div className="lg:col-span-2 space-y-8">
                  
                  {/* Realtime Fiscal Obligation Flow Engine Tracker */}
                  <div className="bg-slate-950 rounded-2xl border border-slate-900/30 overflow-hidden shadow-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-lg font-display font-bold text-white tracking-tight">Motor de Obrigações Fiscais em Andamento</h3>
                        <p className="text-xs text-slate-400 mt-1">Status e controle dinâmico de conformidade legal de todos os regimes ativos</p>
                      </div>
                      <span className="text-xs font-mono text-indigo-400 uppercase bg-indigo-500/15 py-1 px-2.5 rounded">
                        Competência: Maio/2026
                      </span>
                    </div>

                    <div className="space-y-4">
                      {obrigacoes.length === 0 ? (
                        <p className="text-slate-500 font-mono text-sm py-8 text-center bg-slate-900/30 rounded-lg">Selecione Sincronizar Banco para inicializar o fluxo fiscal</p>
                      ) : (
                        obrigacoes.map(ob => {
                          const cli = clientes.find(c => c.id === ob.clienteId);
                          let badgeStatus = "bg-amber-500/10 text-amber-400 border-amber-500/25";
                          if (ob.status === "Entregue") badgeStatus = "bg-emerald-500/10 text-emerald-400 border-emerald-500/25";
                          if (ob.status === "Atrasada") badgeStatus = "bg-rose-500/10 text-rose-400 border-rose-500/25";

                          return (
                            <div 
                              key={ob.id} 
                              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-900/40 bg-slate-900/20 hover:bg-slate-900/40 transition group"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm font-semibold text-white font-sans">{ob.nome}</span>
                                  <span className={`text-[10px] font-mono border px-2 py-0.5 rounded ${badgeStatus}`}>
                                    {ob.status}
                                  </span>
                                </div>
                                <div className="text-xs text-slate-400 font-sans">
                                  Cliente: <span className="text-indigo-400 font-semibold">{cli?.razaoSocial || "Empresa Avulsa"}</span>
                                  {ob.valor ? ` • Valor Previsto: R$ ${ob.valor.toLocaleString("pt-BR")}` : ""}
                                </div>
                              </div>

                              <div className="mt-3 sm:mt-0 flex items-center space-x-4">
                                <div className="text-right text-xs font-mono">
                                  <div className="text-slate-400">Vence em {ob.vencimento}</div>
                                  {ob.codigoAutenticacao && (
                                    <div className="text-emerald-500 text-[10px] tracking-wide truncate max-w-[120px]" title={ob.codigoAutenticacao}>
                                      Autent: {ob.codigoAutenticacao}
                                    </div>
                                  )}
                                </div>
                                
                                <button
                                  onClick={() => toggleObligation(ob.id)}
                                  className={`p-2 rounded-lg border transition ${
                                    ob.status === "Entregue"
                                      ? "bg-slate-950 text-slate-500 border-slate-900 hover:text-rose-400 hover:bg-rose-500/10"
                                      : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-400 hover:text-slate-950"
                                  }`}
                                  title={ob.status === "Entregue" ? "Voltar para Pendente" : "Transmitir obrigação agora fiscalmente"}
                                  id={`toggle-ob-${ob.id}`}
                                >
                                  {ob.status === "Entregue" ? <CornerDownRight size={16} /> : <Check size={16} />}
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Operational Live Active Channels & Integration Bridge */}
                  <div className="bg-slate-950 rounded-2xl border border-slate-900/30 overflow-hidden shadow-xl p-6">
                    <h3 className="text-lg font-display font-bold text-white tracking-tight mb-4">Camada de Integrações & Gateways ERP/Financeiro</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      <div className="bg-slate-900/30 p-3.5 rounded-xl border border-slate-900/40">
                        <div className="text-xs text-slate-500 font-mono">WHATSAPP CLOUD API</div>
                        <div className="font-semibold text-emerald-400 text-sm mt-1">Evolution API</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Status: Conectado</div>
                      </div>

                      <div className="bg-slate-900/30 p-3.5 rounded-xl border border-slate-900/40">
                        <div className="text-xs text-slate-500 font-mono">E-MAIL COMPLIANCE</div>
                        <div className="font-semibold text-emerald-400 text-sm mt-1">Gmail OAuth2</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Faturamento Ativo</div>
                      </div>

                      <div className="bg-slate-900/30 p-3.5 rounded-xl border border-slate-900/40">
                        <div className="text-xs text-slate-500 font-mono">HUB ERP PARCEIRO</div>
                        <div className="font-semibold text-emerald-400 text-sm mt-1">Omie, Bling, CA</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Canais Estabelecidos</div>
                      </div>

                      <div className="bg-slate-900/30 p-3.5 rounded-xl border border-slate-900/40">
                        <div className="text-xs text-slate-500 font-mono">GATEWAY FINANCEIRO</div>
                        <div className="font-semibold text-amber-400 text-sm mt-1">Asaas API</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Parcial • Inter-Ped.</div>
                      </div>

                    </div>
                  </div>

                </div>

                {/* Right col: Nexus Copilot Dock with dynamic suggestions */}
                <div className="space-y-8">
                  
                  <div className="bg-slate-950 rounded-2xl border border-emerald-500/10 overflow-hidden shadow-xl flex flex-col md:max-h-[560px]">
                    <div className="bg-gradient-to-r from-emerald-950/40 to-slate-950 p-5 border-b border-slate-900 flex justify-between items-center shrink-0">
                      <div className="flex items-center space-x-2.5">
                        <div className="bg-emerald-500/10 p-2 rounded-lg">
                          <Sparkles size={18} className="text-emerald-400" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-white text-sm">Nexus Copilot (RAG IA)</h4>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest leading-none">Agente Ativo Conectado</span>
                        </div>
                      </div>
                    </div>

                    {/* Chat Messages flow */}
                    <div className="p-5 flex-1 min-h-[220px] max-h-[300px] overflow-y-auto space-y-4">
                      {chatMessages.map(msg => (
                        <div 
                          key={msg.id} 
                          className={`flex flex-col max-w-[85%] ${
                            msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                          }`}
                        >
                          <div 
                            className={`p-3.5 rounded-xl text-xs leading-relaxed font-sans ${
                              msg.sender === "user" 
                                ? "bg-emerald-500 text-slate-950 rounded-tr-none font-medium" 
                                : "bg-slate-900 text-slate-300 rounded-tl-none border border-slate-800"
                            }`}
                            style={{ whiteSpace: "pre-wrap" }}
                          >
                            {msg.text}
                          </div>
                          <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">{msg.timestamp}</span>
                        </div>
                      ))}
                      {chatLoading && (
                        <div className="mr-auto flex items-center space-x-2 bg-slate-900 p-3.5 rounded-xl text-xs font-mono text-emerald-400 border border-slate-800">
                          <RotateCw size={12} className="animate-spin" />
                          <span>Agentes inteligindo resposta...</span>
                        </div>
                      )}
                    </div>

                    {/* Preset prompt RAG pills */}
                    <div className="px-5 py-3 border-t border-slate-900 bg-slate-950/60 shrink-0">
                      <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">Sugestões de Perguntas Rápidas:</div>
                      <div className="flex flex-col gap-1.5">
                        <button
                          onClick={() => handleCopilotSend("Quais clientes estão em risco e atrasaram o SPED?")}
                          className="text-[11px] text-left text-slate-400 hover:text-emerald-400 bg-slate-900/60 hover:bg-slate-900 p-2 rounded border border-slate-900 hover:border-emerald-500/25 transition overflow-hidden text-ellipsis whitespace-nowrap"
                          disabled={chatLoading}
                          id="suggest-risk"
                        >
                          👉 "Quais clientes estão em risco?"
                        </button>
                        <button
                          onClick={() => handleCopilotSend("Quem está inadimplente e quais cobranças foram disparadas?")}
                          className="text-[11px] text-left text-slate-400 hover:text-emerald-400 bg-slate-900/60 hover:bg-slate-900 p-2 rounded border border-slate-900 hover:border-emerald-500/25 transition overflow-hidden text-ellipsis whitespace-nowrap"
                          disabled={chatLoading}
                          id="suggest-inadimplente"
                        >
                          👉 "Quem está inadimplente?"
                        </button>
                        <button
                          onClick={() => handleCopilotSend("Qual o impacto do IBS e do CBS para a MetaTech?")}
                          className="text-[11px] text-left text-slate-400 hover:text-emerald-400 bg-slate-900/60 hover:bg-slate-900 p-2 rounded border border-slate-900 hover:border-emerald-500/25 transition overflow-hidden text-ellipsis whitespace-nowrap"
                          disabled={chatLoading}
                          id="suggest-reforma"
                        >
                          👉 "Impacto do IBS/CBS nos regimes?"
                        </button>
                      </div>
                    </div>

                    {/* Chat input box */}
                    <div className="p-4 bg-slate-950 border-t border-slate-900 shrink-0">
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleCopilotSend();
                        }}
                        className="flex space-x-2"
                      >
                        <input 
                          type="text" 
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Pergunte sobre risco, faturamento ou taxas..."
                          className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-white"
                          disabled={chatLoading}
                          id="copilot-text-input"
                        />
                        <button 
                          type="submit" 
                          className="bg-emerald-500 hover:bg-emerald-400 transition text-slate-950 px-3.5 py-2.5 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-50"
                          disabled={chatLoading}
                          id="copilot-send-button"
                        >
                          <Send size={15} />
                        </button>
                      </form>
                    </div>

                  </div>

                  {/* Legal monitor snapshot (Receita context) */}
                  <div className="bg-slate-950 rounded-2xl border border-slate-900/30 overflow-hidden shadow-xl p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="text-xs font-mono tracking-widest text-slate-500 uppercase">Alertas Legislação Recentes</div>
                      <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span>
                    </div>
                    {alertas.map(al => (
                      <div key={al.id} className="border-l-2 border-emerald-500 pl-3 py-1 space-y-1">
                        <div className="text-xs font-semibold text-white">{al.titulo}</div>
                        <p className="text-[10px] text-slate-400 line-clamp-2">{al.descricao}</p>
                        <div className="text-[9px] font-mono text-emerald-400">{al.fonte} • {al.data}</div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 2: PIPELINE CRM */}
          {currentTab === "crm" && (
            <div className="space-y-8 animate-fade-in" id="crm-tab-view">
              
              {/* ACP Funnel Stats overview top bar */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-display font-medium text-white">Pipeline de Vendas & Módulo SDR Inteligente</h3>
                  <p className="text-xs text-slate-400 mt-1">Englobando atração com cálculo de viabilidade e análise de CNPJ integrados</p>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-mono">
                  <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                    <span className="text-slate-500">CONVERSÃO:</span> <span className="text-emerald-400 font-bold">{dashboardStats?.comercial?.conversão || 22.4}%</span>
                  </div>
                  <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                    <span className="text-slate-500">CAC MÉDIO:</span> <span className="text-emerald-400 font-bold">R$ {dashboardStats?.comercial?.cacMedio || 450}</span>
                  </div>
                  <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                    <span className="text-slate-500">ROI MKT:</span> <span className="text-emerald-400 font-bold">{dashboardStats?.comercial?.roiMarketing || "4.8x"}</span>
                  </div>
                </div>
              </div>

              {/* CRM Lead Addition Form + Pipeline Lanes Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                
                {/* Addition Form panel Left */}
                <div className="xl:col-span-1 bg-slate-950 rounded-2xl border border-slate-900/30 p-6 space-y-6 max-h-fit">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-mono font-bold text-xs">
                      +
                    </div>
                    <span className="font-display font-bold text-white text-sm">Adicionar Novo Lead</span>
                  </div>

                  <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="text-slate-400 block font-medium">Nome do Responsável comercial</label>
                      <input 
                        type="text" 
                        required
                        value={leadForm.nome}
                        onChange={(e) => setLeadForm({ ...leadForm, nome: e.target.value })}
                        placeholder="Ex: João da Silva"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white"
                        id="lead-input-nome"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block font-medium">Empresa / Razão Social</label>
                      <input 
                        type="text" 
                        required
                        value={leadForm.empresa}
                        onChange={(e) => setLeadForm({ ...leadForm, empresa: e.target.value })}
                        placeholder="Ex: BossaTech Ltda"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white"
                        id="lead-input-empresa"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block font-medium">CNPJ (Opcional)</label>
                      <input 
                        type="text"
                        value={leadForm.cnpj}
                        onChange={(e) => setLeadForm({ ...leadForm, cnpj: e.target.value })}
                        placeholder="00.000.000/0001-00"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white shadow-inner font-mono"
                        id="lead-input-cnpj"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-slate-400 block font-medium">Email corporativo</label>
                        <input 
                          type="email" 
                          required
                          value={leadForm.email}
                          onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                          placeholder="contato@company.com"
                          className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white"
                          id="lead-input-email"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block font-medium">WhatsApp</label>
                        <input 
                          type="text" 
                          required
                          value={leadForm.whatsapp}
                          onChange={(e) => setLeadForm({ ...leadForm, whatsapp: e.target.value })}
                          placeholder="(11) 98765-4321"
                          className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white"
                          id="lead-input-whatsapp"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block font-medium">Faturamento Estimado Anual</label>
                      <input 
                        type="number" 
                        required
                        value={leadForm.faturamento}
                        onChange={(e) => setLeadForm({ ...leadForm, faturamento: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2.5 text-white font-mono"
                        id="lead-input-faturamento"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-slate-400 block font-bold">Fase Inicial</label>
                        <select
                          value={leadForm.fase}
                          onChange={(e) => setLeadForm({ ...leadForm, fase: e.target.value as CRMStage })}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2 text-white"
                          id="lead-select-fase"
                        >
                          {Object.values(CRMStage).map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block font-bold">Estimativa Contrato</label>
                        <input 
                          type="number" 
                          value={leadForm.valorEstimado}
                          onChange={(e) => setLeadForm({ ...leadForm, valorEstimado: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg p-2 text-white font-mono"
                          id="lead-input-valor-estimado"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={submittingLead}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 transition text-slate-950 font-bold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2"
                      id="lead-submit-button"
                    >
                      {submittingLead ? (
                        <RotateCw size={14} className="animate-spin" />
                      ) : (
                        <span>Inserir no Pipeline</span>
                      )}
                    </button>
                  </form>
                </div>

                {/* Right Pipeline Grid of stages */}
                <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.values(CRMStage).slice(0, 4).map(stage => {
                    const stageLeads = leads.filter(l => l.fase === stage);
                    const totalValue = stageLeads.reduce((su, l) => su + l.valorEstimado, 0);

                    return (
                      <div key={stage} className="bg-slate-950 rounded-2xl border border-slate-900/40 p-4 flex flex-col min-h-[460px]">
                        <div className="flex justify-between items-center pb-3 border-b border-slate-900">
                          <div>
                            <span className="font-display font-bold text-white text-sm block">{stage}</span>
                            <span className="text-[10px] text-slate-500 font-mono">VALOR: R$ {totalValue.toLocaleString("pt-BR")}</span>
                          </div>
                          <span className="bg-emerald-500/10 text-emerald-400 font-mono font-bold text-xs py-0.5 px-2 rounded-full">
                            {stageLeads.length}
                          </span>
                        </div>

                        {/* Leads Cards Container scrollable */}
                        <div className="flex-1 overflow-y-auto pt-4 space-y-3">
                          {stageLeads.length === 0 ? (
                            <div className="text-center py-10 text-[11px] font-mono text-slate-600">Arraste ou insira leads nesta fase</div>
                          ) : (
                            stageLeads.map(l => (
                              <div 
                                key={l.id} 
                                className="bg-slate-900/50 hover:bg-slate-900 border border-slate-900 hover:border-emerald-500/10 transition-all rounded-xl p-3.5 space-y-3"
                              >
                                <div>
                                  <div className="flex justify-between items-start">
                                    <span className="font-sans font-semibold text-white text-xs">{l.empresa}</span>
                                    <span className="text-[10px] font-mono text-emerald-400">R$ {l.valorEstimado}</span>
                                  </div>
                                  <div className="text-[10px] text-slate-400 mt-1">{l.nome} • {l.whatsapp}</div>
                                </div>

                                <div className="p-2.5 rounded bg-slate-950/80 border border-slate-900 space-y-1.5">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-mono text-slate-500 uppercase">Inteligência SDR (IA):</span>
                                    <button 
                                      onClick={() => triggerSDRAnalysis(l.id)}
                                      className="text-[9px] font-mono text-emerald-400 hover:underline flex items-center space-x-1"
                                      disabled={sdrLoading === l.id}
                                      id={`trigger-sdr-${l.id}`}
                                    >
                                      {sdrLoading === l.id ? (
                                        <RotateCw size={10} className="animate-spin" />
                                      ) : (
                                        <><span>Analisar</span> <Sparkles size={8} /></>
                                      )}
                                    </button>
                                  </div>
                                  {l.analiseSDR ? (
                                    <p className="text-[9px] text-slate-300 line-clamp-4 leading-relaxed font-sans">{l.analiseSDR}</p>
                                  ) : (
                                    <span className="text-[9px] font-mono text-slate-600 block italic">Aguardando auditoria SDR</span>
                                  )}
                                </div>

                                {/* Drag-and-drop action step simulation bar links */}
                                <div className="border-t border-slate-900/60 pt-2.5 flex justify-between items-center">
                                  <span className="text-[9px] text-slate-500 font-mono">Probabilidade: {l.probabilidade}%</span>
                                  
                                  <div className="flex items-center space-x-1">
                                    {/* Select dynamic state changes */}
                                    <select
                                      value={l.fase}
                                      onChange={(e) => handleUpdateLeadStage(l.id, e.target.value as CRMStage)}
                                      className="text-[9px] bg-slate-950 text-slate-300 rounded border border-slate-800 p-0.5 focus:outline-none"
                                      id={`change-stage-${l.id}`}
                                    >
                                      {Object.values(CRMStage).map(val => (
                                        <option key={val} value={val}>{val}</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>

                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

            </div>
          )}

          {/* TAB 3: CLIENTES */}
          {currentTab === "clientes" && (
            <div className="space-y-8 animate-fade-in" id="clientes-tab-view">
              
              {/* Dossie Scanner & CNPJ API Lookup Integration Simulator */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40 space-y-6">
                <div>
                  <h3 className="text-lg font-display font-bold text-white">Dossiê Automático de CNPJ com Inteligência Tributária</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Insira um CNPJ para varrer em tempo real a Receita Federal, Google Maps, LinkedIn e identificar oportunidades de recuperação de impostos
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                  <input 
                    type="text"
                    value={searchCnpjDossier}
                    onChange={(e) => setSearchCnpjDossier(e.target.value)}
                    placeholder="CNPJ ou termo de busca..."
                    className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-xl px-4 py-3 text-xs text-white uppercase font-mono tracking-wider"
                    id="cnpj-dossier-input"
                  />
                  <button
                    onClick={runCnpjDossierScanner}
                    disabled={dossierLoading}
                    className="bg-emerald-500 hover:bg-emerald-400 transition text-slate-950 font-bold font-sans text-xs px-6 py-3 rounded-xl flex items-center justify-center space-x-2"
                    id="cnpj-scanner-btn"
                  >
                    {dossierLoading ? (
                      <RotateCw size={14} className="animate-spin" />
                    ) : (
                      <>
                        <Search size={14} />
                        <span>Gerar Dossiê Inteligente</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Dossier Results visualization */}
                {dossierResult && (
                  <div className="bg-slate-900/30 p-6 rounded-xl border border-slate-900 bg-gradient-to-tr from-slate-950 to-slate-900 space-y-6 animate-fade-in">
                    
                    {/* Header values */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-900">
                      <div>
                        <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">RESULTADO DA VARREDURA APIS</div>
                        <h4 className="text-lg font-display font-bold text-white mt-1">Dossiê Completo: {dossierResult.cnpj}</h4>
                        <div className="text-xs text-slate-400 mt-0.5">Situação Cadastral: <span className="font-semibold text-emerald-400">{dossierResult.receitaFederalStatus}</span></div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {dossierResult.isMock && (
                          <span className="text-[9px] font-mono bg-amber-500/10 text-amber-500 py-1 px-2.5 rounded border border-amber-500/20">
                            Modo Simulador Estimado
                          </span>
                        )}
                        <span className="text-[10px] font-sans font-semibold bg-emerald-500/10 text-emerald-400 py-1 px-2.5 rounded border border-emerald-500/20">
                          Score Geral: Aprovado
                        </span>
                      </div>
                    </div>

                    {/* Score Pillars */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      <div className="bg-slate-950 p-4 rounded-lg border border-slate-900">
                        <div className="text-xs text-slate-500 font-mono">SCORE EMPRESA</div>
                        <div className="text-2xl font-display font-bold text-white mt-1">{dossierResult.scores?.score_empresa || 85}%</div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${dossierResult.scores?.score_empresa || 85}%` }}></div>
                        </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-lg border border-slate-900">
                        <div className="text-xs text-slate-500 font-mono">PRESENÇA DIGITAL</div>
                        <div className="text-2xl font-display font-bold text-white mt-1">{dossierResult.scores?.score_digital || 70}%</div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${dossierResult.scores?.score_digital || 70}%` }}></div>
                        </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-lg border border-slate-900">
                        <div className="text-xs text-slate-500 font-mono">SAÚDE FINANCEIRA</div>
                        <div className="text-2xl font-display font-bold text-white mt-1">{dossierResult.scores?.score_financeiro || 80}%</div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${dossierResult.scores?.score_financeiro || 80}%` }}></div>
                        </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-lg border border-slate-900">
                        <div className="text-xs text-slate-500 font-mono">ÍNDICE DE RISCO</div>
                        <div className="text-2xl font-display font-bold text-rose-400 mt-1">{dossierResult.scores?.score_risco || 15}%</div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-rose-400 h-full rounded-full" style={{ width: `${dossierResult.scores?.score_risco || 15}%` }}></div>
                        </div>
                      </div>

                    </div>

                    {/* Metadata Scanned */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-900">
                        <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Metadados do Scan de Segurança:</div>
                        <ul className="text-xs space-y-2 text-slate-300 font-sans">
                          <li>💼 <b>Atividade Econômica CNAE:</b> {dossierResult.cnae}</li>
                          <li>🌐 <b>LinkedIn & Reputação:</b> {dossierResult.linkedinScore}</li>
                          <li>📍 <b>Google Maps Street View:</b> {dossierResult.mapsStatus}</li>
                          <li>💻 <b>Website Coorporativo:</b> <a href={dossierResult.siteInstitucional} target="_blank" rel="noreferrer" className="text-emerald-400 underline">{dossierResult.siteInstitucional}</a></li>
                        </ul>
                      </div>

                      <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-900">
                        <div className="text-xs text-slate-400 font-mono uppercase tracking-wider text-emerald-400">🚨 Oportunidades Fiscais Mapeadas (CBS, IBS & Monofásicos):</div>
                        <ul className="text-xs space-y-2 text-slate-300 font-sans list-disc list-inside">
                          {dossierResult.recuperacoesFiscaisProvaveis?.map((rec: string, idx: number) => (
                            <li key={idx}><b>{rec}</b></li>
                          )) || <li>Recuperação de tributos pelo regime não elegível atualmente.</li>}
                        </ul>
                      </div>

                    </div>

                  </div>
                )}

              </div>

              {/* Company Insertion and Directory Grid split */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Form to insert PF/PJ actively */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div className="flex items-center space-x-2">
                    <span className="font-display font-bold text-white text-base">Novo Cadastro PF/PJ</span>
                  </div>

                  <form onSubmit={handleCreateCliente} className="space-y-4 text-xs">
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400 block mb-1">Tipo de Cadastro</label>
                        <select 
                          value={clienteForm.tipo} 
                          onChange={(e) => setClienteForm({ ...clienteForm, tipo: e.target.value as "PJ" | "PF" })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                          id="client-select-tipo"
                        >
                          <option value="PJ">Pessoa Jurídica (PJ)</option>
                          <option value="PF">Pessoa Física (PF)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">CNPJ / CPF</label>
                        <input 
                          type="text" 
                          required
                          value={clienteForm.cnpjCpf}
                          onChange={(e) => setClienteForm({ ...clienteForm, cnpjCpf: e.target.value })}
                          placeholder="00.000.000/0001-00"
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white font-mono"
                          id="client-input-cnpj"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block">Razão Social</label>
                      <input 
                        type="text" 
                        required
                        value={clienteForm.razaoSocial}
                        onChange={(e) => setClienteForm({ ...clienteForm, razaoSocial: e.target.value })}
                        placeholder="Razão Social"
                        className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                        id="client-input-razao"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 block">Nome Fantasia</label>
                      <input 
                        type="text" 
                        required
                        value={clienteForm.nomeFantasia}
                        onChange={(e) => setClienteForm({ ...clienteForm, nomeFantasia: e.target.value })}
                        placeholder="Nome Fantasia"
                        className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                        id="client-input-fantasia"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400 block mb-1">Insc. Estadual</label>
                        <input 
                          type="text" 
                          value={clienteForm.ie}
                          onChange={(e) => setClienteForm({ ...clienteForm, ie: e.target.value })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                          id="client-input-ie"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Regime Tributário</label>
                        <select 
                          value={clienteForm.regimeTributario}
                          onChange={(e) => setClienteForm({ ...clienteForm, regimeTributario: e.target.value as RegimeTributario })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                          id="client-select-regime"
                        >
                          {Object.values(RegimeTributario).map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400 block mb-1">Empresa Porte</label>
                        <input 
                          type="text" 
                          value={clienteForm.porte}
                          onChange={(e) => setClienteForm({ ...clienteForm, porte: e.target.value })}
                          placeholder="Porte"
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                          id="client-input-porte"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Faturamento Mensal</label>
                        <input 
                          type="number"
                          value={clienteForm.faturamentoMensal}
                          onChange={(e) => setClienteForm({ ...clienteForm, faturamentoMensal: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white font-mono"
                          id="client-input-faturamento"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 bg-slate-900/30 p-2.5 rounded-xl border border-slate-900">
                      <div className="col-span-3 text-[10px] text-slate-500 font-mono">ENDEREÇO INTEGRAÇÃO</div>
                      <input 
                        type="text" 
                        placeholder="Logradouro" 
                        value={clienteForm.logradouro}
                        onChange={(e) => setClienteForm({ ...clienteForm, logradouro: e.target.value })}
                        className="col-span-2 bg-slate-900 border border-slate-800 p-1.5 rounded text-[11px] text-white"
                        id="client-input-logradouro"
                      />
                      <input 
                        type="text" 
                        placeholder="Número" 
                        value={clienteForm.numero}
                        onChange={(e) => setClienteForm({ ...clienteForm, numero: e.target.value })}
                        className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[11px] text-white"
                        id="client-input-numero"
                      />
                      <input 
                        type="text" 
                        placeholder="Bairro" 
                        value={clienteForm.bairro}
                        onChange={(e) => setClienteForm({ ...clienteForm, bairro: e.target.value })}
                        className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[11px] text-white"
                        id="client-input-bairro"
                      />
                      <input 
                        type="text" 
                        placeholder="Cidade" 
                        value={clienteForm.cidade}
                        onChange={(e) => setClienteForm({ ...clienteForm, cidade: e.target.value })}
                        className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[11px] text-white"
                        id="client-input-cidade"
                      />
                      <input 
                        type="text" 
                        placeholder="UF" 
                        value={clienteForm.uf}
                        onChange={(e) => setClienteForm({ ...clienteForm, uf: e.target.value })}
                        className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[11px] text-white"
                        id="client-input-uf"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-emerald-500 hover:bg-emerald-400 transition text-slate-950 font-bold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2"
                      id="client-submit-btn"
                    >
                      <Plus size={14} />
                      <span>Cadastrar Cliente & Ativar Motor</span>
                    </button>
                  </form>
                </div>

                {/* Directory table right */}
                <div className="lg:col-span-2 bg-slate-950 rounded-2xl border border-slate-900/40 p-6 overflow-hidden">
                  <h4 className="text-base font-display font-bold text-white mb-4">Empresas e Indivíduos no Dossiê Ativo</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-400" id="clients-table-directory">
                      <thead className="bg-slate-900/40 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-900">
                        <tr>
                          <th className="p-3">Razão Social / Nome</th>
                          <th className="p-3">CNPJ / CPF</th>
                          <th className="p-3">Regime</th>
                          <th className="p-3">Médio Mensal</th>
                          <th className="p-3">Health / Risco</th>
                          <th className="p-3">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900/60 font-sans">
                        {clientes.map(cli => (
                          <tr key={cli.id} className="hover:bg-slate-900/30 transition">
                            <td className="p-3">
                              <div className="font-semibold text-white">{cli.nomeFantasia}</div>
                              <div className="text-[10px] text-slate-500 max-w-[170px] truncate" title={cli.razaoSocial}>{cli.razaoSocial}</div>
                            </td>
                            <td className="p-3 font-mono">{cli.cnpjCpf}</td>
                            <td className="p-3 text-emerald-400 font-medium">{cli.regimeTributario}</td>
                            <td className="p-3 font-mono">R$ {cli.faturamentoMensal.toLocaleString("pt-BR")}</td>
                            <td className="p-3">
                              <div className="flex items-center space-x-1">
                                <span className={`w-2 h-2 rounded-full ${cli.healthScore > 80 ? 'bg-emerald-500' : cli.healthScore > 50 ? 'bg-amber-500' : 'bg-rose-500'}`}></span>
                                <span className="font-mono text-slate-300 font-bold">{cli.healthScore}%</span>
                              </div>
                              <div className="text-[10px] text-slate-500">Risco: {cli.scoreRisco}%</div>
                            </td>
                            <td className="p-3">
                              <button
                                onClick={() => deleteClient(cli.id)}
                                className="text-rose-400 hover:text-rose-300 font-mono text-[11px] underline"
                                id={`del-client-${cli.id}`}
                              >
                                Excluir
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 4: DOCUMENTOS OCR */}
          {currentTab === "documentos" && (
            <div className="space-y-8 animate-fade-in" id="documents-tab-view">
              
              {/* Double Column layout for Upload Simulation + Active PDF list */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left side File Drag and drop simulate component */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40 space-y-6">
                  <div>
                    <h3 className="text-lg font-display font-bold text-white">Engine Inteligente de OCR</h3>
                    <p className="text-xs text-slate-400 mt-1">Simule o upload de arquivos XML fiscais, guias e extratos PDF para varredura e processamento via IA</p>
                  </div>

                  <form onSubmit={handleSimulatedFileUpload} className="space-y-4">
                    <div className="border-2 border-dashed border-slate-800 rounded-xl p-6 hover:border-emerald-500/25 transition bg-slate-900/10 flex flex-col items-center justify-center text-center space-y-2 group">
                      <Upload className="text-slate-600 group-hover:text-emerald-400 transition" size={32} />
                      <div className="text-xs font-semibold text-slate-300">Arraste seus comprovantes ou clique para buscar</div>
                      <div className="text-[10px] text-slate-500 font-mono">Aceita XML, PDF, XLSX, CSV e Imagens de até 50MB</div>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div>
                        <label className="text-slate-400 block mb-1">Nome do Arquivo Simulador</label>
                        <input 
                          type="text" 
                          required
                          value={uploadedFileName}
                          onChange={(e) => setUploadedFileName(e.target.value)}
                          placeholder="nf_entrada_servico_co_032.xml"
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-white font-mono"
                          id="ocr-file-name"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-slate-400 block mb-1">Extensão</label>
                          <select 
                            value={uploadedFileType} 
                            onChange={(e) => setUploadedFileType(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                            id="ocr-file-type"
                          >
                            <option value="XML">XML</option>
                            <option value="PDF">PDF</option>
                            <option value="XLSX">XLSX</option>
                            <option value="CSV">CSV</option>
                            <option value="Imagem">Imagem (PNG/JPG)</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Categoria de Destino</label>
                          <select 
                            value={uploadedFileCategory} 
                            onChange={(e) => setUploadedFileCategory(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white"
                            id="ocr-file-category"
                          >
                            <option value="Fiscal">Fiscal</option>
                            <option value="Financeiro">Financeiro</option>
                            <option value="Trabalhista">Trabalhista</option>
                            <option value="Contrato">Contrato de Serviço</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-emerald-500 hover:bg-emerald-400 transition text-slate-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-xs"
                      id="ocr-trigger-upload-btn"
                    >
                      <Plus size={14} />
                      <span>Adicionar ao Módulo de Documentos</span>
                    </button>
                  </form>
                </div>

                {/* Right side listing active documents processed or pending scanning */}
                <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-900/40 space-y-6">
                  <div>
                    <h3 className="text-lg font-display font-bold text-white">Visualizador de Documentos & Status OCR</h3>
                    <p className="text-xs text-slate-400 mt-1">Extraia metadados em lote. Atualmente sincronizado à pasta raiz do tenant</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {documentos.map(doc => (
                      <div 
                        key={doc.id} 
                        className="bg-slate-900/30 p-4 rounded-xl border border-slate-900 hover:border-emerald-500/10 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center space-x-2.5">
                            <span className="font-sans font-semibold text-white text-xs">{doc.nome}</span>
                            <span className="text-[9px] bg-slate-950 border border-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded">
                              {doc.tipo} • {doc.categoria}
                            </span>
                            <span className={`text-[9px] font-mono font-medium px-2 py-0.5 rounded ${doc.statusOCR === "Processado" ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-500'}`}>
                              OCR: {doc.statusOCR}
                            </span>
                          </div>
                          
                          <div className="text-[10px] text-slate-500 font-mono">
                            Tamanho: {doc.tamanho} • Recebido em: {new Date(doc.dataEnvio).toLocaleDateString("pt-BR")}
                          </div>

                          {/* OCR extracted values block */}
                          {Object.keys(doc.dadosExtraidos || {}).length > 0 && (
                            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/50 mt-2.5 space-y-2 text-[11px] font-mono">
                              <div className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider">Dados Extraídos por IA (Multimodal):</div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                <div><span className="text-slate-500">Valor Total:</span> <span className="text-white block font-sans">R$ {doc.dadosExtraidos?.valorTotal?.toLocaleString("pt-BR")}</span></div>
                                <div><span className="text-slate-500">Impostos extraídos:</span> <span className="text-white block font-sans">R$ {doc.dadosExtraidos?.impostos?.toLocaleString("pt-BR")}</span></div>
                                <div><span className="text-slate-500">CNPJ Emissor:</span> <span className="text-white block truncate">{doc.dadosExtraidos?.cnpjEmissor || "Isento"}</span></div>
                                <div><span className="text-slate-500">Emissão:</span> <span className="text-white block">{doc.dadosExtraidos?.dataEmissao || "Indefinida"}</span></div>
                              </div>
                              <div className="border-t border-slate-900/80 pt-1.5 mt-1.5">
                                <span className="text-slate-500">Serviço/Descrição:</span> <span className="text-slate-300 font-sans block">{doc.dadosExtraidos?.descricao}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* OCR Trigger button */}
                        <div className="shrink-0 flex items-center space-x-2 md:self-end">
                          <button
                            onClick={() => triggerOCRScan(doc.id)}
                            disabled={ocrLoading === doc.id}
                            className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center space-x-1.5 transition ${
                              doc.statusOCR === "Processado" 
                                ? "bg-slate-950 text-slate-500 border-slate-900 hover:text-emerald-400"
                                : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20"
                            }`}
                            id={`trigger-ocr-scan-${doc.id}`}
                          >
                            {ocrLoading === doc.id ? (
                              <RotateCw size={13} className="animate-spin" />
                            ) : (
                              <>
                                <Sparkles size={13} />
                                <span>{doc.statusOCR === "Processado" ? "Passar OCR Novamente" : "Auto OCR com IA"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: LEGISLATIVO MONITOR */}
          {currentTab === "legislativo" && (
            <div className="space-y-8 animate-fade-in" id="legislativo-tab-view">
              
              {/* Daily Scan status header */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-display font-medium text-white">Monitor de Legislação e Diário Oficial em Tempo Real</h3>
                  <p className="text-xs text-slate-400">Varreduras programadas executando diariamente na Receita Federal, Portal SPED, CONFAZ e Diário Oficial.</p>
                </div>
                <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl text-emerald-400 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Última Varredura Legal: Hoje 06:14 AM</span>
                </div>
              </div>

              {/* Grid split alerts and simulated timeline logs */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* News feed listing */}
                <div className="lg:col-span-2 space-y-6">
                  <h4 className="text-base font-display font-bold text-white mb-2">Mudanças Regulatórias & Atas Fiscais Detectadas</h4>
                  {alertas.length === 0 ? (
                    <p className="text-slate-500 font-mono py-12 text-center bg-slate-900/10 border border-slate-900 rounded-lg">Sem alertas no feed</p>
                  ) : (
                    alertas.map(al => (
                      <div key={al.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-900/40 hover:border-emerald-500/10 transition shadow-md grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-1 space-y-2">
                          <span className={`text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded uppercase border ${
                            al.impacto === "Alto" 
                              ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                              : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                          }`}>
                            IMPACTO {al.impacto}
                          </span>
                          <div className="text-slate-500 font-mono text-[10px]">Fonte: {al.fonte}</div>
                          <div className="text-slate-500 font-mono text-[10px]">Identificado: {al.data}</div>
                        </div>

                        <div className="md:col-span-3 space-y-2 text-xs">
                          <div className="font-sans font-bold text-white text-sm">{al.titulo}</div>
                          <p className="text-slate-300 font-sans leading-relaxed text-xs">{al.descricao}</p>
                          <div className="pt-2 border-t border-slate-900 flex flex-wrap gap-1.5 items-center">
                            <span className="text-[10px] font-mono text-slate-500 mr-1.5 uppercase">Regimes Afetados:</span>
                            {al.regimesAfetados.map((v, i) => (
                              <span key={i} className="text-[9px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded">
                                {v}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Right sidebar with simulated legal compliance logs */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div>
                    <h4 className="text-base font-display font-bold text-white">Compliance Logs - Auditoria Legal</h4>
                    <p className="text-xs text-slate-400 mt-1">Conexões robotizadas automáticas efetuando varreduras de pendência ativa</p>
                  </div>

                  <div className="space-y-4 font-mono text-[11px] leading-relaxed">
                    <div className="text-slate-500 select-none">// Cron executado de hora em hora:</div>
                    <div className="flex items-start space-x-2 text-emerald-400">
                      <span className="text-emerald-500 shrink-0">🟢</span>
                      <div>[02:00] Verificação do e-CAC concluída. Carteira do Simples e Lucro Real limpa.</div>
                    </div>
                    <div className="flex items-start space-x-2 text-emerald-400">
                      <span className="text-emerald-500 shrink-0">🟢</span>
                      <div>[04:15] Pesquisa SPED Fiscal de Medicamentos e Autopeças de maio finalizada com sucesso.</div>
                    </div>
                    <div className="flex items-start space-x-2 text-rose-400">
                      <span className="text-rose-500 shrink-0">🔴</span>
                      <div>[05:30] Alerta de Falha de Enquadramento CPF: Farmácias Preço Justo Eireli - Pendente e-Social folha complementar.</div>
                    </div>
                    <div className="flex items-start space-x-2 text-emerald-400">
                      <span className="text-emerald-500 shrink-0">🟢</span>
                      <div>[06:00] Monitor Tributário: Varredura de diários da união não encontraram novas alterações para CBS hoje.</div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 6: MULTIAGENTS */}
          {currentTab === "agentes" && (
            <div className="space-y-8 animate-fade-in" id="agentes-tab-view">
              
              {/* Agent Team roster and roles showcase */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40 space-y-2">
                <h3 className="text-lg font-display font-medium text-white">Arquitetura Multiagente IA - Nexus</h3>
                <p className="text-xs text-slate-400">
                  Os agentes trabalham em conjunto consumindo o banco de dados e gerando relatórios programados para auditoria do escritório contábil.
                </p>
              </div>

              {/* Roster layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Agent 1 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400">
                        <Sparkles size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-emerald-500/15 py-1 px-2.5 text-emerald-400 rounded-full">ATIVO COMERCIAL</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE SDR COMERCIAL</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Efetua o mapeamento de faturamento comercial para novos leads no CRM e cria argumentos de conversão matadores baseados nas dores do CNPJ mapeado.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-emerald-400">
                    <span>Modo: Automático via Lead CRM</span>
                  </div>
                </div>

                {/* Agent 2 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-indigo-500/10 p-2.5 rounded-xl border border-indigo-500/20 text-indigo-400">
                        <TrendingUp size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-indigo-500/15 py-1 px-2.5 text-indigo-400 rounded-full">ATIVO TRIBUTÁRIO</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE TRIBUTÁRIO</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Analisa regimes tributários recomendando isenções fiscais no Simples Nacional, recuperações financeiras de monofásicos e planejamento de ISS e CBS.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-indigo-400">
                    <span>Modo: Dossiê Detalhado CNPJ</span>
                  </div>
                </div>

                {/* Agent 3 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20 text-rose-400">
                        <ShieldAlert size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-rose-500/15 py-1 px-2.5 text-rose-400 rounded-full">ATIVO CONFORMIDADE</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE COMPLIANCE & RISCO</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Varre obrigações da Receita e pontua o Health Score individual de cada empresa, gerando travas imediatas caso guias de imposto fiquem atrasadas.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-rose-400">
                    <span>Modo: Varredura de SPED/e-CAC</span>
                  </div>
                </div>

                {/* Agent 4 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-500">
                        <Users size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-amber-500/15 py-1 px-2.5 text-amber-500 rounded-full">ATIVO SAÚDE DO CLIENTE</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE CUSTOMER SUCCESS</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Mapeia feedbacks operacionais, faturamento contábil e envios de documentos fiscais para calcular o Churn imediato e o LTV da carteira ativa.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-amber-500">
                    <span>Modo: Cálculo Real-time KPIs</span>
                  </div>
                </div>

                {/* Agent 5 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-blue-500/10 p-2.5 rounded-xl border border-blue-500/20 text-blue-400">
                        <Coins size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-blue-500/15 py-1 px-2.5 text-blue-400 rounded-full">ATIVO FINANÇAS</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE DE COBRANÇA</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Atua ativamente no funil de inadimplência de honorários contábeis do escritório via disparos estruturados de e-mail e mensageria no Dia 1, 5, 10, 15 e 30.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-blue-400">
                    <span>Canal: WhatsApp API integrado</span>
                  </div>
                </div>

                {/* Agent 6 */}
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-purple-500/10 p-2.5 rounded-xl border border-purple-500/20 text-purple-400">
                        <FileText size={18} />
                      </div>
                      <span className="text-[9px] font-mono uppercase bg-purple-500/15 py-1 px-2.5 text-purple-400 rounded-full">ATIVO PENDÊNCIAS</span>
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">AGENTE DE PENDÊNCIAS</h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Compara guias de folha do e-Social, faturas XML e extratos de bancos integrados para travar a emissão de balancetes contábeis ausente de documentos.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900 mt-3 flex justify-between items-center text-xs font-mono text-purple-400">
                    <span>Modo: Análise de Extratos</span>
                  </div>
                </div>

              </div>

              {/* Dynamic simulated multi-agent report card console */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40">
                <h4 className="text-base font-display font-bold text-white mb-4">Relatório do Último Alerta Automatizado do Agente CS & Inadimplência</h4>
                <div className="space-y-4 text-xs font-sans text-slate-300">
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                    <div className="text-[10px] font-mono uppercase text-amber-400 font-bold">ALERTA EMITIDO EM CONJUNTO: AGENTE DE COBRANÇA + AGENTE CS (30 MAIO 2026)</div>
                    <p className="leading-relaxed leading-6 text-xs text-slate-200">
                      O cliente <b>Farmácias Preço Justo Eireli</b> (Lucro Real, sob enquadramento do CNAE farmacêutico) encontra-se inadimplente há 10 dias úteis referente ao honorários de assessoria contábil de maio/2026. 
                      Adicionalmente, o <b>Agente Compliance</b> detectou que os arquivos XML do SPED de movimentação de entrada de estoque ainda não foram transmitidos para a pasta raiz, impossibilitando a geração do guia ICMS correto. 
                      Portanto, o <b>Health Score da empresa foi reduzido de 65% para 45%</b> (Situação de Risco Grave de Churn/Perda).
                    </p>
                    <div className="pt-2 border-t border-slate-900 flex space-x-3 text-[10px] font-mono text-slate-500">
                      <span>Providência recomendada: Disparo de notificação eletrônica do Dia 10 (Notificação de Suspensão de Acesso) via Evolution API de WhatsApp.</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 7: MASTER TECHNICAL BLUEPRINT */}
          {currentTab === "blueprint" && (
            <div className="space-y-8 animate-fade-in" id="blueprint-tab-view">
              
              {/* Architecture Intro */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900/40 space-y-3">
                <h3 className="text-xl font-display font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  Nexus Contábil 360 - Documento de Arquitetura Sênior & Roadmaps MVP/V1/V2
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-4xl">
                  Abaixo está consolidada a especificação técnica completa, estruturação de dados rigorosa nos regimes governamentais e fiscais brasileiros, modelagem do banco de dados multitenant de alto desempenho para até 100.000 empresas simultâneas e os roadmaps estratégicos detalhados.
                </p>
              </div>

              {/* Grid 2-cols: Engineering documentation */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Panel 1: ERD & Database structure */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div className="flex items-center space-x-2 pb-4 border-b border-slate-900">
                    <Database size={18} className="text-emerald-400" />
                    <h4 className="text-base font-display font-bold text-white">1. Modelagem do Banco de Dados & ERD Completo</h4>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      A arquitetura de dados utiliza isolamento <b>Row-Level Security (RLS)</b> no PostgreSQL, garantindo que nenhum Tenant (Escritório Contábil) consiga ler ou escrever dados de terceiros.
                    </p>

                    <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-900 font-mono text-[10px] space-y-4 text-slate-300 overflow-x-auto">
                      <div>
                        <span className="text-emerald-500 font-bold">// Tabela Tenants (Escritórios)</span>
                        <pre className="text-slate-400 mt-1">
{`CREATE TABLE "Tenants" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "nome_escritorio" VARCHAR(200) NOT NULL,
    "cnpj" VARCHAR(18) UNIQUE NOT NULL,
    "plano_assinatura" VARCHAR(50) DEFAULT 'Professional',
    "created_at" TIMESTAMP DEFAULT NOW()
);`}
                        </pre>
                      </div>

                      <div>
                        <span className="text-emerald-500 font-bold">// Tabela Clientes (PJ/PF)</span>
                        <pre className="text-slate-400 mt-1">
{`CREATE TABLE "Clientes" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "tenant_id" UUID REFERENCES "Tenants"("id") ON DELETE CASCADE,
    "tipo" VARCHAR(2) NOT NULL CHECK ("tipo" IN ('PJ', 'PF')),
    "razao_social" VARCHAR(255) NOT NULL,
    "nome_fantasia" VARCHAR(150),
    "cnpj_cpf" VARCHAR(18) NOT NULL,
    "regime_tributario" VARCHAR(40) NOT NULL, -- MEI, Simples, Lucro Presumido, Lucro Real
    "porte" VARCHAR(50),
    "health_score" INT DEFAULT 100,
    "cnae_principal" VARCHAR(20),
    "created_at" TIMESTAMP DEFAULT NOW()
);
CREATE INDEX "idx_clientes_tenant" ON "Clientes"("tenant_id");`}
                        </pre>
                      </div>

                      <div>
                        <span className="text-emerald-500 font-bold">// Tabela Obrigações Fiscais</span>
                        <pre className="text-slate-400 mt-1">
{`CREATE TABLE "ObrigacoesFiscais" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "cliente_id" UUID REFERENCES "Clientes"("id") ON DELETE CASCADE,
    "nome" VARCHAR(100) NOT NULL, -- DAS, DCTFWeb, SPED, etc.
    "vencimento" DATE NOT NULL,
    "status" VARCHAR(20) DEFAULT 'Pendente',
    "data_entrega" TIMESTAMP,
    "autenticacao" VARCHAR(255)
);`}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 2: REST & GraphQL API definitions */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div className="flex items-center space-x-2 pb-4 border-b border-slate-900">
                    <Code size={18} className="text-emerald-400" />
                    <h4 className="text-base font-display font-bold text-white">2. APIs de Integração: REST & GraphQL</h4>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Camada unificada para canais externos de faturamento e governos:
                    </p>

                    <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-900 font-mono text-[10px] space-y-4 text-slate-300">
                      <div>
                        <span className="text-indigo-400 font-bold"># Endpoint REST: GET /api/v1/tax-recovery/:cnpj</span>
                        <p className="text-slate-500 mt-0.5">Executa o cruzamento de notas e descobre oportunidades tributárias de monofásicos para varejistas de alimentos ou saúde.</p>
                      </div>

                      <div className="border-t border-slate-900 pt-3">
                        <span className="text-teal-400 font-bold"># Mutação GraphQL (e-CAC Sync):</span>
                        <pre className="text-slate-400 mt-1 font-mono text-[9px]">
{`mutation SyncObrigacoesECAC($clienteId: ID!) {
  syncObrigacoes(clienteId: $clienteId) {
    status
    arquivosBaixados
    totalGuiasPendentes
  }
}`}
                        </pre>
                      </div>

                      <div className="border-t border-slate-900 pt-3">
                        <span className="text-emerald-400 font-bold"># CBS, IBS & Imposto Seletivo Ready (Reforma Tributária):</span>
                        <p className="text-slate-400 text-[10px]">
                          Motor dinâmico que simula a transição de PIS/COFINS em CBS nacional e ICMS/ISS em IBS estadual, pronto para a emenda constitucional 132/2023.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 3: Multi-tenant isolated architecture */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div className="flex items-center space-x-2 pb-4 border-b border-slate-900">
                    <GitCommit size={18} className="text-emerald-400" />
                    <h4 className="text-base font-display font-bold text-white">3. Padrões Enterprise de Engenharia (DDD & Clean)</h4>
                  </div>

                  <div className="space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
                    <p>
                      Projetado sob forte fundamentação de <b>Domain-Driven Design (DDD)</b> e <b>Event-Driven Architecture (EDA)</b>:
                    </p>
                    <ul className="space-y-2 list-decimal list-inside text-slate-400">
                      <li><b>Bounded Context do Módulo Fiscal:</b> Isola totalmente o cálculo do Simples Nacional das faturas comerciais comuns.</li>
                      <li><b>Camada Anti-Corrupção (ACL):</b> Protege as chamadas e APIs instáveis da Receita Federal e portais municipais de ISS de derrubar a retaguarda do ERP.</li>
                      <li><b>Camada de Mobile:</b> Native Bridge modular integrado com o core NestJS via WebSocket Event Broker, rodando notificações push para o e-commerce dos clientes finais.</li>
                    </ul>
                  </div>
                </div>

                {/* Panel 4: Roadmap & Scaling model to 100k companies */}
                <div className="bg-slate-950 rounded-2xl border border-slate-900/40 p-6 space-y-6">
                  <div className="flex items-center space-x-2 pb-4 border-b border-slate-900">
                    <Coins size={18} className="text-emerald-400" />
                    <h4 className="text-base font-display font-bold text-white">4. Planejamento de Escala (100.000 Empresas)</h4>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-900 space-y-3 font-sans text-xs">
                      <div>
                        <span className="font-bold text-white block">Estratégia SaaS Enterprise:</span>
                        <span className="text-slate-400 block mt-1">Suporte completo a SSO, auditoria LGPD de ponta a ponta, backups criptografados com redundância tripla na nuvem AWS/GCP, SLAs contratuais de 99.99%.</span>
                      </div>
                      
                      <div className="border-t border-slate-900 pt-3">
                        <span className="font-bold text-white block">Roadmap de Entregas Iterativas:</span>
                        <div className="grid grid-cols-3 gap-2 mt-2 font-mono text-[9px] text-center">
                          <div className="bg-slate-950 p-2 rounded border border-slate-800">
                            <span className="text-emerald-400 font-bold block">MVP</span>
                            <span className="text-slate-500">Pipeline CRM, OCR PDF e painéis com dados reais</span>
                          </div>
                          <div className="bg-slate-950 p-2 rounded border border-slate-800">
                            <span className="text-indigo-400 font-bold block">VER G1</span>
                            <span className="text-slate-500">Robô e-CAC, Integrações ERP Omie & ContaAzul</span>
                          </div>
                          <div className="bg-slate-950 p-2 rounded border border-slate-800">
                            <span className="text-pink-400 font-bold block">VER G2</span>
                            <span className="text-slate-500">Transição IBS/CBS real-time, Chat de voz</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* Global Footer info bar containing human engineering metrics */}
        <footer className="bg-slate-950 border-t border-slate-950 p-6 text-center text-xs font-mono text-slate-500 space-y-2 mt-auto">
          <div>© {new Date().getFullYear()} Nexus Contábil 360. Todos os direitos reservados.</div>
          <div className="text-[10px] text-emerald-500/80">
            Plataforma Multi-tenant • Criptografia AES-256 Habilitada • RAG-driven AI Model: gemini-3.5-flash
          </div>
        </footer>

      </main>

    </div>
  );
}
