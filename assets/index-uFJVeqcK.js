const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-BTE1Yy5_.js","assets/vendor-react-BvYas3LW.js","assets/vendor-icons-W_U7WmVt.js","assets/vendor-supabase-DqvqN50L.js","assets/vendor-6pgEYSA5.js","assets/Register-CxMAWYrm.js","assets/imageOptimizer-Dv2zrYt9.js","assets/PlacementQuestionnaire-B_hrlBiL.js","assets/Dashboard-DkPlX2Zc.js","assets/queryCache-9w56PyI2.js","assets/CycleSelector-BPvDJPv1.js","assets/Members-CMwt0Qfl.js","assets/Pagination-COKZVvFS.js","assets/NotionMemberFilter-Q56EMknL.js","assets/Events-BPHixhfK.js","assets/DatePicker-CXICPNlO.js","assets/DatePicker-CPVejJYq.css","assets/ocPositions-BiyNTeqe.js","assets/Events-By1VvaQH.css","assets/Attendance-D1sQdjKn.js","assets/EventSelect-BiN0dUOh.js","assets/vendor-scanner-COOW78-1.js","assets/AttendanceLinkGenerator-ByeYTeo8.js","assets/input-CS9RBkVv.js","assets/Committee-Cy7TxFjO.js","assets/Committee-DsTPYtMM.css","assets/Setup-BZ4zGnMI.js","assets/Access-37XhDPvG.js","assets/documentService-CpVnfexv.js","assets/MyInfo-ik7CIVFg.js","assets/Messages-DH7lelMd.js","assets/Tasks-DE38YM0N.js","assets/Landing-t5DRFOqf.js","assets/PublicEvent-Bj8GhrSL.js","assets/Notices-XHFjAI5R.js","assets/vendor-markdown-C_9llh6Y.js","assets/PublicNotice-DazGowfs.js","assets/ScanAttendance-BsHx-2JK.js","assets/AttendanceLink-BK8AaqnD.js","assets/Letters-1KKMsKKV.js","assets/AssistantPage-DI-JjltE.js","assets/PrivacyPolicy-D_Hpc1yF.js","assets/TermsOfService-w9f9MEyt.js","assets/Documents-BwxQWWpV.js"])))=>i.map(i=>d[i]);
var Rt=Object.defineProperty;var zt=(a,r,t)=>r in a?Rt(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var Oe=(a,r,t)=>zt(a,typeof r!="symbol"?r+"":r,t);import{b as n,j as e,R as He,c as Lt}from"./vendor-react-BvYas3LW.js";import{c as Pt}from"./vendor-supabase-DqvqN50L.js";import{C as we,ap as lt,aP as mt,U as pt,g as ht,R as xt,c as Wt,r as ut,l as xe,y as ye,as as ft,av as Dt,Q as Ot,F as Mt,aG as Tt,aT as ue,aH as Bt,ab as Ut,aJ as Vt,ar as Ft,G as qt,ai as bt,aE as gt,a9 as vt,a0 as yt,aM as Ue,ac as Ie,aa as $e,h as wt,af as Re,s as Ht,aB as Jt,aj as Yt,ak as Gt,am as jt,H as kt}from"./vendor-icons-W_U7WmVt.js";import"./vendor-6pgEYSA5.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))i(d);new MutationObserver(d=>{for(const s of d)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(d){const s={};return d.integrity&&(s.integrity=d.integrity),d.referrerPolicy&&(s.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?s.credentials="include":d.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(d){if(d.ep)return;d.ep=!0;const s=t(d);fetch(d.href,s)}})();const Kt="modulepreload",Qt=function(a){return"/"+a},Ze={},T=function(r,t,i){let d=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),x=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));d=Promise.allSettled(t.map(y=>{if(y=Qt(y),y in Ze)return;Ze[y]=!0;const m=y.endsWith(".css"),L=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${L}`))return;const u=document.createElement("link");if(u.rel=m?"stylesheet":Kt,m||(u.as="script"),u.crossOrigin="",u.href=y,x&&u.setAttribute("nonce",x),document.head.appendChild(u),m)return new Promise((j,c)=>{u.addEventListener("load",j),u.addEventListener("error",()=>c(new Error(`Unable to preload CSS for ${y}`)))})}))}function s(o){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=o,window.dispatchEvent(x),!x.defaultPrevented)throw o}return d.then(o=>{for(const x of o||[])x.status==="rejected"&&s(x.reason);return r().catch(s)})},Xt="https://zbhwelmxdgldbwbnsfhd.supabase.co",Zt="sb_publishable_xPa0SGJFvPb3bqtmcsRkSg_-MlmlDdR",A=Pt(Xt,Zt,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"adss-auth",storage:window.localStorage}}),Ve="#/attendance-link/",Fe="#/contribution-link/";function Me(a){const r=[Ve,Fe].find(i=>a==null?void 0:a.startsWith(i));if(!r)return null;const t=a.slice(r.length);return/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(t)?`/${r}${t}`:null}function Xa(a){return new Date(a).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})}const et=6,tt=500;function ea(a=[]){return(a.length>et?a.slice(a.length-et):a).filter(t=>t&&typeof t.text=="string"&&t.text.trim()).map(t=>{let i=t.text.replace(/```csv[\s\S]*?```/g,"[CSV exported]");return i.length>tt&&(i=`${i.slice(0,tt)}…`),{role:t.role==="model"?"model":"user",text:i}})}async function ta(a,r=[],t="guest"){if(!a||!a.trim())return{success:!1,error:"Message cannot be empty."};const i=ea(r);try{const{data:d,error:s}=await A.functions.invoke("chat-assistant",{body:{userMessage:a.trim(),history:i,userRole:t}});return s?{success:!1,error:s.message||"Failed to communicate with AI Assistant service."}:d||{success:!1,error:"No response received from AI Assistant service."}}catch(d){return{success:!1,error:d.message||"Unexpected error connecting to AI Assistant."}}}async function Za({roleFilter:a="all",limit:r=100}={}){try{let t=A.from("ai_chat_logs").select("id, user_id, st_id, user_name, user_email, user_role, question, answer, tools_used, model_used, prompt_tokens, output_tokens, total_tokens, created_at").order("created_at",{ascending:!1}).limit(r);a==="students"?t=t.in("user_role",["member","guest"]):a==="member"||a==="guest"?t=t.eq("user_role",a):a==="staff"&&(t=t.in("user_role",["editor","admin"]));const{data:i,error:d}=await t;return d?{success:!1,error:d.message,code:d.code,logs:[]}:{success:!0,logs:i||[]}}catch(t){return{success:!1,error:t.message||"Failed to fetch Q&A logs.",logs:[]}}}async function es(a){try{const{error:r}=await A.from("ai_chat_logs").delete().eq("id",a);return r?{success:!1,error:r.message}:{success:!0}}catch(r){return{success:!1,error:r.message||"Failed to delete log."}}}const Nt=n.createContext(null),Te="adss_ai_assistant_history_v2";function aa({children:a,role:r="guest"}){const[t,i]=n.useState(()=>{try{const h=sessionStorage.getItem(Te);return h?JSON.parse(h):[]}catch{return[]}}),[d,s]=n.useState(""),[o,x]=n.useState(!1),[y,m]=n.useState(!1);n.useEffect(()=>{try{sessionStorage.setItem(Te,JSON.stringify(t))}catch{}},[t]);const L=n.useCallback(()=>{m(h=>!h)},[]),u=n.useCallback(()=>{m(!0)},[]),j=n.useCallback(()=>{m(!1)},[]),c=n.useCallback(()=>{i([]);try{sessionStorage.removeItem(Te)}catch{}},[]),b=n.useCallback(async(h,_=r)=>{const E=h.trim();if(!E||o)return;const R={role:"user",text:E,id:`u-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})},S=t.map(w=>({role:w.role==="user"?"user":"model",text:w.text}));i(w=>[...w,R]),s(""),x(!0);try{const w=await ta(E,S,_),$={role:"assistant",text:w.success?w.text:`${w.error??"Something went wrong. Please try again."}`,isError:!w.success,meta:w.success&&w.meta||null,id:`a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};i(F=>[...F,$])}catch{i(w=>[...w,{role:"assistant",text:"Unexpected error connecting to ADSS Intelligence. Please try again.",isError:!0,id:`err-${Date.now()}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}])}finally{x(!1)}},[o,t,r]),g={messages:t,input:d,setInput:s,loading:o,sendMessage:b,clearChat:c,isWidgetOpen:y,setIsWidgetOpen:m,toggleWidget:L,openWidget:u,closeWidget:j};return e.jsx(Nt.Provider,{value:g,children:a})}function _t(){const a=n.useContext(Nt);if(!a)throw new Error("useAiChat must be used within an AiChatProvider");return a}function he({size:a=18,className:r="",variant:t="brand",style:i={}}){const d="currentColor",s=t==="monochrome"?"currentColor":"var(--sb-accent, #5b8def)";return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:`adss-ai-icon ${r}`,style:{flexShrink:0,...i},"aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"4",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.85"}),e.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"21",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("rect",{x:"14.5",y:"6.5",width:"3",height:"3",rx:"0.75",fill:s}),e.jsx("circle",{cx:"7.5",cy:"16.5",r:"1.25",fill:d,fillOpacity:"0.55"})]})}const sa={get_member_info:"Members DB",get_attendance_summary:"Attendance DB",get_member_events:"My Attendance DB",get_oc_applications:"Committee DB",get_my_tasks:"OC Tasks DB",export_attendance_csv:"CSV Export",get_notices:"Notices DB",get_my_letter_requests:"Letters DB",get_system_status:"Portal Settings",list_upcoming_events:"Events DB",search_society_documents:"Documents DB"};function ra(a){return sa[a]||a.replace(/_/g," ")}const na=[{title:"Upcoming events",short:"Open events and OC windows",text:"List all upcoming ADSS events and OC application windows",icon:we},{title:"QR check-in",short:"Create a time-limited attendance QR",text:"How do I generate a time-limited QR code for event attendance?",icon:lt},{title:"Bulk CSV import",short:"Import members and handle duplicates",text:"How do I import society members via CSV and handle duplicates?",icon:mt},{title:"Document access",short:"Upload files for officers only",text:"How do I upload documents and restrict access to officers only?",icon:pt}],ia=[{title:"Upcoming events",short:"See open ADSS events right now",text:"What upcoming ADSS events are open right now?",icon:we},{title:"My attendance",short:"View my events and total count",text:"Show my event attendance history and total events attended",icon:lt},{title:"Apply for OC",short:"How to join an Organizing Committee",text:"How do I apply for an Organizing Committee (OC) position?",icon:ht},{title:"Official letters",short:"Request a certification letter",text:"How do I request an official ADSS certification letter?",icon:xt}];function oa({filename:a="event_attendance.csv",csvData:r}){const[t,i]=n.useState(!1),d=Math.max(0,r.split(`
`).filter(o=>o.trim()).length-1),s=()=>{const o=new Blob([r],{type:"text/csv;charset=utf-8;"}),x=URL.createObjectURL(o),y=document.createElement("a");y.setAttribute("href",x),y.setAttribute("download",a),document.body.appendChild(y),y.click(),document.body.removeChild(y),URL.revokeObjectURL(x),i(!0),setTimeout(()=>i(!1),2500)};return e.jsx("div",{className:"chat-csv-wrapper",children:e.jsxs("button",{type:"button",onClick:s,className:"chat-csv-btn",title:"Download CSV",children:[e.jsx("div",{className:"chat-csv-icon-box",children:t?e.jsx(xe,{size:16,strokeWidth:1.5,className:"chat-csv-icon--done"}):e.jsx(Ot,{size:16,strokeWidth:1.5,className:"chat-csv-icon"})}),e.jsxs("div",{className:"chat-csv-meta",children:[e.jsx("div",{className:"chat-csv-title",children:t?"Attendance CSV downloaded":"Download attendance CSV"}),e.jsxs("div",{className:"chat-csv-sub",children:[d," ",d===1?"record":"records"," · ",a]})]}),e.jsx(Mt,{size:16,strokeWidth:1.5,className:"chat-csv-download-icon"})]})})}function ca({code:a,lang:r="code"}){const[t,i]=n.useState(!1),d=async()=>{try{await navigator.clipboard.writeText(a),i(!0),setTimeout(()=>i(!1),2e3)}catch{}};return e.jsxs("div",{className:"chat-codeblock",children:[e.jsxs("div",{className:"chat-codeblock-header",children:[e.jsxs("div",{className:"chat-codeblock-label",children:[e.jsx(Tt,{size:14,strokeWidth:1.5}),e.jsx("span",{children:r||"code"})]}),e.jsxs("button",{type:"button",onClick:d,className:"chat-copy-code-btn",title:"Copy code",children:[t?e.jsx(xe,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}):e.jsx(ye,{size:14,strokeWidth:1.5}),e.jsx("span",{children:t?"Copied":"Copy"})]})]}),e.jsx("pre",{className:"chat-codeblock-content",children:e.jsx("code",{children:a})})]})}function pe(a,r){const t=[],i=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<]+)/g;let d=0,s,o=0;for(;(s=i.exec(a))!==null;)s.index>d&&t.push(e.jsx("span",{children:a.slice(d,s.index)},`${r}-t-${o++}`)),s[1]!==void 0&&s[2]!==void 0?t.push(e.jsx("a",{href:s[2],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[1]},`${r}-a-${o++}`)):s[3]!==void 0?t.push(e.jsx("strong",{className:"chat-md-strong",children:s[3]},`${r}-b-${o++}`)):s[4]!==void 0?t.push(e.jsx("span",{className:"chat-md-em",children:s[4]},`${r}-i-${o++}`)):s[5]!==void 0?t.push(e.jsx("code",{className:"chat-inline-code",children:s[5]},`${r}-c-${o++}`)):s[6]!==void 0&&t.push(e.jsx("a",{href:s[6],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[6]},`${r}-u-${o++}`)),d=s.index+s[0].length;return d<a.length&&t.push(e.jsx("span",{children:a.slice(d)},`${r}-end-${o++}`)),t}function da(a){if(!a)return null;const r=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/g,t=[];let i=0,d;for(;(d=r.exec(a))!==null;){d.index>i&&t.push({type:"text",content:a.slice(i,d.index)});const s=(d[1]||"").toLowerCase(),o=d[2].trim(),x=s==="csv"||o.includes(",")&&(o.toLowerCase().includes("st id")||o.toLowerCase().includes("email")||o.toLowerCase().includes("attended"));t.push(x?{type:"csv",content:o}:{type:"code",lang:s||"code",content:o}),i=d.index+d[0].length}return i<a.length&&t.push({type:"text",content:a.slice(i)}),e.jsx("div",{className:"chat-md-root",children:t.map((s,o)=>{if(s.type==="csv")return e.jsx(oa,{csvData:s.content},`csv-${o}`);if(s.type==="code")return e.jsx(ca,{code:s.content,lang:s.lang},`code-${o}`);const x=s.content.split(`
`),y=[];let m=0;for(;m<x.length;){const L=x[m],u=L.trim();if(!u){m++;continue}if(u.startsWith("|")&&m+1<x.length&&/^\|?[\s:-]+\|[\s|:-]+$/.test(x[m+1].trim())){const c=h=>h.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(_=>_.trim()),b=c(L);m+=2;const g=[];for(;m<x.length&&x[m].trim().startsWith("|");)g.push(c(x[m])),m++;y.push(e.jsx("div",{className:"chat-md-table-wrap",children:e.jsxs("table",{className:"chat-md-table",children:[e.jsx("thead",{children:e.jsx("tr",{children:b.map((h,_)=>e.jsx("th",{children:pe(h,`th-${o}-${m}-${_}`)},_))})}),e.jsx("tbody",{children:g.map((h,_)=>e.jsx("tr",{children:h.map((E,R)=>e.jsx("td",{children:pe(E,`td-${o}-${m}-${_}-${R}`)},R))},_))})]})},`tbl-${o}-${m}`));continue}const j=u.match(/^#{1,4}\s+(.+)$/);if(j){y.push(e.jsx("div",{className:"chat-md-heading",children:pe(j[1],`h-${o}-${m}`)},`h-${o}-${m}`)),m++;continue}if(u.startsWith("> ")){const c=[];for(;m<x.length&&x[m].trim().startsWith("> ");)c.push(x[m].trim().slice(2)),m++;y.push(e.jsx("blockquote",{className:"chat-md-quote",children:c.map((b,g)=>e.jsx("div",{children:pe(b,`bq-${o}-${m}-${g}`)},g))},`bq-${o}-${m}`));continue}if(/^[-*•]\s+/.test(u)){const c=[];for(;m<x.length&&/^[-*•]\s+/.test(x[m].trim());)c.push(x[m].trim().replace(/^[-*•]\s+/,"")),m++;y.push(e.jsx("ul",{className:"chat-md-ul",children:c.map((b,g)=>e.jsx("li",{children:pe(b,`ul-${o}-${m}-${g}`)},g))},`ul-${o}-${m}`));continue}if(/^\d+\.\s+/.test(u)){const c=[];for(;m<x.length&&/^\d+\.\s+/.test(x[m].trim());)c.push(x[m].trim().replace(/^\d+\.\s+/,"")),m++;y.push(e.jsx("ol",{className:"chat-md-ol",children:c.map((b,g)=>e.jsx("li",{children:pe(b,`ol-${o}-${m}-${g}`)},g))},`ol-${o}-${m}`));continue}y.push(e.jsx("p",{className:"chat-md-p",children:pe(u,`p-${o}-${m}`)},`p-${o}-${m}`)),m++}return e.jsx(He.Fragment,{children:y},`seg-${o}`)})})}function la({messages:a=[],loading:r=!1,input:t="",onInputChange:i,onSendMessage:d,role:s="guest",compact:o=!1,inputRef:x,className:y="",theme:m}){const L=n.useRef(null),u=n.useRef(null),j=x||u,[c,b]=n.useState(null),[g,h]=n.useState(!1),_=s==="admin"||s==="editor",E=_?na:ia;n.useEffect(()=>{var f;(f=L.current)==null||f.scrollIntoView({behavior:"smooth"})},[a,r]),n.useEffect(()=>{const f=j.current;!f||f.tagName!=="TEXTAREA"||(f.style.height="auto",f.style.height=`${Math.min(f.scrollHeight,o?96:128)}px`)},[t,o,j]);const R=f=>{const O=f.trim();!O||r||g||(d(O,s),h(!0),setTimeout(()=>h(!1),1200))},S=f=>{f.preventDefault(),R(t)},w=f=>{f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),R(t))},$=async(f,O)=>{try{await navigator.clipboard.writeText(O),b(f),setTimeout(()=>b(null),2e3)}catch{}},F=f=>{var O;if(!(r||g)){for(let v=f-1;v>=0;v--)if(((O=a[v])==null?void 0:O.role)==="user"){R(a[v].text);break}}},U=r||g||!t.trim();return e.jsxs("div",{className:`chat-conversation ${o?"chat-conv--compact":"chat-conv--full"} ${y}`,"data-theme":m,children:[e.jsxs("div",{className:"chat-conv-messages",role:"log","aria-live":"polite","aria-label":"Conversation history",children:[a.length===0&&!r&&e.jsxs("div",{className:"chat-conv-empty",children:[e.jsxs("div",{className:"chat-empty-header",children:[!o&&e.jsx("div",{className:"chat-conv-empty-icon-wrap","aria-hidden":"true",children:e.jsx(he,{size:20,variant:"brand"})}),e.jsxs("div",{className:"chat-empty-copy",children:[e.jsx("h2",{className:"chat-conv-empty-title",children:o?"Ask ADSS Intelligence":"Society records and portal help"}),e.jsx("p",{className:"chat-conv-empty-sub",children:o?"Events, attendance, committee, and portal help":_?"Look up members, attendance, OC applications, or export CSVs":"Check events, your attendance, OC applications, or letters"})]})]}),e.jsx("div",{className:"chat-conv-chips",children:E.map((f,O)=>{const v=f.icon;return e.jsxs("button",{type:"button",className:"chat-conv-chip",onClick:()=>R(f.text),disabled:r||g,children:[e.jsx("div",{className:"chat-chip-icon","aria-hidden":"true",children:e.jsx(v,{size:16,strokeWidth:1.5})}),e.jsxs("div",{className:"chat-chip-body",children:[e.jsx("div",{className:"chat-chip-title",children:f.title}),e.jsx("div",{className:"chat-conv-chip-text",children:f.short})]}),e.jsx(Wt,{size:16,strokeWidth:1.5,className:"chat-conv-chip-arrow"})]},O)})})]}),a.map((f,O)=>{var z,oe,ce;const v=f.role==="user",P=f.id||`msg-${O}`,q=((z=f.meta)==null?void 0:z.toolsUsed)||[],Y=(ce=(oe=f.meta)==null?void 0:oe.tokens)==null?void 0:ce.total;return e.jsxs("div",{className:`chat-conv-msg-row ${v?"chat-conv-msg-row--user":"chat-conv-msg-row--assistant"}`,children:[!v&&e.jsx("div",{className:"chat-conv-avatar-wrap",title:"ADSS Portal Intelligence","aria-hidden":"true",children:e.jsx(he,{size:16,variant:"brand"})}),e.jsxs("div",{className:"chat-conv-msg-body",children:[e.jsx("div",{className:`chat-conv-bubble ${v?"chat-conv-bubble--user":f.isError?"chat-conv-bubble--error":"chat-conv-bubble--assistant"}`,children:v?e.jsx("span",{className:"whitespace-pre-wrap",children:f.text}):f.isError?e.jsxs("div",{className:"chat-error-inline",children:[e.jsx(ut,{size:16,strokeWidth:1.5,className:"chat-error-icon"}),e.jsx("span",{children:f.text})]}):da(f.text)}),!v&&e.jsxs("div",{className:"chat-conv-msg-meta",children:[e.jsxs("div",{className:"chat-meta-ledger",children:[e.jsx("span",{className:"chat-conv-msg-time",children:f.timestamp||"Just now"}),q.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsx("div",{className:"chat-meta-sources",children:q.map(de=>e.jsx("span",{className:"chat-source-tag",children:ra(de)},de))})]}),Y>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsxs("span",{className:"chat-meta-tokens",title:"Total tokens used for this response",children:[Y.toLocaleString()," tok"]})]})]}),e.jsxs("div",{className:"chat-meta-actions",children:[e.jsx("button",{type:"button",onClick:()=>$(P,f.text),className:"chat-conv-copy-action",title:"Copy response",children:c===P?e.jsxs(e.Fragment,{children:[e.jsx(xe,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}),e.jsx("span",{className:"chat-positive-text",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ye,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:()=>F(O),className:"chat-conv-copy-action",disabled:r||g,title:"Ask again",children:[e.jsx(ft,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Retry"})]})]})]})]})]},P)}),r&&e.jsxs("div",{className:"chat-conv-msg-row chat-conv-msg-row--assistant",children:[e.jsx("div",{className:"chat-conv-avatar-wrap","aria-hidden":"true",children:e.jsx(he,{size:16,variant:"brand"})}),e.jsx("div",{className:"chat-conv-msg-body",children:e.jsxs("div",{className:"chat-conv-bubble chat-conv-bubble--assistant chat-conv-thinking-card",children:[e.jsxs("div",{className:"chat-thinking-head",children:[e.jsx("span",{className:"chat-live-dot","aria-hidden":"true"}),e.jsx("span",{className:"chat-thinking-text",children:"Querying society records"})]}),e.jsxs("div",{className:"chat-shimmer-lines",children:[e.jsx("div",{className:"chat-shimmer-bar",style:{width:"84%"}}),e.jsx("div",{className:"chat-shimmer-bar",style:{width:"56%"}})]})]})})]}),e.jsx("div",{ref:L})]}),e.jsx("form",{className:"chat-conv-input-bar",onSubmit:S,children:e.jsxs("div",{className:"chat-conv-input-wrapper",children:[e.jsx("textarea",{ref:j,rows:1,className:"chat-conv-input",placeholder:g?"Ready in a moment":r?"Querying society records":"Ask about events, attendance, or records",value:t,onChange:f=>i(f.target.value),onKeyDown:w,disabled:r||g,"aria-label":"Message ADSS Portal Intelligence"}),e.jsxs("div",{className:"chat-composer-right",children:[!o&&e.jsx("kbd",{className:"chat-enter-hint",children:"Enter"}),e.jsx("button",{type:"submit",className:"chat-conv-send-btn",disabled:U,"aria-label":"Send message",title:"Send message",children:e.jsx(Dt,{size:16,strokeWidth:1.5})})]})]})}),e.jsx("style",{children:`
        .chat-conversation {
          --cc-bg: #141415;
          --cc-surface: #19191b;
          --cc-raised: #232325;
          --cc-deep: #0f0f10;
          --cc-border: rgba(237, 237, 237, 0.1);
          --cc-border-strong: rgba(237, 237, 237, 0.16);
          --cc-text: #f2f2f4;
          --cc-text-secondary: #b4b4ba;
          --cc-text-muted: #8e8e95;
          --cc-accent: #5b8def;
          --cc-accent-soft: rgba(91, 141, 239, 0.14);
          --cc-positive: #4cc38a;
          --cc-negative: #e5484d;
          --cc-negative-soft: rgba(229, 72, 77, 0.1);
          --cc-btn-bg: #ededed;
          --cc-btn-fg: #0f0f10;
          --cc-btn-hover: #ffffff;
          --cc-user-bg: #232325;
          --cc-user-fg: #f2f2f4;
          --cc-ease: cubic-bezier(0.22, 1, 0.36, 1);

          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          min-height: 0;
          background: var(--cc-bg);
          color: var(--cc-text);
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .chat-conv-messages {
          flex: 1;
          overflow-y: auto;
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scroll-behavior: smooth;
        }

        .chat-conv--full .chat-conv-messages {
          padding: 20px 24px;
          gap: 20px;
          max-width: 960px;
          width: 100%;
          margin: 0 auto;
        }

        /* ─── Empty State ─── */
        .chat-conv-empty {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: auto 0;
          padding: 4px 0;
        }

        .chat-conv--full .chat-conv-empty {
          max-width: 720px;
          width: 100%;
          margin: auto;
          gap: 20px;
          padding: 12px 0;
        }

        .chat-empty-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .chat-empty-copy {
          min-width: 0;
        }

        .chat-conv-empty-icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          color: var(--cc-text);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .chat-conv-empty-title {
          font-size: 16px;
          font-weight: 500;
          color: var(--cc-text);
          letter-spacing: 0;
          margin: 0;
          line-height: 1.3;
        }

        .chat-conv--full .chat-conv-empty-title {
          font-size: 22px;
        }

        .chat-conv-empty-sub {
          font-size: 13px;
          font-weight: 400;
          color: var(--cc-text-secondary);
          margin: 2px 0 0;
          line-height: 1.45;
        }

        .chat-conv--full .chat-conv-empty-sub {
          font-size: 14px;
          margin-top: 4px;
        }

        /* Suggestion Grid */
        .chat-conv-chips {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }

        .chat-conv--full .chat-conv-chips {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .chat-conv-chip {
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          border-radius: 12px;
          padding: 12px 16px;
          color: var(--cc-text);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          text-align: left;
          transition: background-color 150ms var(--cc-ease), border-color 150ms var(--cc-ease), transform 120ms var(--cc-ease);
        }

        .chat-conv--compact .chat-conv-chip {
          padding: 10px 12px;
          border-radius: 10px;
          gap: 10px;
        }

        .chat-conv-chip:hover:not(:disabled) {
          background: var(--cc-raised);
          border-color: var(--cc-border-strong);
        }

        .chat-conv-chip:active:not(:disabled) {
          transform: scale(0.99);
        }

        .chat-conv-chip:focus-visible {
          outline: 2px solid var(--cc-accent);
          outline-offset: 2px;
        }

        .chat-conv-chip:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .chat-chip-icon {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--cc-text-secondary);
          flex-shrink: 0;
        }

        .chat-chip-body {
          min-width: 0;
          flex: 1;
        }

        .chat-chip-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--cc-text);
          line-height: 1.3;
        }

        .chat-conv--compact .chat-chip-title {
          font-size: 13px;
        }

        .chat-conv-chip-text {
          font-size: 13px;
          color: var(--cc-text-secondary);
          line-height: 1.4;
          margin-top: 2px;
        }

        .chat-conv--compact .chat-conv-chip-text {
          font-size: 12px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .chat-conv-chip-arrow {
          color: var(--cc-text-muted);
          flex-shrink: 0;
          transition: color 150ms var(--cc-ease);
        }

        .chat-conv-chip:hover:not(:disabled) .chat-conv-chip-arrow {
          color: var(--cc-text);
        }

        /* ─── Message Rows ─── */
        .chat-conv-msg-row {
          display: flex;
          gap: 12px;
          max-width: 92%;
          animation: chat-fadein 240ms var(--cc-ease);
        }

        .chat-conv--full .chat-conv-msg-row {
          max-width: 82%;
        }

        @keyframes chat-fadein {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .chat-conv-msg-row--user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .chat-conv-msg-row--assistant {
          align-self: flex-start;
        }

        .chat-conv-avatar-wrap {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          color: var(--cc-text);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .chat-conv-msg-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .chat-conv-bubble {
          padding: 12px 16px;
          font-size: 14px;
          line-height: 1.6;
          word-break: break-word;
          border-radius: 12px;
        }

        .chat-conv--full .chat-conv-bubble {
          padding: 16px 20px;
        }

        .chat-conv-bubble--user {
          background: var(--cc-user-bg);
          border: 1px solid var(--cc-border);
          color: var(--cc-user-fg);
          border-bottom-right-radius: 4px;
        }

        .chat-conv-bubble--assistant {
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          border-left: 2px solid var(--cc-accent);
          color: var(--cc-text);
          border-top-left-radius: 4px;
        }

        .chat-conv-bubble--error {
          background: var(--cc-negative-soft);
          border: 1px solid var(--cc-negative);
          color: var(--cc-text);
        }

        .chat-error-inline {
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .chat-error-icon {
          color: var(--cc-negative);
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* ─── Rich Markdown Typography ─── */
        .chat-md-root {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .chat-md-p {
          margin: 0;
          color: var(--cc-text);
        }

        .chat-md-heading {
          font-size: 15px;
          font-weight: 500;
          color: var(--cc-text);
          margin-top: 4px;
          letter-spacing: 0;
        }

        .chat-md-ul,
        .chat-md-ol {
          margin: 4px 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .chat-md-ul { list-style-type: disc; }
        .chat-md-ol { list-style-type: decimal; }
        .chat-md-ul li::marker,
        .chat-md-ol li::marker {
          color: var(--cc-text-muted);
        }

        .chat-md-quote {
          margin: 4px 0;
          padding: 8px 12px;
          border-left: 2px solid var(--cc-border-strong);
          background: var(--cc-raised);
          border-radius: 0 8px 8px 0;
          color: var(--cc-text-secondary);
          font-size: 13px;
        }

        .chat-md-link {
          color: var(--cc-accent);
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .chat-md-link:hover {
          opacity: 0.85;
        }

        .chat-md-table-wrap {
          overflow-x: auto;
          margin: 4px 0;
          border: 1px solid var(--cc-border);
          border-radius: 8px;
        }

        .chat-md-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
          font-variant-numeric: tabular-nums;
        }

        .chat-md-table th {
          text-align: left;
          padding: 8px 12px;
          background: var(--cc-raised);
          color: var(--cc-text);
          font-weight: 500;
          border-bottom: 1px solid var(--cc-border);
        }

        .chat-md-table td {
          padding: 8px 12px;
          border-bottom: 1px solid var(--cc-border);
          color: var(--cc-text-secondary);
        }

        .chat-md-table tr:last-child td {
          border-bottom: none;
        }

        .chat-md-strong {
          font-weight: 500;
          color: var(--cc-text);
        }

        .chat-md-em {
          font-weight: 500;
          color: var(--cc-text);
        }

        .chat-inline-code {
          background: var(--cc-raised);
          border: 1px solid var(--cc-border);
          color: var(--cc-text);
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 4px;
        }

        /* ─── Signature Source-Citation Ledger Bar ─── */
        .chat-conv-msg-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 0 2px;
        }

        .chat-meta-ledger {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-variant-numeric: tabular-nums;
          color: var(--cc-text-muted);
        }

        .chat-conv-msg-time {
          color: var(--cc-text-muted);
        }

        .chat-meta-sep {
          color: var(--cc-text-muted);
          opacity: 0.6;
        }

        .chat-meta-sources {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .chat-source-tag {
          color: var(--cc-accent);
          background: var(--cc-accent-soft);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
        }

        .chat-meta-tokens {
          color: var(--cc-text-muted);
          font-variant-numeric: tabular-nums;
        }

        .chat-meta-actions {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .chat-conv-copy-action {
          background: transparent;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 28px;
          padding: 0 8px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 400;
          color: var(--cc-text-muted);
          transition: color 150ms var(--cc-ease), background-color 150ms var(--cc-ease);
        }

        .chat-conv-copy-action:hover:not(:disabled) {
          color: var(--cc-text);
          background: var(--cc-raised);
        }

        .chat-conv-copy-action:focus-visible {
          outline: 2px solid var(--cc-accent);
          outline-offset: 2px;
        }

        .chat-conv-copy-action:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .chat-positive-icon,
        .chat-positive-text {
          color: var(--cc-positive);
        }

        /* ─── Loading State ─── */
        .chat-conv-thinking-card {
          min-width: 240px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .chat-thinking-head {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .chat-live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--cc-accent);
          animation: chat-live-fade 1.2s ease-in-out infinite alternate;
        }

        @keyframes chat-live-fade {
          from { opacity: 0.4; }
          to { opacity: 1; }
        }

        .chat-thinking-text {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          color: var(--cc-text-secondary);
        }

        .chat-shimmer-lines {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .chat-shimmer-bar {
          height: 8px;
          border-radius: 4px;
          background: var(--cc-raised);
        }

        /* ─── Code & CSV Blocks ─── */
        .chat-codeblock {
          background: var(--cc-deep);
          border: 1px solid var(--cc-border);
          border-radius: 8px;
          margin: 4px 0;
          overflow: hidden;
        }

        .chat-codeblock-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--cc-surface);
          border-bottom: 1px solid var(--cc-border);
          padding: 8px 12px;
        }

        .chat-codeblock-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          color: var(--cc-text-muted);
        }

        .chat-copy-code-btn {
          background: transparent;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: var(--cc-text-muted);
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 6px;
          transition: color 150ms var(--cc-ease), background-color 150ms var(--cc-ease);
        }

        .chat-copy-code-btn:hover {
          background: var(--cc-raised);
          color: var(--cc-text);
        }

        .chat-codeblock-content {
          padding: 12px;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          line-height: 1.5;
          color: var(--cc-text);
          overflow-x: auto;
          margin: 0;
        }

        .chat-csv-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--cc-raised);
          border: 1px solid var(--cc-border);
          border-radius: 8px;
          padding: 12px;
          color: var(--cc-text);
          cursor: pointer;
          margin: 4px 0;
          width: 100%;
          text-align: left;
          transition: border-color 150ms var(--cc-ease), background-color 150ms var(--cc-ease), transform 120ms var(--cc-ease);
        }

        .chat-csv-btn:hover {
          border-color: var(--cc-border-strong);
        }

        .chat-csv-btn:active {
          transform: scale(0.99);
        }

        .chat-csv-icon-box {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .chat-csv-icon { color: var(--cc-accent); }
        .chat-csv-icon--done { color: var(--cc-positive); }
        .chat-csv-download-icon { color: var(--cc-text-muted); flex-shrink: 0; }

        .chat-csv-meta {
          min-width: 0;
          flex: 1;
        }

        .chat-csv-title {
          font-size: 13px;
          font-weight: 500;
          color: var(--cc-text);
        }

        .chat-csv-sub {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-variant-numeric: tabular-nums;
          color: var(--cc-text-muted);
          margin-top: 2px;
        }

        /* ─── Composer Input Bar ─── */
        .chat-conv-input-bar {
          padding: 12px 16px;
          background: var(--cc-surface);
          border-top: 1px solid var(--cc-border);
          flex-shrink: 0;
        }

        .chat-conv--full .chat-conv-input-bar {
          padding: 12px 24px;
        }

        .chat-conv-input-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
          max-width: 960px;
          margin: 0 auto;
          background: var(--cc-bg);
          border: 1px solid var(--cc-border-strong);
          border-radius: 12px;
          padding: 6px 6px 6px 14px;
          transition: border-color 150ms var(--cc-ease);
        }

        .chat-conv-input-wrapper:focus-within {
          border-color: var(--cc-accent);
        }

        .chat-conversation .chat-conv-input-wrapper textarea.chat-conv-input {
          flex: 1;
          background-color: transparent !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          outline: none !important;
          resize: none !important;
          color: var(--cc-text) !important;
          font-size: 14px !important;
          line-height: 1.45 !important;
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif !important;
          min-width: 0;
          min-height: 24px !important;
          padding: 4px 0 !important;
          margin: 0 !important;
          max-height: 120px;
        }

        .chat-conversation .chat-conv-input-wrapper textarea.chat-conv-input:focus {
          border: none !important;
          box-shadow: none !important;
        }

        .chat-conversation .chat-conv-input-wrapper textarea.chat-conv-input:disabled {
          background-color: transparent !important;
          color: var(--cc-text-muted) !important;
        }

        .chat-conversation .chat-conv-input-wrapper textarea.chat-conv-input::placeholder {
          color: var(--cc-text-muted) !important;
          opacity: 1;
        }

        .chat-composer-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .chat-enter-hint {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
          color: var(--cc-text-muted);
          background: var(--cc-surface);
          border: 1px solid var(--cc-border);
          border-radius: 4px;
          padding: 2px 6px;
        }

        .chat-conv-send-btn {
          background: var(--cc-btn-bg);
          color: var(--cc-btn-fg);
          border: none;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 150ms var(--cc-ease), opacity 150ms var(--cc-ease), transform 120ms var(--cc-ease);
        }

        .chat-conv-send-btn:hover:not(:disabled) {
          background: var(--cc-btn-hover);
        }

        .chat-conv-send-btn:active:not(:disabled) {
          transform: scale(0.97);
        }

        .chat-conv-send-btn:focus-visible {
          outline: 2px solid var(--cc-accent);
          outline-offset: 2px;
        }

        .chat-conv-send-btn:disabled {
          background: var(--cc-raised);
          color: var(--cc-text-muted);
          cursor: not-allowed;
        }

        /* ─── Light Mode ─── */
        [data-theme='light'] .chat-conversation,
        .chat-conversation[data-theme='light'] {
          --cc-bg: #fafafa;
          --cc-surface: #ffffff;
          --cc-raised: #f4f4f5;
          --cc-deep: #f4f4f5;
          --cc-border: rgba(23, 23, 23, 0.08);
          --cc-border-strong: rgba(23, 23, 23, 0.16);
          --cc-text: #171717;
          --cc-text-secondary: #525252;
          --cc-text-muted: #737373;
          --cc-accent: #2557c7;
          --cc-accent-soft: rgba(37, 87, 199, 0.1);
          --cc-positive: #16a34a;
          --cc-negative: #dc2626;
          --cc-negative-soft: rgba(220, 38, 38, 0.06);
          --cc-btn-bg: #171717;
          --cc-btn-fg: #ffffff;
          --cc-btn-hover: #27272a;
          --cc-user-bg: #171717;
          --cc-user-fg: #ffffff;
        }

        @media (max-width: 768px) {
          .chat-conv--full .chat-conv-messages {
            padding: 16px;
          }

          .chat-conv--full .chat-conv-chips {
            grid-template-columns: 1fr;
          }

          .chat-conv--full .chat-conv-input-bar {
            padding: 12px 16px;
          }
        }
      `})]})}function qe({className:a,children:r}){const{isWidgetOpen:t,toggleWidget:i}=_t();return e.jsx("button",{type:"button",className:a,onClick:i,"aria-label":t?"Close ADSS Portal Intelligence":"Open ADSS Portal Intelligence","aria-expanded":t,"aria-controls":"adss-ai-widget-panel",title:"ADSS Portal Intelligence (Ctrl+/)",children:r})}function at({role:a="guest",session:r={},onNavigate:t,theme:i,floatingTrigger:d=!0}){const s=(r==null?void 0:r.role)||a||"guest",{messages:o,input:x,setInput:y,loading:m,sendMessage:L,clearChat:u,isWidgetOpen:j,toggleWidget:c,closeWidget:b}=_t(),g=n.useRef(null),h=n.useRef(null);n.useEffect(()=>{if(!j)return;const S=document.activeElement,w=g.current,$=setTimeout(()=>{var F;return(F=h.current)==null?void 0:F.focus()},100);return()=>{clearTimeout($),w!=null&&w.contains(document.activeElement)&&(S==null||S.focus())}},[j]),n.useEffect(()=>{const S=w=>{if((w.ctrlKey||w.metaKey)&&w.key==="/"){w.preventDefault(),c();return}w.key==="Escape"&&j&&b()};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[j,c,b]);const _=()=>{b(),t?t("assistant"):(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate")))},E=()=>{o.length!==0&&window.confirm("Clear the current conversation?")&&u()},R=s==="admin"?"Admin":s==="editor"?"Editor":s==="member"?"Member":"Guest";return e.jsxs("div",{className:"adss-ai-widget-root","data-theme":i,children:[d&&e.jsx("div",{className:"adss-ai-trigger-container",children:e.jsxs(qe,{className:"adss-ai-trigger-btn",children:[j?e.jsx(ue,{size:18,strokeWidth:1.5}):e.jsx(he,{size:20,variant:"brand"}),!j&&e.jsxs("span",{className:"adss-ai-trigger-tooltip","aria-hidden":"true",children:[e.jsx("span",{className:"adss-ai-tooltip-text",children:"ADSS Intelligence"}),e.jsx("kbd",{className:"adss-ai-shortcut-keycap",children:"Ctrl /"})]})]})}),e.jsxs("div",{id:"adss-ai-widget-panel",ref:g,className:`adss-ai-panel ${j?"adss-ai-panel--open":""}`,"data-theme":i,role:"dialog","aria-modal":"true","aria-label":"ADSS Portal Intelligence",children:[e.jsx("div",{className:"adss-ai-mobile-handle"}),e.jsxs("div",{className:"adss-ai-header",children:[e.jsxs("div",{className:"adss-ai-header-left",children:[e.jsx("div",{className:"adss-ai-header-emblem","aria-hidden":"true",children:e.jsx(he,{size:16,variant:"brand"})}),e.jsxs("div",{className:"adss-ai-title-row",children:[e.jsx("h3",{className:"adss-ai-title",children:"ADSS Intelligence"}),e.jsx("span",{className:"adss-ai-role-meta",children:R})]})]}),e.jsxs("div",{className:"adss-ai-header-actions",children:[o.length>0&&e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:E,title:"New chat","aria-label":"Clear conversation history",children:e.jsx(Bt,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:_,title:"Open full workspace","aria-label":"Open full workspace",children:e.jsx(Ut,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:b,title:"Close (Esc)","aria-label":"Close assistant",children:e.jsx(ue,{size:16,strokeWidth:1.5})})]})]}),e.jsx("div",{className:"adss-ai-content",children:e.jsx(la,{messages:o,loading:m,input:x,onInputChange:y,onSendMessage:L,compact:!0,inputRef:h,role:s,userName:(r==null?void 0:r.name)||"",theme:i})})]}),j&&e.jsx("div",{className:"adss-ai-backdrop",onClick:b,"aria-hidden":"true"}),e.jsx("style",{children:`
        .adss-ai-widget-root {
          --aw-bg: #141415;
          --aw-surface: #19191b;
          --aw-raised: #232325;
          --aw-border: rgba(237, 237, 237, 0.08);
          --aw-border-strong: rgba(237, 237, 237, 0.14);
          --aw-text: #ededed;
          --aw-text-secondary: #a1a1a6;
          --aw-text-muted: #85858b;
          --aw-accent: #5b8def;
          --aw-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
          --aw-ease: cubic-bezier(0.22, 1, 0.36, 1);
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
        }

        .adss-ai-trigger-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1000;
        }

        .adss-ai-trigger-btn {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: var(--aw-surface);
          color: var(--aw-text);
          border: 1px solid var(--aw-border-strong);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--aw-shadow);
          transition: background-color 150ms var(--aw-ease), border-color 150ms var(--aw-ease), transform 120ms var(--aw-ease);
          position: relative;
        }

        .adss-ai-trigger-btn:hover {
          background: var(--aw-raised);
          border-color: var(--aw-border-strong);
        }

        .adss-ai-trigger-btn:focus-visible,
        .adss-ai-action-btn:focus-visible {
          outline: 2px solid var(--aw-accent);
          outline-offset: 2px;
        }

        .adss-ai-trigger-btn:active {
          transform: scale(0.97);
        }

        .adss-ai-trigger-btn[aria-expanded='true'] {
          background: var(--aw-raised);
        }

        .adss-ai-trigger-tooltip {
          position: absolute;
          right: 56px;
          top: 50%;
          transform: translateY(-50%) translateX(4px);
          background: var(--aw-surface);
          border: 1px solid var(--aw-border-strong);
          box-shadow: var(--aw-shadow);
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 160ms var(--aw-ease), transform 160ms var(--aw-ease);
        }

        .adss-ai-trigger-btn:hover .adss-ai-trigger-tooltip {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        .adss-ai-tooltip-text {
          font-size: 13px;
          font-weight: 500;
          color: var(--aw-text);
        }

        .adss-ai-shortcut-keycap {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
          color: var(--aw-text-muted);
          background: var(--aw-raised);
          border: 1px solid var(--aw-border);
          border-radius: 4px;
          padding: 2px 6px;
        }

        /* ─── Floating Panel ─── */
        .adss-ai-panel {
          position: fixed;
          bottom: 84px;
          right: 24px;
          z-index: 999;
          width: 400px;
          height: 560px;
          max-height: calc(100vh - 112px);
          background: var(--aw-bg);
          border: 1px solid var(--aw-border-strong);
          border-radius: 16px;
          box-shadow: var(--aw-shadow);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
          transition: opacity 200ms var(--aw-ease), transform 200ms var(--aw-ease);
        }

        .adss-ai-panel--open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }

        .adss-ai-mobile-handle {
          display: none;
        }

        .adss-ai-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 56px;
          padding: 0 16px;
          background: var(--aw-surface);
          border-bottom: 1px solid var(--aw-border);
          flex-shrink: 0;
        }

        .adss-ai-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .adss-ai-header-emblem {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--aw-raised);
          border: 1px solid var(--aw-border);
          color: var(--aw-text);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .adss-ai-title-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          min-width: 0;
        }

        .adss-ai-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--aw-text);
          margin: 0;
          line-height: 1.2;
          letter-spacing: 0;
        }

        .adss-ai-role-meta {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
          color: var(--aw-text-muted);
        }

        .adss-ai-header-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .adss-ai-action-btn {
          background: transparent;
          border: none;
          color: var(--aw-text-muted);
          width: 32px;
          height: 32px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 150ms var(--aw-ease), background-color 150ms var(--aw-ease);
        }

        .adss-ai-action-btn:hover {
          color: var(--aw-text);
          background: var(--aw-raised);
        }

        .adss-ai-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        .adss-ai-backdrop {
          display: none;
        }

        /* ─── Light Mode ─── */
        [data-theme='light'] .adss-ai-widget-root,
        .adss-ai-widget-root[data-theme='light'] {
          --aw-bg: #fafafa;
          --aw-surface: #ffffff;
          --aw-raised: #f4f4f5;
          --aw-border: rgba(23, 23, 23, 0.08);
          --aw-border-strong: rgba(23, 23, 23, 0.14);
          --aw-text: #171717;
          --aw-text-secondary: #525252;
          --aw-text-muted: #737373;
          --aw-accent: #2557c7;
          --aw-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        }

        /* ─── Mobile ─── */
        @media (max-width: 768px) {
          .adss-ai-trigger-container {
            bottom: calc(76px + env(safe-area-inset-bottom, 0px));
            right: 16px;
            z-index: 45;
          }

          .adss-ai-trigger-btn {
            width: 44px;
            height: 44px;
          }

          .adss-ai-trigger-tooltip {
            display: none;
          }

          .adss-ai-panel {
            bottom: 0;
            right: 0;
            left: 0;
            width: 100%;
            height: 76vh;
            max-height: 80vh;
            border-radius: 16px 16px 0 0;
            border-bottom: none;
            border-left: none;
            border-right: none;
            transform: translateY(100%);
            z-index: 999;
          }

          .adss-ai-panel--open {
            transform: translateY(0);
          }

          .adss-ai-mobile-handle {
            display: block;
            width: 36px;
            height: 4px;
            border-radius: 9999px;
            background: var(--aw-border-strong);
            margin: 8px auto 4px;
          }

          .adss-ai-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.45);
            z-index: 998;
          }
        }
      `})]})}const st=a=>/failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css/i.test((a==null?void 0:a.message)??"");class ma extends He.Component{constructor(t){super(t);Oe(this,"handleReset",()=>{this.setState({hasError:!1,error:null}),this.props.onReset&&this.props.onReset()});Oe(this,"handleRetry",()=>{if(st(this.state.error)){window.location.reload();return}this.handleReset()});this.state={hasError:!1,error:null}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,i){console.error("ErrorBoundary caught an error:",t,i)}render(){if(this.state.hasError){const t=st(this.state.error);return e.jsxs("div",{className:"p-8 my-6 max-w-xl mx-auto rounded-[12px] bg-[#0f1011] border border-[#eb5757]/30 text-[#ffffff] space-y-4 shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-[#eb5757] pb-2 border-b border-[#23252a]",children:[e.jsx(Vt,{className:"w-5 h-5 flex-shrink-0"}),e.jsx("h3",{className:"text-[15px] font-[510] tracking-tight",children:"Section Encountered an Error"})]}),e.jsx("p",{className:"text-[12px] text-[#8a8f98] leading-relaxed",children:t?"This section could not load. Reload the app to try again, or return to the main dashboard.":"An unexpected error occurred while rendering this section. You can retry rendering or return to the main dashboard."}),this.state.error&&e.jsx("pre",{className:"p-3 rounded-[6px] bg-[#161718] border border-[#23252a] text-[11px] font-berkeley-mono text-[#eb5757] overflow-x-auto whitespace-pre-wrap break-all",children:this.state.error.message||String(this.state.error)}),e.jsxs("div",{className:"flex items-center gap-2.5 pt-2",children:[e.jsxs("button",{onClick:this.handleRetry,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#e4f222] text-[#08090a] text-[12px] font-[510] hover:bg-[#d8e61e] transition-colors cursor-pointer",children:[e.jsx(Ft,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:t?"Reload App":"Retry View"})]}),e.jsxs("button",{onClick:()=>{this.handleReset(),this.props.onNavigate?this.props.onNavigate("dashboard"):typeof window<"u"&&window.location.reload()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#161718] border border-[#23252a] text-[#d0d6e0] text-[12px] hover:bg-[#23252a] transition-colors cursor-pointer",children:[e.jsx(ft,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Back to Dashboard"})]})]})]})}return this.props.children}}function pa({page:a,setPage:r,visibleSections:t=[],session:i={},pendingMsgCount:d=0,theme:s="dark",toggleTheme:o,isRealStaff:x=!1,viewAsMember:y=!1,handleToggleViewAsMember:m,handleLogout:L,connected:u=null,canAccessAi:j=!1,assistantTrigger:c}){const[b,g]=n.useState(!1);n.useEffect(()=>{const v=P=>{P.key==="Escape"&&b&&g(!1)};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[b]),n.useEffect(()=>(b?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[b]);const h=v=>{if(!v)return"U";const P=v.trim().split(/\s+/);return P.length===1?P[0].substring(0,2).toUpperCase():(P[0][0]+P[P.length-1][0]).toUpperCase()},_=i.role==="admin"||i.role==="editor",E=i.role==="member",R=!!i.stId;let S=[];_&&!y?S=[{id:"dashboard",label:"Dashboard",icon:yt},{id:"my_info",label:"My info",icon:Ue},{id:"notices",label:"Notices",icon:Ie},{id:"messages",label:"Messages",icon:$e,badge:d}]:E||y?S=[{id:"attendance",label:"Attendance",icon:wt},{id:R?"my_info":"events",label:R?"My info":"Events",icon:R?Ue:we},{id:"notices",label:"Notices",icon:Ie},{id:"messages",label:"Messages",icon:$e,badge:d}]:S=[{id:"events",label:"Events",icon:we},{id:"notices",label:"Notices",icon:Ie},{id:"assistant",label:"Assistant",icon:Re}];const $=!new Set(S.map(v=>v.id)).has(a)||b,U=t.flatMap(v=>v.items).find(v=>v.id===a),f=U?U.label:a?String(a).replace(/_/g," "):_&&!y?"Dashboard":"Attendance",O=v=>{g(!1),r(v)};return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mobile-topbar",role:"banner",children:[e.jsxs("div",{className:"mobile-topbar-left cursor-pointer",onClick:()=>O(_&&!y?"dashboard":"attendance"),children:[e.jsx("img",{src:`/${s==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"mobile-topbar-logo",alt:"ADSS"}),e.jsxs("div",{className:"mobile-topbar-title-wrap",children:[e.jsx("div",{className:"mobile-topbar-brand",children:"ADSS Ruhuna"}),e.jsx("div",{className:"mobile-topbar-page",children:f})]})]}),e.jsxs("div",{className:"mobile-topbar-right",children:[c,e.jsx("div",{className:"mobile-telemetry-dot",title:u===null?"Syncing":u?"Synced":"Offline",children:e.jsx("span",{className:`dot ${u===null?"pending":u?"ok":"err"}`})})]})]}),e.jsx("nav",{className:"mobile-bottom-bar",role:"navigation","aria-label":"Mobile Navigation",children:e.jsxs("div",{className:"mobile-bottom-grid",children:[S.map(v=>{const P=v.icon,q=a===v.id&&!b;return e.jsxs("button",{type:"button",className:`mobile-tab-btn ${q?"active":""}`,onClick:()=>O(v.id),"aria-label":v.label,"aria-current":q?"page":void 0,children:[e.jsxs("div",{className:"mobile-tab-icon-box",children:[e.jsx(P,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"}),v.badge>0&&e.jsx("span",{className:"mobile-tab-badge",children:v.badge>99?"99+":v.badge})]}),e.jsx("span",{className:"mobile-tab-label",children:v.label})]},v.id)}),e.jsxs("button",{type:"button",className:`mobile-tab-btn ${$?"active":""}`,onClick:()=>g(v=>!v),"aria-label":"More navigation options","aria-expanded":b,children:[e.jsx("div",{className:"mobile-tab-icon-box",children:e.jsx(qt,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"})}),e.jsx("span",{className:"mobile-tab-label",children:"More"})]})]})}),e.jsx("div",{className:`mobile-drawer-backdrop ${b?"open":""}`,onClick:()=>g(!1),"aria-hidden":!b}),e.jsx("aside",{className:`mobile-drawer ${b?"open":""}`,"aria-label":"Additional Navigation","aria-hidden":!b,children:e.jsxs("div",{className:"mobile-drawer-inner",children:[e.jsxs("div",{className:"mobile-drawer-header",children:[e.jsxs("div",{className:"mobile-drawer-header-left",children:[e.jsx("div",{className:"mobile-drawer-title",children:"ADSS Ruhuna"}),e.jsxs("div",{className:"mobile-drawer-subtitle",children:[e.jsx("span",{className:`dot ${u===null?"pending":u?"ok":"err"}`}),e.jsx("span",{children:u===null?"Syncing":u?"Synced":"Offline"})]})]}),e.jsx("button",{type:"button",className:"mobile-drawer-close-btn",onClick:()=>g(!1),"aria-label":"Close menu",children:e.jsx(ue,{size:16,strokeWidth:1.5})})]}),i.role!=="guest"&&e.jsxs("div",{className:"mobile-drawer-profile-card",children:[e.jsx("div",{className:"mobile-drawer-avatar",children:h(i.name||i.email)}),e.jsxs("div",{className:"mobile-drawer-user-info",children:[e.jsx("div",{className:"mobile-drawer-user-name",children:i.preferredName||i.name||"Member"}),e.jsxs("div",{className:"mobile-drawer-user-meta",children:[e.jsx("span",{className:"mobile-drawer-role-badge",children:i.role?i.role.charAt(0).toUpperCase()+i.role.slice(1):"Member"}),i.stId&&e.jsx("span",{className:"mobile-drawer-stid",children:i.stId})]})]})]}),e.jsx("div",{className:"mobile-drawer-nav-scroll",children:t.map(v=>e.jsxs("div",{className:"mobile-drawer-group",children:[e.jsx("div",{className:"mobile-drawer-group-title",children:v.title}),e.jsx("div",{className:"mobile-drawer-group-items",children:v.items.map(P=>{const q=P.icon,Y=a===P.id,z=P.id==="messages"&&d>0;return e.jsxs("button",{type:"button",className:`mobile-drawer-item ${Y?"active":""}`,"aria-current":Y?"page":void 0,onClick:()=>{r(P.id),g(!1)},children:[e.jsxs("div",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(q,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:P.label})]}),z&&e.jsx("span",{className:"mobile-drawer-badge",children:d>99?"99+":d})]},P.id)})})]},v.title))}),e.jsxs("div",{className:"mobile-drawer-footer",children:[e.jsxs("button",{type:"button",className:"mobile-drawer-action-row",onClick:o,"aria-pressed":s==="dark",children:[e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:s==="dark"?e.jsx(bt,{size:16,strokeWidth:1.5}):e.jsx(gt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:"Appearance"})]}),e.jsx("span",{className:"mobile-drawer-action-meta",children:s==="dark"?"Dark":"Light"})]}),e.jsx("button",{type:"button",className:"mobile-drawer-action-row is-danger",onClick:()=>{g(!1),i.role!=="guest"?L():(window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")))},children:e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(vt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:i.role!=="guest"?"Sign out":"Sign in"})]})})]})]})})]})}const ha="bhanukadilshan2002@gmail.com";function xa({isOpen:a,onClose:r,session:t,isDark:i=!0}){const[d,s]=n.useState(""),[o,x]=n.useState(!1),[y,m]=n.useState(null);if(!a)return null;const L=async u=>{if(u.preventDefault(),!d.trim()){m({type:"error",text:"Please enter a message before sending."});return}x(!0),m(null);const j=new FormData;j.append("access_key","a550f902-9114-4a93-be4f-44fd2145d58e"),j.append("subject","Society Management System - Issue Report"),j.append("name",(t==null?void 0:t.name)||"Guest User"),j.append("email",(t==null?void 0:t.email)||"no-reply@society.com");const c=`
Sender Details:
------------------------------------------
Name: ${(t==null?void 0:t.name)||"Guest User"}
Email: ${(t==null?void 0:t.email)||"Not Available"}
Student ID: ${(t==null?void 0:t.stId)||"Not Available"}
Role: ${(t==null?void 0:t.role)||"guest"}

System Context:
------------------------------------------
User Agent: ${navigator.userAgent}
URL: ${window.location.href}
Time: ${new Date().toLocaleString()}

Message/Issue Description:
------------------------------------------
${d.trim()}
`;j.append("message",c);try{const g=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:j})).json();g.success?(m({type:"success",text:"Your message has been sent successfully!"}),s("")):m({type:"error",text:g.message||"Failed to send the email. Please try again."})}catch{m({type:"error",text:"A network error occurred. Please check your connection."})}finally{x(!1)}};return e.jsx("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",onClick:u=>{u.target===u.currentTarget&&r()},children:e.jsxs("div",{className:`w-full max-w-[620px] rounded-[10px] p-6 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-150 border ${i?"bg-[#121316] border-[#23252a] text-[#e5e5e6]":"bg-white border-gray-200 text-gray-900"}`,role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3",children:[e.jsx("span",{className:`text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono ${i?"text-[#8a8f98]":"text-gray-500"}`,children:"CONTACT FOR ISSUES"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-berkeley-mono ${i?"bg-[#18191c] border border-[#26282d] text-[#a0a5ad]":"bg-gray-100 border border-gray-200 text-gray-600"}`,children:ha}),e.jsx("button",{type:"button",onClick:r,className:`transition-colors cursor-pointer p-1 rounded ${i?"text-[#8a8f98] hover:text-white hover:bg-[#23252a]/60":"text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,title:"Close",children:e.jsx(ue,{className:"w-4 h-4"})})]})]}),e.jsxs("p",{className:`text-[13.5px] leading-relaxed mb-4 ${i?"text-[#9da3ad]":"text-gray-600"}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`font-bold hover:underline ${i?"text-white":"text-gray-900"}`,children:"Bhanuka Dilshan"}),". If you encounter any bugs, issues, or have feedback, please write a message below to send an email."]}),y&&e.jsxs("div",{className:`p-3 rounded-[6px] mb-4 text-[12.5px] flex items-center gap-2 ${y.type==="success"?"bg-[#27a644]/15 border border-[#27a644]/30 text-[#4ade80]":"bg-[#eb5757]/15 border border-[#eb5757]/30 text-[#f87171]"}`,children:[y.type==="success"?e.jsx(Ht,{className:"w-4 h-4 flex-shrink-0"}):e.jsx(ut,{className:"w-4 h-4 flex-shrink-0"}),e.jsx("span",{children:y.text})]}),e.jsxs("form",{onSubmit:L,children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:`block text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono mb-2 ${i?"text-[#8a8f98]":"text-gray-600"}`,children:"SHORT MESSAGE"}),e.jsx("textarea",{rows:4,placeholder:"Write the issue shortly...",value:d,onChange:u=>s(u.target.value),disabled:o,className:`w-full rounded-[6px] p-3 text-[13.5px] focus:outline-none resize-y transition-colors border ${i?"bg-[#0d0e10] border-[#23252a] text-white placeholder:text-[#525866] focus:border-[#4b5563]":"bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"}`})]}),e.jsx("div",{className:"flex items-center justify-end",children:e.jsx("button",{type:"submit",disabled:o,className:`font-[510] text-[13px] px-4 py-2 rounded-[6px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${i?"bg-white hover:bg-[#e4e7eb] text-black":"bg-gray-900 hover:bg-black text-white"}`,children:o?"Sending...":"Send Email"})})]})]})})}function ua({session:a,isDark:r,className:t=""}){const[i,d]=n.useState(!1),s=r!==void 0?r:typeof document<"u"?document.documentElement.classList.contains("dark"):!0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`text-center text-[12px] font-berkeley-mono transition-colors ${s?"text-[#62666d]":"text-gray-500"} ${t}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`underline transition-colors ${s?"text-[#8a8f98] hover:text-white":"text-gray-600 hover:text-gray-900"}`,children:"Bhanuka Dilshan"})," • ",e.jsx("button",{type:"button",onClick:()=>d(!0),className:`transition-colors duration-150 cursor-pointer inline-flex items-center ${s?"text-[#a3a9b8] hover:text-[#eef0f5]":"text-[#4b5565] hover:text-[#111827] font-medium"}`,children:"Contact for issues"})]}),e.jsx(xa,{isOpen:i,onClose:()=>d(!1),session:a,isDark:s})]})}const fa=n.lazy(()=>T(()=>import("./Login-BTE1Yy5_.js"),__vite__mapDeps([0,1,2,3,4]))),ba=n.lazy(()=>T(()=>import("./Register-CxMAWYrm.js"),__vite__mapDeps([5,1,6,7,2,3,4]))),rt=n.lazy(()=>T(()=>import("./Dashboard-DkPlX2Zc.js"),__vite__mapDeps([8,1,9,10,2,3,4]))),ga=n.lazy(()=>T(()=>import("./Members-CMwt0Qfl.js"),__vite__mapDeps([11,1,12,7,2,13,3,4]))),va=n.lazy(()=>T(()=>import("./Events-BPHixhfK.js"),__vite__mapDeps([14,1,6,12,15,16,10,2,17,3,4,18]))),ya=n.lazy(()=>T(()=>import("./Attendance-D1sQdjKn.js"),__vite__mapDeps([19,1,20,2,21,22,23,4,10,3]))),wa=n.lazy(()=>T(()=>import("./Committee-Cy7TxFjO.js"),__vite__mapDeps([24,1,22,23,4,2,7,12,20,10,3,25]))),ja=n.lazy(()=>T(()=>import("./Setup-BZ4zGnMI.js"),__vite__mapDeps([26,1]))),ka=n.lazy(()=>T(()=>import("./Access-37XhDPvG.js"),__vite__mapDeps([27,1,28,2,3,4]))),Ae=n.lazy(()=>T(()=>import("./MyInfo-ik7CIVFg.js"),__vite__mapDeps([29,1,9,6,7,2,3,4]))),Na=n.lazy(()=>T(()=>import("./Messages-DH7lelMd.js"),__vite__mapDeps([30,1,7,2,13,3,4]))),_a=n.lazy(()=>T(()=>import("./Tasks-DE38YM0N.js"),__vite__mapDeps([31,1,20,2,15,16,10,3,4]))),Sa=n.lazy(()=>T(()=>import("./Landing-t5DRFOqf.js"),__vite__mapDeps([32,1,2,3,4]))),Ca=n.lazy(()=>T(()=>import("./PublicEvent-Bj8GhrSL.js"),__vite__mapDeps([33,1,3,4,2]))),Ea=n.lazy(()=>T(()=>import("./Notices-XHFjAI5R.js"),__vite__mapDeps([34,1,12,35,10,2,23,4,3]))),Aa=n.lazy(()=>T(()=>import("./PublicNotice-DazGowfs.js"),__vite__mapDeps([36,1,35,2,3,4]))),Ia=n.lazy(()=>T(()=>import("./ScanAttendance-BsHx-2JK.js"),__vite__mapDeps([37,1,2,3,4]))),$a=n.lazy(()=>T(()=>import("./AttendanceLink-BK8AaqnD.js"),__vite__mapDeps([38,1,17,2,3,4]))),Ra=n.lazy(()=>T(()=>import("./Letters-1KKMsKKV.js"),__vite__mapDeps([39,1,9,10,2,3,4]))),nt=n.lazy(()=>T(()=>import("./AssistantPage-DI-JjltE.js"),__vite__mapDeps([40,1,2,3,4]))),it=n.lazy(()=>T(()=>import("./PrivacyPolicy-D_Hpc1yF.js"),__vite__mapDeps([41,1,2]))),ot=n.lazy(()=>T(()=>import("./TermsOfService-w9f9MEyt.js"),__vite__mapDeps([42,1,2]))),za=n.lazy(()=>T(()=>import("./Documents-BwxQWWpV.js"),__vite__mapDeps([43,1,12,28,10,2,3,4])));function Z(){return e.jsx("div",{style:{display:"flex",minHeight:"50vh",alignItems:"center",justifyContent:"center",width:"100%"},children:e.jsx("div",{style:{width:"32px",height:"32px",border:"2px solid rgba(129, 140, 248, 0.2)",borderTop:"2px solid #818cf8",borderRadius:"50%",animation:"spin 0.8s linear infinite"}})})}const St=[{title:"Workspace",items:[{id:"dashboard",label:"Dashboard",icon:yt},{id:"notices",label:"Notices",icon:Ie},{id:"my_info",label:"My credentials",icon:Ue},{id:"messages",label:"Messages",icon:$e}]},{title:"Operations",items:[{id:"events",label:"Events",icon:we},{id:"attendance",label:"Attendance",icon:wt},{id:"committee",label:"Committee",icon:ht},{id:"letters",label:"Letter requests",icon:xt},{id:"documents",label:"Documents",icon:pt}]},{title:"Directory",items:[{id:"members",label:"Members",icon:mt},{id:"assistant",label:"Assistant",icon:Re},{id:"access",label:"Access control",icon:Jt}]}],La=St.flatMap(a=>a.items),ct=a=>a==="admin"||a==="editor",Pa=(a,r,t)=>{if(!t)return[];const i=(a||"").trim().toUpperCase(),d=(r||"").trim().toLowerCase();if(Array.isArray(t))return t.some(o=>{const x=(o||"").trim();return i&&x.toUpperCase()===i||d&&x.toLowerCase()===d})?["Events","Budgets","Permissions","Guidance"]:[];if(typeof t=="object")for(const[s,o]of Object.entries(t)){const x=(s||"").trim();if(i&&x.toUpperCase()===i||d&&x.toLowerCase()===d)return Array.isArray(o)?o:[]}return[]},Je="adss-profile-cache",Wa=()=>{try{const a=localStorage.getItem(Je);return a?JSON.parse(a):null}catch{return null}},ve=a=>{try{localStorage.setItem(Je,JSON.stringify(a))}catch{}},dt=()=>{try{localStorage.removeItem(Je)}catch{}},Da=()=>{var a;try{const r=localStorage.getItem("adss-auth");return r&&((a=JSON.parse(r))==null?void 0:a.user)}catch{return!1}},Oa=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",Ma=()=>{try{const a=localStorage.getItem("theme");if(a==="light"||a==="dark")return a}catch{}return Oa()};function Ta(){const a=Wa(),r=Da(),t=!!(a&&r&&a.userId&&a.userId===r.id&&(a.role!=="member"||a.stId)),[i,d]=n.useState(Ma),[s,o]=n.useState(()=>t&&a.role==="member"?"my_info":"dashboard"),[x,y]=n.useState(null),[m,L]=n.useState("active"),[u,j]=n.useState(()=>window.innerWidth>768),[c,b]=n.useState(()=>t?a:{role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),[g,h]=n.useState(!t),[_,E]=n.useState(!0),[R,S]=n.useState(!0),[w,$]=n.useState([]),[F,U]=n.useState(!1),[f,O]=n.useState(0),[v,P]=n.useState(!1),[q,Y]=n.useState(window.location.pathname),[z,oe]=n.useState(window.location.hash);n.useEffect(()=>{const l=()=>{Y(window.location.pathname),oe(window.location.hash)};return window.addEventListener("popstate",l),window.addEventListener("hashchange",l),()=>{window.removeEventListener("popstate",l),window.removeEventListener("hashchange",l)}},[]);const ce=q.startsWith("/event")||z.startsWith("#/event")||z.startsWith("#event"),de=q.startsWith("/notice")||z.startsWith("#/notice")||z.startsWith("#notice"),je=q.startsWith("/scan-attendance")||z.startsWith("#/scan-attendance")||z.startsWith("#scan-attendance"),ke=q.startsWith("/assistant")||z.startsWith("#/assistant")||z.startsWith("#assistant"),p=q.startsWith("/privacy")||z.startsWith("#/privacy")||z.startsWith("#privacy"),W=q.startsWith("/terms")||z.startsWith("#/terms")||z.startsWith("#terms"),te=q==="/login"||z==="#/login"||z==="#login",H=z.startsWith(Fe),G=H||z.startsWith(Ve),ae=q==="/register"||z==="#/register"||z==="#register";n.useEffect(()=>{document.documentElement.classList.toggle("dark",i==="dark"),document.documentElement.setAttribute("data-theme",i),document.documentElement.style.background=i==="dark"?"#08090a":"#ffffff";const l=document.querySelector('meta[name="theme-color"]');l&&l.setAttribute("content",i==="dark"?"#08090a":"#ffffff")},[i]),n.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const l=window.matchMedia("(prefers-color-scheme: dark)"),C=N=>{try{const I=localStorage.getItem("theme");if(I==="light"||I==="dark")return}catch{}d(N.matches?"dark":"light")};return l.addEventListener("change",C),()=>l.removeEventListener("change",C)},[]),n.useEffect(()=>{A.from("members").select("count",{count:"exact",head:!0}).then(({error:N})=>y(!N));const l=()=>{A.from("system_settings").select("key, value").in("key",["registration_enabled","ai_feature_enabled","document_access_members"]).then(({data:N})=>{if(N){const I=N.find(V=>V.key==="registration_enabled"),M=N.find(V=>V.key==="ai_feature_enabled"),B=N.find(V=>V.key==="document_access_members");if(I&&E(I.value==="true"),M&&S(M.value==="true"),B)try{const V=JSON.parse(B.value);$(V||{})}catch{$({})}}})};l();const C=A.channel("app-system-settings-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},N=>{const I=N.new;if(!I||!I.key){l();return}if(I.key==="registration_enabled"&&E(I.value==="true"),I.key==="ai_feature_enabled"&&S(I.value==="true"),I.key==="document_access_members")try{const M=JSON.parse(I.value);$(M||{})}catch{$({})}}).subscribe();return()=>{A.removeChannel(C)}},[]),n.useEffect(()=>{if(!c.stId){O(0);return}const l=async()=>{const{data:N}=await A.from("messages").select("id",{count:"exact"}).eq("receiver_st_id",c.stId).eq("status","pending");O((N==null?void 0:N.length)??0)};l();const C=A.channel(`nav-pending-${c.stId}`).on("postgres_changes",{event:"*",schema:"public",table:"messages"},()=>l()).subscribe();return()=>A.removeChannel(C)},[c.stId]),n.useEffect(()=>{let l=!0;(()=>{try{const M=new URLSearchParams(window.location.search),B=window.location.hash.startsWith("#")?window.location.hash.slice(1):"",V=new URLSearchParams(B),re=M.get("error_description")||V.get("error_description"),D=M.get("error")||V.get("error");if(re||D){const X=re?decodeURIComponent(re.replace(/\+/g," ")):D,fe=/database error|not registered|student id|registration/i.test(X),be={message:fe?"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.":X,showRegister:fe};sessionStorage.setItem("adss-login-error",JSON.stringify(be));const Se=Me(sessionStorage.getItem("adss-google-signin-attempt"));sessionStorage.removeItem("adss-google-signin-attempt"),window.history.replaceState({},"",Se||"/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:be}))}}catch{}})();const N=async M=>{var fe,be,Se;const B=M==null?void 0:M.user;if(!B){l&&(b({role:"guest",stId:"",name:"",email:"",userId:""}),U(!1),o("dashboard"),h(!1));return}let V=!1;try{const k=sessionStorage.getItem("adss-google-signin-attempt");V=!!k,V&&sessionStorage.removeItem("adss-google-signin-attempt");const Q=Me(k);Q&&window.location.pathname==="/"&&!window.location.hash&&(window.history.replaceState({},"",Q),window.dispatchEvent(new Event("popstate")))}catch{}const re=V||((fe=B.app_metadata)==null?void 0:fe.provider)==="google"||Array.isArray((be=B.app_metadata)==null?void 0:be.providers)&&B.app_metadata.providers.includes("google")&&((Se=B.app_metadata)==null?void 0:Se.provider)!=="email";let D=null;try{const k=sessionStorage.getItem("adss-google-pending-reg");k&&(D=JSON.parse(k),sessionStorage.removeItem("adss-google-pending-reg"))}catch{}if(D&&D.full_name){const k=D.member_type==="executive";window.__adssGoogleReg=A.rpc("complete_google_registration",{p_full_name:D.full_name,p_preferred_name:D.preferred_name||"",p_st_id:D.st_id||"",p_level:parseInt(D.level,10)||1,p_mobile:D.phone||"",p_membership_status:k?"executive":"member",p_member_function:k?D.executive_function||"":D.member_function||"",p_st_position:k?D.executive_manager||"":"Member",p_is_appeal:D.wants_appeal==="yes"}).then(Q=>{if(Q.error){console.error("Google registration failed:",Q.error);try{localStorage.setItem("adss-google-reg-error",Q.error.message)}catch{}alert("Registration could not be saved: "+Q.error.message)}return Q})}window.__adssGoogleReg&&(await window.__adssGoogleReg,D=D||{full_name:"done"});const{data:X}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();if(l){let k=X;if(D&&D.full_name){const{data:J}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();J&&(k=J)}const Q=((k==null?void 0:k.st_id)||"").trim();let me=Q;const Pe=((k==null?void 0:k.email)||B.email||"").trim(),ge=(k==null?void 0:k.role)||"member";let ne=null,We=null;if(Pe)try{const{data:J,error:Ee}=await A.from("members").select("st_id, email").ilike("email",Pe).maybeSingle();ne=J||null,We=Ee||null}catch(J){We=J}!me&&(ne!=null&&ne.st_id)&&(me=ne.st_id.trim(),A.rpc("sync_own_profile_st_id").then(()=>{},()=>{}));const $t=ge==="member"&&!We&&(!(ne!=null&&ne.st_id)||!me||Q&&Q.toLowerCase()!==ne.st_id.trim().toLowerCase());if(ge==="member"&&(re&&($t||!me)||!me&&((k==null?void 0:k.status)==="pending"||!k))){const J={message:"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.",showRegister:!0};try{sessionStorage.setItem("adss-login-error",JSON.stringify(J))}catch{}try{await A.rpc("cleanup_unregistered_google_user")}catch{}dt();try{await A.auth.signOut()}catch{}l&&(b({role:"guest",stId:"",name:"",email:"",userId:""}),U(!1),h(!1),window.history.replaceState({},"",Me(window.location.hash)||"/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:J})));return}const De=(k==null?void 0:k.status)||(D?"pending":"approved"),Qe={role:ge,stId:me,name:(k==null?void 0:k.preferred_name)||(k==null?void 0:k.full_name)||B.email||"",fullName:(k==null?void 0:k.full_name)||"",preferredName:(k==null?void 0:k.preferred_name)||"",email:Pe,userId:B.id,status:De};b(Qe),ve(Qe),U(!1),o(J=>De==="pending"||De==="pending_editor_review"?ge==="member"?"my_info":"dashboard":ge==="member"&&(J==="dashboard"||J==="members"||J==="access"||J==="letters"||J==="about")?"my_info":J==="about"?"dashboard":J),h(!1);const Xe=window.location.pathname,Ce=window.location.hash;(Xe==="/login"||Ce==="#/login"||Ce==="#login"||Xe==="/register"||Ce==="#/register"||Ce==="#register")&&(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")))}};A.auth.getSession().then(({data:M})=>N(M.session));const{data:I}=A.auth.onAuthStateChange((M,B)=>{h(!0),N(B)});return()=>{l=!1,I.subscription.unsubscribe()}},[]),n.useEffect(()=>{if(!c.userId||c.status!=="pending"&&c.status!=="pending_editor_review")return;const l=A.channel(`profile-status-${c.userId}`).on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${c.userId}`},C=>{const N=C.new;if(N&&(N.status==="approved"||N.status==="active")){const I=N.role||c.role||"member",M={...c,status:N.status,role:I,stId:N.st_id||c.stId,name:N.preferred_name||N.full_name||c.name,fullName:N.full_name||c.fullName,preferredName:N.preferred_name||c.preferredName};ve(M),b(M),o(I==="admin"||I==="editor"?"dashboard":"my_info")}}).subscribe();return()=>{A.removeChannel(l)}},[c.userId,c.status]);const ie=ct(c.role),ee=F&&ie?"member":c.role,K=ct(ee),se=K||R;n.useEffect(()=>{c.role==="guest"||c.status==="pending"||c.status==="pending_editor_review"||c.status==="rejected"||!K&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")&&o("my_info")},[s,K,c.role,c.status]),n.useEffect(()=>{s!=="members"&&L("active")},[s]);const le=(l,{memberView:C="active"}={})=>{!K&&(l==="dashboard"||l==="members"||l==="access"||l==="letters")?o("my_info"):(l==="members"&&s!=="members"&&L(C),o(l))},Ne=!K&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")?Ae:{dashboard:rt,notices:Ea,members:ga,committee:wa,events:va,attendance:ya,access:ka,setup:ja,my_info:Ae,profile:Ae,messages:Na,tasks:_a,letters:Ra,assistant:nt,privacy:it,terms:ot,documents:za}[s]||(K?rt:Ae),At=async()=>{var l;P(!0);try{const{data:C}=await A.auth.getSession(),N=(l=C==null?void 0:C.session)==null?void 0:l.user;if(N){const{data:I}=await A.from("profiles").select("id, status, role, st_id, full_name, preferred_name, email").eq("id",N.id).maybeSingle();if(I){let M=(I.st_id||c.stId||"").trim();const B=(I.email||N.email||c.email||"").trim();if(!M&&B)try{const{data:X}=await A.from("members").select("st_id").ilike("email",B).maybeSingle();X!=null&&X.st_id&&(M=X.st_id.trim())}catch{}const V=I.role||"member",re=I.status||"approved",D={...c,status:re,role:V,stId:M,name:I.preferred_name||I.full_name||c.name,fullName:I.full_name||c.fullName||"",preferredName:I.preferred_name||c.preferredName||"",email:B,userId:N.id};ve(D),b(D),U(!1),re!=="pending"&&re!=="pending_editor_review"&&o(V==="admin"||V==="editor"?"dashboard":"my_info")}}}catch(C){console.error("Error refreshing status:",C)}finally{P(!1)}},Ge=l=>ee==="guest"?l.id==="privacy"||l.id==="terms"||l.id==="assistant"&&se:l.id==="access"?ee==="admin":l.id==="letters"?K:l.id==="my_info"?!!c.stId:l.id==="members"?K:l.id==="assistant"?se:l.id==="documents"?K?!0:Pa(c.stId,c.email,w).length>0:K||l.id!=="dashboard";La.filter(Ge);const Ke=St.map(l=>({...l,items:l.items.filter(Ge)})).filter(l=>l.items.length>0),_e=async()=>{dt(),await A.auth.signOut(),b({role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),U(!1),o("dashboard")},ze=()=>{d(l=>{const C=l==="dark"?"light":"dark";try{localStorage.setItem("theme",C)}catch{}return C})},It=()=>{U(l=>{const C=!l;return C?(s==="dashboard"||s==="members"||s==="access")&&o("my_info"):s==="my_info"&&o("dashboard"),C})};if(ce)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Ca,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(de)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Aa,{theme:i,onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(je)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Ia,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(p)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(it,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(W)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ot,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ke)return se?e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(nt,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},role:ee,session:c,theme:i})}):e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"2rem",color:"var(--text)"},children:e.jsxs("div",{className:"card",style:{maxWidth:"440px",width:"100%",textAlign:"center",padding:"2.5rem 2rem",boxShadow:"var(--shadow-xl)"},children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"48px",color:"var(--amber)",marginBottom:"1rem"},children:"lock"}),e.jsx("h2",{style:{margin:"0 0 8px 0",fontSize:"20px"},children:"AI Assistant Disabled"}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"14px",margin:0,lineHeight:1.5},children:"The AI Assistant feature is currently disabled for members by an administrator."}),e.jsx("button",{className:"btn btn-primary",style:{marginTop:"1.5rem",width:"100%"},onClick:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},children:"Back to Home"})]})});if(te||G&&!g&&!c.userId)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(fa,{theme:i,eventLinkHash:G?z:null,onNavigate:l=>{window.history.pushState({},"",l==="register"?"/register":"/"),window.dispatchEvent(new Event("popstate"))},onLoginSuccess:l=>{b(l),ve(l),U(!1);const C=l.role==="admin"||l.role==="editor";o(C?"dashboard":"my_info"),!G&&(window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate")))}})});if(ae)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ba,{theme:i,regEnabled:_,onNavigate:l=>{window.history.pushState({},"",l==="login"?"/login":"/"),window.dispatchEvent(new Event("popstate"))},onRegisterSuccess:(l,C)=>{b(l),ve(l),U(!1);const N=l.role==="admin"||l.role==="editor";o(N?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(c.userId&&(c.status==="pending"||c.status==="pending_editor_review")){const l=c.status==="pending_editor_review";return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--amber)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:l?"rate_review":"hourglass_top"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:l?"Registration Under Editorial Review":"Registration Pending"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:l?"Your application and placement skills assessment have been submitted.":"Your account is currently under review by an administrator or editor."})]}),e.jsxs("div",{style:{textAlign:"left",marginBottom:"1.75rem",padding:"1rem 1.25rem",borderRadius:"12px",background:"rgba(0, 122, 255, 0.06)",border:"1px solid rgba(0, 122, 255, 0.18)",display:"flex",flexDirection:"column",gap:"10px",boxSizing:"border-box",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Name"}),e.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"var(--text)",wordBreak:"break-word"},children:c.name||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Student ID"}),e.jsx("span",{style:{fontSize:"13.5px",fontWeight:600,fontFamily:"var(--mono, monospace)",color:"var(--text)",wordBreak:"break-all"},children:c.stId||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Email"}),e.jsx("span",{style:{fontSize:"13.5px",color:"var(--text)",wordBreak:"break-all"},children:c.email||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px",paddingTop:"2px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Review Status"}),e.jsx("div",{children:e.jsx("span",{className:"badge badge-purple",style:{display:"inline-block",fontSize:"11px",fontWeight:600,letterSpacing:"0.04em",padding:"4px 10px",borderRadius:"6px"},children:l?"PENDING EDITORIAL REVIEW":(c.role||"MEMBER").toUpperCase()})})]})]}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",margin:"0 0 1.75rem 0",lineHeight:"1.6"},children:l?"Registration submitted for editorial review. Your functional team will be assigned by the executive committee based on your skills assessment.":"Once approved, you will be granted access to the society portal. Thank you for your patience!"}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",width:"100%"},children:[e.jsxs("button",{className:"btn btn-primary",type:"button",disabled:v,style:{minWidth:"140px",flex:"1 1 140px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:At,children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"18px",animation:v?"spin 0.8s linear infinite":"none"},children:"refresh"}),v?"Checking...":"Refresh Status"]}),e.jsx("button",{className:"btn btn-ghost",type:"button",style:{minWidth:"100px",flex:"0 1 100px"},onClick:_e,children:"Logout"})]})]})})}if(c.userId&&c.status==="rejected")return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--red)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:"cancel"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:"Registration Rejected"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:"Your registration request has been rejected by the administrator or editor"})]}),e.jsx("div",{style:{textAlign:"center",marginBottom:"1.75rem",padding:"1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.2)"},children:e.jsx("p",{style:{margin:0,fontSize:"14px",fontWeight:"600",color:"var(--red)"},children:"Your registration has been rejected."})}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",marginBottom:"1.75rem",lineHeight:"1.6"},children:"Please contact the society administrators if you believe this was in error or if you need to submit correct information."}),e.jsx("div",{style:{display:"flex",gap:"10px",justifyContent:"center"},children:e.jsx("button",{className:"btn btn-ghost",type:"button",onClick:_e,children:"Logout"})})]})});if(g&&!c.userId)return e.jsxs("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",flexDirection:"column",position:"relative"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",borderRadius:"50%",animation:"spin 0.6s linear infinite",margin:"0 auto 12px"}}),e.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}),e.jsx("div",{style:{position:"fixed",bottom:"24px",left:0,right:0},children:e.jsx(ua,{session:c})})]});if(G)return e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx($a,{contribution:H,token:z.slice((H?Fe:Ve).length),theme:i},`${c.userId}:${z}`)});if(c.role==="guest")return e.jsxs(n.Suspense,{fallback:e.jsx(Z,{}),children:[e.jsx(Sa,{theme:i,onThemeToggle:ze,regEnabled:_,aiEnabled:se,onLoginClick:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},onRegisterClick:()=>{window.history.pushState({},"","/register"),window.dispatchEvent(new Event("popstate"))}}),se&&e.jsx(at,{role:"guest",session:c,theme:i,onNavigate:l=>{l==="assistant"?(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate"))):o(l)},currentPage:"landing"})]});const Le=se&&s!=="assistant";return e.jsxs("div",{className:"app-shell",children:[e.jsx(pa,{page:s,setPage:le,visibleSections:Ke,session:c,pendingMsgCount:f,theme:i,toggleTheme:ze,isRealStaff:ie,viewAsMember:F,handleToggleViewAsMember:It,handleLogout:_e,connected:x,canAccessAi:se,assistantTrigger:Le&&e.jsx(qe,{className:"sidebar-action-row mobile-assistant-trigger",children:e.jsx(he,{size:18,variant:"brand"})})}),e.jsxs("aside",{className:`sidebar ${u?"open":"collapsed"}`,"aria-label":"Main navigation",children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsxs("div",{className:"sidebar-brand",children:[e.jsx("img",{src:`/${i==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"logo-img",alt:"ADSS Ruhuna"}),u&&e.jsx("div",{className:"logo-text",children:e.jsx("span",{className:"logo-title",children:"ADSS Ruhuna"})})]}),e.jsx("button",{type:"button",className:"sidebar-toggle",onClick:()=>j(!u),"aria-label":u?"Collapse sidebar":"Expand sidebar",title:u?"Collapse sidebar":"Expand sidebar",children:u?e.jsx(Yt,{size:16,strokeWidth:1.5}):e.jsx(Gt,{size:16,strokeWidth:1.5})})]}),e.jsxs("div",{className:"connection-badge",title:x===null?"Syncing":x?"Synced":"Offline",children:[e.jsx("span",{className:`dot ${x===null?"pending":x?"ok":"err"}`}),u&&e.jsx("span",{className:"connection-label",children:x===null?"Syncing":x?"Synced":"Offline"})]}),e.jsx("nav",{className:"sidebar-nav",children:Ke.map(l=>e.jsxs("div",{className:"sidebar-group",children:[u&&e.jsx("div",{className:"sidebar-group-title",children:l.title}),e.jsx("div",{className:"sidebar-group-items",children:l.items.map(C=>{const N=C.icon,I=s===C.id;return e.jsxs("button",{type:"button",className:`nav-item ${I?"active":""}`,"aria-current":I?"page":void 0,onClick:()=>{o(C.id),window.innerWidth<=768&&j(!1)},title:u?void 0:C.label,children:[e.jsx("span",{className:"nav-icon",children:e.jsx(N,{size:16,strokeWidth:1.5})}),u&&e.jsx("span",{className:"nav-label",children:C.label}),C.id==="messages"&&f>0&&u&&e.jsx("span",{className:"nav-badge-count",children:f>99?"99+":f}),C.id==="messages"&&f>0&&!u&&e.jsx("span",{className:"nav-badge-dot","aria-label":`${f} pending messages`})]},C.id)})})]},l.title))}),e.jsxs("div",{className:"sidebar-footer",children:[Le&&e.jsxs(qe,{className:"sidebar-action-row",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(he,{size:16,variant:"brand"})}),u&&e.jsx("span",{className:"nav-label",children:"AI Assistant"})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row",onClick:ze,"aria-pressed":i==="dark",title:i==="dark"?"Switch to light theme":"Switch to dark theme",children:[e.jsx("span",{className:"nav-icon",children:i==="dark"?e.jsx(bt,{size:16,strokeWidth:1.5}):e.jsx(gt,{size:16,strokeWidth:1.5})}),u&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"nav-label",children:"Appearance"}),e.jsx("span",{className:"sidebar-action-meta",children:i==="dark"?"Dark":"Light"})]})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row is-danger",onClick:c.role!=="guest"?_e:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.innerWidth<=768&&j(!1)},title:c.role!=="guest"?"Sign out":"Sign in",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(vt,{size:16,strokeWidth:1.5})}),u&&e.jsx("span",{className:"nav-label",children:c.role!=="guest"?"Sign out":"Sign in"})]})]})]}),e.jsx("main",{className:"main-content",children:e.jsx("div",{className:"page-wrapper",children:e.jsx(ma,{onNavigate:le,children:e.jsx(n.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Ne,{onNavigate:le,initialMemberView:m,isAdmin:K,role:ee,session:c,theme:i,docAccessMembers:w,setDocAccessMembers:$})})},s)})}),Le&&e.jsx(at,{role:ee,session:c,onNavigate:le,theme:i,floatingTrigger:!1})]})}function Ba({phone:a}){const[r,t]=n.useState(!1);if(!a)return e.jsx("span",{className:"text-muted",children:"Not provided"});const i=s=>{let o=s.replace(/\D/g,"");return o.startsWith("0")&&o.length===10&&(o="94"+o.substring(1)),`https://wa.me/${o}`},d=s=>`tel:${s.replace(/[^\d+]/g,"")}`;return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"contact-number-link",onClick:()=>t(!0),children:a}),r&&e.jsx("div",{className:"contact-choice-overlay",onClick:s=>s.target===s.currentTarget&&t(!1),children:e.jsxs("div",{className:"contact-choice-card",children:[e.jsxs("div",{className:"contact-choice-header",children:[e.jsx("h3",{className:"contact-choice-title",children:"Contact options"}),e.jsx("button",{type:"button",className:"contact-choice-close",onClick:()=>t(!1),"aria-label":"Close contact options",children:e.jsx(ue,{className:"w-4 h-4",strokeWidth:1.5})})]}),e.jsxs("div",{className:"contact-choice-body",children:[e.jsxs("a",{href:d(a),className:"contact-choice-btn call",onClick:()=>t(!1),children:[e.jsx(jt,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"Call phone"})]}),e.jsxs("a",{href:i(a),target:"_blank",rel:"noopener noreferrer",className:"contact-choice-btn whatsapp",onClick:()=>t(!1),children:[e.jsx(Re,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp message"})]})]})]})})]})}function Ua({stId:a,onClose:r}){var z,oe,ce,de,je,ke;const[t,i]=n.useState(null),[d,s]=n.useState(!0),[o,x]=n.useState("overview"),[y,m]=n.useState(null),[L,u]=n.useState(!1),j=(p,W)=>{p&&navigator.clipboard.writeText(p).then(()=>{m(W),setTimeout(()=>m(null),1800)})};if(n.useEffect(()=>{if(!a)return;let p=!0;const W=H=>{H.key==="Escape"&&(r==null||r())};return window.addEventListener("keydown",W),(async()=>{s(!0);try{const H=typeof a=="string"?a.trim():String(a),{data:G,error:ae}=await A.from("members").select("*").eq("st_id",H).maybeSingle();if(ae)throw ae;if(!G){alert(`Student profile not found for ID: ${H}`),r==null||r();return}const ie=G.st_id||H,{data:ee,error:K}=await A.from("oc").select("oc_position, apply_status, events(name, date), functions(function_name)").eq("st_id",ie);if(K)throw K;const{data:se,error:le}=await A.from("attendance").select("attend, events(name, date)").eq("st_id",ie);if(le)throw le;const{data:Ye,error:Ne}=await A.from("letter_requests").select("id, st_id, name_on_letter, selected_events, additional_details, status, created_at").eq("st_id",ie).order("created_at",{ascending:!1});Ne&&console.warn("Could not fetch letter requests:",Ne),p&&i({...G,oc:ee||[],attendance:se||[],letters:Ye||[]})}catch(H){p&&(alert("Error loading profile: "+H.message),r==null||r())}finally{p&&s(!1)}})(),()=>{p=!1,window.removeEventListener("keydown",W)}},[a,r]),!a)return null;const c=((z=t==null?void 0:t.attendance)==null?void 0:z.length)||0,b=((oe=t==null?void 0:t.attendance)==null?void 0:oe.filter(p=>p.attend==="YES").length)||0,g=c>0?Math.round(b/c*100):0,h=((ce=t==null?void 0:t.oc)==null?void 0:ce.length)||0,_=((de=t==null?void 0:t.oc)==null?void 0:de.filter(p=>p.apply_status==="Accept").length)||0,E=((je=t==null?void 0:t.letters)==null?void 0:je.length)||0,R=((ke=t==null?void 0:t.letters)==null?void 0:ke.filter(p=>p.status==="done"||p.status==="completed").length)||0,S=()=>{if(!t)return;const p=`Student Dossier: ${t.preferred_name||t.name}
ID: ${t.st_id}
Full Name: ${t.name||"—"}
Calling Name: ${t.preferred_name||"—"}
Academic Level: ${t.level?t.level>4?"Alumni":`Year ${t.level}`:"—"}
Society Position: ${t.st_position||"General Member"}
Division: ${t.member_function||"Unassigned"}
Email: ${t.email||"—"}
Phone: ${t.mobile_number||"—"}
Attendance Rate: ${g}% (${b}/${c} events)
Committee Roles: ${h} (${_} accepted)
Letter Requests: ${E} (${R} issued)
LinkedIn: ${t.linkedin_url||"None"}`;navigator.clipboard.writeText(p).then(()=>{u(!0),setTimeout(()=>u(!1),2e3)})},w=((t==null?void 0:t.mobile_number)||"").replace(/\D/g,""),$=w?`https://wa.me/${w.startsWith("0")?"94"+w.substring(1):w}`:null,F=t!=null&&t.linkedin_url?t.linkedin_url.trim().toLowerCase().startsWith("http")?t.linkedin_url.trim():`https://${t.linkedin_url.trim()}`:null,U=p=>{if(!p)return"S";const W=p.trim().split(/\s+/);return W.length===1?W[0].substring(0,2).toUpperCase():(W[0][0]+W[W.length-1][0]).toUpperCase()},f=p=>{if(!p)return"—";const W=new Date(p);return Number.isNaN(W.getTime())?String(p):W.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})},O=(t==null?void 0:t.preferred_name)||(t==null?void 0:t.name)||"",v=!!(t!=null&&t.preferred_name)&&!!(t!=null&&t.name)&&t.preferred_name.trim()!==t.name.trim(),P=t!=null&&t.level?t.level>4?"Alumni":`Year ${t.level}`:null,q=[{id:"overview",label:"Overview",count:null},{id:"attendance",label:"Attendance",count:c},{id:"oc",label:"Committee",count:h},{id:"letters",label:"Letters",count:E}],Y="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2557c7] dark:focus-visible:ring-[#5b8def] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ffffff] dark:focus-visible:ring-offset-[#141415]";return e.jsx("div",{className:"fixed inset-0 z-[120] bg-[#0f0f10]/45 dark:bg-[#0f0f10]/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto",onClick:p=>p.target===p.currentTarget&&(r==null?void 0:r()),role:"dialog","aria-modal":"true","aria-label":"Student dossier",children:e.jsxs("div",{className:"dossier-modal-enter font-['IBM_Plex_Sans',ui-sans-serif,system-ui,sans-serif] bg-[#ffffff] dark:bg-[#141415] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] w-full max-w-[680px] max-h-[90vh] flex flex-col overflow-hidden text-[#171717] dark:text-[#ededed] my-auto",children:[e.jsxs("div",{className:"px-6 py-3 border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#fafafa] dark:bg-[#19191b] flex items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[e.jsx("span",{className:"text-[13px] leading-[20px] font-medium text-[#525252] dark:text-[#a1a1a6] whitespace-nowrap",children:"Student dossier"}),(t==null?void 0:t.st_id)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-3 bg-[#171717]/[0.14] dark:bg-[#ededed]/[0.14] flex-shrink-0"}),e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] truncate",children:t.st_id})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-shrink-0",children:[t&&e.jsx("button",{type:"button",onClick:S,className:`h-8 px-3 rounded-[8px] bg-[#ffffff] dark:bg-[#232325] hover:bg-[#f4f4f5] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.10] dark:border-[#ededed]/[0.12] text-[#171717] dark:text-[#ededed] text-[12px] leading-[16px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center gap-2 whitespace-nowrap ${Y}`,title:"Copy dossier summary",children:L?e.jsxs(e.Fragment,{children:[e.jsx(xe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ye,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5}),e.jsx("span",{children:"Copy summary"})]})}),e.jsx("button",{type:"button",onClick:r,className:`w-8 h-8 rounded-[8px] bg-[#171717] dark:bg-[#ededed] hover:bg-[#2c2c30] dark:hover:bg-[#ffffff] text-[#ffffff] dark:text-[#141415] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center justify-center ${Y}`,"aria-label":"Close student dossier",title:"Close (Esc)",children:e.jsx(ue,{className:"w-4 h-4",strokeWidth:1.5})})]})]}),e.jsx("div",{className:"overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar",children:d||!t?e.jsxs("div",{className:"py-16 flex flex-col items-center justify-center gap-3 text-center",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-[#2557c7] dark:border-[#5b8def] border-t-transparent rounded-full animate-spin"}),e.jsx("p",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"Loading student record"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"dossier-hero flex flex-col sm:!flex-row gap-4 sm:gap-5 items-center sm:!items-center text-center sm:!text-left",children:[e.jsx("div",{className:"flex-shrink-0",children:t.profile_image_url?e.jsx("img",{src:t.profile_image_url,alt:O,className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] object-cover border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#f4f4f5] dark:bg-[#19191b]",onError:p=>{p.target.onerror=null,p.target.src="https://api.dicebear.com/7.x/initials/svg?seed="+encodeURIComponent(O)}}):e.jsx("div",{className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] bg-[#f4f4f5] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center justify-center adss-mono text-[24px] font-medium text-[#525252] dark:text-[#a1a1a6]",children:U(O)})}),e.jsxs("div",{className:"dossier-hero-info flex-1 min-w-0 w-full space-y-2",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h1",{className:"text-[20px] sm:text-[22px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed] truncate",children:O}),v&&e.jsx("p",{className:"text-[13px] leading-[20px] text-[#525252] dark:text-[#a1a1a6] truncate",children:t.name})]}),e.jsxs("div",{className:"dossier-hero-row flex items-center justify-center sm:!justify-start gap-2 flex-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>j(t.st_id,"st_id"),className:`h-7 px-2 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] hover:bg-[#ededef] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#171717] dark:text-[#ededed] adss-mono text-[12px] leading-[16px] inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${Y}`,title:"Copy student ID",children:[e.jsx("span",{children:t.st_id}),y==="st_id"?e.jsx(xe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ye,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5})]}),P&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:P}),t.st_position&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.st_position}),t.member_function&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.member_function})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Attendance rate"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsxs("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:[g,"%"]}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[b,"/",c," events"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Committee roles"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:h}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[_," accepted"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Letter requests"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:E}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[R," issued"]})]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[t.email?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2 min-w-0 max-w-full",children:[e.jsx($e,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("a",{href:`mailto:${t.email}`,className:`text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed] hover:text-[#2557c7] dark:hover:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] truncate max-w-[200px] ${Y} rounded-[4px]`,title:`Email ${t.email}`,children:t.email}),e.jsx("button",{type:"button",onClick:()=>j(t.email,"email"),className:`w-6 h-6 rounded-[6px] text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-[#171717]/[0.05] dark:hover:bg-[#ededed]/[0.06] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center flex-shrink-0 ${Y}`,"aria-label":"Copy email address",title:"Copy email",children:y==="email"?e.jsx(xe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ye,{className:"w-4 h-4",strokeWidth:1.5})})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No email on file"}),t.mobile_number?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2",children:[e.jsx(jt,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("span",{className:"adss-mono text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed]",children:e.jsx(Ba,{phone:t.mobile_number})}),$&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-4 bg-[#171717]/[0.12] dark:bg-[#ededed]/[0.12]"}),e.jsxs("a",{href:$,target:"_blank",rel:"noreferrer",className:`text-[12px] leading-[16px] font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#16a34a] dark:hover:text-[#4cc38a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1 rounded-[4px] ${Y}`,title:"Message on WhatsApp",children:[e.jsx(Re,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp"})]})]})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No phone on file"}),F&&e.jsxs("a",{href:F,target:"_blank",rel:"noreferrer",className:`h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] hover:bg-[#f4f4f5] dark:hover:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[13px] leading-[20px] font-medium text-[#2557c7] dark:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2 sm:ml-auto ${Y}`,title:"Open LinkedIn profile",children:[e.jsx("span",{children:"LinkedIn"}),e.jsx(kt,{className:"w-4 h-4",strokeWidth:1.5})]})]}),e.jsxs("div",{children:[e.jsx("div",{role:"tablist","aria-label":"Dossier sections",className:"border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center gap-6 overflow-x-auto",children:q.map(p=>{const W=o===p.id;return e.jsxs("button",{type:"button",role:"tab","aria-selected":W,onClick:()=>x(p.id),className:`relative pb-3 text-[14px] leading-[20px] font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${Y} ${W?"text-[#171717] dark:text-[#ededed]":"text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed]"}`,children:[e.jsx("span",{children:p.label}),p.count!==null&&e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] font-normal text-[#6e6e73] dark:text-[#85858b]",children:p.count}),W&&e.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-[2px] bg-[#2557c7] dark:bg-[#5b8def]"})]},p.id)})}),e.jsxs("div",{className:"pt-5",children:[o==="overview"&&e.jsxs("dl",{className:"grid grid-cols-1 sm:grid-cols-2 border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] bg-[#fafafa] dark:bg-[#19191b] divide-y divide-[#171717]/[0.08] dark:divide-[#ededed]/[0.08] sm:divide-y-0",children:[e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Full legal name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.name||"—"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Calling name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.preferred_name||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"Not provided"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Division"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.member_function||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"General pool"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Society position"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.st_position||"Active member"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:col-span-2",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Academic standing"}),e.jsxs("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed] flex items-center justify-between gap-4",children:[e.jsx("span",{children:t.level?t.level>4?"Alumni":`Undergraduate year ${t.level}`:"Undergraduate"}),e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] font-normal text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:"w-1.5 h-1.5 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]"}),"Verified profile"]})]})]})]}),o==="attendance"&&e.jsx("div",{children:t.attendance.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No attendance records on file"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Date"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.attendance.map((p,W)=>{var H,G;const te=p.attend==="YES";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsx("td",{className:"py-3 px-4 font-medium text-[#171717] dark:text-[#ededed]",children:((H=p.events)==null?void 0:H.name)||"Society session"}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap",children:f((G=p.events)==null?void 0:G.date)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${te?"bg-[#16a34a] dark:bg-[#4cc38a]":"bg-[#dc2626] dark:bg-[#e5484d]"}`}),te?"Attended":"Absent"]})})]},W)})})]})})})}),o==="oc"&&e.jsx("div",{children:t.oc.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No committee appointments logged"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event and team"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Role"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.oc.map((p,W)=>{var G,ae;const te=p.apply_status==="Accept"?"bg-[#16a34a] dark:bg-[#4cc38a]":p.apply_status==="Reject"?"bg-[#dc2626] dark:bg-[#e5484d]":p.apply_status==="Interview Scheduled"?"bg-[#2557c7] dark:bg-[#5b8def]":"bg-[#b45309] dark:bg-[#d9a036]",H=p.apply_status==="Accept"?"Accepted":p.apply_status==="Reject"?"Rejected":p.apply_status==="Interview Scheduled"?"Interview":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("span",{className:"font-medium text-[#171717] dark:text-[#ededed] block",children:((G=p.events)==null?void 0:G.name)||"Society event"}),e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:((ae=p.functions)==null?void 0:ae.function_name)||"General committee"})]}),e.jsx("td",{className:"py-3 px-4",children:e.jsx("div",{className:"flex flex-wrap gap-2",children:p.oc_position?p.oc_position.split(",").map((ie,ee)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:ie.trim()},ee)):e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Committee member"})})}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${te}`}),H]})})]},W)})})]})})})}),o==="letters"&&e.jsx("div",{children:t.letters.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No letter requests submitted"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Document"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Submitted"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.letters.map(p=>{const W=p.status==="done"||p.status==="completed",te=W?"bg-[#16a34a] dark:bg-[#4cc38a]":p.status==="inprogress"?"bg-[#2557c7] dark:bg-[#5b8def]":p.status==="rejected"?"bg-[#dc2626] dark:bg-[#e5484d]":"bg-[#b45309] dark:bg-[#d9a036]",H=W?"Issued":p.status==="inprogress"?"In progress":p.status==="rejected"?"Rejected":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("div",{className:"font-medium text-[#171717] dark:text-[#ededed]",children:"Appreciation letter"}),p.name_on_letter&&e.jsxs("div",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] mt-0.5",children:["Name on letter: ",p.name_on_letter]}),p.selected_events&&Array.isArray(p.selected_events)&&p.selected_events.length>0&&e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:p.selected_events.map((G,ae)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:G},ae))}),p.additional_details&&e.jsx("p",{className:"text-[12px] leading-[18px] text-[#6e6e73] dark:text-[#85858b] mt-2 line-clamp-2",children:p.additional_details})]}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap align-top",children:f(p.created_at)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap align-top",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${te}`}),H]})})]},p.id)})})]})})})})]})]})]})})]})})}const Ct=n.createContext({activeStudentId:null,openStudentProfile:()=>{},closeStudentProfile:()=>{}});function Va({children:a}){const[r,t]=n.useState(null),i=n.useCallback(s=>{s&&typeof s=="string"?t(s.trim()):s&&t(String(s))},[]),d=n.useCallback(()=>{t(null)},[]);return e.jsxs(Ct.Provider,{value:{activeStudentId:r,openStudentProfile:i,closeStudentProfile:d},children:[a,r&&e.jsx(Ua,{stId:r,onClose:d})]})}function Fa(){const a=n.useContext(Ct);return a||{activeStudentId:null,openStudentProfile:r=>{console.warn("StudentProfileProvider missing, cannot open:",r)},closeStudentProfile:()=>{}}}function ts({stId:a,name:r,subtext:t,showIcon:i=!0,showAvatar:d=!1,showId:s=!1,avatarUrl:o,className:x="",size:y="md",children:m}){const{openStudentProfile:L}=Fa(),u=r||m||(a?`Student (${a})`:"Unknown Student");if(!a)return e.jsx("span",{className:`text-gray-600 dark:text-[#8a8f98] font-[400] ${x}`,children:u});const j=g=>{g.stopPropagation(),L(a)},c={sm:"text-[12px] gap-1",md:"text-[13px] gap-1.5",lg:"text-[15px] gap-2"},b=g=>{if(!g)return"S";const h=g.trim().split(/\s+/);return h.length===1?h[0].substring(0,2).toUpperCase():(h[0][0]+h[h.length-1][0]).toUpperCase()};return e.jsxs("button",{type:"button",onClick:j,title:`Inspect Student Dossier (${a})`,className:`inline-flex items-center text-left group/student transition-all duration-150 rounded-[4px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 dark:focus:ring-[#e4f222]/50 ${c[y]||c.md} ${x}`,children:[d&&e.jsx("span",{className:"w-6 h-6 rounded-[4px] bg-gray-100 dark:bg-[#161718] border border-gray-200 dark:border-[#23252a] overflow-hidden flex items-center justify-center font-berkeley-mono text-[10px] text-gray-700 dark:text-[#ffffff] flex-shrink-0 group-hover/student:border-indigo-500/40 dark:group-hover/student:border-[#e4f222]/40 transition-colors",children:o?e.jsx("img",{src:o,alt:"",className:"w-full h-full object-cover"}):b(u)}),e.jsxs("span",{className:"flex flex-col min-w-0",children:[e.jsxs("span",{className:"flex items-center gap-1 leading-snug",children:[e.jsx("span",{className:"font-[510] text-gray-900 dark:text-[#ffffff] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] transition-colors truncate",children:u}),i&&e.jsx("span",{className:"inline-flex items-center text-gray-400 dark:text-[#62666d] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] group-hover/student:translate-x-0.5 transition-all flex-shrink-0","aria-hidden":"true",children:e.jsx(kt,{className:"w-2.5 h-2.5 opacity-60 group-hover/student:opacity-100"})})]}),(t||s)&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-gray-500 dark:text-[#8a8f98] group-hover/student:text-gray-700 dark:group-hover/student:text-[#d0d6e0] transition-colors truncate",children:t||a})]})]})}const Et=n.createContext(null),Be=[{id:"cycle-2024-2025",name:"2024/2025",startDate:"2024-01-01",endDate:"2025-12-31",isActive:!0,isVisible:!0,description:"ADSS Academic Cycle 2024/2025"},{id:"cycle-2023-2024",name:"2023/2024",startDate:"2023-01-01",endDate:"2023-12-31",isActive:!1,isVisible:!0,description:"ADSS Academic Cycle 2023/2024"}];function qa({children:a}){const[r,t]=n.useState(()=>{try{const h=localStorage.getItem("adss_cycles_cache");return h?JSON.parse(h):Be}catch{return Be}}),[i,d]=n.useState(()=>{try{return localStorage.getItem("adss_active_cycle_id")||"cycle-2024-2025"}catch{return"cycle-2024-2025"}}),[s,o]=n.useState(()=>{try{return localStorage.getItem("adss_selected_cycle_id")||"active"}catch{return"active"}}),[x,y]=n.useState(!0),m=n.useMemo(()=>r.find(h=>h.id===i||h.isActive)||r[0]||Be[0],[r,i]),L=n.useMemo(()=>s==="all"?null:s==="active"?m:r.find(h=>h.id===s)||m,[r,s,m]),u=n.useMemo(()=>r.filter(h=>h.isVisible!==!1||h.id===(m==null?void 0:m.id)),[r,m]),j=n.useCallback(async()=>{try{const{data:h,error:_}=await A.from("system_settings").select("key, value").in("key",["academic_cycles","active_cycle_id"]);if(!_&&h&&h.length>0){const E=h.find($=>$.key==="academic_cycles"),R=h.find($=>$.key==="active_cycle_id");let S=null;if(E&&E.value)try{const $=JSON.parse(E.value);Array.isArray($)&&$.length>0&&(S=$)}catch($){console.error("Failed to parse academic_cycles:",$)}let w=(R==null?void 0:R.value)||null;if(S){if(!w){const $=S.find(F=>F.isActive);w=$?$.id:S[0].id}t(S),d(w);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(S)),localStorage.setItem("adss_active_cycle_id",w)}catch{}}}}catch(h){console.warn("Could not load cycles from DB, using fallback:",h)}finally{y(!1)}},[]);n.useEffect(()=>{j();const h=A.channel("system-settings-cycles-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},_=>{var R;const E=(R=_.new)==null?void 0:R.key;(E==="academic_cycles"||E==="active_cycle_id")&&j()}).subscribe();return()=>{A.removeChannel(h)}},[j]);const c=n.useCallback(h=>{o(h);try{localStorage.setItem("adss_selected_cycle_id",h)}catch{}},[]),b=n.useCallback((h,_=L)=>{if(!_)return!0;if(!h)return!1;try{let E="";return typeof h=="string"?E=h.substring(0,10):h instanceof Date?E=h.toISOString().substring(0,10):E=String(h).substring(0,10),!(_.startDate&&E<_.startDate||_.endDate&&E>_.endDate)}catch{return!0}},[L]),g=n.useCallback(async(h,_)=>{var E,R;try{const S=_||((E=h.find(U=>U.isActive))==null?void 0:E.id)||((R=h[0])==null?void 0:R.id),w=h.map(U=>({...U,isActive:U.id===S})),[$,F]=await Promise.all([A.from("system_settings").upsert({key:"academic_cycles",value:JSON.stringify(w)},{onConflict:"key"}),A.from("system_settings").upsert({key:"active_cycle_id",value:S},{onConflict:"key"})]);if($.error)throw $.error;if(F.error)throw F.error;t(w),d(S);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(w)),localStorage.setItem("adss_active_cycle_id",S)}catch{}return{success:!0}}catch(S){return console.error("Error saving cycles to system_settings:",S),{success:!1,error:S.message||"Failed to save cycles"}}},[]);return e.jsx(Et.Provider,{value:{cycles:r,visibleCycles:u,activeCycle:m,activeCycleId:i,selectedCycleId:s,selectedCycle:L,setSelectedCycleId:c,isWithinCycle:b,saveCycles:g,reloadCycles:j,loading:x},children:a})}function as(){const a=n.useContext(Et);if(!a)throw new Error("useCycle must be used within a CycleProvider");return a}Lt.createRoot(document.getElementById("root")).render(e.jsx(He.StrictMode,{children:e.jsx(qa,{children:e.jsx(Va,{children:e.jsx(aa,{children:e.jsx(Ta,{})})})})}));export{he as A,la as C,ua as M,Ba as P,ts as S,Ua as a,Ve as b,Fe as c,es as d,Xa as e,Za as f,ra as g,Pa as h,as as i,Fa as j,da as r,A as s,_t as u};
