import { env } from "cloudflare:workers";
import { HttpError, requireActor } from "../../../../../lib/auth";
import { integer, jsonError, jsonOk, readJson } from "../../../../../lib/http";

const allowedModules=["overview","details","strategy","forecast","governance","sispro","stakeholders","map","documents","forum","timeline"];
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){try{
  const actor=await requireActor(request,"portfolio:read");const id=integer((await params).id,"Projeto",1);
  const project=await env.DB.prepare("SELECT p.*,d.name department_name,u.name owner_name,u.email owner_email FROM projects p JOIN departments d ON d.id=p.department_id JOIN users u ON u.id=p.owner_id WHERE p.id=? AND p.archived_at IS NULL").bind(id).first<Record<string,unknown>>();
  if(!project)throw new HttpError(404,"PROJECT_NOT_FOUND","Projeto não encontrado.");
  const [comments,attachments,features,preference,management,gates,benefits,risks,decisions,sispros,stakeholders,lessons,dependencies,resources]=await Promise.all([
    env.DB.prepare("SELECT c.id,c.content,c.created_at,c.parent_id,u.name author_name,u.role author_role FROM project_comments c JOIN users u ON u.id=c.author_id WHERE c.project_id=? AND c.status='VISIBLE' ORDER BY c.created_at DESC LIMIT 100").bind(id).all(),
    env.DB.prepare("SELECT a.id,a.filename,a.content_type,a.size_bytes,a.description,a.created_at,u.name uploader_name FROM project_attachments a JOIN users u ON u.id=a.uploader_id WHERE a.project_id=? ORDER BY a.created_at DESC").bind(id).all(),
    env.DB.prepare("SELECT id,type,title,description,x,y,width,height,color,created_at FROM project_map_features WHERE project_id=? ORDER BY created_at").bind(id).all(),
    env.DB.prepare("SELECT layout_json FROM project_page_preferences WHERE project_id=? AND user_id=?").bind(id,actor.userId).first<{layout_json:string}>(),
    env.DB.prepare("SELECT * FROM project_management_profiles WHERE project_id=?").bind(id).first<Record<string,unknown>>(),
    env.DB.prepare("SELECT g.*,u.name owner_name FROM project_stage_gates g LEFT JOIN users u ON u.id=g.owner_id WHERE g.project_id=? ORDER BY g.id").bind(id).all(),
    env.DB.prepare("SELECT b.*,u.name owner_name FROM project_benefits b LEFT JOIN users u ON u.id=b.owner_id WHERE b.project_id=? ORDER BY b.id").bind(id).all(),
    env.DB.prepare("SELECT r.*,u.name owner_name FROM project_risks r LEFT JOIN users u ON u.id=r.owner_id WHERE r.project_id=? ORDER BY r.probability*r.impact DESC,r.id DESC").bind(id).all(),
    env.DB.prepare("SELECT d.*,u.name decided_by_name FROM project_decisions d JOIN users u ON u.id=d.decided_by WHERE d.project_id=? ORDER BY d.decided_at DESC").bind(id).all(),
    env.DB.prepare("SELECT s.*,u.name created_by_name FROM project_sispro_links s JOIN users u ON u.id=s.created_by WHERE s.project_id=? ORDER BY s.created_at DESC").bind(id).all(),
    env.DB.prepare("SELECT * FROM project_stakeholders WHERE project_id=? ORDER BY power*interest DESC,id").bind(id).all(),
    env.DB.prepare("SELECT l.*,u.name validated_by_name FROM project_lessons l LEFT JOIN users u ON u.id=l.validated_by WHERE l.project_id=? ORDER BY l.created_at DESC").bind(id).all(),
    env.DB.prepare("SELECT d.*,p.code depends_on_code,p.title depends_on_title FROM project_dependencies d JOIN projects p ON p.id=d.depends_on_project_id WHERE d.project_id=? ORDER BY d.critical DESC,d.id").bind(id).all(),
    env.DB.prepare("SELECT * FROM project_resource_allocations WHERE project_id=? ORDER BY period,id").bind(id).all(),
  ]);
  let layout=allowedModules;try{const parsed=JSON.parse(preference?.layout_json||"null");if(Array.isArray(parsed)){layout=parsed.filter(x=>allowedModules.includes(x));if(!layout.some(x=>["strategy","forecast","sispro","stakeholders"].includes(x)))layout=[...layout,"strategy","forecast","sispro","stakeholders"]}}catch{layout=allowedModules}
  return jsonOk({project,comments:comments.results,attachments:attachments.results,mapFeatures:features.results,layout,management:management||{},gates:gates.results,benefits:benefits.results,risks:risks.results,decisions:decisions.results,sispros:sispros.results,stakeholders:stakeholders.results,lessons:lessons.results,dependencies:dependencies.results,resources:resources.results,actor:{userId:actor.userId,name:actor.name,role:actor.role}});
}catch(error){return jsonError(error)}}

export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){try{
  const actor=await requireActor(request,"portfolio:read");const id=integer((await params).id,"Projeto",1);const body=await readJson<{layout?:unknown}>(request);
  if(!Array.isArray(body.layout))throw new HttpError(400,"INVALID_LAYOUT","A organização dos módulos é inválida.");
  const layout=body.layout.map(String).filter((x,i,a)=>allowedModules.includes(x)&&a.indexOf(x)===i);if(!layout.length)throw new HttpError(400,"EMPTY_LAYOUT","Mantenha ao menos um módulo visível.");
  await env.DB.prepare("INSERT INTO project_page_preferences (project_id,user_id,layout_json) VALUES (?,?,?) ON CONFLICT(project_id,user_id) DO UPDATE SET layout_json=excluded.layout_json,updated_at=CURRENT_TIMESTAMP").bind(id,actor.userId,JSON.stringify(layout)).run();
  return jsonOk({layout});
}catch(error){return jsonError(error)}}
