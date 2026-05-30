import React from "react";
import {
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  Scale,
  Cpu,
  Code2,
  ShieldAlert,
  Menu,
  X
} from "lucide-react";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  tenantName: string;
  tenantPlano: string;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  tenantName,
  tenantPlano
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const menuItems = [
    { id: "dashboard", label: "Control Dashboard", icon: LayoutDashboard },
    { id: "crm", label: "Pipeline CRM (ACP)", icon: Users },
    { id: "clientes", label: "Dossiê de Clientes", icon: Building2 },
    { id: "documentos", label: "OCR & Documentação", icon: FileText },
    { id: "legislativo", label: "Monitor Tributário", icon: Scale },
    { id: "agentes", label: "Multiagentes IA", icon: Cpu },
    { id: "blueprint", label: "Blueprint Técnico Sênior", icon: Code2 }
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <div className="md:hidden flex items-center justify-between bg-white text-slate-800 p-4 sticky top-0 z-50 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-display font-bold text-white text-sm">
            N
          </div>
          <span className="font-display font-bold tracking-tight text-slate-900">NEXUS 360</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          id="mobile-menu-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar container */}
      <aside
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-200 ease-in-out md:static md:flex md:flex-col w-64 bg-white border-r border-slate-200 text-slate-700 min-h-screen z-40 shadow-sm`}
      >
        {/* Header Branding */}
        <div className="p-6 border-b border-slate-100 hidden md:block">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-display font-bold text-white text-lg shadow-md shadow-emerald-500/10">
              N
            </div>
            <div>
              <h1 className="font-display font-black text-slate-900 tracking-wider text-sm uppercase">N_EXUS</h1>
              <p className="text-[10px] text-emerald-600 font-mono tracking-widest uppercase font-bold">CONTÁBIL 360</p>
            </div>
          </div>
        </div>

        {/* Tenant Multi-tenant info block */}
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-semibold">TENANT ATIVO</div>
          <div className="font-sans font-semibold text-slate-800 truncate" title={tenantName}>{tenantName}</div>
          <div className="mt-1 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] text-slate-500 font-mono uppercase font-medium">{tenantPlano}</span>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-tab-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-150 ${
                  isActive
                    ? "bg-emerald-50/80 text-emerald-700 font-bold border-l-4 border-emerald-500"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Icon size={18} className={isActive ? "text-emerald-600" : "text-slate-400"} />
                <span className="font-sans text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Operational Compliance status seal */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80">
          <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
            <ShieldAlert size={18} className="text-emerald-600 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-sans font-bold text-slate-800">LGPD Compliance</div>
              <div className="text-[9px] font-mono text-slate-500 uppercase truncate font-medium">Criptografia AES-256</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
        />
      )}
    </>
  );
}
