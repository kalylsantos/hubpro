import { env } from "cloudflare:workers";

export type Role = "ADMIN"|"DIRECTOR"|"MANAGER"|"AUDITOR"|"MEMBER"|"OBSERVER";
export type Actor = { externalId:string; email:string; name:string; role:Role; userId:number };
const permissions: Record<Role,string[]> = {
  ADMIN:["*"], DIRECTOR:["portfolio:read","project:approve","report:export","idea:moderate","comment:create"],
  MANAGER:["portfolio:read","project:create","project:update","idea:create","member:manage","comment:create"],
  AUDITOR:["portfolio:read","project:review","audit:read","report:export","comment:create"],
  MEMBER:["portfolio:read","task:update","idea:create","comment:create"], OBSERVER:["portfolio:read","idea:vote","comment:create"],
};

function isLocal(request:Request){const h=new URL(request.url).hostname;return h==="localhost"||h==="127.0.0.1"||h==="0.0.0.0"}
export async function getActor(request:Request):Promise<Actor|null>{
  const externalId=request.headers.get("oai-authenticated-user-id"); const email=request.headers.get("oai-authenticated-user-email")?.toLowerCase();
  if(!externalId||!email){if(!isLocal(request))return null;return ensureLocalAdmin()}
  const nameHeader=request.headers.get("oai-authenticated-user-full-name"); const name=nameHeader?decodeURIComponent(nameHeader):email;
  const row=await env.DB.prepare("SELECT id, external_id, email, name, role, status FROM users WHERE external_id = ? OR email = ? LIMIT 1").bind(externalId,email).first<Record<string,unknown>>();
  if(!row||row.status!=="ACTIVE")return null;
  if(!row.external_id)await env.DB.prepare("UPDATE users SET external_id = ?, last_login_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(externalId,row.id).run();
  return {userId:Number(row.id),externalId,email,name:String(row.name||name),role:String(row.role) as Role};
}
async function ensureLocalAdmin():Promise<Actor>{
  const row=await env.DB.prepare("SELECT id, email, name, role FROM users WHERE email = 'admin@hubpro.local' LIMIT 1").first<Record<string,unknown>>();
  if(row)return {userId:Number(row.id),externalId:"local-admin",email:String(row.email),name:String(row.name),role:String(row.role) as Role};
  const result=await env.DB.prepare("INSERT INTO users (external_id,email,name,role,status) VALUES ('local-admin','admin@hubpro.local','Administrador Local','ADMIN','ACTIVE')").run();
  return {userId:Number(result.meta.last_row_id),externalId:"local-admin",email:"admin@hubpro.local",name:"Administrador Local",role:"ADMIN"};
}
export function can(actor:Actor,permission:string){return permissions[actor.role].includes("*")||permissions[actor.role].includes(permission)}
export async function requireActor(request:Request,permission?:string){const actor=await getActor(request);if(!actor)throw new HttpError(401,"AUTH_REQUIRED","Autenticação necessária.");if(permission&&!can(actor,permission))throw new HttpError(403,"FORBIDDEN","Você não possui permissão para esta ação.");return actor}
export async function requireOwnerOrPermission(request:Request,ownerId:number,permission:string){const actor=await requireActor(request);if(actor.userId!==ownerId&&!can(actor,permission))throw new HttpError(403,"OWNER_REQUIRED","Somente o proprietário ou um gestor autorizado pode alterar este recurso.");return actor}
export class HttpError extends Error{constructor(public status:number,public code:string,message:string){super(message)}}
