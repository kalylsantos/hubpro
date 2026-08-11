import { env } from "cloudflare:workers";
export async function GET(){try{await env.DB.prepare("SELECT 1 AS ok").first();return Response.json({data:{status:"ok",database:"connected",time:new Date().toISOString()}})}catch{return Response.json({error:{code:"DATABASE_UNAVAILABLE",message:"Banco local não inicializado. Execute pnpm db:local."}},{status:503})}}
