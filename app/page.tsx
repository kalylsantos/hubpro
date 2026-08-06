"use client";

import { useMemo, useState } from "react";

type Health = "Em dia" | "Atenção" | "Crítico";
type Project = {
  id: number; title: string; dept: string; phase: string; progress: number;
  health: Health; budget: string; owner: string; deadline: string; initials: string[];
};

const projects: Project[] = [
  { id: 1, title: "Ampliação da ETA Norte", dept: "Saneamento", phase: "Execução", progress: 68, health: "Atenção", budget: "R$ 4,2 mi", owner: "Marina Costa", deadline: "18 dez. 2026", initials: ["MC", "RA", "LS"] },
  { id: 2, title: "Recadastramento Vila Esperança", dept: "Assistência Social", phase: "Execução", progress: 84, health: "Em dia", budget: "R$ 380 mil", owner: "Juliana Lima", deadline: "30 set. 2026", initials: ["JL", "CP"] },
  { id: 3, title: "Portal de Serviços ao Cidadão", dept: "Tecnologia da Informação", phase: "Planejamento", progress: 36, health: "Em dia", budget: "R$ 720 mil", owner: "Rafael Souza", deadline: "15 mar. 2027", initials: ["RS", "AM", "TB"] },
  { id: 4, title: "Revitalização do Parque Central", dept: "Diretoria Geral", phase: "Validação", progress: 18, health: "Crítico", budget: "R$ 1,8 mi", owner: "Paulo Mendes", deadline: "22 nov. 2026", initials: ["PM", "FS"] },
  { id: 5, title: "Redução de Perdas — Setor Leste", dept: "Perdas Comerciais", phase: "Execução", progress: 57, health: "Em dia", budget: "R$ 960 mil", owner: "Ana Ribeiro", deadline: "10 jan. 2027", initials: ["AR", "GV", "BD"] },
  { id: 6, title: "Plano de Capacitação 2026", dept: "Recursos Humanos", phase: "Planejamento", progress: 42, health: "Atenção", budget: "R$ 145 mil", owner: "Beatriz Alves", deadline: "28 out. 2026", initials: ["BA", "ML"] },
];

const bars = [
  ["Saneamento", 12, 78], ["TI", 8, 55], ["Perdas", 7, 72], ["Assist. Social", 6, 48], ["Diretoria", 5, 61], ["Outros", 4, 38],
] as const;

function Dot({ health }: { health: Health }) {
  return <span className={`dot ${health === "Em dia" ? "green" : health === "Atenção" ? "amber" : "red"}`} />;
}

export default function Home() {
  const [section, setSection] = useState("Visão geral");
  const [dept, setDept] = useState("Todos os setores");
  const [health, setHealth] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [newOpen, setNewOpen] = useState(false);
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => projects.filter(p =>
    (dept === "Todos os setores" || p.dept === dept) &&
    (health === "Todos" || p.health === health) &&
    p.title.toLowerCase().includes(query.toLowerCase())
  ), [dept, health, query]);

  function notify(message: string) {
    setToast(message); window.setTimeout(() => setToast(""), 2800);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">H</div><div><strong>HubPro</strong><span>Gestão pública integrada</span></div></div>
        <nav aria-label="Navegação principal">
          {["Visão geral", "Projetos", "Aprovações", "Ideias", "Relatórios"].map((item, i) => (
            <button key={item} onClick={() => setSection(item)} className={section === item ? "active" : ""}>
              <span className="nav-icon">{["⌂", "▤", "✓", "◇", "▥"][i]}</span>{item}{item === "Aprovações" && <b className="count">4</b>}
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <button><span className="nav-icon">?</span>Ajuda e suporte</button>
          <div className="profile"><div className="avatar director">CM</div><div><strong>Carlos Martins</strong><span>Diretoria Geral</span></div><span>⋯</span></div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <label className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar projetos, pessoas ou setores..." /></label>
          <div className="top-actions"><button className="icon-button" aria-label="Notificações">♢<i /></button><button className="primary" onClick={() => setNewOpen(true)}><span>＋</span> Novo projeto</button></div>
        </header>

        <div className="content">
          <section className="welcome">
            <div><p className="eyebrow">PORTFÓLIO INSTITUCIONAL</p><h1>{section === "Visão geral" ? "Bom dia, Carlos." : section}</h1><p>{section === "Visão geral" ? "Acompanhe o que está avançando e onde sua atenção é necessária." : "Consulte e acompanhe as iniciativas da autarquia em um só lugar."}</p></div>
            <div className="filters">
              <label>Setor<select value={dept} onChange={e => setDept(e.target.value)}><option>Todos os setores</option>{[...new Set(projects.map(p => p.dept))].map(d => <option key={d}>{d}</option>)}</select></label>
              <label>Saúde<select value={health} onChange={e => setHealth(e.target.value)}><option>Todos</option><option>Em dia</option><option>Atenção</option><option>Crítico</option></select></label>
            </div>
          </section>

          <section className="metrics" aria-label="Indicadores principais">
            <article><div className="metric-head"><span>Projetos ativos</span><i className="metric-icon blue">▤</i></div><strong>42</strong><p><em>↑ 8,2%</em> desde o mês passado</p></article>
            <article><div className="metric-head"><span>Investimento gerido</span><i className="metric-icon violet">R$</i></div><strong>R$ 18,5 mi</strong><p>R$ 12,1 mi já executados</p></article>
            <article><div className="metric-head"><span>Progresso médio</span><i className="metric-icon green-bg">↗</i></div><strong>64%</strong><p><em>↑ 4,1%</em> neste trimestre</p></article>
            <article className="danger-card"><div className="metric-head"><span>Requerem atenção</span><i className="metric-icon red-bg">!</i></div><strong>3</strong><p><b>2 críticos</b> e 1 em risco</p></article>
          </section>

          <section className="dashboard-grid">
            <article className="panel chart-panel">
              <div className="panel-title"><div><h2>Projetos por setor</h2><p>Quantidade e progresso médio</p></div><button>Ver detalhes →</button></div>
              <div className="bars">{bars.map(([name, count, width]) => <div className="bar-row" key={name}><span>{name}</span><div className="track"><i style={{width: `${width}%`}} /></div><b>{count}</b></div>)}</div>
              <div className="legend"><span><i className="legend-dot blue-dot" /> Projetos ativos</span><span><i className="legend-dot pale-dot" /> Capacidade estimada</span></div>
            </article>
            <article className="panel attention">
              <div className="panel-title"><div><h2>Atenção prioritária</h2><p>Itens que precisam de decisão</p></div><span className="alert-pill">3 alertas</span></div>
              <div className="alert-item" onClick={() => setSelected(projects[3])}><span className="alert-icon red-bg">!</span><div><strong>Revitalização do Parque Central</strong><p>Licença ambiental pendente há 12 dias</p><small>Diretoria Geral · Crítico</small></div><b>›</b></div>
              <div className="alert-item" onClick={() => setSelected(projects[0])}><span className="alert-icon amber-bg">⌛</span><div><strong>Ampliação da ETA Norte</strong><p>Marco “Início das obras” em risco</p><small>Saneamento · Vence em 3 dias</small></div><b>›</b></div>
              <button className="full-link" onClick={() => { setHealth("Crítico"); setSection("Projetos"); }}>Ver todos os alertas</button>
            </article>
          </section>

          <section className="panel portfolio">
            <div className="panel-title"><div><h2>Portfólio em andamento</h2><p>{filtered.length} projetos encontrados com os filtros atuais</p></div><div className="view-actions"><button className="selected">▦</button><button>☷</button><button onClick={() => setSection("Projetos")}>Ver todos →</button></div></div>
            <div className="project-grid">
              {filtered.slice(0, section === "Projetos" ? 6 : 3).map(p => <article className="project-card" key={p.id} onClick={() => setSelected(p)} tabIndex={0} onKeyDown={e => e.key === "Enter" && setSelected(p)}>
                <div className="card-top"><span className="dept-tag">{p.dept}</span><button aria-label="Mais opções" onClick={e => e.stopPropagation()}>•••</button></div>
                <h3>{p.title}</h3><div className="health"><Dot health={p.health}/>{p.health}<span>{p.phase}</span></div>
                <div className="progress-line"><div><span>Progresso</span><b>{p.progress}%</b></div><div className="progress"><i style={{width: `${p.progress}%`}} /></div></div>
                <div className="card-footer"><div className="avatar-stack">{p.initials.map((x, i) => <span key={x} style={{zIndex: 4-i}}>{x}</span>)}</div><div><small>Prazo</small><strong>{p.deadline}</strong></div></div>
              </article>)}
            </div>
            {filtered.length === 0 && <div className="empty"><strong>Nenhum projeto encontrado</strong><p>Ajuste os filtros ou tente outra busca.</p></div>}
          </section>
        </div>
      </main>

      {selected && <div className="modal-backdrop" onMouseDown={() => setSelected(null)}><section className="detail-drawer" onMouseDown={e => e.stopPropagation()} aria-modal="true" role="dialog">
        <div className="drawer-head"><div><span className="dept-tag">{selected.dept}</span><h2>{selected.title}</h2><p>Projeto HP-{String(selected.id).padStart(3,"0")} · Atualizado hoje às 09:42</p></div><button className="close" onClick={() => setSelected(null)}>×</button></div>
        <div className="drawer-status"><div><small>Saúde</small><strong><Dot health={selected.health}/>{selected.health}</strong></div><div><small>Fase atual</small><strong>{selected.phase}</strong></div><div><small>Responsável</small><strong>{selected.owner}</strong></div></div>
        <div className="drawer-body">
          <div className="detail-progress"><div><span>Progresso geral</span><strong>{selected.progress}%</strong></div><div className="progress large"><i style={{width:`${selected.progress}%`}} /></div><p>Próximo marco: <b>Validação técnica da etapa</b></p></div>
          <div className="two-cols"><div><h3>Visão financeira</h3><div className="budget"><strong>{selected.budget}</strong><span>orçamento aprovado</span></div><div className="mini-row"><span>Executado</span><b>R$ 2,7 mi</b></div><div className="mini-row"><span>Comprometido</span><b>R$ 3,4 mi</b></div></div><div><h3>Próximos marcos</h3><ul className="timeline"><li className="done"><i>✓</i><span><b>Planejamento aprovado</b><small>12 jun. 2026</small></span></li><li><i>2</i><span><b>Validação técnica</b><small>28 ago. 2026</small></span></li><li><i>3</i><span><b>Entrega da etapa</b><small>18 dez. 2026</small></span></li></ul></div></div>
          <h3>Governança e decisões</h3><div className="decision"><span className="alert-icon amber-bg">⌛</span><div><strong>Aprovação da Diretoria pendente</strong><p>Alteração de prazo solicitada por {selected.owner}</p></div><button onClick={() => notify("Decisão registrada com sucesso.")}>Analisar</button></div>
        </div>
        <div className="drawer-footer"><button onClick={() => notify("Relatório executivo preparado.")}>Gerar relatório</button><button className="primary" onClick={() => notify("Modo de edição aberto.")}>Editar projeto</button></div>
      </section></div>}

      {newOpen && <div className="modal-backdrop"><form className="new-modal" onSubmit={e => {e.preventDefault(); setNewOpen(false); notify("Proposta enviada para triagem.")}}>
        <div className="drawer-head"><div><p className="eyebrow">NOVA INICIATIVA</p><h2>Criar proposta de projeto</h2><p>Comece pelo essencial. O planejamento detalhado vem depois da triagem.</p></div><button type="button" className="close" onClick={() => setNewOpen(false)}>×</button></div>
        <div className="form-grid"><label className="wide">Nome do projeto<input required placeholder="Ex.: Modernização do atendimento" /></label><label>Setor responsável<select required><option value="">Selecione</option>{[...new Set(projects.map(p => p.dept))].map(d => <option key={d}>{d}</option>)}</select></label><label>Impacto esperado<select><option>Alto</option><option>Médio</option><option>Baixo</option></select></label><label className="wide">Problema que será resolvido<textarea required placeholder="Descreva o cenário atual e quem é afetado..." /></label><label>Estimativa de investimento<input placeholder="R$ 0,00" /></label><label>Prazo estimado<input type="date" /></label></div>
        <div className="modal-actions"><button type="button" onClick={() => setNewOpen(false)}>Cancelar</button><button className="primary">Enviar para triagem</button></div>
      </form></div>}
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </div>
  );
}
