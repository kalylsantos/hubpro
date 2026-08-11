import { env } from "cloudflare:workers";
import { audit } from "../../../../../lib/audit";
import { requireActor } from "../../../../../lib/auth";
import { integer, jsonError, jsonOk, readJson, required } from "../../../../../lib/http";
export async function POST(request:Request,{params}:{params:Promise<{id:string}>}){try{const actor=await requireActor(request,"comment:create");const projectId=integer((await params).id,"Projeto",1);const body=await readJson<Record<string,unknown>>(request);const content=required(body.content,"Comentário",4000);const result=await env.DB.prepare("INSERT INTO project_comments (project_id,author_id,content) VALUES (?,?,?)").bind(projectId,actor.userId,content).run();await audit(actor,"PROJECT_COMMENT_CREATED","project",projectId,{commentId:result.meta.last_row_id});return jsonOk({id:result.meta.last_row_id,content,author_name:actor.name,author_role:actor.role,created_at:new Date().toISOString()},201)}catch(error){return jsonError(error)}}
