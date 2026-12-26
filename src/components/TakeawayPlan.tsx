"use client";
import { useRef, useState } from "react";

const [title, ...steps] = ["Prepare an offline household contact sheet", "Choose a meeting place and a backup location.", "Write down key contacts on paper and keep the sheet private.", "Ask everyone to find their copy without using Wi-Fi."];
const text = [title,...steps.map(step => "• " + step),"https://www.fallbackguide.com/"].join("\n");

export default function TakeawayPlan() {
  const sent = useRef(new Set<string>());
  const [status,setStatus] = useState("ready");
  function track(action: string) {
    const w = window as Window & {gtag?: (...args: unknown[]) => void};
    if (sent.current.has(action) || !w.gtag || Object.keys(w).some(key => key.startsWith("ga-disable-") && Reflect.get(w,key))) return;
    sent.current.add(action);
    w.gtag("event","plan_" + action,{plan_id:"fallbackguide"});
  }
  async function copy() {
    try { await navigator.clipboard.writeText(text); }
    catch { setStatus("manual"); return; }
    setStatus("copied");
    track("copy");
  }
  return <details id="takeaway-plan" style={{maxWidth:"44rem",margin:"2rem auto",padding:"1rem 1.2rem",border:"1px solid currentColor",borderRadius:10,lineHeight:1.55,textAlign:"left"}} onToggle={e=>{if(e.currentTarget.open)track("open")}}>
    <summary style={{cursor:"pointer",fontWeight:700}}>{title}</summary>
    {steps.map(step=><label key={step} style={{display:"flex",gap:10,alignItems:"baseline",margin:"1rem 0",cursor:"pointer"}}>
      <input type="checkbox" style={{appearance:"auto",width:16,height:16,flex:"none"}} onChange={e=>{if(!e.currentTarget.closest("details")?.querySelector("input:not(:checked)"))track("complete")}}/>{step}
    </label>)}
    {status==="manual" ? <textarea readOnly rows={7} style={{width:"100%"}} aria-label="Select and copy checklist" value={text} onFocus={e=>e.currentTarget.select()}/> :
    <button type="button" style={{background:"transparent",color:"inherit",border:"1px solid",borderRadius:6,padding:"0.6rem",cursor:"pointer"}} aria-live="polite" onClick={copy}>{status==="copied"?"Checklist copied":"Copy checklist"}</button>}
  </details>;
}
