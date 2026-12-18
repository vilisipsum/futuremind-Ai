import {config, readMember, withCookies} from "@/codelabs/membership.mjs";
import {buildCatalog} from "@/codelabs/catalog.mjs";
export const dynamic="force-dynamic";
export async function GET(req:Request){
  const settings=config();
  const member=settings.mode==="open"?{user:null,paid:false,cookies:[],unavailable:false}:await readMember(req,settings);
  const data=buildCatalog(settings.mode,member);
  const js=Object.entries(data).map(([key,value])=>"export const "+key+"="+JSON.stringify(value)+";").join("\n");
  return new Response(js,{headers:withCookies({"Content-Type":"text/javascript; charset=utf-8","Cross-Origin-Resource-Policy":"same-origin","X-Robots-Tag":"noindex"},member.cookies)});
}
