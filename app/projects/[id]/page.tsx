import { ProjectWorkspace } from "../project-workspace";
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <ProjectWorkspace projectId={Number(id)}/>}
