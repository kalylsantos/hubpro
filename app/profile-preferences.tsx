"use client";
import { useState } from "react";
import { type UserPreferences, useUser } from "./user-context";

const roleNames:Record<string,string>={ADMIN:"Administrador",DIRECTOR:"Diretoria Geral",MANAGER:"Gerente de projeto",AUDITOR:"Controladoria / Auditoria",MEMBER:"Membro",OBSERVER:"Observador"};
export function ProfilePreferences(){
  const {actor,preferences,savePreferences,loading}=useUser();
  const [open,setOpen]=useState(false);const [draft,setDraft]=useState(preferences);const [saving,setSaving]=useState(false);const [message,setMessage]=useState("");
  const name=actor?.name||"Administrador Local";const initials=name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
  function show(){setDraft(preferences);setMessage("");setOpen(true)}
  async function save(){setSaving(true);setMessage("");try{await savePreferences(draft);setMessage("Preferências salvas para sua conta.");setTimeout(()=>setOpen(false),700)}catch(e){setMessage(e instanceof Error?e.message:"Falha ao salvar.")}finally{setSaving(false)}}
  return <>
    <div className="profile"><div className="avatar director">{initials||"US"}</div><div><strong>{loading?"Carregando...":name}</strong><span>{actor?roleNames[actor.role]||actor.role:"Ambiente local"}</span></div><button className="profile-menu" aria-label="Abrir preferências" title="Preferências" onClick={show}>⋯</button></div>
    {open&&<div className="modal-backdrop preferences-backdrop"><section className="preferences-drawer" role="dialog" aria-modal="true" aria-labelledby="preferences-title">
      <div className="drawer-head"><div><p className="eyebrow">CONTA E EXPERIÊNCIA</p><h2 id="preferences-title">Preferências</h2><p>Estas escolhas acompanham sua conta em todo o HubPro.</p></div><button className="close" aria-label="Fechar preferências" onClick={()=>setOpen(false)}>×</button></div>
      <div className="preference-profile"><div className="avatar director">{initials}</div><div><strong>{name}</strong><span>{actor?.email||"admin@hubpro.local"}</span></div><b>{actor?roleNames[actor.role]:"Administrador"}</b></div>
      <div className="preferences-body">
        <PreferenceSection title="Aparência" description="Escolha como o HubPro será apresentado para você.">
          <div className="choice-label"><span>Tema</span><div className="theme-choices">{[["LIGHT","☀","Claro"],["DARK","☾","Escuro"],["SYSTEM","◐","Sistema"]].map(([value,icon,label])=><button className={draft.theme===value?"selected":""} onClick={()=>setDraft({...draft,theme:value as UserPreferences["theme"]})} key={value}><i>{icon}</i><span>{label}</span></button>)}</div></div>
          <div className="select-line"><span><b>Densidade da interface</b><small>Controla o espaçamento de listas e tabelas.</small></span><select aria-label="Densidade da interface" value={draft.density} onChange={e=>setDraft({...draft,density:e.target.value as UserPreferences["density"]})}><option value="COMFORTABLE">Confortável</option><option value="COMPACT">Compacta</option></select></div>
          <div className="toggle-line"><span><b>Reduzir movimentos</b><small>Minimiza animações e transições.</small></span><input aria-label="Reduzir movimentos" type="checkbox" checked={draft.reducedMotion} onChange={e=>setDraft({...draft,reducedMotion:e.target.checked})}/></div>
        </PreferenceSection>
        <PreferenceSection title="Navegação" description="Defina como deseja iniciar suas atividades.">
          <div className="select-line"><span><b>Página inicial</b><small>Primeira área após entrar no sistema.</small></span><select aria-label="Página inicial" value={draft.defaultSection} onChange={e=>setDraft({...draft,defaultSection:e.target.value})}>{["Visão geral","Projetos","Aprovações","Ideias","Relatórios"].map(x=><option key={x}>{x}</option>)}</select></div>
          <div className="select-line"><span><b>Visualização de projetos</b><small>Modo padrão do portfólio.</small></span><select aria-label="Visualização de projetos" value={draft.projectView} onChange={e=>setDraft({...draft,projectView:e.target.value as UserPreferences["projectView"]})}><option value="GRADE">Grade</option><option value="TABELA">Tabela</option><option value="KANBAN">Kanban</option></select></div>
        </PreferenceSection>
        <PreferenceSection title="Notificações" description="Escolha os avisos que deseja receber.">
          <div className="toggle-line"><span><b>Resumo por e-mail</b><small>Atualizações importantes da sua carteira.</small></span><input aria-label="Resumo por e-mail" type="checkbox" checked={draft.emailNotifications} onChange={e=>setDraft({...draft,emailNotifications:e.target.checked})}/></div>
          <div className="toggle-line"><span><b>Alertas de prazo</b><small>Notificações de marcos próximos ou vencidos.</small></span><input aria-label="Alertas de prazo" type="checkbox" checked={draft.deadlineAlerts} onChange={e=>setDraft({...draft,deadlineAlerts:e.target.checked})}/></div>
        </PreferenceSection>
        {message&&<p className="preference-message">{message}</p>}
      </div>
      <div className="drawer-footer"><button onClick={()=>{setDraft(preferences);setOpen(false)}}>Cancelar</button><button className="primary" disabled={saving} onClick={save}>{saving?"Salvando...":"Salvar preferências"}</button></div>
    </section></div>}
  </>;
}
function PreferenceSection({title,description,children}:{title:string;description:string;children:React.ReactNode}){return <section className="preference-section"><h3>{title}</h3><p>{description}</p>{children}</section>}
