import { getActor } from "../../../../lib/auth";
import { jsonError, jsonOk } from "../../../../lib/http";
export async function GET(request:Request){try{const actor=await getActor(request);return jsonOk({actor,authenticated:Boolean(actor)})}catch(error){return jsonError(error)}}
