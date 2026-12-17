const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-CJsutryM.js","assets/vendor-react-BvYas3LW.js","assets/vendor-icons-B2LgxgiK.js","assets/vendor-supabase-DqvqN50L.js","assets/vendor-6pgEYSA5.js","assets/Register-DpC89ANW.js","assets/imageOptimizer-Dv2zrYt9.js","assets/PlacementQuestionnaire-CtLgrIul.js","assets/Dashboard-BkQrOEAT.js","assets/queryCache-9w56PyI2.js","assets/CycleSelector-D5TmZAag.js","assets/Members-DwS6hGzd.js","assets/Pagination-COKZVvFS.js","assets/NotionMemberFilter-DHBzf36H.js","assets/Events-D1p-GGnH.js","assets/DatePicker-CXICPNlO.js","assets/DatePicker-CPVejJYq.css","assets/Events-By1VvaQH.css","assets/Attendance-ByYynPQE.js","assets/EventSelect-DfWb-P7X.js","assets/vendor-scanner-COOW78-1.js","assets/input-CS9RBkVv.js","assets/Committee-DLhiCpVT.js","assets/Setup-BZ4zGnMI.js","assets/Access-BPS3TWX4.js","assets/documentService-CrFClKFS.js","assets/MyInfo-CuDXtL3W.js","assets/Messages-DCiUqvZR.js","assets/Tasks-Cc0_rXDW.js","assets/Landing-Cqe0nw7c.js","assets/PublicEvent-eC3pXH0J.js","assets/Notices-Dug4eY-U.js","assets/vendor-markdown-C_9llh6Y.js","assets/PublicNotice-Dh7vlrM6.js","assets/ScanAttendance-BATzCGl1.js","assets/AttendanceLink-Cla2_eTJ.js","assets/Letters-DiipLVuy.js","assets/AssistantPage-DyOhd-BN.js","assets/PrivacyPolicy-CbbjMFKm.js","assets/TermsOfService-CBeyrUNX.js","assets/Documents-C5QCy5Kb.js"])))=>i.map(i=>d[i]);
var It=Object.defineProperty;var $t=(a,r,t)=>r in a?It(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var Te=(a,r,t)=>$t(a,typeof r!="symbol"?r+"":r,t);import{b as n,j as e,R as He,c as Rt}from"./vendor-react-BvYas3LW.js";import{c as zt}from"./vendor-supabase-DqvqN50L.js";import{C as we,ao as dt,aO as lt,U as mt,g as pt,R as ht,c as Lt,r as xt,l as he,y as ve,ar as ut,au as Pt,Q as Dt,F as Wt,aF as Ot,aS as xe,aG as Mt,aa as Tt,aI as Bt,aq as Ut,G as Vt,ah as ft,aD as bt,a8 as gt,a0 as vt,aL as Fe,ab as Ie,a9 as $e,h as yt,ae as Re,s as Ft,aA as qt,ai as Ht,aj as Jt,al as wt,H as jt}from"./vendor-icons-B2LgxgiK.js";import"./vendor-6pgEYSA5.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))o(d);new MutationObserver(d=>{for(const s of d)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function t(d){const s={};return d.integrity&&(s.integrity=d.integrity),d.referrerPolicy&&(s.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?s.credentials="include":d.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(d){if(d.ep)return;d.ep=!0;const s=t(d);fetch(d.href,s)}})();const Yt="modulepreload",Gt=function(a){return"/"+a},Xe={},T=function(r,t,o){let d=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),x=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));d=Promise.allSettled(t.map(y=>{if(y=Gt(y),y in Xe)return;Xe[y]=!0;const m=y.endsWith(".css"),L=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${L}`))return;const u=document.createElement("link");if(u.rel=m?"stylesheet":Yt,m||(u.as="script"),u.crossOrigin="",u.href=y,x&&u.setAttribute("nonce",x),document.head.appendChild(u),m)return new Promise((j,c)=>{u.addEventListener("load",j),u.addEventListener("error",()=>c(new Error(`Unable to preload CSS for ${y}`)))})}))}function s(i){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=i,window.dispatchEvent(x),!x.defaultPrevented)throw i}return d.then(i=>{for(const x of i||[])x.status==="rejected"&&s(x.reason);return r().catch(s)})},Kt="https://zbhwelmxdgldbwbnsfhd.supabase.co",Qt="sb_publishable_xPa0SGJFvPb3bqtmcsRkSg_-MlmlDdR",A=zt(Kt,Qt,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"adss-auth",storage:window.localStorage}}),ye="#/attendance-link/";function Be(a){if(!(a!=null&&a.startsWith(ye)))return null;const r=a.slice(ye.length);return/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(r)?`/${ye}${r}`:null}function Ka(a){return new Date(a).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})}const Ze=6,et=500;function Xt(a=[]){return(a.length>Ze?a.slice(a.length-Ze):a).filter(t=>t&&typeof t.text=="string"&&t.text.trim()).map(t=>{let o=t.text.replace(/```csv[\s\S]*?```/g,"[CSV exported]");return o.length>et&&(o=`${o.slice(0,et)}…`),{role:t.role==="model"?"model":"user",text:o}})}async function Zt(a,r=[],t="guest"){if(!a||!a.trim())return{success:!1,error:"Message cannot be empty."};const o=Xt(r);try{const{data:d,error:s}=await A.functions.invoke("chat-assistant",{body:{userMessage:a.trim(),history:o,userRole:t}});return s?{success:!1,error:s.message||"Failed to communicate with AI Assistant service."}:d||{success:!1,error:"No response received from AI Assistant service."}}catch(d){return{success:!1,error:d.message||"Unexpected error connecting to AI Assistant."}}}async function Qa({roleFilter:a="all",limit:r=100}={}){try{let t=A.from("ai_chat_logs").select("id, user_id, st_id, user_name, user_email, user_role, question, answer, tools_used, model_used, prompt_tokens, output_tokens, total_tokens, created_at").order("created_at",{ascending:!1}).limit(r);a==="students"?t=t.in("user_role",["member","guest"]):a==="member"||a==="guest"?t=t.eq("user_role",a):a==="staff"&&(t=t.in("user_role",["editor","admin"]));const{data:o,error:d}=await t;return d?{success:!1,error:d.message,code:d.code,logs:[]}:{success:!0,logs:o||[]}}catch(t){return{success:!1,error:t.message||"Failed to fetch Q&A logs.",logs:[]}}}async function Xa(a){try{const{error:r}=await A.from("ai_chat_logs").delete().eq("id",a);return r?{success:!1,error:r.message}:{success:!0}}catch(r){return{success:!1,error:r.message||"Failed to delete log."}}}const kt=n.createContext(null),Ue="adss_ai_assistant_history_v2";function ea({children:a,role:r="guest"}){const[t,o]=n.useState(()=>{try{const h=sessionStorage.getItem(Ue);return h?JSON.parse(h):[]}catch{return[]}}),[d,s]=n.useState(""),[i,x]=n.useState(!1),[y,m]=n.useState(!1);n.useEffect(()=>{try{sessionStorage.setItem(Ue,JSON.stringify(t))}catch{}},[t]);const L=n.useCallback(()=>{m(h=>!h)},[]),u=n.useCallback(()=>{m(!0)},[]),j=n.useCallback(()=>{m(!1)},[]),c=n.useCallback(()=>{o([]);try{sessionStorage.removeItem(Ue)}catch{}},[]),b=n.useCallback(async(h,_=r)=>{const E=h.trim();if(!E||i)return;const R={role:"user",text:E,id:`u-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})},S=t.map(w=>({role:w.role==="user"?"user":"model",text:w.text}));o(w=>[...w,R]),s(""),x(!0);try{const w=await Zt(E,S,_),$={role:"assistant",text:w.success?w.text:`${w.error??"Something went wrong. Please try again."}`,isError:!w.success,meta:w.success&&w.meta||null,id:`a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};o(q=>[...q,$])}catch{o(w=>[...w,{role:"assistant",text:"Unexpected error connecting to ADSS Intelligence. Please try again.",isError:!0,id:`err-${Date.now()}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}])}finally{x(!1)}},[i,t,r]),g={messages:t,input:d,setInput:s,loading:i,sendMessage:b,clearChat:c,isWidgetOpen:y,setIsWidgetOpen:m,toggleWidget:L,openWidget:u,closeWidget:j};return e.jsx(kt.Provider,{value:g,children:a})}function Nt(){const a=n.useContext(kt);if(!a)throw new Error("useAiChat must be used within an AiChatProvider");return a}function me({size:a=18,className:r="",variant:t="brand",style:o={}}){const d="currentColor",s=t==="monochrome"?"currentColor":"var(--sb-accent, #5b8def)";return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:`adss-ai-icon ${r}`,style:{flexShrink:0,...o},"aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"4",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.85"}),e.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"21",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("rect",{x:"14.5",y:"6.5",width:"3",height:"3",rx:"0.75",fill:s}),e.jsx("circle",{cx:"7.5",cy:"16.5",r:"1.25",fill:d,fillOpacity:"0.55"})]})}const ta={get_member_info:"Members DB",get_attendance_summary:"Attendance DB",get_member_events:"My Attendance DB",get_oc_applications:"Committee DB",get_my_tasks:"OC Tasks DB",export_attendance_csv:"CSV Export",get_notices:"Notices DB",get_my_letter_requests:"Letters DB",get_system_status:"Portal Settings",list_upcoming_events:"Events DB",search_society_documents:"Documents DB"};function aa(a){return ta[a]||a.replace(/_/g," ")}const sa=[{title:"Upcoming events",short:"Open events and OC windows",text:"List all upcoming ADSS events and OC application windows",icon:we},{title:"QR check-in",short:"Create a time-limited attendance QR",text:"How do I generate a time-limited QR code for event attendance?",icon:dt},{title:"Bulk CSV import",short:"Import members and handle duplicates",text:"How do I import society members via CSV and handle duplicates?",icon:lt},{title:"Document access",short:"Upload files for officers only",text:"How do I upload documents and restrict access to officers only?",icon:mt}],ra=[{title:"Upcoming events",short:"See open ADSS events right now",text:"What upcoming ADSS events are open right now?",icon:we},{title:"My attendance",short:"View my events and total count",text:"Show my event attendance history and total events attended",icon:dt},{title:"Apply for OC",short:"How to join an Organizing Committee",text:"How do I apply for an Organizing Committee (OC) position?",icon:pt},{title:"Official letters",short:"Request a certification letter",text:"How do I request an official ADSS certification letter?",icon:ht}];function na({filename:a="event_attendance.csv",csvData:r}){const[t,o]=n.useState(!1),d=Math.max(0,r.split(`
`).filter(i=>i.trim()).length-1),s=()=>{const i=new Blob([r],{type:"text/csv;charset=utf-8;"}),x=URL.createObjectURL(i),y=document.createElement("a");y.setAttribute("href",x),y.setAttribute("download",a),document.body.appendChild(y),y.click(),document.body.removeChild(y),URL.revokeObjectURL(x),o(!0),setTimeout(()=>o(!1),2500)};return e.jsx("div",{className:"chat-csv-wrapper",children:e.jsxs("button",{type:"button",onClick:s,className:"chat-csv-btn",title:"Download CSV",children:[e.jsx("div",{className:"chat-csv-icon-box",children:t?e.jsx(he,{size:16,strokeWidth:1.5,className:"chat-csv-icon--done"}):e.jsx(Dt,{size:16,strokeWidth:1.5,className:"chat-csv-icon"})}),e.jsxs("div",{className:"chat-csv-meta",children:[e.jsx("div",{className:"chat-csv-title",children:t?"Attendance CSV downloaded":"Download attendance CSV"}),e.jsxs("div",{className:"chat-csv-sub",children:[d," ",d===1?"record":"records"," · ",a]})]}),e.jsx(Wt,{size:16,strokeWidth:1.5,className:"chat-csv-download-icon"})]})})}function ia({code:a,lang:r="code"}){const[t,o]=n.useState(!1),d=async()=>{try{await navigator.clipboard.writeText(a),o(!0),setTimeout(()=>o(!1),2e3)}catch{}};return e.jsxs("div",{className:"chat-codeblock",children:[e.jsxs("div",{className:"chat-codeblock-header",children:[e.jsxs("div",{className:"chat-codeblock-label",children:[e.jsx(Ot,{size:14,strokeWidth:1.5}),e.jsx("span",{children:r||"code"})]}),e.jsxs("button",{type:"button",onClick:d,className:"chat-copy-code-btn",title:"Copy code",children:[t?e.jsx(he,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}):e.jsx(ve,{size:14,strokeWidth:1.5}),e.jsx("span",{children:t?"Copied":"Copy"})]})]}),e.jsx("pre",{className:"chat-codeblock-content",children:e.jsx("code",{children:a})})]})}function le(a,r){const t=[],o=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<]+)/g;let d=0,s,i=0;for(;(s=o.exec(a))!==null;)s.index>d&&t.push(e.jsx("span",{children:a.slice(d,s.index)},`${r}-t-${i++}`)),s[1]!==void 0&&s[2]!==void 0?t.push(e.jsx("a",{href:s[2],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[1]},`${r}-a-${i++}`)):s[3]!==void 0?t.push(e.jsx("strong",{className:"chat-md-strong",children:s[3]},`${r}-b-${i++}`)):s[4]!==void 0?t.push(e.jsx("span",{className:"chat-md-em",children:s[4]},`${r}-i-${i++}`)):s[5]!==void 0?t.push(e.jsx("code",{className:"chat-inline-code",children:s[5]},`${r}-c-${i++}`)):s[6]!==void 0&&t.push(e.jsx("a",{href:s[6],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[6]},`${r}-u-${i++}`)),d=s.index+s[0].length;return d<a.length&&t.push(e.jsx("span",{children:a.slice(d)},`${r}-end-${i++}`)),t}function oa(a){if(!a)return null;const r=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/g,t=[];let o=0,d;for(;(d=r.exec(a))!==null;){d.index>o&&t.push({type:"text",content:a.slice(o,d.index)});const s=(d[1]||"").toLowerCase(),i=d[2].trim(),x=s==="csv"||i.includes(",")&&(i.toLowerCase().includes("st id")||i.toLowerCase().includes("email")||i.toLowerCase().includes("attended"));t.push(x?{type:"csv",content:i}:{type:"code",lang:s||"code",content:i}),o=d.index+d[0].length}return o<a.length&&t.push({type:"text",content:a.slice(o)}),e.jsx("div",{className:"chat-md-root",children:t.map((s,i)=>{if(s.type==="csv")return e.jsx(na,{csvData:s.content},`csv-${i}`);if(s.type==="code")return e.jsx(ia,{code:s.content,lang:s.lang},`code-${i}`);const x=s.content.split(`
`),y=[];let m=0;for(;m<x.length;){const L=x[m],u=L.trim();if(!u){m++;continue}if(u.startsWith("|")&&m+1<x.length&&/^\|?[\s:-]+\|[\s|:-]+$/.test(x[m+1].trim())){const c=h=>h.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(_=>_.trim()),b=c(L);m+=2;const g=[];for(;m<x.length&&x[m].trim().startsWith("|");)g.push(c(x[m])),m++;y.push(e.jsx("div",{className:"chat-md-table-wrap",children:e.jsxs("table",{className:"chat-md-table",children:[e.jsx("thead",{children:e.jsx("tr",{children:b.map((h,_)=>e.jsx("th",{children:le(h,`th-${i}-${m}-${_}`)},_))})}),e.jsx("tbody",{children:g.map((h,_)=>e.jsx("tr",{children:h.map((E,R)=>e.jsx("td",{children:le(E,`td-${i}-${m}-${_}-${R}`)},R))},_))})]})},`tbl-${i}-${m}`));continue}const j=u.match(/^#{1,4}\s+(.+)$/);if(j){y.push(e.jsx("div",{className:"chat-md-heading",children:le(j[1],`h-${i}-${m}`)},`h-${i}-${m}`)),m++;continue}if(u.startsWith("> ")){const c=[];for(;m<x.length&&x[m].trim().startsWith("> ");)c.push(x[m].trim().slice(2)),m++;y.push(e.jsx("blockquote",{className:"chat-md-quote",children:c.map((b,g)=>e.jsx("div",{children:le(b,`bq-${i}-${m}-${g}`)},g))},`bq-${i}-${m}`));continue}if(/^[-*•]\s+/.test(u)){const c=[];for(;m<x.length&&/^[-*•]\s+/.test(x[m].trim());)c.push(x[m].trim().replace(/^[-*•]\s+/,"")),m++;y.push(e.jsx("ul",{className:"chat-md-ul",children:c.map((b,g)=>e.jsx("li",{children:le(b,`ul-${i}-${m}-${g}`)},g))},`ul-${i}-${m}`));continue}if(/^\d+\.\s+/.test(u)){const c=[];for(;m<x.length&&/^\d+\.\s+/.test(x[m].trim());)c.push(x[m].trim().replace(/^\d+\.\s+/,"")),m++;y.push(e.jsx("ol",{className:"chat-md-ol",children:c.map((b,g)=>e.jsx("li",{children:le(b,`ol-${i}-${m}-${g}`)},g))},`ol-${i}-${m}`));continue}y.push(e.jsx("p",{className:"chat-md-p",children:le(u,`p-${i}-${m}`)},`p-${i}-${m}`)),m++}return e.jsx(He.Fragment,{children:y},`seg-${i}`)})})}function ca({messages:a=[],loading:r=!1,input:t="",onInputChange:o,onSendMessage:d,role:s="guest",compact:i=!1,inputRef:x,className:y="",theme:m}){const L=n.useRef(null),u=n.useRef(null),j=x||u,[c,b]=n.useState(null),[g,h]=n.useState(!1),_=s==="admin"||s==="editor",E=_?sa:ra;n.useEffect(()=>{var f;(f=L.current)==null||f.scrollIntoView({behavior:"smooth"})},[a,r]),n.useEffect(()=>{const f=j.current;!f||f.tagName!=="TEXTAREA"||(f.style.height="auto",f.style.height=`${Math.min(f.scrollHeight,i?96:128)}px`)},[t,i,j]);const R=f=>{const O=f.trim();!O||r||g||(d(O,s),h(!0),setTimeout(()=>h(!1),1200))},S=f=>{f.preventDefault(),R(t)},w=f=>{f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),R(t))},$=async(f,O)=>{try{await navigator.clipboard.writeText(O),b(f),setTimeout(()=>b(null),2e3)}catch{}},q=f=>{var O;if(!(r||g)){for(let v=f-1;v>=0;v--)if(((O=a[v])==null?void 0:O.role)==="user"){R(a[v].text);break}}},U=r||g||!t.trim();return e.jsxs("div",{className:`chat-conversation ${i?"chat-conv--compact":"chat-conv--full"} ${y}`,"data-theme":m,children:[e.jsxs("div",{className:"chat-conv-messages",role:"log","aria-live":"polite","aria-label":"Conversation history",children:[a.length===0&&!r&&e.jsxs("div",{className:"chat-conv-empty",children:[e.jsxs("div",{className:"chat-empty-header",children:[!i&&e.jsx("div",{className:"chat-conv-empty-icon-wrap","aria-hidden":"true",children:e.jsx(me,{size:20,variant:"brand"})}),e.jsxs("div",{className:"chat-empty-copy",children:[e.jsx("h2",{className:"chat-conv-empty-title",children:i?"Ask ADSS Intelligence":"Society records and portal help"}),e.jsx("p",{className:"chat-conv-empty-sub",children:i?"Events, attendance, committee, and portal help":_?"Look up members, attendance, OC applications, or export CSVs":"Check events, your attendance, OC applications, or letters"})]})]}),e.jsx("div",{className:"chat-conv-chips",children:E.map((f,O)=>{const v=f.icon;return e.jsxs("button",{type:"button",className:"chat-conv-chip",onClick:()=>R(f.text),disabled:r||g,children:[e.jsx("div",{className:"chat-chip-icon","aria-hidden":"true",children:e.jsx(v,{size:16,strokeWidth:1.5})}),e.jsxs("div",{className:"chat-chip-body",children:[e.jsx("div",{className:"chat-chip-title",children:f.title}),e.jsx("div",{className:"chat-conv-chip-text",children:f.short})]}),e.jsx(Lt,{size:16,strokeWidth:1.5,className:"chat-conv-chip-arrow"})]},O)})})]}),a.map((f,O)=>{var z,ie,oe;const v=f.role==="user",P=f.id||`msg-${O}`,H=((z=f.meta)==null?void 0:z.toolsUsed)||[],Y=(oe=(ie=f.meta)==null?void 0:ie.tokens)==null?void 0:oe.total;return e.jsxs("div",{className:`chat-conv-msg-row ${v?"chat-conv-msg-row--user":"chat-conv-msg-row--assistant"}`,children:[!v&&e.jsx("div",{className:"chat-conv-avatar-wrap",title:"ADSS Portal Intelligence","aria-hidden":"true",children:e.jsx(me,{size:16,variant:"brand"})}),e.jsxs("div",{className:"chat-conv-msg-body",children:[e.jsx("div",{className:`chat-conv-bubble ${v?"chat-conv-bubble--user":f.isError?"chat-conv-bubble--error":"chat-conv-bubble--assistant"}`,children:v?e.jsx("span",{className:"whitespace-pre-wrap",children:f.text}):f.isError?e.jsxs("div",{className:"chat-error-inline",children:[e.jsx(xt,{size:16,strokeWidth:1.5,className:"chat-error-icon"}),e.jsx("span",{children:f.text})]}):oa(f.text)}),!v&&e.jsxs("div",{className:"chat-conv-msg-meta",children:[e.jsxs("div",{className:"chat-meta-ledger",children:[e.jsx("span",{className:"chat-conv-msg-time",children:f.timestamp||"Just now"}),H.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsx("div",{className:"chat-meta-sources",children:H.map(ce=>e.jsx("span",{className:"chat-source-tag",children:aa(ce)},ce))})]}),Y>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsxs("span",{className:"chat-meta-tokens",title:"Total tokens used for this response",children:[Y.toLocaleString()," tok"]})]})]}),e.jsxs("div",{className:"chat-meta-actions",children:[e.jsx("button",{type:"button",onClick:()=>$(P,f.text),className:"chat-conv-copy-action",title:"Copy response",children:c===P?e.jsxs(e.Fragment,{children:[e.jsx(he,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}),e.jsx("span",{className:"chat-positive-text",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:()=>q(O),className:"chat-conv-copy-action",disabled:r||g,title:"Ask again",children:[e.jsx(ut,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Retry"})]})]})]})]})]},P)}),r&&e.jsxs("div",{className:"chat-conv-msg-row chat-conv-msg-row--assistant",children:[e.jsx("div",{className:"chat-conv-avatar-wrap","aria-hidden":"true",children:e.jsx(me,{size:16,variant:"brand"})}),e.jsx("div",{className:"chat-conv-msg-body",children:e.jsxs("div",{className:"chat-conv-bubble chat-conv-bubble--assistant chat-conv-thinking-card",children:[e.jsxs("div",{className:"chat-thinking-head",children:[e.jsx("span",{className:"chat-live-dot","aria-hidden":"true"}),e.jsx("span",{className:"chat-thinking-text",children:"Querying society records"})]}),e.jsxs("div",{className:"chat-shimmer-lines",children:[e.jsx("div",{className:"chat-shimmer-bar",style:{width:"84%"}}),e.jsx("div",{className:"chat-shimmer-bar",style:{width:"56%"}})]})]})})]}),e.jsx("div",{ref:L})]}),e.jsx("form",{className:"chat-conv-input-bar",onSubmit:S,children:e.jsxs("div",{className:"chat-conv-input-wrapper",children:[e.jsx("textarea",{ref:j,rows:1,className:"chat-conv-input",placeholder:g?"Ready in a moment":r?"Querying society records":"Ask about events, attendance, or records",value:t,onChange:f=>o(f.target.value),onKeyDown:w,disabled:r||g,"aria-label":"Message ADSS Portal Intelligence"}),e.jsxs("div",{className:"chat-composer-right",children:[!i&&e.jsx("kbd",{className:"chat-enter-hint",children:"Enter"}),e.jsx("button",{type:"submit",className:"chat-conv-send-btn",disabled:U,"aria-label":"Send message",title:"Send message",children:e.jsx(Pt,{size:16,strokeWidth:1.5})})]})]})}),e.jsx("style",{children:`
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
      `})]})}function qe({className:a,children:r}){const{isWidgetOpen:t,toggleWidget:o}=Nt();return e.jsx("button",{type:"button",className:a,onClick:o,"aria-label":t?"Close ADSS Portal Intelligence":"Open ADSS Portal Intelligence","aria-expanded":t,"aria-controls":"adss-ai-widget-panel",title:"ADSS Portal Intelligence (Ctrl+/)",children:r})}function tt({role:a="guest",session:r={},onNavigate:t,theme:o,floatingTrigger:d=!0}){const s=(r==null?void 0:r.role)||a||"guest",{messages:i,input:x,setInput:y,loading:m,sendMessage:L,clearChat:u,isWidgetOpen:j,toggleWidget:c,closeWidget:b}=Nt(),g=n.useRef(null),h=n.useRef(null);n.useEffect(()=>{if(!j)return;const S=document.activeElement,w=g.current,$=setTimeout(()=>{var q;return(q=h.current)==null?void 0:q.focus()},100);return()=>{clearTimeout($),w!=null&&w.contains(document.activeElement)&&(S==null||S.focus())}},[j]),n.useEffect(()=>{const S=w=>{if((w.ctrlKey||w.metaKey)&&w.key==="/"){w.preventDefault(),c();return}w.key==="Escape"&&j&&b()};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[j,c,b]);const _=()=>{b(),t?t("assistant"):(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate")))},E=()=>{i.length!==0&&window.confirm("Clear the current conversation?")&&u()},R=s==="admin"?"Admin":s==="editor"?"Editor":s==="member"?"Member":"Guest";return e.jsxs("div",{className:"adss-ai-widget-root","data-theme":o,children:[d&&e.jsx("div",{className:"adss-ai-trigger-container",children:e.jsxs(qe,{className:"adss-ai-trigger-btn",children:[j?e.jsx(xe,{size:18,strokeWidth:1.5}):e.jsx(me,{size:20,variant:"brand"}),!j&&e.jsxs("span",{className:"adss-ai-trigger-tooltip","aria-hidden":"true",children:[e.jsx("span",{className:"adss-ai-tooltip-text",children:"ADSS Intelligence"}),e.jsx("kbd",{className:"adss-ai-shortcut-keycap",children:"Ctrl /"})]})]})}),e.jsxs("div",{id:"adss-ai-widget-panel",ref:g,className:`adss-ai-panel ${j?"adss-ai-panel--open":""}`,"data-theme":o,role:"dialog","aria-modal":"true","aria-label":"ADSS Portal Intelligence",children:[e.jsx("div",{className:"adss-ai-mobile-handle"}),e.jsxs("div",{className:"adss-ai-header",children:[e.jsxs("div",{className:"adss-ai-header-left",children:[e.jsx("div",{className:"adss-ai-header-emblem","aria-hidden":"true",children:e.jsx(me,{size:16,variant:"brand"})}),e.jsxs("div",{className:"adss-ai-title-row",children:[e.jsx("h3",{className:"adss-ai-title",children:"ADSS Intelligence"}),e.jsx("span",{className:"adss-ai-role-meta",children:R})]})]}),e.jsxs("div",{className:"adss-ai-header-actions",children:[i.length>0&&e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:E,title:"New chat","aria-label":"Clear conversation history",children:e.jsx(Mt,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:_,title:"Open full workspace","aria-label":"Open full workspace",children:e.jsx(Tt,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:b,title:"Close (Esc)","aria-label":"Close assistant",children:e.jsx(xe,{size:16,strokeWidth:1.5})})]})]}),e.jsx("div",{className:"adss-ai-content",children:e.jsx(ca,{messages:i,loading:m,input:x,onInputChange:y,onSendMessage:L,compact:!0,inputRef:h,role:s,userName:(r==null?void 0:r.name)||"",theme:o})})]}),j&&e.jsx("div",{className:"adss-ai-backdrop",onClick:b,"aria-hidden":"true"}),e.jsx("style",{children:`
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
      `})]})}const at=a=>/failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css/i.test((a==null?void 0:a.message)??"");class da extends He.Component{constructor(t){super(t);Te(this,"handleReset",()=>{this.setState({hasError:!1,error:null}),this.props.onReset&&this.props.onReset()});Te(this,"handleRetry",()=>{if(at(this.state.error)){window.location.reload();return}this.handleReset()});this.state={hasError:!1,error:null}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("ErrorBoundary caught an error:",t,o)}render(){if(this.state.hasError){const t=at(this.state.error);return e.jsxs("div",{className:"p-8 my-6 max-w-xl mx-auto rounded-[12px] bg-[#0f1011] border border-[#eb5757]/30 text-[#ffffff] space-y-4 shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-[#eb5757] pb-2 border-b border-[#23252a]",children:[e.jsx(Bt,{className:"w-5 h-5 flex-shrink-0"}),e.jsx("h3",{className:"text-[15px] font-[510] tracking-tight",children:"Section Encountered an Error"})]}),e.jsx("p",{className:"text-[12px] text-[#8a8f98] leading-relaxed",children:t?"This section could not load. Reload the app to try again, or return to the main dashboard.":"An unexpected error occurred while rendering this section. You can retry rendering or return to the main dashboard."}),this.state.error&&e.jsx("pre",{className:"p-3 rounded-[6px] bg-[#161718] border border-[#23252a] text-[11px] font-berkeley-mono text-[#eb5757] overflow-x-auto whitespace-pre-wrap break-all",children:this.state.error.message||String(this.state.error)}),e.jsxs("div",{className:"flex items-center gap-2.5 pt-2",children:[e.jsxs("button",{onClick:this.handleRetry,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#e4f222] text-[#08090a] text-[12px] font-[510] hover:bg-[#d8e61e] transition-colors cursor-pointer",children:[e.jsx(Ut,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:t?"Reload App":"Retry View"})]}),e.jsxs("button",{onClick:()=>{this.handleReset(),this.props.onNavigate?this.props.onNavigate("dashboard"):typeof window<"u"&&window.location.reload()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#161718] border border-[#23252a] text-[#d0d6e0] text-[12px] hover:bg-[#23252a] transition-colors cursor-pointer",children:[e.jsx(ut,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Back to Dashboard"})]})]})]})}return this.props.children}}function la({page:a,setPage:r,visibleSections:t=[],session:o={},pendingMsgCount:d=0,theme:s="dark",toggleTheme:i,isRealStaff:x=!1,viewAsMember:y=!1,handleToggleViewAsMember:m,handleLogout:L,connected:u=null,canAccessAi:j=!1,assistantTrigger:c}){const[b,g]=n.useState(!1);n.useEffect(()=>{const v=P=>{P.key==="Escape"&&b&&g(!1)};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[b]),n.useEffect(()=>(b?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[b]);const h=v=>{if(!v)return"U";const P=v.trim().split(/\s+/);return P.length===1?P[0].substring(0,2).toUpperCase():(P[0][0]+P[P.length-1][0]).toUpperCase()},_=o.role==="admin"||o.role==="editor",E=o.role==="member",R=!!o.stId;let S=[];_&&!y?S=[{id:"dashboard",label:"Dashboard",icon:vt},{id:"my_info",label:"My info",icon:Fe},{id:"notices",label:"Notices",icon:Ie},{id:"messages",label:"Messages",icon:$e,badge:d}]:E||y?S=[{id:"attendance",label:"Attendance",icon:yt},{id:R?"my_info":"events",label:R?"My info":"Events",icon:R?Fe:we},{id:"notices",label:"Notices",icon:Ie},{id:"messages",label:"Messages",icon:$e,badge:d}]:S=[{id:"events",label:"Events",icon:we},{id:"notices",label:"Notices",icon:Ie},{id:"assistant",label:"Assistant",icon:Re}];const $=!new Set(S.map(v=>v.id)).has(a)||b,U=t.flatMap(v=>v.items).find(v=>v.id===a),f=U?U.label:a?String(a).replace(/_/g," "):_&&!y?"Dashboard":"Attendance",O=v=>{g(!1),r(v)};return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mobile-topbar",role:"banner",children:[e.jsxs("div",{className:"mobile-topbar-left cursor-pointer",onClick:()=>O(_&&!y?"dashboard":"attendance"),children:[e.jsx("img",{src:`/${s==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"mobile-topbar-logo",alt:"ADSS"}),e.jsxs("div",{className:"mobile-topbar-title-wrap",children:[e.jsx("div",{className:"mobile-topbar-brand",children:"ADSS Ruhuna"}),e.jsx("div",{className:"mobile-topbar-page",children:f})]})]}),e.jsxs("div",{className:"mobile-topbar-right",children:[c,e.jsx("div",{className:"mobile-telemetry-dot",title:u===null?"Syncing":u?"Synced":"Offline",children:e.jsx("span",{className:`dot ${u===null?"pending":u?"ok":"err"}`})})]})]}),e.jsx("nav",{className:"mobile-bottom-bar",role:"navigation","aria-label":"Mobile Navigation",children:e.jsxs("div",{className:"mobile-bottom-grid",children:[S.map(v=>{const P=v.icon,H=a===v.id&&!b;return e.jsxs("button",{type:"button",className:`mobile-tab-btn ${H?"active":""}`,onClick:()=>O(v.id),"aria-label":v.label,"aria-current":H?"page":void 0,children:[e.jsxs("div",{className:"mobile-tab-icon-box",children:[e.jsx(P,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"}),v.badge>0&&e.jsx("span",{className:"mobile-tab-badge",children:v.badge>99?"99+":v.badge})]}),e.jsx("span",{className:"mobile-tab-label",children:v.label})]},v.id)}),e.jsxs("button",{type:"button",className:`mobile-tab-btn ${$?"active":""}`,onClick:()=>g(v=>!v),"aria-label":"More navigation options","aria-expanded":b,children:[e.jsx("div",{className:"mobile-tab-icon-box",children:e.jsx(Vt,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"})}),e.jsx("span",{className:"mobile-tab-label",children:"More"})]})]})}),e.jsx("div",{className:`mobile-drawer-backdrop ${b?"open":""}`,onClick:()=>g(!1),"aria-hidden":!b}),e.jsx("aside",{className:`mobile-drawer ${b?"open":""}`,"aria-label":"Additional Navigation","aria-hidden":!b,children:e.jsxs("div",{className:"mobile-drawer-inner",children:[e.jsxs("div",{className:"mobile-drawer-header",children:[e.jsxs("div",{className:"mobile-drawer-header-left",children:[e.jsx("div",{className:"mobile-drawer-title",children:"ADSS Ruhuna"}),e.jsxs("div",{className:"mobile-drawer-subtitle",children:[e.jsx("span",{className:`dot ${u===null?"pending":u?"ok":"err"}`}),e.jsx("span",{children:u===null?"Syncing":u?"Synced":"Offline"})]})]}),e.jsx("button",{type:"button",className:"mobile-drawer-close-btn",onClick:()=>g(!1),"aria-label":"Close menu",children:e.jsx(xe,{size:16,strokeWidth:1.5})})]}),o.role!=="guest"&&e.jsxs("div",{className:"mobile-drawer-profile-card",children:[e.jsx("div",{className:"mobile-drawer-avatar",children:h(o.name||o.email)}),e.jsxs("div",{className:"mobile-drawer-user-info",children:[e.jsx("div",{className:"mobile-drawer-user-name",children:o.preferredName||o.name||"Member"}),e.jsxs("div",{className:"mobile-drawer-user-meta",children:[e.jsx("span",{className:"mobile-drawer-role-badge",children:o.role?o.role.charAt(0).toUpperCase()+o.role.slice(1):"Member"}),o.stId&&e.jsx("span",{className:"mobile-drawer-stid",children:o.stId})]})]})]}),e.jsx("div",{className:"mobile-drawer-nav-scroll",children:t.map(v=>e.jsxs("div",{className:"mobile-drawer-group",children:[e.jsx("div",{className:"mobile-drawer-group-title",children:v.title}),e.jsx("div",{className:"mobile-drawer-group-items",children:v.items.map(P=>{const H=P.icon,Y=a===P.id,z=P.id==="messages"&&d>0;return e.jsxs("button",{type:"button",className:`mobile-drawer-item ${Y?"active":""}`,"aria-current":Y?"page":void 0,onClick:()=>{r(P.id),g(!1)},children:[e.jsxs("div",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(H,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:P.label})]}),z&&e.jsx("span",{className:"mobile-drawer-badge",children:d>99?"99+":d})]},P.id)})})]},v.title))}),e.jsxs("div",{className:"mobile-drawer-footer",children:[e.jsxs("button",{type:"button",className:"mobile-drawer-action-row",onClick:i,"aria-pressed":s==="dark",children:[e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:s==="dark"?e.jsx(ft,{size:16,strokeWidth:1.5}):e.jsx(bt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:"Appearance"})]}),e.jsx("span",{className:"mobile-drawer-action-meta",children:s==="dark"?"Dark":"Light"})]}),e.jsx("button",{type:"button",className:"mobile-drawer-action-row is-danger",onClick:()=>{g(!1),o.role!=="guest"?L():(window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")))},children:e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(gt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:o.role!=="guest"?"Sign out":"Sign in"})]})})]})]})})]})}const ma="bhanukadilshan2002@gmail.com";function pa({isOpen:a,onClose:r,session:t,isDark:o=!0}){const[d,s]=n.useState(""),[i,x]=n.useState(!1),[y,m]=n.useState(null);if(!a)return null;const L=async u=>{if(u.preventDefault(),!d.trim()){m({type:"error",text:"Please enter a message before sending."});return}x(!0),m(null);const j=new FormData;j.append("access_key","a550f902-9114-4a93-be4f-44fd2145d58e"),j.append("subject","Society Management System - Issue Report"),j.append("name",(t==null?void 0:t.name)||"Guest User"),j.append("email",(t==null?void 0:t.email)||"no-reply@society.com");const c=`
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
`;j.append("message",c);try{const g=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:j})).json();g.success?(m({type:"success",text:"Your message has been sent successfully!"}),s("")):m({type:"error",text:g.message||"Failed to send the email. Please try again."})}catch{m({type:"error",text:"A network error occurred. Please check your connection."})}finally{x(!1)}};return e.jsx("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",onClick:u=>{u.target===u.currentTarget&&r()},children:e.jsxs("div",{className:`w-full max-w-[620px] rounded-[10px] p-6 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-150 border ${o?"bg-[#121316] border-[#23252a] text-[#e5e5e6]":"bg-white border-gray-200 text-gray-900"}`,role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3",children:[e.jsx("span",{className:`text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono ${o?"text-[#8a8f98]":"text-gray-500"}`,children:"CONTACT FOR ISSUES"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-berkeley-mono ${o?"bg-[#18191c] border border-[#26282d] text-[#a0a5ad]":"bg-gray-100 border border-gray-200 text-gray-600"}`,children:ma}),e.jsx("button",{type:"button",onClick:r,className:`transition-colors cursor-pointer p-1 rounded ${o?"text-[#8a8f98] hover:text-white hover:bg-[#23252a]/60":"text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,title:"Close",children:e.jsx(xe,{className:"w-4 h-4"})})]})]}),e.jsxs("p",{className:`text-[13.5px] leading-relaxed mb-4 ${o?"text-[#9da3ad]":"text-gray-600"}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`font-bold hover:underline ${o?"text-white":"text-gray-900"}`,children:"Bhanuka Dilshan"}),". If you encounter any bugs, issues, or have feedback, please write a message below to send an email."]}),y&&e.jsxs("div",{className:`p-3 rounded-[6px] mb-4 text-[12.5px] flex items-center gap-2 ${y.type==="success"?"bg-[#27a644]/15 border border-[#27a644]/30 text-[#4ade80]":"bg-[#eb5757]/15 border border-[#eb5757]/30 text-[#f87171]"}`,children:[y.type==="success"?e.jsx(Ft,{className:"w-4 h-4 flex-shrink-0"}):e.jsx(xt,{className:"w-4 h-4 flex-shrink-0"}),e.jsx("span",{children:y.text})]}),e.jsxs("form",{onSubmit:L,children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:`block text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono mb-2 ${o?"text-[#8a8f98]":"text-gray-600"}`,children:"SHORT MESSAGE"}),e.jsx("textarea",{rows:4,placeholder:"Write the issue shortly...",value:d,onChange:u=>s(u.target.value),disabled:i,className:`w-full rounded-[6px] p-3 text-[13.5px] focus:outline-none resize-y transition-colors border ${o?"bg-[#0d0e10] border-[#23252a] text-white placeholder:text-[#525866] focus:border-[#4b5563]":"bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"}`})]}),e.jsx("div",{className:"flex items-center justify-end",children:e.jsx("button",{type:"submit",disabled:i,className:`font-[510] text-[13px] px-4 py-2 rounded-[6px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${o?"bg-white hover:bg-[#e4e7eb] text-black":"bg-gray-900 hover:bg-black text-white"}`,children:i?"Sending...":"Send Email"})})]})]})})}function ha({session:a,isDark:r,className:t=""}){const[o,d]=n.useState(!1),s=r!==void 0?r:typeof document<"u"?document.documentElement.classList.contains("dark"):!0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`text-center text-[12px] font-berkeley-mono transition-colors ${s?"text-[#62666d]":"text-gray-500"} ${t}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`underline transition-colors ${s?"text-[#8a8f98] hover:text-white":"text-gray-600 hover:text-gray-900"}`,children:"Bhanuka Dilshan"})," • ",e.jsx("button",{type:"button",onClick:()=>d(!0),className:`transition-colors duration-150 cursor-pointer inline-flex items-center ${s?"text-[#a3a9b8] hover:text-[#eef0f5]":"text-[#4b5565] hover:text-[#111827] font-medium"}`,children:"Contact for issues"})]}),e.jsx(pa,{isOpen:o,onClose:()=>d(!1),session:a,isDark:s})]})}const xa=n.lazy(()=>T(()=>import("./Login-CJsutryM.js"),__vite__mapDeps([0,1,2,3,4]))),ua=n.lazy(()=>T(()=>import("./Register-DpC89ANW.js"),__vite__mapDeps([5,1,6,7,2,3,4]))),st=n.lazy(()=>T(()=>import("./Dashboard-BkQrOEAT.js"),__vite__mapDeps([8,1,9,10,2,3,4]))),fa=n.lazy(()=>T(()=>import("./Members-DwS6hGzd.js"),__vite__mapDeps([11,1,12,7,2,13,3,4]))),ba=n.lazy(()=>T(()=>import("./Events-D1p-GGnH.js"),__vite__mapDeps([14,1,6,12,15,16,10,2,3,4,17]))),ga=n.lazy(()=>T(()=>import("./Attendance-ByYynPQE.js"),__vite__mapDeps([18,1,19,2,20,21,4,10,3]))),va=n.lazy(()=>T(()=>import("./Committee-DLhiCpVT.js"),__vite__mapDeps([22,1,12,19,2,10,3,4]))),ya=n.lazy(()=>T(()=>import("./Setup-BZ4zGnMI.js"),__vite__mapDeps([23,1]))),wa=n.lazy(()=>T(()=>import("./Access-BPS3TWX4.js"),__vite__mapDeps([24,1,25,2,3,4]))),Ae=n.lazy(()=>T(()=>import("./MyInfo-CuDXtL3W.js"),__vite__mapDeps([26,1,9,6,7,2,3,4]))),ja=n.lazy(()=>T(()=>import("./Messages-DCiUqvZR.js"),__vite__mapDeps([27,1,7,2,13,3,4]))),ka=n.lazy(()=>T(()=>import("./Tasks-Cc0_rXDW.js"),__vite__mapDeps([28,1,19,2,15,16,10,3,4]))),Na=n.lazy(()=>T(()=>import("./Landing-Cqe0nw7c.js"),__vite__mapDeps([29,1,2,3,4]))),_a=n.lazy(()=>T(()=>import("./PublicEvent-eC3pXH0J.js"),__vite__mapDeps([30,1,3,4,2]))),Sa=n.lazy(()=>T(()=>import("./Notices-Dug4eY-U.js"),__vite__mapDeps([31,1,12,32,10,2,21,4,3]))),Ca=n.lazy(()=>T(()=>import("./PublicNotice-Dh7vlrM6.js"),__vite__mapDeps([33,1,32,2,3,4]))),Ea=n.lazy(()=>T(()=>import("./ScanAttendance-BATzCGl1.js"),__vite__mapDeps([34,1,2,3,4]))),Aa=n.lazy(()=>T(()=>import("./AttendanceLink-Cla2_eTJ.js"),__vite__mapDeps([35,1,2,3,4]))),Ia=n.lazy(()=>T(()=>import("./Letters-DiipLVuy.js"),__vite__mapDeps([36,1,9,10,2,3,4]))),rt=n.lazy(()=>T(()=>import("./AssistantPage-DyOhd-BN.js"),__vite__mapDeps([37,1,2,3,4]))),nt=n.lazy(()=>T(()=>import("./PrivacyPolicy-CbbjMFKm.js"),__vite__mapDeps([38,1,2]))),it=n.lazy(()=>T(()=>import("./TermsOfService-CBeyrUNX.js"),__vite__mapDeps([39,1,2]))),$a=n.lazy(()=>T(()=>import("./Documents-C5QCy5Kb.js"),__vite__mapDeps([40,1,12,25,10,2,3,4])));function ee(){return e.jsx("div",{style:{display:"flex",minHeight:"50vh",alignItems:"center",justifyContent:"center",width:"100%"},children:e.jsx("div",{style:{width:"32px",height:"32px",border:"2px solid rgba(129, 140, 248, 0.2)",borderTop:"2px solid #818cf8",borderRadius:"50%",animation:"spin 0.8s linear infinite"}})})}const _t=[{title:"Workspace",items:[{id:"dashboard",label:"Dashboard",icon:vt},{id:"notices",label:"Notices",icon:Ie},{id:"my_info",label:"My credentials",icon:Fe},{id:"messages",label:"Messages",icon:$e}]},{title:"Operations",items:[{id:"events",label:"Events",icon:we},{id:"attendance",label:"Attendance",icon:yt},{id:"committee",label:"Committee",icon:pt},{id:"letters",label:"Letter requests",icon:ht},{id:"documents",label:"Documents",icon:mt}]},{title:"Directory",items:[{id:"members",label:"Members",icon:lt},{id:"assistant",label:"Assistant",icon:Re},{id:"access",label:"Access control",icon:qt}]}],Ra=_t.flatMap(a=>a.items),ot=a=>a==="admin"||a==="editor",za=(a,r,t)=>{if(!t)return[];const o=(a||"").trim().toUpperCase(),d=(r||"").trim().toLowerCase();if(Array.isArray(t))return t.some(i=>{const x=(i||"").trim();return o&&x.toUpperCase()===o||d&&x.toLowerCase()===d})?["Events","Budgets","Permissions","Guidance"]:[];if(typeof t=="object")for(const[s,i]of Object.entries(t)){const x=(s||"").trim();if(o&&x.toUpperCase()===o||d&&x.toLowerCase()===d)return Array.isArray(i)?i:[]}return[]},Je="adss-profile-cache",La=()=>{try{const a=localStorage.getItem(Je);return a?JSON.parse(a):null}catch{return null}},ge=a=>{try{localStorage.setItem(Je,JSON.stringify(a))}catch{}},ct=()=>{try{localStorage.removeItem(Je)}catch{}},Pa=()=>{var a;try{const r=localStorage.getItem("adss-auth");return r&&((a=JSON.parse(r))==null?void 0:a.user)}catch{return!1}},Da=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",Wa=()=>{try{const a=localStorage.getItem("theme");if(a==="light"||a==="dark")return a}catch{}return Da()};function Oa(){const a=La(),r=Pa(),t=!!(a&&r&&a.userId&&a.userId===r.id&&(a.role!=="member"||a.stId)),[o,d]=n.useState(Wa),[s,i]=n.useState(()=>t&&a.role==="member"?"my_info":"dashboard"),[x,y]=n.useState(null),[m,L]=n.useState("active"),[u,j]=n.useState(()=>window.innerWidth>768),[c,b]=n.useState(()=>t?a:{role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),[g,h]=n.useState(!t),[_,E]=n.useState(!0),[R,S]=n.useState(!0),[w,$]=n.useState([]),[q,U]=n.useState(!1),[f,O]=n.useState(0),[v,P]=n.useState(!1),[H,Y]=n.useState(window.location.pathname),[z,ie]=n.useState(window.location.hash);n.useEffect(()=>{const l=()=>{Y(window.location.pathname),ie(window.location.hash)};return window.addEventListener("popstate",l),window.addEventListener("hashchange",l),()=>{window.removeEventListener("popstate",l),window.removeEventListener("hashchange",l)}},[]);const oe=H.startsWith("/event")||z.startsWith("#/event")||z.startsWith("#event"),ce=H.startsWith("/notice")||z.startsWith("#/notice")||z.startsWith("#notice"),je=H.startsWith("/scan-attendance")||z.startsWith("#/scan-attendance")||z.startsWith("#scan-attendance"),ke=H.startsWith("/assistant")||z.startsWith("#/assistant")||z.startsWith("#assistant"),p=H.startsWith("/privacy")||z.startsWith("#/privacy")||z.startsWith("#privacy"),D=H.startsWith("/terms")||z.startsWith("#/terms")||z.startsWith("#terms"),se=H==="/login"||z==="#/login"||z==="#login",V=z.startsWith(ye),K=H==="/register"||z==="#/register"||z==="#register";n.useEffect(()=>{document.documentElement.classList.toggle("dark",o==="dark"),document.documentElement.setAttribute("data-theme",o),document.documentElement.style.background=o==="dark"?"#08090a":"#ffffff";const l=document.querySelector('meta[name="theme-color"]');l&&l.setAttribute("content",o==="dark"?"#08090a":"#ffffff")},[o]),n.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const l=window.matchMedia("(prefers-color-scheme: dark)"),C=N=>{try{const I=localStorage.getItem("theme");if(I==="light"||I==="dark")return}catch{}d(N.matches?"dark":"light")};return l.addEventListener("change",C),()=>l.removeEventListener("change",C)},[]),n.useEffect(()=>{A.from("members").select("count",{count:"exact",head:!0}).then(({error:N})=>y(!N));const l=()=>{A.from("system_settings").select("key, value").in("key",["registration_enabled","ai_feature_enabled","document_access_members"]).then(({data:N})=>{if(N){const I=N.find(F=>F.key==="registration_enabled"),M=N.find(F=>F.key==="ai_feature_enabled"),B=N.find(F=>F.key==="document_access_members");if(I&&E(I.value==="true"),M&&S(M.value==="true"),B)try{const F=JSON.parse(B.value);$(F||{})}catch{$({})}}})};l();const C=A.channel("app-system-settings-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},N=>{const I=N.new;if(!I||!I.key){l();return}if(I.key==="registration_enabled"&&E(I.value==="true"),I.key==="ai_feature_enabled"&&S(I.value==="true"),I.key==="document_access_members")try{const M=JSON.parse(I.value);$(M||{})}catch{$({})}}).subscribe();return()=>{A.removeChannel(C)}},[]),n.useEffect(()=>{if(!c.stId){O(0);return}const l=async()=>{const{data:N}=await A.from("messages").select("id",{count:"exact"}).eq("receiver_st_id",c.stId).eq("status","pending");O((N==null?void 0:N.length)??0)};l();const C=A.channel(`nav-pending-${c.stId}`).on("postgres_changes",{event:"*",schema:"public",table:"messages"},()=>l()).subscribe();return()=>A.removeChannel(C)},[c.stId]),n.useEffect(()=>{let l=!0;(()=>{try{const M=new URLSearchParams(window.location.search),B=window.location.hash.startsWith("#")?window.location.hash.slice(1):"",F=new URLSearchParams(B),re=M.get("error_description")||F.get("error_description"),W=M.get("error")||F.get("error");if(re||W){const Z=re?decodeURIComponent(re.replace(/\+/g," ")):W,ue=/database error|not registered|student id|registration/i.test(Z),fe={message:ue?"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.":Z,showRegister:ue};sessionStorage.setItem("adss-login-error",JSON.stringify(fe));const Se=Be(sessionStorage.getItem("adss-google-signin-attempt"));sessionStorage.removeItem("adss-google-signin-attempt"),window.history.replaceState({},"",Se||"/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:fe}))}}catch{}})();const N=async M=>{var ue,fe,Se;const B=M==null?void 0:M.user;if(!B){l&&(b({role:"guest",stId:"",name:"",email:"",userId:""}),U(!1),i("dashboard"),h(!1));return}let F=!1;try{const k=sessionStorage.getItem("adss-google-signin-attempt");F=!!k,F&&sessionStorage.removeItem("adss-google-signin-attempt");const X=Be(k);X&&window.location.pathname==="/"&&!window.location.hash&&(window.history.replaceState({},"",X),window.dispatchEvent(new Event("popstate")))}catch{}const re=F||((ue=B.app_metadata)==null?void 0:ue.provider)==="google"||Array.isArray((fe=B.app_metadata)==null?void 0:fe.providers)&&B.app_metadata.providers.includes("google")&&((Se=B.app_metadata)==null?void 0:Se.provider)!=="email";let W=null;try{const k=sessionStorage.getItem("adss-google-pending-reg");k&&(W=JSON.parse(k),sessionStorage.removeItem("adss-google-pending-reg"))}catch{}if(W&&W.full_name){const k=W.member_type==="executive";window.__adssGoogleReg=A.rpc("complete_google_registration",{p_full_name:W.full_name,p_preferred_name:W.preferred_name||"",p_st_id:W.st_id||"",p_level:parseInt(W.level,10)||1,p_mobile:W.phone||"",p_membership_status:k?"executive":"member",p_member_function:k?W.executive_function||"":W.member_function||"",p_st_position:k?W.executive_manager||"":"Member",p_is_appeal:W.wants_appeal==="yes"}).then(X=>{if(X.error){console.error("Google registration failed:",X.error);try{localStorage.setItem("adss-google-reg-error",X.error.message)}catch{}alert("Registration could not be saved: "+X.error.message)}return X})}window.__adssGoogleReg&&(await window.__adssGoogleReg,W=W||{full_name:"done"});const{data:Z}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();if(l){let k=Z;if(W&&W.full_name){const{data:J}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();J&&(k=J)}const X=((k==null?void 0:k.st_id)||"").trim();let de=X;const We=((k==null?void 0:k.email)||B.email||"").trim(),be=(k==null?void 0:k.role)||"member";let ne=null,Oe=null;if(We)try{const{data:J,error:Ee}=await A.from("members").select("st_id, email").ilike("email",We).maybeSingle();ne=J||null,Oe=Ee||null}catch(J){Oe=J}!de&&(ne!=null&&ne.st_id)&&(de=ne.st_id.trim(),A.rpc("sync_own_profile_st_id").then(()=>{},()=>{}));const At=be==="member"&&!Oe&&(!(ne!=null&&ne.st_id)||!de||X&&X.toLowerCase()!==ne.st_id.trim().toLowerCase());if(be==="member"&&(re&&(At||!de)||!de&&((k==null?void 0:k.status)==="pending"||!k))){const J={message:"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.",showRegister:!0};try{sessionStorage.setItem("adss-login-error",JSON.stringify(J))}catch{}try{await A.rpc("cleanup_unregistered_google_user")}catch{}ct();try{await A.auth.signOut()}catch{}l&&(b({role:"guest",stId:"",name:"",email:"",userId:""}),U(!1),h(!1),window.history.replaceState({},"",Be(window.location.hash)||"/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:J})));return}const Me=(k==null?void 0:k.status)||(W?"pending":"approved"),Ke={role:be,stId:de,name:(k==null?void 0:k.preferred_name)||(k==null?void 0:k.full_name)||B.email||"",fullName:(k==null?void 0:k.full_name)||"",preferredName:(k==null?void 0:k.preferred_name)||"",email:We,userId:B.id,status:Me};b(Ke),ge(Ke),U(!1),i(J=>Me==="pending"||Me==="pending_editor_review"?be==="member"?"my_info":"dashboard":be==="member"&&(J==="dashboard"||J==="members"||J==="access"||J==="letters"||J==="about")?"my_info":J==="about"?"dashboard":J),h(!1);const Qe=window.location.pathname,Ce=window.location.hash;(Qe==="/login"||Ce==="#/login"||Ce==="#login"||Qe==="/register"||Ce==="#/register"||Ce==="#register")&&(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")))}};A.auth.getSession().then(({data:M})=>N(M.session));const{data:I}=A.auth.onAuthStateChange((M,B)=>{h(!0),N(B)});return()=>{l=!1,I.subscription.unsubscribe()}},[]),n.useEffect(()=>{if(!c.userId||c.status!=="pending"&&c.status!=="pending_editor_review")return;const l=A.channel(`profile-status-${c.userId}`).on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${c.userId}`},C=>{const N=C.new;if(N&&(N.status==="approved"||N.status==="active")){const I=N.role||c.role||"member",M={...c,status:N.status,role:I,stId:N.st_id||c.stId,name:N.preferred_name||N.full_name||c.name,fullName:N.full_name||c.fullName,preferredName:N.preferred_name||c.preferredName};ge(M),b(M),i(I==="admin"||I==="editor"?"dashboard":"my_info")}}).subscribe();return()=>{A.removeChannel(l)}},[c.userId,c.status]);const te=ot(c.role),Q=q&&te?"member":c.role,G=ot(Q),ae=G||R;n.useEffect(()=>{c.role==="guest"||c.status==="pending"||c.status==="pending_editor_review"||c.status==="rejected"||!G&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")&&i("my_info")},[s,G,c.role,c.status]),n.useEffect(()=>{s!=="members"&&L("active")},[s]);const pe=(l,{memberView:C="active"}={})=>{!G&&(l==="dashboard"||l==="members"||l==="access"||l==="letters")?i("my_info"):(l==="members"&&s!=="members"&&L(C),i(l))},Le=!G&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")?Ae:{dashboard:st,notices:Sa,members:fa,committee:va,events:ba,attendance:ga,access:wa,setup:ya,my_info:Ae,profile:Ae,messages:ja,tasks:ka,letters:Ia,assistant:rt,privacy:nt,terms:it,documents:$a}[s]||(G?st:Ae),Ne=async()=>{var l;P(!0);try{const{data:C}=await A.auth.getSession(),N=(l=C==null?void 0:C.session)==null?void 0:l.user;if(N){const{data:I}=await A.from("profiles").select("id, status, role, st_id, full_name, preferred_name, email").eq("id",N.id).maybeSingle();if(I){let M=(I.st_id||c.stId||"").trim();const B=(I.email||N.email||c.email||"").trim();if(!M&&B)try{const{data:Z}=await A.from("members").select("st_id").ilike("email",B).maybeSingle();Z!=null&&Z.st_id&&(M=Z.st_id.trim())}catch{}const F=I.role||"member",re=I.status||"approved",W={...c,status:re,role:F,stId:M,name:I.preferred_name||I.full_name||c.name,fullName:I.full_name||c.fullName||"",preferredName:I.preferred_name||c.preferredName||"",email:B,userId:N.id};ge(W),b(W),U(!1),re!=="pending"&&re!=="pending_editor_review"&&i(F==="admin"||F==="editor"?"dashboard":"my_info")}}}catch(C){console.error("Error refreshing status:",C)}finally{P(!1)}},Ye=l=>Q==="guest"?l.id==="privacy"||l.id==="terms"||l.id==="assistant"&&ae:l.id==="access"?Q==="admin":l.id==="letters"?G:l.id==="my_info"?!!c.stId:l.id==="members"?G:l.id==="assistant"?ae:l.id==="documents"?G?!0:za(c.stId,c.email,w).length>0:G||l.id!=="dashboard";Ra.filter(Ye);const Ge=_t.map(l=>({...l,items:l.items.filter(Ye)})).filter(l=>l.items.length>0),_e=async()=>{ct(),await A.auth.signOut(),b({role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),U(!1),i("dashboard")},Pe=()=>{d(l=>{const C=l==="dark"?"light":"dark";try{localStorage.setItem("theme",C)}catch{}return C})},Et=()=>{U(l=>{const C=!l;return C?(s==="dashboard"||s==="members"||s==="access")&&i("my_info"):s==="my_info"&&i("dashboard"),C})};if(oe)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(_a,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ce)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(Ca,{theme:o,onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(je)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(Ea,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(p)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(nt,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(D)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(it,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ke)return ae?e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(rt,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},role:Q,session:c,theme:o})}):e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"2rem",color:"var(--text)"},children:e.jsxs("div",{className:"card",style:{maxWidth:"440px",width:"100%",textAlign:"center",padding:"2.5rem 2rem",boxShadow:"var(--shadow-xl)"},children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"48px",color:"var(--amber)",marginBottom:"1rem"},children:"lock"}),e.jsx("h2",{style:{margin:"0 0 8px 0",fontSize:"20px"},children:"AI Assistant Disabled"}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"14px",margin:0,lineHeight:1.5},children:"The AI Assistant feature is currently disabled for members by an administrator."}),e.jsx("button",{className:"btn btn-primary",style:{marginTop:"1.5rem",width:"100%"},onClick:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},children:"Back to Home"})]})});if(se||V&&!g&&!c.userId)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(xa,{theme:o,attendanceHash:V?z:null,onNavigate:l=>{window.history.pushState({},"",l==="register"?"/register":"/"),window.dispatchEvent(new Event("popstate"))},onLoginSuccess:l=>{b(l),ge(l),U(!1);const C=l.role==="admin"||l.role==="editor";i(C?"dashboard":"my_info"),!V&&(window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate")))}})});if(K)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(ua,{theme:o,regEnabled:_,onNavigate:l=>{window.history.pushState({},"",l==="login"?"/login":"/"),window.dispatchEvent(new Event("popstate"))},onRegisterSuccess:(l,C)=>{b(l),ge(l),U(!1);const N=l.role==="admin"||l.role==="editor";i(N?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(c.userId&&(c.status==="pending"||c.status==="pending_editor_review")){const l=c.status==="pending_editor_review";return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--amber)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:l?"rate_review":"hourglass_top"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:l?"Registration Under Editorial Review":"Registration Pending"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:l?"Your application and placement skills assessment have been submitted.":"Your account is currently under review by an administrator or editor."})]}),e.jsxs("div",{style:{textAlign:"left",marginBottom:"1.75rem",padding:"1rem 1.25rem",borderRadius:"12px",background:"rgba(0, 122, 255, 0.06)",border:"1px solid rgba(0, 122, 255, 0.18)",display:"flex",flexDirection:"column",gap:"10px",boxSizing:"border-box",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Name"}),e.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"var(--text)",wordBreak:"break-word"},children:c.name||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Student ID"}),e.jsx("span",{style:{fontSize:"13.5px",fontWeight:600,fontFamily:"var(--mono, monospace)",color:"var(--text)",wordBreak:"break-all"},children:c.stId||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Email"}),e.jsx("span",{style:{fontSize:"13.5px",color:"var(--text)",wordBreak:"break-all"},children:c.email||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px",paddingTop:"2px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Review Status"}),e.jsx("div",{children:e.jsx("span",{className:"badge badge-purple",style:{display:"inline-block",fontSize:"11px",fontWeight:600,letterSpacing:"0.04em",padding:"4px 10px",borderRadius:"6px"},children:l?"PENDING EDITORIAL REVIEW":(c.role||"MEMBER").toUpperCase()})})]})]}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",margin:"0 0 1.75rem 0",lineHeight:"1.6"},children:l?"Registration submitted for editorial review. Your functional team will be assigned by the executive committee based on your skills assessment.":"Once approved, you will be granted access to the society portal. Thank you for your patience!"}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",width:"100%"},children:[e.jsxs("button",{className:"btn btn-primary",type:"button",disabled:v,style:{minWidth:"140px",flex:"1 1 140px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:Ne,children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"18px",animation:v?"spin 0.8s linear infinite":"none"},children:"refresh"}),v?"Checking...":"Refresh Status"]}),e.jsx("button",{className:"btn btn-ghost",type:"button",style:{minWidth:"100px",flex:"0 1 100px"},onClick:_e,children:"Logout"})]})]})})}if(c.userId&&c.status==="rejected")return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--red)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:"cancel"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:"Registration Rejected"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:"Your registration request has been rejected by the administrator or editor"})]}),e.jsx("div",{style:{textAlign:"center",marginBottom:"1.75rem",padding:"1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.2)"},children:e.jsx("p",{style:{margin:0,fontSize:"14px",fontWeight:"600",color:"var(--red)"},children:"Your registration has been rejected."})}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",marginBottom:"1.75rem",lineHeight:"1.6"},children:"Please contact the society administrators if you believe this was in error or if you need to submit correct information."}),e.jsx("div",{style:{display:"flex",gap:"10px",justifyContent:"center"},children:e.jsx("button",{className:"btn btn-ghost",type:"button",onClick:_e,children:"Logout"})})]})});if(g&&!c.userId)return e.jsxs("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",flexDirection:"column",position:"relative"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",borderRadius:"50%",animation:"spin 0.6s linear infinite",margin:"0 auto 12px"}}),e.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}),e.jsx("div",{style:{position:"fixed",bottom:"24px",left:0,right:0},children:e.jsx(ha,{session:c})})]});if(V)return e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(Aa,{token:z.slice(ye.length),theme:o},`${c.userId}:${z}`)});if(c.role==="guest")return e.jsxs(n.Suspense,{fallback:e.jsx(ee,{}),children:[e.jsx(Na,{theme:o,onThemeToggle:Pe,regEnabled:_,aiEnabled:ae,onLoginClick:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},onRegisterClick:()=>{window.history.pushState({},"","/register"),window.dispatchEvent(new Event("popstate"))}}),ae&&e.jsx(tt,{role:"guest",session:c,theme:o,onNavigate:l=>{l==="assistant"?(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate"))):i(l)},currentPage:"landing"})]});const De=ae&&s!=="assistant";return e.jsxs("div",{className:"app-shell",children:[e.jsx(la,{page:s,setPage:pe,visibleSections:Ge,session:c,pendingMsgCount:f,theme:o,toggleTheme:Pe,isRealStaff:te,viewAsMember:q,handleToggleViewAsMember:Et,handleLogout:_e,connected:x,canAccessAi:ae,assistantTrigger:De&&e.jsx(qe,{className:"sidebar-action-row mobile-assistant-trigger",children:e.jsx(me,{size:18,variant:"brand"})})}),e.jsxs("aside",{className:`sidebar ${u?"open":"collapsed"}`,"aria-label":"Main navigation",children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsxs("div",{className:"sidebar-brand",children:[e.jsx("img",{src:`/${o==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"logo-img",alt:"ADSS Ruhuna"}),u&&e.jsx("div",{className:"logo-text",children:e.jsx("span",{className:"logo-title",children:"ADSS Ruhuna"})})]}),e.jsx("button",{type:"button",className:"sidebar-toggle",onClick:()=>j(!u),"aria-label":u?"Collapse sidebar":"Expand sidebar",title:u?"Collapse sidebar":"Expand sidebar",children:u?e.jsx(Ht,{size:16,strokeWidth:1.5}):e.jsx(Jt,{size:16,strokeWidth:1.5})})]}),e.jsxs("div",{className:"connection-badge",title:x===null?"Syncing":x?"Synced":"Offline",children:[e.jsx("span",{className:`dot ${x===null?"pending":x?"ok":"err"}`}),u&&e.jsx("span",{className:"connection-label",children:x===null?"Syncing":x?"Synced":"Offline"})]}),e.jsx("nav",{className:"sidebar-nav",children:Ge.map(l=>e.jsxs("div",{className:"sidebar-group",children:[u&&e.jsx("div",{className:"sidebar-group-title",children:l.title}),e.jsx("div",{className:"sidebar-group-items",children:l.items.map(C=>{const N=C.icon,I=s===C.id;return e.jsxs("button",{type:"button",className:`nav-item ${I?"active":""}`,"aria-current":I?"page":void 0,onClick:()=>{i(C.id),window.innerWidth<=768&&j(!1)},title:u?void 0:C.label,children:[e.jsx("span",{className:"nav-icon",children:e.jsx(N,{size:16,strokeWidth:1.5})}),u&&e.jsx("span",{className:"nav-label",children:C.label}),C.id==="messages"&&f>0&&u&&e.jsx("span",{className:"nav-badge-count",children:f>99?"99+":f}),C.id==="messages"&&f>0&&!u&&e.jsx("span",{className:"nav-badge-dot","aria-label":`${f} pending messages`})]},C.id)})})]},l.title))}),e.jsxs("div",{className:"sidebar-footer",children:[De&&e.jsxs(qe,{className:"sidebar-action-row",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(me,{size:16,variant:"brand"})}),u&&e.jsx("span",{className:"nav-label",children:"AI Assistant"})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row",onClick:Pe,"aria-pressed":o==="dark",title:o==="dark"?"Switch to light theme":"Switch to dark theme",children:[e.jsx("span",{className:"nav-icon",children:o==="dark"?e.jsx(ft,{size:16,strokeWidth:1.5}):e.jsx(bt,{size:16,strokeWidth:1.5})}),u&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"nav-label",children:"Appearance"}),e.jsx("span",{className:"sidebar-action-meta",children:o==="dark"?"Dark":"Light"})]})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row is-danger",onClick:c.role!=="guest"?_e:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.innerWidth<=768&&j(!1)},title:c.role!=="guest"?"Sign out":"Sign in",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(gt,{size:16,strokeWidth:1.5})}),u&&e.jsx("span",{className:"nav-label",children:c.role!=="guest"?"Sign out":"Sign in"})]})]})]}),e.jsx("main",{className:"main-content",children:e.jsx("div",{className:"page-wrapper",children:e.jsx(da,{onNavigate:pe,children:e.jsx(n.Suspense,{fallback:e.jsx(ee,{}),children:e.jsx(Le,{onNavigate:pe,initialMemberView:m,isAdmin:G,role:Q,session:c,theme:o,docAccessMembers:w,setDocAccessMembers:$})})},s)})}),De&&e.jsx(tt,{role:Q,session:c,onNavigate:pe,theme:o,floatingTrigger:!1})]})}function Ma({phone:a}){const[r,t]=n.useState(!1);if(!a)return e.jsx("span",{className:"text-muted",children:"Not provided"});const o=s=>{let i=s.replace(/\D/g,"");return i.startsWith("0")&&i.length===10&&(i="94"+i.substring(1)),`https://wa.me/${i}`},d=s=>`tel:${s.replace(/[^\d+]/g,"")}`;return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"contact-number-link",onClick:()=>t(!0),children:a}),r&&e.jsx("div",{className:"contact-choice-overlay",onClick:s=>s.target===s.currentTarget&&t(!1),children:e.jsxs("div",{className:"contact-choice-card",children:[e.jsxs("div",{className:"contact-choice-header",children:[e.jsx("h3",{className:"contact-choice-title",children:"Contact options"}),e.jsx("button",{type:"button",className:"contact-choice-close",onClick:()=>t(!1),"aria-label":"Close contact options",children:e.jsx(xe,{className:"w-4 h-4",strokeWidth:1.5})})]}),e.jsxs("div",{className:"contact-choice-body",children:[e.jsxs("a",{href:d(a),className:"contact-choice-btn call",onClick:()=>t(!1),children:[e.jsx(wt,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"Call phone"})]}),e.jsxs("a",{href:o(a),target:"_blank",rel:"noopener noreferrer",className:"contact-choice-btn whatsapp",onClick:()=>t(!1),children:[e.jsx(Re,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp message"})]})]})]})})]})}function Ta({stId:a,onClose:r}){var z,ie,oe,ce,je,ke;const[t,o]=n.useState(null),[d,s]=n.useState(!0),[i,x]=n.useState("overview"),[y,m]=n.useState(null),[L,u]=n.useState(!1),j=(p,D)=>{p&&navigator.clipboard.writeText(p).then(()=>{m(D),setTimeout(()=>m(null),1800)})};if(n.useEffect(()=>{if(!a)return;let p=!0;const D=V=>{V.key==="Escape"&&(r==null||r())};return window.addEventListener("keydown",D),(async()=>{s(!0);try{const V=typeof a=="string"?a.trim():String(a),{data:K,error:te}=await A.from("members").select("*").eq("st_id",V).maybeSingle();if(te)throw te;if(!K){alert(`Student profile not found for ID: ${V}`),r==null||r();return}const Q=K.st_id||V,{data:G,error:ae}=await A.from("oc").select("oc_position, apply_status, events(name, date), functions(function_name)").eq("st_id",Q);if(ae)throw ae;const{data:pe,error:ze}=await A.from("attendance").select("attend, events(name, date)").eq("st_id",Q);if(ze)throw ze;const{data:Le,error:Ne}=await A.from("letter_requests").select("id, st_id, name_on_letter, selected_events, additional_details, status, created_at").eq("st_id",Q).order("created_at",{ascending:!1});Ne&&console.warn("Could not fetch letter requests:",Ne),p&&o({...K,oc:G||[],attendance:pe||[],letters:Le||[]})}catch(V){p&&(alert("Error loading profile: "+V.message),r==null||r())}finally{p&&s(!1)}})(),()=>{p=!1,window.removeEventListener("keydown",D)}},[a,r]),!a)return null;const c=((z=t==null?void 0:t.attendance)==null?void 0:z.length)||0,b=((ie=t==null?void 0:t.attendance)==null?void 0:ie.filter(p=>p.attend==="YES").length)||0,g=c>0?Math.round(b/c*100):0,h=((oe=t==null?void 0:t.oc)==null?void 0:oe.length)||0,_=((ce=t==null?void 0:t.oc)==null?void 0:ce.filter(p=>p.apply_status==="Accept").length)||0,E=((je=t==null?void 0:t.letters)==null?void 0:je.length)||0,R=((ke=t==null?void 0:t.letters)==null?void 0:ke.filter(p=>p.status==="done"||p.status==="completed").length)||0,S=()=>{if(!t)return;const p=`Student Dossier: ${t.preferred_name||t.name}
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
LinkedIn: ${t.linkedin_url||"None"}`;navigator.clipboard.writeText(p).then(()=>{u(!0),setTimeout(()=>u(!1),2e3)})},w=((t==null?void 0:t.mobile_number)||"").replace(/\D/g,""),$=w?`https://wa.me/${w.startsWith("0")?"94"+w.substring(1):w}`:null,q=t!=null&&t.linkedin_url?t.linkedin_url.trim().toLowerCase().startsWith("http")?t.linkedin_url.trim():`https://${t.linkedin_url.trim()}`:null,U=p=>{if(!p)return"S";const D=p.trim().split(/\s+/);return D.length===1?D[0].substring(0,2).toUpperCase():(D[0][0]+D[D.length-1][0]).toUpperCase()},f=p=>{if(!p)return"—";const D=new Date(p);return Number.isNaN(D.getTime())?String(p):D.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})},O=(t==null?void 0:t.preferred_name)||(t==null?void 0:t.name)||"",v=!!(t!=null&&t.preferred_name)&&!!(t!=null&&t.name)&&t.preferred_name.trim()!==t.name.trim(),P=t!=null&&t.level?t.level>4?"Alumni":`Year ${t.level}`:null,H=[{id:"overview",label:"Overview",count:null},{id:"attendance",label:"Attendance",count:c},{id:"oc",label:"Committee",count:h},{id:"letters",label:"Letters",count:E}],Y="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2557c7] dark:focus-visible:ring-[#5b8def] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ffffff] dark:focus-visible:ring-offset-[#141415]";return e.jsx("div",{className:"fixed inset-0 z-[120] bg-[#0f0f10]/45 dark:bg-[#0f0f10]/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto",onClick:p=>p.target===p.currentTarget&&(r==null?void 0:r()),role:"dialog","aria-modal":"true","aria-label":"Student dossier",children:e.jsxs("div",{className:"dossier-modal-enter font-['IBM_Plex_Sans',ui-sans-serif,system-ui,sans-serif] bg-[#ffffff] dark:bg-[#141415] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] w-full max-w-[680px] max-h-[90vh] flex flex-col overflow-hidden text-[#171717] dark:text-[#ededed] my-auto",children:[e.jsxs("div",{className:"px-6 py-3 border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#fafafa] dark:bg-[#19191b] flex items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[e.jsx("span",{className:"text-[13px] leading-[20px] font-medium text-[#525252] dark:text-[#a1a1a6] whitespace-nowrap",children:"Student dossier"}),(t==null?void 0:t.st_id)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-3 bg-[#171717]/[0.14] dark:bg-[#ededed]/[0.14] flex-shrink-0"}),e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] truncate",children:t.st_id})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-shrink-0",children:[t&&e.jsx("button",{type:"button",onClick:S,className:`h-8 px-3 rounded-[8px] bg-[#ffffff] dark:bg-[#232325] hover:bg-[#f4f4f5] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.10] dark:border-[#ededed]/[0.12] text-[#171717] dark:text-[#ededed] text-[12px] leading-[16px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center gap-2 whitespace-nowrap ${Y}`,title:"Copy dossier summary",children:L?e.jsxs(e.Fragment,{children:[e.jsx(he,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5}),e.jsx("span",{children:"Copy summary"})]})}),e.jsx("button",{type:"button",onClick:r,className:`w-8 h-8 rounded-[8px] bg-[#171717] dark:bg-[#ededed] hover:bg-[#2c2c30] dark:hover:bg-[#ffffff] text-[#ffffff] dark:text-[#141415] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center justify-center ${Y}`,"aria-label":"Close student dossier",title:"Close (Esc)",children:e.jsx(xe,{className:"w-4 h-4",strokeWidth:1.5})})]})]}),e.jsx("div",{className:"overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar",children:d||!t?e.jsxs("div",{className:"py-16 flex flex-col items-center justify-center gap-3 text-center",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-[#2557c7] dark:border-[#5b8def] border-t-transparent rounded-full animate-spin"}),e.jsx("p",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"Loading student record"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"dossier-hero flex flex-col sm:!flex-row gap-4 sm:gap-5 items-center sm:!items-center text-center sm:!text-left",children:[e.jsx("div",{className:"flex-shrink-0",children:t.profile_image_url?e.jsx("img",{src:t.profile_image_url,alt:O,className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] object-cover border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#f4f4f5] dark:bg-[#19191b]",onError:p=>{p.target.onerror=null,p.target.src="https://api.dicebear.com/7.x/initials/svg?seed="+encodeURIComponent(O)}}):e.jsx("div",{className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] bg-[#f4f4f5] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center justify-center adss-mono text-[24px] font-medium text-[#525252] dark:text-[#a1a1a6]",children:U(O)})}),e.jsxs("div",{className:"dossier-hero-info flex-1 min-w-0 w-full space-y-2",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h1",{className:"text-[20px] sm:text-[22px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed] truncate",children:O}),v&&e.jsx("p",{className:"text-[13px] leading-[20px] text-[#525252] dark:text-[#a1a1a6] truncate",children:t.name})]}),e.jsxs("div",{className:"dossier-hero-row flex items-center justify-center sm:!justify-start gap-2 flex-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>j(t.st_id,"st_id"),className:`h-7 px-2 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] hover:bg-[#ededef] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#171717] dark:text-[#ededed] adss-mono text-[12px] leading-[16px] inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${Y}`,title:"Copy student ID",children:[e.jsx("span",{children:t.st_id}),y==="st_id"?e.jsx(he,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ve,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5})]}),P&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:P}),t.st_position&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.st_position}),t.member_function&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.member_function})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Attendance rate"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsxs("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:[g,"%"]}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[b,"/",c," events"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Committee roles"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:h}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[_," accepted"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Letter requests"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:E}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[R," issued"]})]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[t.email?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2 min-w-0 max-w-full",children:[e.jsx($e,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("a",{href:`mailto:${t.email}`,className:`text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed] hover:text-[#2557c7] dark:hover:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] truncate max-w-[200px] ${Y} rounded-[4px]`,title:`Email ${t.email}`,children:t.email}),e.jsx("button",{type:"button",onClick:()=>j(t.email,"email"),className:`w-6 h-6 rounded-[6px] text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-[#171717]/[0.05] dark:hover:bg-[#ededed]/[0.06] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center flex-shrink-0 ${Y}`,"aria-label":"Copy email address",title:"Copy email",children:y==="email"?e.jsx(he,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ve,{className:"w-4 h-4",strokeWidth:1.5})})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No email on file"}),t.mobile_number?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2",children:[e.jsx(wt,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("span",{className:"adss-mono text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed]",children:e.jsx(Ma,{phone:t.mobile_number})}),$&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-4 bg-[#171717]/[0.12] dark:bg-[#ededed]/[0.12]"}),e.jsxs("a",{href:$,target:"_blank",rel:"noreferrer",className:`text-[12px] leading-[16px] font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#16a34a] dark:hover:text-[#4cc38a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1 rounded-[4px] ${Y}`,title:"Message on WhatsApp",children:[e.jsx(Re,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp"})]})]})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No phone on file"}),q&&e.jsxs("a",{href:q,target:"_blank",rel:"noreferrer",className:`h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] hover:bg-[#f4f4f5] dark:hover:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[13px] leading-[20px] font-medium text-[#2557c7] dark:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2 sm:ml-auto ${Y}`,title:"Open LinkedIn profile",children:[e.jsx("span",{children:"LinkedIn"}),e.jsx(jt,{className:"w-4 h-4",strokeWidth:1.5})]})]}),e.jsxs("div",{children:[e.jsx("div",{role:"tablist","aria-label":"Dossier sections",className:"border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center gap-6 overflow-x-auto",children:H.map(p=>{const D=i===p.id;return e.jsxs("button",{type:"button",role:"tab","aria-selected":D,onClick:()=>x(p.id),className:`relative pb-3 text-[14px] leading-[20px] font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${Y} ${D?"text-[#171717] dark:text-[#ededed]":"text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed]"}`,children:[e.jsx("span",{children:p.label}),p.count!==null&&e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] font-normal text-[#6e6e73] dark:text-[#85858b]",children:p.count}),D&&e.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-[2px] bg-[#2557c7] dark:bg-[#5b8def]"})]},p.id)})}),e.jsxs("div",{className:"pt-5",children:[i==="overview"&&e.jsxs("dl",{className:"grid grid-cols-1 sm:grid-cols-2 border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] bg-[#fafafa] dark:bg-[#19191b] divide-y divide-[#171717]/[0.08] dark:divide-[#ededed]/[0.08] sm:divide-y-0",children:[e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Full legal name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.name||"—"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Calling name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.preferred_name||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"Not provided"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Division"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.member_function||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"General pool"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Society position"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.st_position||"Active member"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:col-span-2",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Academic standing"}),e.jsxs("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed] flex items-center justify-between gap-4",children:[e.jsx("span",{children:t.level?t.level>4?"Alumni":`Undergraduate year ${t.level}`:"Undergraduate"}),e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] font-normal text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:"w-1.5 h-1.5 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]"}),"Verified profile"]})]})]})]}),i==="attendance"&&e.jsx("div",{children:t.attendance.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No attendance records on file"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Date"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.attendance.map((p,D)=>{var V,K;const se=p.attend==="YES";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsx("td",{className:"py-3 px-4 font-medium text-[#171717] dark:text-[#ededed]",children:((V=p.events)==null?void 0:V.name)||"Society session"}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap",children:f((K=p.events)==null?void 0:K.date)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${se?"bg-[#16a34a] dark:bg-[#4cc38a]":"bg-[#dc2626] dark:bg-[#e5484d]"}`}),se?"Attended":"Absent"]})})]},D)})})]})})})}),i==="oc"&&e.jsx("div",{children:t.oc.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No committee appointments logged"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event and team"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Role"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.oc.map((p,D)=>{var K,te;const se=p.apply_status==="Accept"?"bg-[#16a34a] dark:bg-[#4cc38a]":p.apply_status==="Reject"?"bg-[#dc2626] dark:bg-[#e5484d]":p.apply_status==="Interview Scheduled"?"bg-[#2557c7] dark:bg-[#5b8def]":"bg-[#b45309] dark:bg-[#d9a036]",V=p.apply_status==="Accept"?"Accepted":p.apply_status==="Reject"?"Rejected":p.apply_status==="Interview Scheduled"?"Interview":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("span",{className:"font-medium text-[#171717] dark:text-[#ededed] block",children:((K=p.events)==null?void 0:K.name)||"Society event"}),e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:((te=p.functions)==null?void 0:te.function_name)||"General committee"})]}),e.jsx("td",{className:"py-3 px-4",children:e.jsx("div",{className:"flex flex-wrap gap-2",children:p.oc_position?p.oc_position.split(",").map((Q,G)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:Q.trim()},G)):e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Committee member"})})}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${se}`}),V]})})]},D)})})]})})})}),i==="letters"&&e.jsx("div",{children:t.letters.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No letter requests submitted"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Document"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Submitted"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.letters.map(p=>{const D=p.status==="done"||p.status==="completed",se=D?"bg-[#16a34a] dark:bg-[#4cc38a]":p.status==="inprogress"?"bg-[#2557c7] dark:bg-[#5b8def]":p.status==="rejected"?"bg-[#dc2626] dark:bg-[#e5484d]":"bg-[#b45309] dark:bg-[#d9a036]",V=D?"Issued":p.status==="inprogress"?"In progress":p.status==="rejected"?"Rejected":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("div",{className:"font-medium text-[#171717] dark:text-[#ededed]",children:"Appreciation letter"}),p.name_on_letter&&e.jsxs("div",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] mt-0.5",children:["Name on letter: ",p.name_on_letter]}),p.selected_events&&Array.isArray(p.selected_events)&&p.selected_events.length>0&&e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:p.selected_events.map((K,te)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:K},te))}),p.additional_details&&e.jsx("p",{className:"text-[12px] leading-[18px] text-[#6e6e73] dark:text-[#85858b] mt-2 line-clamp-2",children:p.additional_details})]}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap align-top",children:f(p.created_at)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap align-top",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${se}`}),V]})})]},p.id)})})]})})})})]})]})]})})]})})}const St=n.createContext({activeStudentId:null,openStudentProfile:()=>{},closeStudentProfile:()=>{}});function Ba({children:a}){const[r,t]=n.useState(null),o=n.useCallback(s=>{s&&typeof s=="string"?t(s.trim()):s&&t(String(s))},[]),d=n.useCallback(()=>{t(null)},[]);return e.jsxs(St.Provider,{value:{activeStudentId:r,openStudentProfile:o,closeStudentProfile:d},children:[a,r&&e.jsx(Ta,{stId:r,onClose:d})]})}function Ua(){const a=n.useContext(St);return a||{activeStudentId:null,openStudentProfile:r=>{console.warn("StudentProfileProvider missing, cannot open:",r)},closeStudentProfile:()=>{}}}function Za({stId:a,name:r,subtext:t,showIcon:o=!0,showAvatar:d=!1,showId:s=!1,avatarUrl:i,className:x="",size:y="md",children:m}){const{openStudentProfile:L}=Ua(),u=r||m||(a?`Student (${a})`:"Unknown Student");if(!a)return e.jsx("span",{className:`text-gray-600 dark:text-[#8a8f98] font-[400] ${x}`,children:u});const j=g=>{g.stopPropagation(),L(a)},c={sm:"text-[12px] gap-1",md:"text-[13px] gap-1.5",lg:"text-[15px] gap-2"},b=g=>{if(!g)return"S";const h=g.trim().split(/\s+/);return h.length===1?h[0].substring(0,2).toUpperCase():(h[0][0]+h[h.length-1][0]).toUpperCase()};return e.jsxs("button",{type:"button",onClick:j,title:`Inspect Student Dossier (${a})`,className:`inline-flex items-center text-left group/student transition-all duration-150 rounded-[4px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 dark:focus:ring-[#e4f222]/50 ${c[y]||c.md} ${x}`,children:[d&&e.jsx("span",{className:"w-6 h-6 rounded-[4px] bg-gray-100 dark:bg-[#161718] border border-gray-200 dark:border-[#23252a] overflow-hidden flex items-center justify-center font-berkeley-mono text-[10px] text-gray-700 dark:text-[#ffffff] flex-shrink-0 group-hover/student:border-indigo-500/40 dark:group-hover/student:border-[#e4f222]/40 transition-colors",children:i?e.jsx("img",{src:i,alt:"",className:"w-full h-full object-cover"}):b(u)}),e.jsxs("span",{className:"flex flex-col min-w-0",children:[e.jsxs("span",{className:"flex items-center gap-1 leading-snug",children:[e.jsx("span",{className:"font-[510] text-gray-900 dark:text-[#ffffff] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] transition-colors truncate",children:u}),o&&e.jsx("span",{className:"inline-flex items-center text-gray-400 dark:text-[#62666d] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] group-hover/student:translate-x-0.5 transition-all flex-shrink-0","aria-hidden":"true",children:e.jsx(jt,{className:"w-2.5 h-2.5 opacity-60 group-hover/student:opacity-100"})})]}),(t||s)&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-gray-500 dark:text-[#8a8f98] group-hover/student:text-gray-700 dark:group-hover/student:text-[#d0d6e0] transition-colors truncate",children:t||a})]})]})}const Ct=n.createContext(null),Ve=[{id:"cycle-2024-2025",name:"2024/2025",startDate:"2024-01-01",endDate:"2025-12-31",isActive:!0,isVisible:!0,description:"ADSS Academic Cycle 2024/2025"},{id:"cycle-2023-2024",name:"2023/2024",startDate:"2023-01-01",endDate:"2023-12-31",isActive:!1,isVisible:!0,description:"ADSS Academic Cycle 2023/2024"}];function Va({children:a}){const[r,t]=n.useState(()=>{try{const h=localStorage.getItem("adss_cycles_cache");return h?JSON.parse(h):Ve}catch{return Ve}}),[o,d]=n.useState(()=>{try{return localStorage.getItem("adss_active_cycle_id")||"cycle-2024-2025"}catch{return"cycle-2024-2025"}}),[s,i]=n.useState(()=>{try{return localStorage.getItem("adss_selected_cycle_id")||"active"}catch{return"active"}}),[x,y]=n.useState(!0),m=n.useMemo(()=>r.find(h=>h.id===o||h.isActive)||r[0]||Ve[0],[r,o]),L=n.useMemo(()=>s==="all"?null:s==="active"?m:r.find(h=>h.id===s)||m,[r,s,m]),u=n.useMemo(()=>r.filter(h=>h.isVisible!==!1||h.id===(m==null?void 0:m.id)),[r,m]),j=n.useCallback(async()=>{try{const{data:h,error:_}=await A.from("system_settings").select("key, value").in("key",["academic_cycles","active_cycle_id"]);if(!_&&h&&h.length>0){const E=h.find($=>$.key==="academic_cycles"),R=h.find($=>$.key==="active_cycle_id");let S=null;if(E&&E.value)try{const $=JSON.parse(E.value);Array.isArray($)&&$.length>0&&(S=$)}catch($){console.error("Failed to parse academic_cycles:",$)}let w=(R==null?void 0:R.value)||null;if(S){if(!w){const $=S.find(q=>q.isActive);w=$?$.id:S[0].id}t(S),d(w);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(S)),localStorage.setItem("adss_active_cycle_id",w)}catch{}}}}catch(h){console.warn("Could not load cycles from DB, using fallback:",h)}finally{y(!1)}},[]);n.useEffect(()=>{j();const h=A.channel("system-settings-cycles-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},_=>{var R;const E=(R=_.new)==null?void 0:R.key;(E==="academic_cycles"||E==="active_cycle_id")&&j()}).subscribe();return()=>{A.removeChannel(h)}},[j]);const c=n.useCallback(h=>{i(h);try{localStorage.setItem("adss_selected_cycle_id",h)}catch{}},[]),b=n.useCallback((h,_=L)=>{if(!_)return!0;if(!h)return!1;try{let E="";return typeof h=="string"?E=h.substring(0,10):h instanceof Date?E=h.toISOString().substring(0,10):E=String(h).substring(0,10),!(_.startDate&&E<_.startDate||_.endDate&&E>_.endDate)}catch{return!0}},[L]),g=n.useCallback(async(h,_)=>{var E,R;try{const S=_||((E=h.find(U=>U.isActive))==null?void 0:E.id)||((R=h[0])==null?void 0:R.id),w=h.map(U=>({...U,isActive:U.id===S})),[$,q]=await Promise.all([A.from("system_settings").upsert({key:"academic_cycles",value:JSON.stringify(w)},{onConflict:"key"}),A.from("system_settings").upsert({key:"active_cycle_id",value:S},{onConflict:"key"})]);if($.error)throw $.error;if(q.error)throw q.error;t(w),d(S);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(w)),localStorage.setItem("adss_active_cycle_id",S)}catch{}return{success:!0}}catch(S){return console.error("Error saving cycles to system_settings:",S),{success:!1,error:S.message||"Failed to save cycles"}}},[]);return e.jsx(Ct.Provider,{value:{cycles:r,visibleCycles:u,activeCycle:m,activeCycleId:o,selectedCycleId:s,selectedCycle:L,setSelectedCycleId:c,isWithinCycle:b,saveCycles:g,reloadCycles:j,loading:x},children:a})}function es(){const a=n.useContext(Ct);if(!a)throw new Error("useCycle must be used within a CycleProvider");return a}Rt.createRoot(document.getElementById("root")).render(e.jsx(He.StrictMode,{children:e.jsx(Va,{children:e.jsx(Ba,{children:e.jsx(ea,{children:e.jsx(Oa,{})})})})}));export{me as A,ca as C,ha as M,Ma as P,Za as S,Ta as a,ye as b,Ka as c,Xa as d,aa as e,Qa as f,za as g,es as h,Ua as i,oa as r,A as s,Nt as u};
