import { env } from "cloudflare:workers";
import { requireActor } from "../../../../lib/auth";
import { jsonError, jsonOk } from "../../../../lib/http";
export async function GET(request:Request){try{await requireActor(request,"audit:read");const rows=await env.DB.prepare("SELECT a.id,a.action,a.entity_type,a.entity_id,a.metadata_json,a.created_at,u.name actor_name,u.email actor_email FROM audit_logs a LEFT JOIN users u ON u.id=a.actor_id ORDER BY a.created_at DESC LIMIT 200").all();return jsonOk({logs:rows.results})}catch(error){return jsonError(error)}}
