"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type UserPreferences={theme:"LIGHT"|"DARK"|"SYSTEM";density:"COMFORTABLE"|"COMPACT";defaultSection:string;projectView:"GRADE"|"TABELA"|"KANBAN";emailNotifications:boolean;deadlineAlerts:boolean;reducedMotion:boolean;timezone:string};
export type CurrentActor={userId:number;externalId:string;email:string;name:string;role:string};
const defaults:UserPreferences={theme:"SYSTEM",density:"COMFORTABLE",defaultSection:"Visão geral",projectView:"GRADE",emailNotifications:true,deadlineAlerts:true,reducedMotion:false,timezone:"America/Sao_Paulo"};
type UserContextValue={actor:CurrentActor|null;preferences:UserPreferences;loading:boolean;savePreferences:(value:UserPreferences)=>Promise<void>};
const UserContext=createContext<UserContextValue>({actor:null,preferences:defaults,loading:true,savePreferences:async()=>{}});

function applyPreferences(p:UserPreferences){
  const dark=p.theme==="DARK"||(p.theme==="SYSTEM"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme=dark?"dark":"light";
  document.documentElement.dataset.density=p.density.toLowerCase();
  document.documentElement.dataset.reducedMotion=String(p.reducedMotion);
  localStorage.setItem("hubpro-theme-cache",p.theme);
}
export function UserProvider({children}:{children:React.ReactNode}){
  const [actor,setActor]=useState<CurrentActor|null>(null);const [preferences,setPreferences]=useState<UserPreferences>(defaults);const [loading,setLoading]=useState(true);
  useEffect(()=>{const cached=localStorage.getItem("hubpro-theme-cache") as UserPreferences["theme"]|null;if(cached)applyPreferences({...defaults,theme:cached});fetch("/api/auth/preferences").then(async r=>{const json=await r.json();if(!r.ok)throw new Error(json.error?.message);return json.data}).then(data=>{setActor(data.actor);setPreferences(data.preferences);applyPreferences(data.preferences)}).catch(()=>{}).finally(()=>setLoading(false))},[]);
  useEffect(()=>{const media=window.matchMedia("(prefers-color-scheme: dark)");const sync=()=>preferences.theme==="SYSTEM"&&applyPreferences(preferences);media.addEventListener("change",sync);return()=>media.removeEventListener("change",sync)},[preferences]);
  const savePreferences=useCallback(async(value:UserPreferences)=>{const previous=preferences;setPreferences(value);applyPreferences(value);const response=await fetch("/api/auth/preferences",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(value)});const json=await response.json();if(!response.ok){setPreferences(previous);applyPreferences(previous);throw new Error(json.error?.message||"Não foi possível salvar as preferências.")}setPreferences(json.data.preferences);applyPreferences(json.data.preferences)},[preferences]);
  const value=useMemo(()=>({actor,preferences,loading,savePreferences}),[actor,preferences,loading,savePreferences]);return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
export function useUser(){return useContext(UserContext)}
