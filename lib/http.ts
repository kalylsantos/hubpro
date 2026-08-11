import { HttpError } from "./auth";
export function jsonOk<T>(data:T,status=200){return Response.json({data},{status})}
export function jsonError(error:unknown){if(error instanceof HttpError)return Response.json({error:{code:error.code,message:error.message}},{status:error.status});console.error(error);return Response.json({error:{code:"INTERNAL_ERROR",message:"Não foi possível concluir a operação."}},{status:500})}
export async function readJson<T>(request:Request):Promise<T>{try{return await request.json() as T}catch{throw new HttpError(400,"INVALID_JSON","Conteúdo JSON inválido.")}}
export function required(value:unknown,field:string,max=200){const text=String(value??"").trim();if(!text)throw new HttpError(422,"VALIDATION_ERROR",`${field} é obrigatório.`);if(text.length>max)throw new HttpError(422,"VALIDATION_ERROR",`${field} excede ${max} caracteres.`);return text}
export function integer(value:unknown,field:string,min=0,max=Number.MAX_SAFE_INTEGER){const n=Number(value);if(!Number.isInteger(n)||n<min||n>max)throw new HttpError(422,"VALIDATION_ERROR",`${field} é inválido.`);return n}
