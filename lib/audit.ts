import { env } from "cloudflare:workers";
import type { Actor } from "./auth";
export async function audit(actor:Actor,action:string,entityType:string,entityId:string|number|null,metadata:Record<string,unknown>={}){await env.DB.prepare("INSERT INTO audit_logs (actor_id,action,entity_type,entity_id,metadata_json) VALUES (?,?,?,?,?)").bind(actor.userId,action,entityType,entityId==null?null:String(entityId),JSON.stringify(metadata)).run()}
