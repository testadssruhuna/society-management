const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-C7CCZVSe.js","assets/vendor-react-DFHPY69B.js","assets/vendor-icons-DstrPY1j.js","assets/vendor-supabase-DqvqN50L.js","assets/vendor-6pgEYSA5.js","assets/Register-beVfPqdI.js","assets/imageOptimizer-C6XJLj2L.js","assets/PlacementQuestionnaire-DtX0ZNQD.js","assets/Dashboard-BnlPuPy3.js","assets/queryCache-9w56PyI2.js","assets/CycleSelector-DsikoXdh.js","assets/Members-JJruQZn7.js","assets/Pagination-kQxqtPAr.js","assets/NotionMemberFilter-BXgFCv2w.js","assets/Events-DwWEnKgS.js","assets/DatePicker-kEb5ri2t.js","assets/DatePicker-CPVejJYq.css","assets/Attendance-34jY2XoN.js","assets/EventSelect-7jUmdtt6.js","assets/vendor-scanner-CRRJkh5G.js","assets/Committee-DnLrV7Pl.js","assets/Setup-CpCHcoH8.js","assets/Access-Cp1tFpHi.js","assets/documentService-DAEKCSvS.js","assets/MyInfo-DepY6xWh.js","assets/Messages-DY0LO4_n.js","assets/Tasks-C_-woRe5.js","assets/Landing-D8J2P8-2.js","assets/PublicEvent-Ni-iOuGh.js","assets/Notices-D78uSpl8.js","assets/vendor-markdown-C_9llh6Y.js","assets/PublicNotice-Cqr2vYJ6.js","assets/ScanAttendance-orFK16Xm.js","assets/Letters-BqCaiFH2.js","assets/AssistantPage-BJOurqZh.js","assets/PrivacyPolicy-CTtjIObj.js","assets/TermsOfService-rExK1hjD.js","assets/Documents-B34lIYig.js"])))=>i.map(i=>d[i]);
var Ct=Object.defineProperty;var Et=(a,n,t)=>n in a?Ct(a,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[n]=t;var Ze=(a,n,t)=>Et(a,typeof n!="symbol"?n+"":n,t);import{r as o,j as e,R as Fe,c as At}from"./vendor-react-DFHPY69B.js";import{c as It}from"./vendor-supabase-DqvqN50L.js";import{D as et,aS as Rt,ax as Ve,C as pe,an as mt,aN as xt,U as ft,f as Ee,R as qe,c as $t,p as bt,j as ne,x as ve,aq as ut,at as Dt,Q as Lt,F as Pt,aE as Ot,aR as me,aF as Tt,ab as zt,aH as Mt,ap as Bt,G as Wt,n as Ae,ai as ze,aC as Me,a9 as Be,a2 as gt,aK as We,ac as Ce,aa as Ie,g as vt,aB as yt,q as Ue,az as Ut,m as Ft,aw as Vt,ak as qt,ae as Ht,H as wt,d as tt,t as at,u as _e}from"./vendor-icons-DstrPY1j.js";import"./vendor-6pgEYSA5.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))i(l);new MutationObserver(l=>{for(const s of l)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(l){const s={};return l.integrity&&(s.integrity=l.integrity),l.referrerPolicy&&(s.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?s.credentials="include":l.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(l){if(l.ep)return;l.ep=!0;const s=t(l);fetch(l.href,s)}})();const Yt="modulepreload",Jt=function(a){return"/"+a},st={},B=function(n,t,i){let l=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),m=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));l=Promise.allSettled(t.map(b=>{if(b=Jt(b),b in st)return;st[b]=!0;const d=b.endsWith(".css"),D=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${b}"]${D}`))return;const c=document.createElement("link");if(c.rel=d?"stylesheet":Yt,d||(c.as="script"),c.crossOrigin="",c.href=b,m&&c.setAttribute("nonce",m),document.head.appendChild(c),d)return new Promise((u,g)=>{c.addEventListener("load",u),c.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${b}`)))})}))}function s(r){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=r,window.dispatchEvent(m),!m.defaultPrevented)throw r}return l.then(r=>{for(const m of r||[])m.status==="rejected"&&s(m.reason);return n().catch(s)})},Gt="https://zbhwelmxdgldbwbnsfhd.supabase.co",Kt="sb_publishable_xPa0SGJFvPb3bqtmcsRkSg_-MlmlDdR",E=It(Gt,Kt,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"adss-auth",storage:window.localStorage}}),rt=6,nt=500;function Xt(a=[]){return(a.length>rt?a.slice(a.length-rt):a).filter(t=>t&&typeof t.text=="string"&&t.text.trim()).map(t=>{let i=t.text.replace(/```csv[\s\S]*?```/g,"[CSV exported]");return i.length>nt&&(i=`${i.slice(0,nt)}…`),{role:t.role==="model"?"model":"user",text:i}})}async function Qt(a,n=[],t="guest"){if(!a||!a.trim())return{success:!1,error:"Message cannot be empty."};const i=Xt(n);try{const{data:l,error:s}=await E.functions.invoke("chat-assistant",{body:{userMessage:a.trim(),history:i,userRole:t}});return s?{success:!1,error:s.message||"Failed to communicate with AI Assistant service."}:l||{success:!1,error:"No response received from AI Assistant service."}}catch(l){return{success:!1,error:l.message||"Unexpected error connecting to AI Assistant."}}}async function Ya({roleFilter:a="all",limit:n=100}={}){try{let t=E.from("ai_chat_logs").select("id, user_id, st_id, user_name, user_email, user_role, question, answer, tools_used, model_used, prompt_tokens, output_tokens, total_tokens, created_at").order("created_at",{ascending:!1}).limit(n);a==="students"?t=t.in("user_role",["member","guest"]):a==="member"||a==="guest"?t=t.eq("user_role",a):a==="staff"&&(t=t.in("user_role",["editor","admin"]));const{data:i,error:l}=await t;return l?{success:!1,error:l.message,code:l.code,logs:[]}:{success:!0,logs:i||[]}}catch(t){return{success:!1,error:t.message||"Failed to fetch Q&A logs.",logs:[]}}}async function Ja(a){try{const{error:n}=await E.from("ai_chat_logs").delete().eq("id",a);return n?{success:!1,error:n.message}:{success:!0}}catch(n){return{success:!1,error:n.message||"Failed to delete log."}}}const jt=o.createContext(null),Oe="adss_ai_assistant_history_v2";function Zt({children:a,role:n="guest"}){const[t,i]=o.useState(()=>{try{const p=sessionStorage.getItem(Oe);return p?JSON.parse(p):[]}catch{return[]}}),[l,s]=o.useState(""),[r,m]=o.useState(!1),[b,d]=o.useState(!1);o.useEffect(()=>{try{sessionStorage.setItem(Oe,JSON.stringify(t))}catch{}},[t]);const D=o.useCallback(()=>{d(p=>!p)},[]),c=o.useCallback(()=>{d(!0)},[]),u=o.useCallback(()=>{d(!1)},[]),g=o.useCallback(()=>{i([]);try{sessionStorage.removeItem(Oe)}catch{}},[]),w=o.useCallback(async(p,A=n)=>{const _=p.trim();if(!_||r)return;const I={role:"user",text:_,id:`u-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})},R=t.map(y=>({role:y.role==="user"?"user":"model",text:y.text}));i(y=>[...y,I]),s(""),m(!0);try{const y=await Qt(_,R,A),k={role:"assistant",text:y.success?y.text:`${y.error??"Something went wrong. Please try again."}`,isError:!y.success,meta:y.success&&y.meta||null,id:`a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};i(P=>[...P,k])}catch{i(y=>[...y,{role:"assistant",text:"Unexpected error connecting to ADSS Intelligence. Please try again.",isError:!0,id:`err-${Date.now()}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}])}finally{m(!1)}},[r,t,n]),v={messages:t,input:l,setInput:s,loading:r,sendMessage:w,clearChat:g,isWidgetOpen:b,setIsWidgetOpen:d,toggleWidget:D,openWidget:c,closeWidget:u};return e.jsx(jt.Provider,{value:v,children:a})}function ea(){const a=o.useContext(jt);if(!a)throw new Error("useAiChat must be used within an AiChatProvider");return a}function ye({size:a=20,className:n="",variant:t="brand",animate:i=!1,style:l={}}){const s=t==="monochrome"?"currentColor":"#e4f222",r=t==="monochrome"?"currentColor":"#8a8f98",m=t==="glow"?"drop-shadow(0 0 6px rgba(228, 242, 34, 0.4))":void 0;return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:`adss-ai-icon ${i?"adss-ai-icon--pulse":""} ${n}`,style:{filter:m,flexShrink:0,...l},"aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"2.5",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"20.2",cy:"7.25",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"20.2",cy:"16.75",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"12",cy:"21.5",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"3.8",cy:"16.75",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"3.8",cy:"7.25",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("line",{x1:"12",y1:"3.75",x2:"12",y2:"7.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"12",y1:"16.5",x2:"12",y2:"20.25",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"4.8",y1:"8",x2:"8.5",y2:"10.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"19.2",y1:"16",x2:"15.5",y2:"13.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("path",{d:"M12 4.5 C12 8.6 15.4 12 19.5 12 C15.4 12 12 15.4 12 19.5 C12 15.4 8.6 12 4.5 12 C8.6 12 12 8.6 12 4.5 Z",fill:s}),e.jsx("circle",{cx:"12",cy:"12",r:"1.75",fill:"#08090a"}),e.jsx("circle",{cx:"12",cy:"12",r:"0.75",fill:"#ffffff"})]})}const ta={get_member_info:"Members DB",get_attendance_summary:"Attendance DB",get_member_events:"My Attendance DB",get_oc_applications:"Committee DB",get_my_tasks:"OC Tasks DB",export_attendance_csv:"CSV Export",get_notices:"Notices DB",get_my_letter_requests:"Letters DB",get_system_status:"Portal Settings",list_upcoming_events:"Events DB",search_society_documents:"Documents DB"};function aa(a){return ta[a]||a.replace(/_/g," ")}const sa=[{tag:"EVENTS",title:"Upcoming Events",text:"List all upcoming ADSS events and OC application windows",icon:pe,accent:"lime"},{tag:"ATTENDANCE",title:"QR Check-In Setup",text:"How do I generate a time-limited QR code for event attendance?",icon:mt,accent:"teal"},{tag:"IMPORT",title:"Bulk CSV Import",text:"How do I import society members via CSV and handle duplicates?",icon:xt,accent:"violet"},{tag:"DOCS",title:"Document Visibility",text:"How do I upload documents and restrict access to officers only?",icon:ft,accent:"green"}],ra=[{tag:"EVENTS",title:"Upcoming Events",text:"What upcoming ADSS events are open right now?",icon:pe,accent:"lime"},{tag:"ATTENDANCE",title:"My Attendance",text:"Show my event attendance history and total events attended",icon:mt,accent:"teal"},{tag:"COMMITTEE",title:"Apply for OC",text:"How do I apply for an Organizing Committee (OC) position?",icon:Ee,accent:"violet"},{tag:"LETTERS",title:"Official Letters",text:"How do I request an official ADSS certification letter?",icon:qe,accent:"green"}];function na({filename:a="event_attendance.csv",csvData:n}){const[t,i]=o.useState(!1),l=Math.max(0,n.split(`
`).filter(r=>r.trim()).length-1),s=()=>{const r=new Blob([n],{type:"text/csv;charset=utf-8;"}),m=URL.createObjectURL(r),b=document.createElement("a");b.setAttribute("href",m),b.setAttribute("download",a),document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(m),i(!0),setTimeout(()=>i(!1),2500)};return e.jsx("div",{className:"chat-csv-wrapper",children:e.jsxs("button",{type:"button",onClick:s,className:"chat-csv-btn",title:"Export CSV data",children:[e.jsx("div",{className:"chat-csv-icon-box",children:t?e.jsx(ne,{className:"w-4 h-4 text-[#27a644]"}):e.jsx(Lt,{className:"w-4 h-4 chat-csv-icon"})}),e.jsxs("div",{className:"text-left min-w-0 flex-1",children:[e.jsx("div",{className:"font-berkeley-mono text-[12px] font-semibold tracking-tight",children:t?"CSV EXPORTED":"DOWNLOAD ATTENDANCE CSV"}),e.jsxs("div",{className:"text-[11px] opacity-65",children:[l," ",l===1?"record":"records"," ready · ",a]})]}),e.jsx(Pt,{className:"w-4 h-4 chat-csv-download-icon shrink-0"})]})})}function oa({code:a,lang:n="SNIPPET"}){const[t,i]=o.useState(!1),l=async()=>{try{await navigator.clipboard.writeText(a),i(!0),setTimeout(()=>i(!1),2e3)}catch{}};return e.jsxs("div",{className:"chat-codeblock",children:[e.jsxs("div",{className:"chat-codeblock-header",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-[10.5px] font-berkeley-mono chat-codeblock-label uppercase",children:[e.jsx(Ot,{className:"w-3 h-3 chat-codeblock-term-icon"}),e.jsx("span",{children:n||"SNIPPET"})]}),e.jsxs("button",{type:"button",onClick:l,className:"chat-copy-code-btn",title:"Copy code",children:[t?e.jsx(ne,{className:"w-3 h-3 text-[#27a644]"}):e.jsx(ve,{className:"w-3 h-3"}),e.jsx("span",{className:"text-[10px] font-berkeley-mono",children:t?"COPIED":"COPY"})]})]}),e.jsx("pre",{className:"chat-codeblock-content",children:e.jsx("code",{children:a})})]})}function de(a,n){const t=[],i=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<]+)/g;let l=0,s,r=0;for(;(s=i.exec(a))!==null;)s.index>l&&t.push(e.jsx("span",{children:a.slice(l,s.index)},`${n}-t-${r++}`)),s[1]!==void 0&&s[2]!==void 0?t.push(e.jsx("a",{href:s[2],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[1]},`${n}-a-${r++}`)):s[3]!==void 0?t.push(e.jsx("strong",{className:"font-semibold chat-md-strong",children:s[3]},`${n}-b-${r++}`)):s[4]!==void 0?t.push(e.jsx("em",{className:"italic chat-md-em",children:s[4]},`${n}-i-${r++}`)):s[5]!==void 0?t.push(e.jsx("code",{className:"chat-inline-code",children:s[5]},`${n}-c-${r++}`)):s[6]!==void 0&&t.push(e.jsx("a",{href:s[6],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[6]},`${n}-u-${r++}`)),l=s.index+s[0].length;return l<a.length&&t.push(e.jsx("span",{children:a.slice(l)},`${n}-end-${r++}`)),t}function ia(a){if(!a)return null;const n=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/g,t=[];let i=0,l;for(;(l=n.exec(a))!==null;){l.index>i&&t.push({type:"text",content:a.slice(i,l.index)});const s=(l[1]||"").toLowerCase(),r=l[2].trim(),m=s==="csv"||r.includes(",")&&(r.toLowerCase().includes("st id")||r.toLowerCase().includes("email")||r.toLowerCase().includes("attended"));t.push(m?{type:"csv",content:r}:{type:"code",lang:s||"snippet",content:r}),i=l.index+l[0].length}return i<a.length&&t.push({type:"text",content:a.slice(i)}),e.jsx("div",{className:"chat-md-root",children:t.map((s,r)=>{if(s.type==="csv")return e.jsx(na,{csvData:s.content},`csv-${r}`);if(s.type==="code")return e.jsx(oa,{code:s.content,lang:s.lang},`code-${r}`);const m=s.content.split(`
`),b=[];let d=0;for(;d<m.length;){const D=m[d],c=D.trim();if(!c){d++;continue}if(c.startsWith("|")&&d+1<m.length&&/^\|?[\s:-]+\|[\s|:-]+$/.test(m[d+1].trim())){const g=p=>p.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(A=>A.trim()),w=g(D);d+=2;const v=[];for(;d<m.length&&m[d].trim().startsWith("|");)v.push(g(m[d])),d++;b.push(e.jsx("div",{className:"chat-md-table-wrap",children:e.jsxs("table",{className:"chat-md-table",children:[e.jsx("thead",{children:e.jsx("tr",{children:w.map((p,A)=>e.jsx("th",{children:de(p,`th-${r}-${d}-${A}`)},A))})}),e.jsx("tbody",{children:v.map((p,A)=>e.jsx("tr",{children:p.map((_,I)=>e.jsx("td",{children:de(_,`td-${r}-${d}-${A}-${I}`)},I))},A))})]})},`tbl-${r}-${d}`));continue}const u=c.match(/^#{1,4}\s+(.+)$/);if(u){b.push(e.jsx("div",{className:"chat-md-heading",children:de(u[1],`h-${r}-${d}`)},`h-${r}-${d}`)),d++;continue}if(c.startsWith("> ")){const g=[];for(;d<m.length&&m[d].trim().startsWith("> ");)g.push(m[d].trim().slice(2)),d++;b.push(e.jsx("blockquote",{className:"chat-md-quote",children:g.map((w,v)=>e.jsx("div",{children:de(w,`bq-${r}-${d}-${v}`)},v))},`bq-${r}-${d}`));continue}if(/^[-*•]\s+/.test(c)){const g=[];for(;d<m.length&&/^[-*•]\s+/.test(m[d].trim());)g.push(m[d].trim().replace(/^[-*•]\s+/,"")),d++;b.push(e.jsx("ul",{className:"chat-md-ul",children:g.map((w,v)=>e.jsx("li",{children:de(w,`ul-${r}-${d}-${v}`)},v))},`ul-${r}-${d}`));continue}if(/^\d+\.\s+/.test(c)){const g=[];for(;d<m.length&&/^\d+\.\s+/.test(m[d].trim());)g.push(m[d].trim().replace(/^\d+\.\s+/,"")),d++;b.push(e.jsx("ol",{className:"chat-md-ol",children:g.map((w,v)=>e.jsx("li",{children:de(w,`ol-${r}-${d}-${v}`)},v))},`ol-${r}-${d}`));continue}b.push(e.jsx("p",{className:"chat-md-p",children:de(c,`p-${r}-${d}`)},`p-${r}-${d}`)),d++}return e.jsx(Fe.Fragment,{children:b},`seg-${r}`)})})}function ca({messages:a=[],loading:n=!1,input:t="",onInputChange:i,onSendMessage:l,role:s="guest",userName:r="",compact:m=!1,inputRef:b,className:d="",theme:D}){const c=o.useRef(null),u=o.useRef(null),g=b||u,[w,v]=o.useState(null),[p,A]=o.useState(!1),_=s==="admin"||s==="editor",I=_?sa:ra,R=r?r.split(" ")[0]:"";o.useEffect(()=>{var x;(x=c.current)==null||x.scrollIntoView({behavior:"smooth"})},[a,n]),o.useEffect(()=>{const x=g.current;!x||x.tagName!=="TEXTAREA"||(x.style.height="auto",x.style.height=`${Math.min(x.scrollHeight,m?96:132)}px`)},[t,m,g]);const y=x=>{const W=x.trim();!W||n||p||(l(W,s),A(!0),setTimeout(()=>A(!1),1200))},k=x=>{x.preventDefault(),y(t)},P=x=>{x.key==="Enter"&&!x.shiftKey&&(x.preventDefault(),y(t))},V=async(x,W)=>{try{await navigator.clipboard.writeText(W),v(x),setTimeout(()=>v(null),2e3)}catch{}},K=x=>{var W;if(!(n||p)){for(let C=x-1;C>=0;C--)if(((W=a[C])==null?void 0:W.role)==="user"){y(a[C].text);break}}},N=n||p||!t.trim();return e.jsxs("div",{className:`chat-conversation ${m?"chat-conv--compact":"chat-conv--full"} ${d}`,"data-theme":D,children:[e.jsx("div",{className:"chat-ambient-bg","aria-hidden":"true"}),e.jsxs("div",{className:"chat-conv-messages",role:"log","aria-live":"polite","aria-label":"Conversation History",children:[a.length===0&&!n&&e.jsxs("div",{className:"chat-conv-empty",children:[e.jsxs("div",{className:"chat-hero-emblem-shell",children:[e.jsx("div",{className:"chat-hero-orbit"}),e.jsx("div",{className:"chat-conv-empty-icon-wrap",children:e.jsx(ye,{size:m?32:44,animate:!0,variant:"glow"})})]}),e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"chat-hero-pills",children:[e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--lime",children:[e.jsx(et,{className:"w-3 h-3"}),"Live DB Grounded"]}),e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--teal",children:[e.jsx(Rt,{className:"w-3 h-3"}),"Token Optimized"]}),e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--violet",children:[e.jsx(Ve,{className:"w-3 h-3"}),s.toUpperCase()]})]}),e.jsx("h2",{className:"chat-conv-empty-title",children:R?`How can I help, ${R}?`:"ADSS Portal Intelligence"}),e.jsx("p",{className:"chat-conv-empty-sub",children:_?"Query live society records, verify attendance, check OC applications, or get instant step-by-step admin guidance.":"Ask about upcoming events, your attendance history, OC applications, official letters, or how to use the portal."})]}),e.jsx("div",{className:"chat-conv-chips",children:I.map((x,W)=>{const C=x.icon;return e.jsxs("button",{type:"button",className:`chat-conv-chip chat-conv-chip--${x.accent}`,onClick:()=>y(x.text),disabled:n||p,children:[e.jsx("div",{className:`chat-chip-icon chat-chip-icon--${x.accent}`,children:e.jsx(C,{className:"w-4 h-4"})}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"chat-chip-head",children:[e.jsx("span",{className:"chat-chip-title",children:x.title}),e.jsx("span",{className:"chat-conv-chip-tag",children:x.tag})]}),e.jsx("div",{className:"chat-conv-chip-text",children:x.text})]}),e.jsx($t,{className:"w-4 h-4 chat-conv-chip-arrow shrink-0"})]},W)})})]}),a.map((x,W)=>{var ce,f,T;const C=x.role==="user",Q=x.id||`msg-${W}`,oe=((ce=x.meta)==null?void 0:ce.toolsUsed)||[],ie=(T=(f=x.meta)==null?void 0:f.tokens)==null?void 0:T.total;return e.jsxs("div",{className:`chat-conv-msg-row ${C?"chat-conv-msg-row--user":"chat-conv-msg-row--assistant"}`,children:[!C&&e.jsx("div",{className:"chat-conv-avatar-wrap",title:"ADSS Portal Intelligence",children:e.jsx(ye,{size:17,variant:"glow"})}),e.jsxs("div",{className:"chat-conv-msg-body",children:[e.jsx("div",{className:`chat-conv-bubble ${C?"chat-conv-bubble--user":x.isError?"chat-conv-bubble--error":"chat-conv-bubble--assistant"}`,children:C?e.jsx("span",{className:"whitespace-pre-wrap",children:x.text}):x.isError?e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(bt,{className:"w-4 h-4 text-[#eb5757] shrink-0 mt-0.5"}),e.jsx("span",{children:x.text})]}):ia(x.text)}),!C&&e.jsxs("div",{className:"chat-conv-msg-meta",children:[e.jsx("span",{className:"chat-conv-msg-time",children:x.timestamp||"ADSS INTEL"}),oe.length>0&&e.jsx("div",{className:"chat-meta-sources",children:oe.map(H=>e.jsxs("span",{className:"chat-source-pill",children:[e.jsx(et,{className:"w-2.5 h-2.5"}),aa(H)]},H))}),ie>0&&e.jsxs("span",{className:"chat-meta-tokens",title:"Total tokens used for this response",children:[ie," tok"]}),e.jsxs("div",{className:"chat-meta-actions",children:[e.jsx("button",{type:"button",onClick:()=>V(Q,x.text),className:"chat-conv-copy-action",title:"Copy response",children:w===Q?e.jsxs(e.Fragment,{children:[e.jsx(ne,{className:"w-3 h-3 text-[#27a644]"}),e.jsx("span",{className:"text-[#27a644]",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{className:"w-3 h-3"}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:()=>K(W),className:"chat-conv-copy-action",disabled:n||p,title:"Ask again",children:[e.jsx(ut,{className:"w-3 h-3"}),e.jsx("span",{children:"Retry"})]})]})]})]})]},Q)}),n&&e.jsxs("div",{className:"chat-conv-msg-row chat-conv-msg-row--assistant",children:[e.jsx("div",{className:"chat-conv-avatar-wrap",children:e.jsx(ye,{size:17,animate:!0,variant:"glow"})}),e.jsx("div",{className:"chat-conv-msg-body",children:e.jsxs("div",{className:"chat-conv-bubble chat-conv-bubble--assistant chat-conv-thinking-card",children:[e.jsxs("div",{className:"chat-thinking-head",children:[e.jsx("div",{className:"chat-pulse-node"}),e.jsx("span",{className:"font-berkeley-mono text-[11px] chat-thinking-text tracking-wider uppercase",children:"Querying ADSS Intelligence…"})]}),e.jsxs("div",{className:"chat-shimmer-lines",children:[e.jsx("div",{className:"chat-shimmer-bar",style:{width:"86%"}}),e.jsx("div",{className:"chat-shimmer-bar",style:{width:"62%"}})]})]})})]}),e.jsx("div",{ref:c})]}),e.jsx("form",{className:"chat-conv-input-bar",onSubmit:k,children:e.jsxs("div",{className:"chat-conv-input-wrapper",children:[e.jsx("textarea",{ref:g,rows:1,className:"chat-conv-input",placeholder:p?"Ready in a moment…":n?"ADSS Intelligence is thinking…":"Ask about events, your attendance, OC, letters, or portal help…",value:t,onChange:x=>i(x.target.value),onKeyDown:P,disabled:n||p,"aria-label":"Message to ADSS AI Assistant"}),e.jsxs("div",{className:"chat-composer-right",children:[!m&&e.jsx("span",{className:"chat-enter-hint",children:"Enter ↵"}),e.jsx("button",{type:"submit",className:"chat-conv-send-btn",disabled:N,"aria-label":"Send query",title:"Send message (Enter)",children:e.jsx(Dt,{className:"w-3.5 h-3.5"})})]})]})}),e.jsx("style",{children:`
        .chat-conversation {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          min-height: 0;
          background: #090a0c;
          color: #d0d6e0;
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .chat-ambient-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(600px circle at 15% 10%, rgba(228, 242, 34, 0.045), transparent 55%),
            radial-gradient(520px circle at 85% 18%, rgba(99, 102, 241, 0.06), transparent 55%),
            radial-gradient(500px circle at 50% 95%, rgba(2, 184, 204, 0.045), transparent 60%);
          z-index: 0;
        }

        .chat-conv-messages {
          position: relative;
          z-index: 1;
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          scroll-behavior: smooth;
        }

        .chat-conv--full .chat-conv-messages {
          padding: 28px 36px;
          gap: 22px;
        }

        /* ─── Hero Empty State ─── */
        .chat-conv-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          margin: auto 0;
          padding: 16px 6px;
        }

        .chat-conv--full .chat-conv-empty {
          max-width: 760px;
          margin: auto;
          padding: 28px 12px;
        }

        .chat-hero-emblem-shell {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
        }

        .chat-hero-orbit {
          position: absolute;
          inset: 0;
          border-radius: 22px;
          border: 1px dashed rgba(228, 242, 34, 0.25);
          animation: chat-orbit-pulse 4s ease-in-out infinite;
        }

        @keyframes chat-orbit-pulse {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(1.07); opacity: 0.9; }
        }

        .chat-conv-empty-icon-wrap {
          width: 60px;
          height: 60px;
          border-radius: 16px;
          background: radial-gradient(circle at 30% 25%, #1d2028 0%, #0d0e11 100%);
          border: 1px solid rgba(228, 242, 34, 0.3);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5), 0 0 28px rgba(228, 242, 34, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chat-conv--full .chat-conv-empty-icon-wrap {
          width: 74px;
          height: 74px;
        }

        .chat-hero-pills {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 10px;
        }

        .chat-hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 999px;
          letter-spacing: 0.03em;
        }

        .chat-hero-pill--lime {
          color: #e4f222;
          background: rgba(228, 242, 34, 0.1);
          border: 1px solid rgba(228, 242, 34, 0.22);
        }

        .chat-hero-pill--teal {
          color: #22d3ee;
          background: rgba(2, 184, 204, 0.1);
          border: 1px solid rgba(2, 184, 204, 0.22);
        }

        .chat-hero-pill--violet {
          color: #a5b4fc;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
        }

        .chat-conv-empty-title {
          font-size: 19px;
          font-weight: 600;
          color: #ffffff;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .chat-conv--full .chat-conv-empty-title {
          font-size: 26px;
        }

        .chat-conv-empty-sub {
          font-size: 13px;
          color: #8a8f98;
          max-width: 460px;
          margin: 6px auto 0;
          line-height: 1.55;
        }

        .chat-conv--full .chat-conv-empty-sub {
          font-size: 14px;
          max-width: 560px;
        }

        /* Suggestion Cards */
        .chat-conv-chips {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          margin-top: 8px;
        }

        .chat-conv--full .chat-conv-chips {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 16px;
        }

        .chat-conv-chip {
          background: linear-gradient(145deg, rgba(20, 22, 26, 0.9) 0%, rgba(14, 15, 18, 0.95) 100%);
          border: 1px solid #23252a;
          border-radius: 12px;
          padding: 12px 14px;
          color: #d0d6e0;
          cursor: pointer;
          display: flex;
          align-items: flex-start;
          gap: 11px;
          text-align: left;
          transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .chat-conv-chip:hover:not(:disabled) {
          background: linear-gradient(145deg, #191c22 0%, #121418 100%);
          border-color: #3a3f4a;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.5);
        }

        .chat-conv-chip--lime:hover:not(:disabled) { border-color: rgba(228, 242, 34, 0.45); }
        .chat-conv-chip--teal:hover:not(:disabled) { border-color: rgba(2, 184, 204, 0.45); }
        .chat-conv-chip--violet:hover:not(:disabled) { border-color: rgba(99, 102, 241, 0.45); }
        .chat-conv-chip--green:hover:not(:disabled) { border-color: rgba(39, 166, 68, 0.45); }

        .chat-conv-chip:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .chat-chip-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .chat-chip-icon--lime { background: rgba(228, 242, 34, 0.12); color: #e4f222; }
        .chat-chip-icon--teal { background: rgba(2, 184, 204, 0.12); color: #22d3ee; }
        .chat-chip-icon--violet { background: rgba(99, 102, 241, 0.14); color: #a5b4fc; }
        .chat-chip-icon--green { background: rgba(39, 166, 68, 0.14); color: #4ade80; }

        .chat-chip-head {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 3px;
        }

        .chat-chip-title {
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
        }

        .chat-conv-chip-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          color: #8a8f98;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid #262930;
          padding: 0 5px;
          border-radius: 4px;
        }

        .chat-conv-chip-text {
          font-size: 12px;
          color: #9ca3af;
          line-height: 1.4;
        }

        .chat-conv-chip-arrow {
          color: #62666d;
          margin-top: 2px;
          transition: transform 0.15s, color 0.15s;
        }

        .chat-conv-chip:hover .chat-conv-chip-arrow {
          color: #e4f222;
          transform: translate(2px, -2px);
        }

        /* ─── Message Rows ─── */
        .chat-conv-msg-row {
          display: flex;
          gap: 10px;
          max-width: 92%;
          animation: chat-fadein 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .chat-conv--full .chat-conv-msg-row {
          max-width: 84%;
          gap: 14px;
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
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: linear-gradient(145deg, #1a1c22 0%, #0f1013 100%);
          border: 1px solid rgba(228, 242, 34, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .chat-conv--full .chat-conv-avatar-wrap {
          width: 34px;
          height: 34px;
        }

        .chat-conv-msg-body {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .chat-conv-bubble {
          padding: 11px 15px;
          font-size: 13.5px;
          line-height: 1.6;
          word-break: break-word;
          border-radius: 12px;
        }

        .chat-conv--full .chat-conv-bubble {
          padding: 15px 19px;
          font-size: 14px;
          border-radius: 14px;
        }

        .chat-conv-bubble--user {
          background: linear-gradient(135deg, #22252d 0%, #181a20 100%);
          border: 1px solid #323640;
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }

        .chat-conv-bubble--assistant {
          background: linear-gradient(180deg, #111317 0%, #0e1013 100%);
          border: 1px solid #23262d;
          border-left: 2px solid rgba(228, 242, 34, 0.55);
          color: #d8dee9;
          border-top-left-radius: 4px;
          box-shadow: 0 4px 18px -6px rgba(0, 0, 0, 0.45);
        }

        .chat-conv-bubble--error {
          background: rgba(235, 87, 87, 0.08);
          border: 1px solid rgba(235, 87, 87, 0.3);
          color: #fca5a5;
        }

        /* ─── Rich Markdown Typography ─── */
        .chat-md-root {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .chat-md-p {
          margin: 0;
        }

        .chat-md-heading {
          font-size: 14.5px;
          font-weight: 600;
          color: #ffffff;
          margin-top: 4px;
          letter-spacing: -0.01em;
        }

        .chat-md-ul,
        .chat-md-ol {
          margin: 2px 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .chat-md-ul { list-style-type: disc; }
        .chat-md-ol { list-style-type: decimal; }
        .chat-md-ul li::marker,
        .chat-md-ol li::marker {
          color: #e4f222;
        }

        .chat-md-quote {
          margin: 4px 0;
          padding: 8px 12px;
          border-left: 3px solid #02b8cc;
          background: rgba(2, 184, 204, 0.06);
          border-radius: 0 6px 6px 0;
          color: #cbd5e1;
          font-size: 13px;
        }

        .chat-md-link {
          color: #22d3ee;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .chat-md-link:hover {
          color: #e4f222;
        }

        .chat-md-table-wrap {
          overflow-x: auto;
          margin: 4px 0;
          border: 1px solid #23262d;
          border-radius: 8px;
        }

        .chat-md-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12.5px;
        }

        .chat-md-table th {
          text-align: left;
          padding: 7px 10px;
          background: #17191e;
          color: #ffffff;
          font-weight: 600;
          border-bottom: 1px solid #262930;
        }

        .chat-md-table td {
          padding: 6px 10px;
          border-bottom: 1px solid #1c1e24;
          color: #d0d6e0;
        }

        .chat-md-table tr:last-child td {
          border-bottom: none;
        }

        .chat-md-strong { color: #ffffff; }
        .chat-md-em { color: #cbd5e1; }

        .chat-inline-code {
          background: #181a20;
          border: 1px solid #2a2d36;
          color: #e4f222;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          padding: 1px 5px;
          border-radius: 4px;
        }

        /* ─── Meta & Action Bar ─── */
        .chat-conv-msg-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          padding-left: 2px;
        }

        .chat-conv-msg-time {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #62666d;
        }

        .chat-meta-sources {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .chat-source-pill {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          color: #22d3ee;
          background: rgba(2, 184, 204, 0.08);
          border: 1px solid rgba(2, 184, 204, 0.22);
          padding: 1px 6px;
          border-radius: 4px;
        }

        .chat-meta-tokens {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          color: #818cf8;
          background: rgba(99, 102, 241, 0.1);
          padding: 1px 5px;
          border-radius: 4px;
        }

        .chat-meta-actions {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          margin-left: auto;
        }

        .chat-conv-copy-action {
          background: none;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: #8a8f98;
          padding: 2px 6px;
          border-radius: 5px;
          transition: color 0.15s, background 0.15s;
        }

        .chat-conv-copy-action:hover:not(:disabled) {
          color: #ffffff;
          background: #1a1c22;
        }

        .chat-conv-copy-action:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        /* ─── Thinking Shimmer Card ─── */
        .chat-conv-thinking-card {
          min-width: 220px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .chat-thinking-head {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .chat-pulse-node {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e4f222;
          box-shadow: 0 0 10px rgba(228, 242, 34, 0.7);
          animation: chat-pulse 0.9s infinite alternate ease-in-out;
        }

        @keyframes chat-pulse {
          from { transform: scale(0.8); opacity: 0.55; }
          to { transform: scale(1.2); opacity: 1; }
        }

        .chat-thinking-text { color: #9ca3af; }

        .chat-shimmer-lines {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .chat-shimmer-bar {
          height: 7px;
          border-radius: 99px;
          background: linear-gradient(90deg, #1b1e24 25%, #2a2f3a 50%, #1b1e24 75%);
          background-size: 200% 100%;
          animation: chat-shimmer 1.4s infinite linear;
        }

        @keyframes chat-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ─── Code & CSV Blocks ─── */
        .chat-codeblock {
          background: #08090a;
          border: 1px solid #23252a;
          border-radius: 8px;
          margin: 4px 0;
          overflow: hidden;
        }

        .chat-codeblock-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #121418;
          border-bottom: 1px solid #23252a;
          padding: 5px 10px;
        }

        .chat-codeblock-label { color: #8a8f98; }
        .chat-codeblock-term-icon { color: #e4f222; }

        .chat-copy-code-btn {
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 4px;
          color: #8a8f98;
          cursor: pointer;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .chat-copy-code-btn:hover {
          background: #1c1e24;
          color: #ffffff;
        }

        .chat-codeblock-content {
          padding: 10px 12px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          line-height: 1.5;
          color: #e5e5e6;
          overflow-x: auto;
          margin: 0;
        }

        .chat-csv-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #14171c 0%, #0f1115 100%);
          border: 1px solid rgba(228, 242, 34, 0.25);
          border-radius: 10px;
          padding: 10px 12px;
          color: #ffffff;
          cursor: pointer;
          margin: 4px 0;
          width: 100%;
          transition: all 0.15s;
        }

        .chat-csv-btn:hover {
          background: #181c22;
          border-color: rgba(228, 242, 34, 0.55);
        }

        .chat-csv-icon-box {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(228, 242, 34, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .chat-csv-icon { color: #e4f222; }
        .chat-csv-download-icon { color: #8a8f98; }

        /* ─── Command Composer Input Bar ─── */
        .chat-conv-input-bar {
          position: relative;
          z-index: 2;
          padding: 12px 14px;
          background: rgba(13, 14, 17, 0.92);
          backdrop-filter: blur(12px);
          border-top: 1px solid #23252a;
          flex-shrink: 0;
        }

        .chat-conv--full .chat-conv-input-bar {
          padding: 16px 28px 18px;
        }

        .chat-conv-input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: 10px;
          background: #14161b;
          border: 1px solid #282c34;
          border-radius: 12px;
          padding: 8px 8px 8px 14px;
          transition: border-color 0.18s, box-shadow 0.18s;
        }

        .chat-conv-input-wrapper:focus-within {
          border-color: rgba(228, 242, 34, 0.55);
          box-shadow: 0 0 0 3px rgba(228, 242, 34, 0.08);
        }

        .chat-conv-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          resize: none;
          color: #ffffff;
          font-size: 13.5px;
          line-height: 1.5;
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
          min-width: 0;
          padding: 3px 0;
          max-height: 132px;
        }

        .chat-conv-input::placeholder { color: #717680; }

        .chat-composer-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .chat-enter-hint {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #62666d;
          background: #1c1f26;
          border: 1px solid #2a2e38;
          border-radius: 5px;
          padding: 2px 6px;
        }

        .chat-conv-send-btn {
          background: #e4f222;
          color: #08090a;
          border: none;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.15s;
          box-shadow: 0 2px 10px rgba(228, 242, 34, 0.2);
        }

        .chat-conv-send-btn:hover:not(:disabled) {
          background: #eef941;
          transform: scale(1.05);
        }

        .chat-conv-send-btn:disabled {
          background: #23252a;
          color: #62666d;
          box-shadow: none;
          cursor: not-allowed;
          transform: none;
        }

        /* ─── Light Mode Theme Support ─── */
        [data-theme='light'] .chat-conversation,
        .chat-conversation[data-theme='light'] {
          background: #fcfcfd;
          color: #18181b;
        }

        [data-theme='light'] .chat-ambient-bg,
        .chat-conversation[data-theme='light'] .chat-ambient-bg {
          background:
            radial-gradient(600px circle at 15% 10%, rgba(99, 102, 241, 0.07), transparent 55%),
            radial-gradient(520px circle at 85% 18%, rgba(2, 132, 199, 0.06), transparent 55%),
            radial-gradient(500px circle at 50% 95%, rgba(234, 179, 8, 0.05), transparent 60%);
        }

        [data-theme='light'] .chat-conv-empty-icon-wrap,
        .chat-conversation[data-theme='light'] .chat-conv-empty-icon-wrap {
          background: #0f172a;
          border-color: #1e293b;
        }

        [data-theme='light'] .chat-hero-orbit,
        .chat-conversation[data-theme='light'] .chat-hero-orbit {
          border-color: rgba(99, 102, 241, 0.35);
        }

        [data-theme='light'] .chat-hero-pill--lime,
        .chat-conversation[data-theme='light'] .chat-hero-pill--lime {
          color: #854d0e;
          background: #fef9c3;
          border-color: #fde047;
        }

        [data-theme='light'] .chat-hero-pill--teal,
        .chat-conversation[data-theme='light'] .chat-hero-pill--teal {
          color: #0369a1;
          background: #e0f2fe;
          border-color: #bae6fd;
        }

        [data-theme='light'] .chat-hero-pill--violet,
        .chat-conversation[data-theme='light'] .chat-hero-pill--violet {
          color: #4f46e5;
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        [data-theme='light'] .chat-conv-empty-title,
        .chat-conversation[data-theme='light'] .chat-conv-empty-title,
        [data-theme='light'] .chat-chip-title,
        .chat-conversation[data-theme='light'] .chat-chip-title,
        [data-theme='light'] .chat-md-heading,
        .chat-conversation[data-theme='light'] .chat-md-heading,
        [data-theme='light'] .chat-md-strong,
        .chat-conversation[data-theme='light'] .chat-md-strong {
          color: #09090b;
        }

        [data-theme='light'] .chat-conv-empty-sub,
        .chat-conversation[data-theme='light'] .chat-conv-empty-sub,
        [data-theme='light'] .chat-conv-chip-text,
        .chat-conversation[data-theme='light'] .chat-conv-chip-text {
          color: #52525b;
        }

        [data-theme='light'] .chat-conv-chip,
        .chat-conversation[data-theme='light'] .chat-conv-chip {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #18181b;
          box-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.05);
        }

        [data-theme='light'] .chat-conv-chip:hover:not(:disabled),
        .chat-conversation[data-theme='light'] .chat-conv-chip:hover:not(:disabled) {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        [data-theme='light'] .chat-conv-chip-tag,
        .chat-conversation[data-theme='light'] .chat-conv-chip-tag {
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #475569;
        }

        [data-theme='light'] .chat-conv-avatar-wrap,
        .chat-conversation[data-theme='light'] .chat-conv-avatar-wrap {
          background: #0f172a;
          border-color: #1e293b;
        }

        [data-theme='light'] .chat-conv-bubble--user,
        .chat-conversation[data-theme='light'] .chat-conv-bubble--user {
          background: linear-gradient(135deg, #18181b 0%, #09090b 100%);
          border-color: #09090b;
          color: #ffffff;
        }

        [data-theme='light'] .chat-conv-bubble--assistant,
        .chat-conversation[data-theme='light'] .chat-conv-bubble--assistant {
          background: #ffffff;
          border-color: #e2e8f0;
          border-left: 3px solid #4f46e5;
          color: #1e293b;
          box-shadow: 0 2px 10px -3px rgba(15, 23, 42, 0.06);
        }

        [data-theme='light'] .chat-md-ul li::marker,
        [data-theme='light'] .chat-md-ol li::marker,
        .chat-conversation[data-theme='light'] .chat-md-ul li::marker,
        .chat-conversation[data-theme='light'] .chat-md-ol li::marker {
          color: #4f46e5;
        }

        [data-theme='light'] .chat-md-link,
        .chat-conversation[data-theme='light'] .chat-md-link {
          color: #0284c7;
        }

        [data-theme='light'] .chat-inline-code,
        .chat-conversation[data-theme='light'] .chat-inline-code {
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #4f46e5;
        }

        [data-theme='light'] .chat-md-table-wrap,
        .chat-conversation[data-theme='light'] .chat-md-table-wrap {
          border-color: #e2e8f0;
        }

        [data-theme='light'] .chat-md-table th,
        .chat-conversation[data-theme='light'] .chat-md-table th {
          background: #f8fafc;
          color: #0f172a;
          border-bottom-color: #e2e8f0;
        }

        [data-theme='light'] .chat-md-table td,
        .chat-conversation[data-theme='light'] .chat-md-table td {
          color: #334155;
          border-bottom-color: #f1f5f9;
        }

        [data-theme='light'] .chat-md-quote,
        .chat-conversation[data-theme='light'] .chat-md-quote {
          background: #f0f9ff;
          border-left-color: #0284c7;
          color: #334155;
        }

        [data-theme='light'] .chat-source-pill,
        .chat-conversation[data-theme='light'] .chat-source-pill {
          color: #0369a1;
          background: #e0f2fe;
          border-color: #bae6fd;
        }

        [data-theme='light'] .chat-meta-tokens,
        .chat-conversation[data-theme='light'] .chat-meta-tokens {
          color: #4f46e5;
          background: #eef2ff;
        }

        [data-theme='light'] .chat-conv-input-bar,
        .chat-conversation[data-theme='light'] .chat-conv-input-bar {
          background: rgba(255, 255, 255, 0.95);
          border-top-color: #e2e8f0;
        }

        [data-theme='light'] .chat-conv-input-wrapper,
        .chat-conversation[data-theme='light'] .chat-conv-input-wrapper {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        [data-theme='light'] .chat-conv-input-wrapper:focus-within,
        .chat-conversation[data-theme='light'] .chat-conv-input-wrapper:focus-within {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
          background: #ffffff;
        }

        [data-theme='light'] .chat-conv-input,
        .chat-conversation[data-theme='light'] .chat-conv-input {
          color: #09090b;
        }

        [data-theme='light'] .chat-enter-hint,
        .chat-conversation[data-theme='light'] .chat-enter-hint {
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #64748b;
        }

        [data-theme='light'] .chat-conv-send-btn,
        .chat-conversation[data-theme='light'] .chat-conv-send-btn {
          background: #09090b;
          color: #ffffff;
          box-shadow: none;
        }

        [data-theme='light'] .chat-conv-send-btn:disabled,
        .chat-conversation[data-theme='light'] .chat-conv-send-btn:disabled {
          background: #e2e8f0;
          color: #94a3b8;
        }

        [data-theme='light'] .chat-shimmer-bar,
        .chat-conversation[data-theme='light'] .chat-shimmer-bar {
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
        }

        @media (max-width: 768px) {
          .chat-conv--full .chat-conv-messages {
            padding: 16px;
          }
          .chat-conv--full .chat-conv-chips {
            grid-template-columns: 1fr;
          }
          .chat-conv--full .chat-conv-input-bar {
            padding: 12px 14px;
          }
        }
      `})]})}function ot({role:a="guest",session:n={},onNavigate:t,currentPage:i,theme:l}){const s=(n==null?void 0:n.role)||a||"guest",{messages:r,input:m,setInput:b,loading:d,sendMessage:D,clearChat:c,isWidgetOpen:u,setIsWidgetOpen:g,toggleWidget:w,closeWidget:v}=ea(),p=o.useRef(null),A=o.useRef(null),_=o.useRef(null);o.useEffect(()=>{u&&setTimeout(()=>{var k;return(k=A.current)==null?void 0:k.focus()},100)},[u]),o.useEffect(()=>{const k=P=>{var V;if((P.ctrlKey||P.metaKey)&&P.key==="/"){P.preventDefault(),w();return}P.key==="Escape"&&u&&(v(),(V=_.current)==null||V.focus())};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[u,w,v]);const I=()=>{v(),t?t("assistant"):(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate")))},R=()=>{r.length!==0&&window.confirm("Clear active ADSS intelligence conversation?")&&c()},y=s==="admin"?"STAFF COMMAND":s==="editor"?"EDITOR PORTAL":s==="member"?"MEMBER PORTAL":"GUEST ACCESS";return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adss-ai-trigger-container",children:e.jsxs("button",{ref:_,id:"adss-ai-widget-toggle",className:`adss-ai-trigger-btn ${u?"adss-ai-trigger-btn--open":""}`,onClick:w,"aria-label":u?"Close ADSS AI assistant":"Open ADSS AI assistant","aria-expanded":u,"aria-controls":"adss-ai-widget-panel",title:"ADSS Portal AI Assistant (Ctrl+/)",children:[u?e.jsx(me,{className:"w-5 h-5 text-current transition-transform duration-200"}):e.jsxs("div",{className:"relative flex items-center justify-center",children:[e.jsx(ye,{size:22,variant:"brand",animate:d}),e.jsx("span",{className:"adss-ai-status-indicator"})]}),!u&&e.jsxs("div",{className:"adss-ai-trigger-tooltip",children:[e.jsx("span",{className:"font-sans text-[12px] font-medium adss-ai-tooltip-text",children:"ADSS AI"}),e.jsx("span",{className:"adss-ai-shortcut-badge",children:"Ctrl /"})]})]})}),e.jsxs("div",{id:"adss-ai-widget-panel",ref:p,className:`adss-ai-panel ${u?"adss-ai-panel--open":""}`,"data-theme":l,role:"dialog","aria-modal":"true","aria-label":"ADSS Portal AI Assistant",children:[e.jsx("div",{className:"adss-ai-mobile-handle"}),e.jsxs("div",{className:"adss-ai-header",children:[e.jsxs("div",{className:"adss-ai-header-left",children:[e.jsx("div",{className:"adss-ai-header-emblem",children:e.jsx(ye,{size:18,variant:"brand"})}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("h3",{className:"adss-ai-title",children:"ADSS Intelligence"}),e.jsx("span",{className:"adss-ai-role-badge",children:y})]})]}),e.jsxs("div",{className:"adss-ai-header-actions",children:[r.length>0&&e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:R,title:"Clear conversation","aria-label":"Clear conversation history",children:e.jsx(Tt,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:I,title:"Expand to full workspace view (/assistant)","aria-label":"Open in full screen page",children:e.jsx(zt,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:v,title:"Close panel (Esc)","aria-label":"Close assistant",children:e.jsx(me,{className:"w-4 h-4"})})]})]}),e.jsx("div",{className:"adss-ai-content",children:e.jsx(ca,{messages:r,loading:d,input:m,onInputChange:b,onSendMessage:D,compact:!0,inputRef:A,role:s,userName:(n==null?void 0:n.name)||"",theme:l})})]}),u&&e.jsx("div",{className:"adss-ai-backdrop",onClick:v,"aria-hidden":"true"}),e.jsx("style",{children:`
        /* Trigger Container */
        .adss-ai-trigger-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1000;
        }

        .adss-ai-trigger-btn {
          width: 50px;
          height: 50px;
          border-radius: 9999px;
          background: #0f1011;
          color: #ffffff;
          border: 1px solid #23252a;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: rgba(0, 0, 0, 0.4) 0px 4px 16px 0px, rgb(35, 37, 42) 0px 0px 0px 1px inset;
          transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.18s ease,
                      background 0.18s ease;
          position: relative;
        }

        .adss-ai-trigger-btn:hover {
          transform: scale(1.06);
          background: #161718;
          border-color: #383b3f;
        }

        .adss-ai-trigger-btn:focus-visible {
          outline: 2px solid #e4f222;
          outline-offset: 3px;
        }

        .adss-ai-trigger-btn:active {
          transform: scale(0.95);
        }

        .adss-ai-trigger-btn--open {
          background: #161718;
          border-color: #383b3f;
        }

        /* Status Dot */
        .adss-ai-status-indicator {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e4f222;
          border: 2px solid #0f1011;
          box-shadow: 0 0 6px rgba(228, 242, 34, 0.6);
        }

        /* Tooltip */
        .adss-ai-trigger-tooltip {
          position: absolute;
          right: 60px;
          top: 50%;
          transform: translateY(-50%) translateX(6px);
          background: #0f1011;
          border: 1px solid #23252a;
          box-shadow: rgba(0, 0, 0, 0.4) 0px 4px 12px;
          border-radius: 6px;
          padding: 5px 9px;
          display: flex;
          align-items: center;
          gap: 7px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.18s ease, transform 0.18s ease;
        }

        .adss-ai-trigger-btn:hover .adss-ai-trigger-tooltip {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        .adss-ai-shortcut-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #8a8f98;
          background: #161718;
          border: 1px solid #23252a;
          border-radius: 3px;
          padding: 1px 4px;
        }

        /* Floating Popup Window Panel */
        .adss-ai-panel {
          position: fixed;
          bottom: 86px;
          right: 24px;
          z-index: 999;
          width: 390px;
          height: 540px;
          max-height: calc(100vh - 110px);
          background: #0f1011;
          border: 1px solid #23252a;
          border-radius: 12px;
          box-shadow: rgba(8, 9, 10, 0.6) 0px 4px 32px 0px, rgb(35, 37, 42) 0px 0px 0px 1px inset;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          opacity: 0;
          transform: translateY(12px) scale(0.97);
          pointer-events: none;
          transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .adss-ai-panel--open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: all;
        }

        .adss-ai-mobile-handle {
          display: none;
        }

        /* Header Bar */
        .adss-ai-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          background: #0f1011;
          border-bottom: 1px solid #23252a;
          flex-shrink: 0;
        }

        .adss-ai-header-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .adss-ai-header-emblem {
          width: 30px;
          height: 30px;
          border-radius: 6px;
          background: #161718;
          border: 1px solid #23252a;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .adss-ai-title {
          font-size: 13px;
          font-weight: 510;
          color: #ffffff;
          margin: 0;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .adss-ai-role-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          color: #8a8f98;
          background: #161718;
          border: 1px solid #23252a;
          border-radius: 4px;
          padding: 0 4px;
          letter-spacing: 0.02em;
        }



        .adss-ai-header-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .adss-ai-action-btn {
          background: transparent;
          border: none;
          color: #8a8f98;
          padding: 5px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.15s, background 0.15s;
        }

        .adss-ai-action-btn:hover {
          color: #ffffff;
          background: #161718;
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

        /* ─── Light Mode Theme Support ─── */
        [data-theme='light'] .adss-ai-panel,
        .adss-ai-panel[data-theme='light'] {
          background: #ffffff;
          border-color: #e4e4e7;
          box-shadow: 0 12px 48px -8px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05);
        }

        [data-theme='light'] .adss-ai-header,
        .adss-ai-panel[data-theme='light'] .adss-ai-header {
          background: #ffffff;
          border-bottom-color: #e4e4e7;
        }

        [data-theme='light'] .adss-ai-header-emblem,
        .adss-ai-panel[data-theme='light'] .adss-ai-header-emblem {
          background: #18181b;
          border-color: #27272a;
        }

        [data-theme='light'] .adss-ai-title,
        .adss-ai-panel[data-theme='light'] .adss-ai-title {
          color: #09090b;
        }

        [data-theme='light'] .adss-ai-role-badge,
        .adss-ai-panel[data-theme='light'] .adss-ai-role-badge {
          color: #52525b;
          background: #f4f4f5;
          border-color: #e4e4e7;
        }



        [data-theme='light'] .adss-ai-action-btn,
        .adss-ai-panel[data-theme='light'] .adss-ai-action-btn {
          color: #71717a;
        }

        [data-theme='light'] .adss-ai-action-btn:hover,
        .adss-ai-panel[data-theme='light'] .adss-ai-action-btn:hover {
          color: #09090b;
          background: #f4f4f5;
        }

        [data-theme='light'] .adss-ai-mobile-handle,
        .adss-ai-panel[data-theme='light'] .adss-ai-mobile-handle {
          background: #e4e4e7;
        }

        [data-theme='light'] .adss-ai-backdrop {
          background: rgba(0, 0, 0, 0.35);
        }

        [data-theme='light'] .adss-ai-trigger-btn {
          background: #09090b;
          color: #ffffff;
          border-color: rgba(0, 0, 0, 0.15);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.22);
        }

        [data-theme='light'] .adss-ai-trigger-btn:hover {
          background: #18181b;
          border-color: rgba(0, 0, 0, 0.25);
        }

        [data-theme='light'] .adss-ai-trigger-btn--open {
          background: #18181b;
          border-color: rgba(0, 0, 0, 0.25);
        }

        [data-theme='light'] .adss-ai-trigger-tooltip {
          background: #ffffff;
          border-color: #e4e4e7;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
        }

        [data-theme='light'] .adss-ai-tooltip-text {
          color: #09090b;
        }

        [data-theme='light'] .adss-ai-shortcut-badge {
          color: #52525b;
          background: #f4f4f5;
          border-color: #e4e4e7;
        }

        /* Mobile Viewport Adaptations (Phone & Tablet with Mobile Bottom Bar) */
        @media (max-width: 768px) {
          .adss-ai-trigger-container {
            bottom: calc(76px + env(safe-area-inset-bottom, 0px));
            right: 16px;
            z-index: 45; /* Below mobile-bottom-bar (50), drawer-backdrop (90) and drawer (100) */
          }

          .adss-ai-trigger-btn {
            width: 44px;
            height: 44px;
          }

          .adss-ai-trigger-tooltip {
            display: none !important;
          }

          .adss-ai-panel {
            bottom: 0;
            right: 0;
            left: 0;
            width: 100%;
            height: 76vh;
            max-height: 80vh;
            border-radius: 14px 14px 0 0;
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
            background: #23252a;
            margin: 8px auto 2px;
          }

          .adss-ai-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(4px);
            z-index: 998;
          }
        }
      `})]})}class la extends Fe.Component{constructor(t){super(t);Ze(this,"handleReset",()=>{this.setState({hasError:!1,error:null}),this.props.onReset&&this.props.onReset()});this.state={hasError:!1,error:null}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,i){console.error("ErrorBoundary caught an error:",t,i)}render(){return this.state.hasError?e.jsxs("div",{className:"p-8 my-6 max-w-xl mx-auto rounded-[12px] bg-[#0f1011] border border-[#eb5757]/30 text-[#ffffff] space-y-4 shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-[#eb5757] pb-2 border-b border-[#23252a]",children:[e.jsx(Mt,{className:"w-5 h-5 flex-shrink-0"}),e.jsx("h3",{className:"text-[15px] font-[510] tracking-tight",children:"Section Encountered an Error"})]}),e.jsx("p",{className:"text-[12px] text-[#8a8f98] leading-relaxed",children:"An unexpected error occurred while rendering this section. You can retry rendering or return to the main dashboard."}),this.state.error&&e.jsx("pre",{className:"p-3 rounded-[6px] bg-[#161718] border border-[#23252a] text-[11px] font-berkeley-mono text-[#eb5757] overflow-x-auto whitespace-pre-wrap break-all",children:this.state.error.message||String(this.state.error)}),e.jsxs("div",{className:"flex items-center gap-2.5 pt-2",children:[e.jsxs("button",{onClick:this.handleReset,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#e4f222] text-[#08090a] text-[12px] font-[510] hover:bg-[#d8e61e] transition-colors cursor-pointer",children:[e.jsx(Bt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Retry View"})]}),e.jsxs("button",{onClick:()=>{this.handleReset(),this.props.onNavigate?this.props.onNavigate("dashboard"):typeof window<"u"&&window.location.reload()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#161718] border border-[#23252a] text-[#d0d6e0] text-[12px] hover:bg-[#23252a] transition-colors cursor-pointer",children:[e.jsx(ut,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Back to Dashboard"})]})]})]}):this.props.children}}function da({page:a,setPage:n,visibleSections:t=[],session:i={},pendingMsgCount:l=0,theme:s="dark",toggleTheme:r,isRealStaff:m=!1,viewAsMember:b=!1,handleToggleViewAsMember:d,handleLogout:D,connected:c=null,canAccessAi:u=!1}){const[g,w]=o.useState(!1);o.useEffect(()=>{const N=x=>{x.key==="Escape"&&g&&w(!1)};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[g]),o.useEffect(()=>(g?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[g]);const v=N=>{if(!N)return"U";const x=N.trim().split(/\s+/);return x.length===1?x[0].substring(0,2).toUpperCase():(x[0][0]+x[x.length-1][0]).toUpperCase()},p=i.role==="admin"||i.role==="editor",A=i.role==="member",_=!!i.stId;let I=[];p&&!b?I=[{id:"dashboard",label:"Dash",icon:gt},{id:"my_info",label:"My Info",icon:We},{id:"notices",label:"Notices",icon:Ce},{id:"messages",label:"Messages",icon:Ie,badge:l}]:A||b?I=[{id:"attendance",label:"Dash",icon:vt},{id:_?"my_info":"events",label:_?"My Info":"Events",icon:_?We:pe},{id:"notices",label:"Notices",icon:Ce},{id:"messages",label:"Messages",icon:Ie,badge:l}]:I=[{id:"events",label:"Events",icon:pe},{id:"notices",label:"Notices",icon:Ce},{id:"assistant",label:"Assistant",icon:yt}];const y=!new Set(I.map(N=>N.id)).has(a)||g,P=t.flatMap(N=>N.items).find(N=>N.id===a),V=P?P.label:a?String(a).replace("_"," ").toUpperCase():p&&!b?"DASHBOARD":"ATTENDANCE",K=N=>{w(!1),n(N)};return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mobile-topbar",role:"banner",children:[e.jsxs("div",{className:"mobile-topbar-left cursor-pointer",onClick:()=>K(p&&!b?"dashboard":"attendance"),children:[e.jsx("img",{src:`/${s==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"mobile-topbar-logo",alt:"ADSS"}),e.jsxs("div",{className:"mobile-topbar-title-wrap",children:[e.jsx("div",{className:"mobile-topbar-brand",children:"ADSS RUHUNA"}),e.jsx("div",{className:"mobile-topbar-page",children:V})]})]}),e.jsx("div",{className:"mobile-topbar-right flex items-center",children:e.jsx("div",{className:"mobile-telemetry-dot",title:c===null?"Synchronizing":c?"DB Synchronized":"Offline",children:e.jsx("span",{className:`dot ${c===null?"pending":c?"ok":"err"}`})})})]}),e.jsx("nav",{className:"mobile-bottom-bar",role:"navigation","aria-label":"Mobile Navigation",children:e.jsxs("div",{className:"mobile-bottom-grid",children:[I.map(N=>{const x=N.icon,W=a===N.id&&!g;return e.jsxs("button",{className:`mobile-tab-btn ${W?"active":""}`,onClick:()=>K(N.id),"aria-label":N.label,children:[e.jsxs("div",{className:"mobile-tab-icon-box",children:[e.jsx(x,{className:"mobile-tab-icon"}),N.badge>0&&e.jsx("span",{className:"mobile-tab-badge",children:N.badge>99?"99+":N.badge})]}),e.jsx("span",{className:"mobile-tab-label",children:N.label})]},N.id)}),e.jsxs("button",{className:`mobile-tab-btn ${y?"active":""}`,onClick:()=>w(N=>!N),"aria-label":"More navigation options","aria-expanded":g,children:[e.jsx("div",{className:"mobile-tab-icon-box",children:e.jsx(Wt,{className:"mobile-tab-icon"})}),e.jsx("span",{className:"mobile-tab-label",children:"More"})]})]})}),e.jsx("div",{className:`mobile-drawer-backdrop ${g?"open":""}`,onClick:()=>w(!1),"aria-hidden":!g}),e.jsx("aside",{className:`mobile-drawer ${g?"open":""}`,"aria-label":"Additional Navigation","aria-hidden":!g,children:e.jsxs("div",{className:"mobile-drawer-inner",children:[e.jsxs("div",{className:"mobile-drawer-header",children:[e.jsxs("div",{className:"mobile-drawer-header-left",children:[e.jsx("div",{className:"mobile-drawer-title",children:"Navigation"}),e.jsx("div",{className:"mobile-drawer-subtitle",children:"ADSS Ruhuna Portal"})]}),e.jsx("button",{className:"mobile-drawer-close-btn",onClick:()=>w(!1),"aria-label":"Close menu",children:e.jsx(me,{className:"w-5 h-5"})})]}),i.role!=="guest"&&e.jsxs("div",{className:"mobile-drawer-profile-card",children:[e.jsx("div",{className:"mobile-drawer-avatar",children:v(i.name||i.email)}),e.jsxs("div",{className:"mobile-drawer-user-info",children:[e.jsx("div",{className:"mobile-drawer-user-name",children:i.preferredName||i.name||"Member"}),e.jsxs("div",{className:"mobile-drawer-user-meta",children:[e.jsx("span",{className:"mobile-drawer-role-badge",children:i.role}),i.stId&&e.jsx("span",{className:"mobile-drawer-stid",children:i.stId})]})]})]}),e.jsx("div",{className:"mobile-drawer-nav-scroll",children:t.map(N=>e.jsxs("div",{className:"mobile-drawer-group",children:[e.jsx("div",{className:"mobile-drawer-group-title",children:N.title}),e.jsx("div",{className:"mobile-drawer-group-items",children:N.items.map(x=>{const W=x.icon,C=a===x.id,Q=x.id==="messages"&&l>0;return e.jsxs("button",{className:`mobile-drawer-item ${C?"active":""}`,onClick:()=>{n(x.id),w(!1)},children:[e.jsxs("div",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(W,{className:"w-4 h-4"})}),e.jsx("span",{className:"mobile-drawer-item-label",children:x.label})]}),e.jsxs("div",{className:"mobile-drawer-item-right",children:[Q&&e.jsx("span",{className:"mobile-drawer-badge",children:l>99?"99+":l}),e.jsx(Ae,{className:"w-3.5 h-3.5 opacity-40"})]})]},x.id)})})]},N.title))}),e.jsxs("div",{className:"mobile-drawer-footer",children:[e.jsxs("div",{className:"mobile-drawer-controls-grid",children:[m&&e.jsxs("button",{type:"button",className:`mobile-drawer-ctrl-card ${b?"":"active-staff"}`,onClick:d,children:[e.jsxs("div",{className:"mobile-drawer-ctrl-header",children:[e.jsx(Ve,{className:"w-3.5 h-3.5 text-[#6366f1]"}),e.jsx("span",{children:b?"Member":"Staff"})]}),e.jsx("span",{className:"mobile-drawer-ctrl-tag",children:b?"OFF":"ON"})]}),e.jsxs("button",{type:"button",className:`mobile-drawer-ctrl-card ${s==="dark"?"active-dark":""}`,onClick:r,children:[e.jsxs("div",{className:"mobile-drawer-ctrl-header",children:[s==="dark"?e.jsx(ze,{className:"w-3.5 h-3.5 text-amber-400"}):e.jsx(Me,{className:"w-3.5 h-3.5 text-amber-500"}),e.jsx("span",{children:s==="dark"?"Dark":"Light"})]}),e.jsx("span",{className:"mobile-drawer-ctrl-tag",children:"MODE"})]})]}),e.jsxs("button",{type:"button",className:"mobile-drawer-logout-btn",onClick:()=>{w(!1),i.role!=="guest"?D():(window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")))},children:[e.jsxs("div",{className:"mobile-drawer-logout-left",children:[e.jsx(Be,{className:"w-4 h-4 text-[#eb5757]"}),e.jsx("span",{children:i.role!=="guest"?"Logout":"Login"})]}),e.jsx(Ae,{className:"w-4 h-4 opacity-40"})]})]})]})})]})}const pa="bhanukadilshan2002@gmail.com";function ha({isOpen:a,onClose:n,session:t,isDark:i=!0}){const[l,s]=o.useState(""),[r,m]=o.useState(!1),[b,d]=o.useState(null);if(!a)return null;const D=async c=>{if(c.preventDefault(),!l.trim()){d({type:"error",text:"Please enter a message before sending."});return}m(!0),d(null);const u=new FormData;u.append("access_key","a550f902-9114-4a93-be4f-44fd2145d58e"),u.append("subject","Society Management System - Issue Report"),u.append("name",(t==null?void 0:t.name)||"Guest User"),u.append("email",(t==null?void 0:t.email)||"no-reply@society.com");const g=`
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
${l.trim()}
`;u.append("message",g);try{const v=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:u})).json();v.success?(d({type:"success",text:"Your message has been sent successfully!"}),s("")):d({type:"error",text:v.message||"Failed to send the email. Please try again."})}catch{d({type:"error",text:"A network error occurred. Please check your connection."})}finally{m(!1)}};return e.jsx("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",onClick:c=>{c.target===c.currentTarget&&n()},children:e.jsxs("div",{className:`w-full max-w-[620px] rounded-[10px] p-6 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-150 border ${i?"bg-[#121316] border-[#23252a] text-[#e5e5e6]":"bg-white border-gray-200 text-gray-900"}`,role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3",children:[e.jsx("span",{className:`text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono ${i?"text-[#8a8f98]":"text-gray-500"}`,children:"CONTACT FOR ISSUES"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-berkeley-mono ${i?"bg-[#18191c] border border-[#26282d] text-[#a0a5ad]":"bg-gray-100 border border-gray-200 text-gray-600"}`,children:pa}),e.jsx("button",{type:"button",onClick:n,className:`transition-colors cursor-pointer p-1 rounded ${i?"text-[#8a8f98] hover:text-white hover:bg-[#23252a]/60":"text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,title:"Close",children:e.jsx(me,{className:"w-4 h-4"})})]})]}),e.jsxs("p",{className:`text-[13.5px] leading-relaxed mb-4 ${i?"text-[#9da3ad]":"text-gray-600"}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`font-bold hover:underline ${i?"text-white":"text-gray-900"}`,children:"Bhanuka Dilshan"}),". If you encounter any bugs, issues, or have feedback, please write a message below to send an email."]}),b&&e.jsxs("div",{className:`p-3 rounded-[6px] mb-4 text-[12.5px] flex items-center gap-2 ${b.type==="success"?"bg-[#27a644]/15 border border-[#27a644]/30 text-[#4ade80]":"bg-[#eb5757]/15 border border-[#eb5757]/30 text-[#f87171]"}`,children:[b.type==="success"?e.jsx(Ue,{className:"w-4 h-4 flex-shrink-0"}):e.jsx(bt,{className:"w-4 h-4 flex-shrink-0"}),e.jsx("span",{children:b.text})]}),e.jsxs("form",{onSubmit:D,children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:`block text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono mb-2 ${i?"text-[#8a8f98]":"text-gray-600"}`,children:"SHORT MESSAGE"}),e.jsx("textarea",{rows:4,placeholder:"Write the issue shortly...",value:l,onChange:c=>s(c.target.value),disabled:r,className:`w-full rounded-[6px] p-3 text-[13.5px] focus:outline-none resize-y transition-colors border ${i?"bg-[#0d0e10] border-[#23252a] text-white placeholder:text-[#525866] focus:border-[#4b5563]":"bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"}`})]}),e.jsx("div",{className:"flex items-center justify-end",children:e.jsx("button",{type:"submit",disabled:r,className:`font-[510] text-[13px] px-4 py-2 rounded-[6px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${i?"bg-white hover:bg-[#e4e7eb] text-black":"bg-gray-900 hover:bg-black text-white"}`,children:r?"Sending...":"Send Email"})})]})]})})}function ma({session:a,isDark:n,className:t=""}){const[i,l]=o.useState(!1),s=n!==void 0?n:typeof document<"u"?document.documentElement.classList.contains("dark"):!0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`text-center text-[12px] font-berkeley-mono transition-colors ${s?"text-[#62666d]":"text-gray-500"} ${t}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`underline transition-colors ${s?"text-[#8a8f98] hover:text-white":"text-gray-600 hover:text-gray-900"}`,children:"Bhanuka Dilshan"})," • ",e.jsx("button",{type:"button",onClick:()=>l(!0),className:`transition-colors cursor-pointer inline-flex items-center ${s?"text-[#8a8f98] hover:text-[#e4f222]":"text-gray-600 hover:text-indigo-600 font-medium"}`,children:"Contact For Issues"})]}),e.jsx(ha,{isOpen:i,onClose:()=>l(!1),session:a,isDark:s})]})}const xa=o.lazy(()=>B(()=>import("./Login-C7CCZVSe.js"),__vite__mapDeps([0,1,2,3,4]))),fa=o.lazy(()=>B(()=>import("./Register-beVfPqdI.js"),__vite__mapDeps([5,1,6,7,2,3,4]))),it=o.lazy(()=>B(()=>import("./Dashboard-BnlPuPy3.js"),__vite__mapDeps([8,1,9,10,2,3,4]))),ba=o.lazy(()=>B(()=>import("./Members-JJruQZn7.js"),__vite__mapDeps([11,1,12,7,2,13,3,4]))),ua=o.lazy(()=>B(()=>import("./Events-DwWEnKgS.js"),__vite__mapDeps([14,1,6,12,15,16,10,2,3,4]))),ga=o.lazy(()=>B(()=>import("./Attendance-34jY2XoN.js"),__vite__mapDeps([17,1,18,2,19,10,3,4]))),va=o.lazy(()=>B(()=>import("./Committee-DnLrV7Pl.js"),__vite__mapDeps([20,1,12,18,2,10,3,4]))),ya=o.lazy(()=>B(()=>import("./Setup-CpCHcoH8.js"),__vite__mapDeps([21,1]))),wa=o.lazy(()=>B(()=>import("./Access-Cp1tFpHi.js"),__vite__mapDeps([22,1,23,2,3,4]))),Se=o.lazy(()=>B(()=>import("./MyInfo-DepY6xWh.js"),__vite__mapDeps([24,1,9,6,7,2,3,4]))),ja=o.lazy(()=>B(()=>import("./Messages-DY0LO4_n.js"),__vite__mapDeps([25,1,7,2,13,3,4]))),ka=o.lazy(()=>B(()=>import("./Tasks-C_-woRe5.js"),__vite__mapDeps([26,1,18,2,15,16,10,3,4]))),Na=o.lazy(()=>B(()=>import("./Landing-D8J2P8-2.js"),__vite__mapDeps([27,1,2,3,4]))),_a=o.lazy(()=>B(()=>import("./PublicEvent-Ni-iOuGh.js"),__vite__mapDeps([28,1,3,4,2]))),Sa=o.lazy(()=>B(()=>import("./Notices-D78uSpl8.js"),__vite__mapDeps([29,1,12,30,10,2,4,3]))),Ca=o.lazy(()=>B(()=>import("./PublicNotice-Cqr2vYJ6.js"),__vite__mapDeps([31,1,30,2,3,4]))),Ea=o.lazy(()=>B(()=>import("./ScanAttendance-orFK16Xm.js"),__vite__mapDeps([32,1,2,3,4]))),Aa=o.lazy(()=>B(()=>import("./Letters-BqCaiFH2.js"),__vite__mapDeps([33,1,9,10,2,3,4]))),ct=o.lazy(()=>B(()=>import("./AssistantPage-BJOurqZh.js"),__vite__mapDeps([34,1,2,3,4]))),lt=o.lazy(()=>B(()=>import("./PrivacyPolicy-CTtjIObj.js"),__vite__mapDeps([35,1,2]))),dt=o.lazy(()=>B(()=>import("./TermsOfService-rExK1hjD.js"),__vite__mapDeps([36,1,2]))),Ia=o.lazy(()=>B(()=>import("./Documents-B34lIYig.js"),__vite__mapDeps([37,1,12,23,10,2,3,4])));function te(){return e.jsx("div",{style:{display:"flex",minHeight:"50vh",alignItems:"center",justifyContent:"center",width:"100%"},children:e.jsx("div",{style:{width:"32px",height:"32px",border:"2px solid rgba(129, 140, 248, 0.2)",borderTop:"2px solid #818cf8",borderRadius:"50%",animation:"spin 0.8s linear infinite"}})})}const kt=[{title:"Workspace",items:[{id:"dashboard",label:"Dashboard",icon:gt},{id:"notices",label:"Notices",icon:Ce},{id:"my_info",label:"My Credentials",icon:We},{id:"messages",label:"Messages",icon:Ie}]},{title:"Operations",items:[{id:"events",label:"Events",icon:pe},{id:"attendance",label:"Attendance",icon:vt},{id:"committee",label:"Committee (OC)",icon:Ee},{id:"letters",label:"Letter Requests",icon:qe},{id:"documents",label:"Documents",icon:ft}]},{title:"Directory & Intel",items:[{id:"members",label:"Members",icon:xt},{id:"assistant",label:"AI Assistant",icon:yt},{id:"access",label:"Access Control",icon:Ut}]}],Ra=kt.flatMap(a=>a.items),pt=a=>a==="admin"||a==="editor",$a=(a,n,t)=>{if(!t)return[];const i=(a||"").trim().toUpperCase(),l=(n||"").trim().toLowerCase();if(Array.isArray(t))return t.some(r=>{const m=(r||"").trim();return i&&m.toUpperCase()===i||l&&m.toLowerCase()===l})?["Events","Budgets","Permissions","Guidance"]:[];if(typeof t=="object")for(const[s,r]of Object.entries(t)){const m=(s||"").trim();if(i&&m.toUpperCase()===i||l&&m.toLowerCase()===l)return Array.isArray(r)?r:[]}return[]},He="adss-profile-cache",Da=()=>{try{const a=localStorage.getItem(He);return a?JSON.parse(a):null}catch{return null}},ge=a=>{try{localStorage.setItem(He,JSON.stringify(a))}catch{}},ht=()=>{try{localStorage.removeItem(He)}catch{}},La=()=>{var a;try{const n=localStorage.getItem("adss-auth");return n&&((a=JSON.parse(n))==null?void 0:a.user)}catch{return!1}};function Pa(){const a=Da(),n=La(),t=!!(a&&n&&a.userId&&a.userId===n.id&&(a.role!=="member"||a.stId)),[i,l]=o.useState(()=>localStorage.getItem("theme")||"dark"),[s,r]=o.useState(()=>t&&a.role==="member"?"my_info":"dashboard"),[m,b]=o.useState(null),[d,D]=o.useState(()=>window.innerWidth>768),[c,u]=o.useState(()=>t?a:{role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),[g,w]=o.useState(!t),[v,p]=o.useState(!0),[A,_]=o.useState(!0),[I,R]=o.useState([]),[y,k]=o.useState(!1),[P,V]=o.useState(0),[K,N]=o.useState(!1),[x,W]=o.useState(window.location.pathname),[C,Q]=o.useState(window.location.hash);o.useEffect(()=>{const h=()=>{W(window.location.pathname),Q(window.location.hash)};return window.addEventListener("popstate",h),window.addEventListener("hashchange",h),()=>{window.removeEventListener("popstate",h),window.removeEventListener("hashchange",h)}},[]);const oe=x.startsWith("/event")||C.startsWith("#/event")||C.startsWith("#event"),ie=x.startsWith("/notice")||C.startsWith("#/notice")||C.startsWith("#notice"),ce=x.startsWith("/scan-attendance")||C.startsWith("#/scan-attendance")||C.startsWith("#scan-attendance"),f=x.startsWith("/assistant")||C.startsWith("#/assistant")||C.startsWith("#assistant"),T=x.startsWith("/privacy")||C.startsWith("#/privacy")||C.startsWith("#privacy"),H=x.startsWith("/terms")||C.startsWith("#/terms")||C.startsWith("#terms"),F=x==="/login"||C==="#/login"||C==="#login",Z=x==="/register"||C==="#/register"||C==="#register";o.useEffect(()=>{document.documentElement.classList.toggle("dark",i==="dark"),document.documentElement.setAttribute("data-theme",i),document.documentElement.style.background=i==="dark"?"#08090a":"#ffffff",localStorage.setItem("theme",i)},[i]),o.useEffect(()=>{E.from("members").select("count",{count:"exact",head:!0}).then(({error:S})=>b(!S));const h=()=>{E.from("system_settings").select("key, value").in("key",["registration_enabled","ai_feature_enabled","document_access_members"]).then(({data:S})=>{if(S){const $=S.find(U=>U.key==="registration_enabled"),z=S.find(U=>U.key==="ai_feature_enabled"),M=S.find(U=>U.key==="document_access_members");if($&&p($.value==="true"),z&&_(z.value==="true"),M)try{const U=JSON.parse(M.value);R(U||{})}catch{R({})}}})};h();const L=E.channel("app-system-settings-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},S=>{const $=S.new;if(!$||!$.key){h();return}if($.key==="registration_enabled"&&p($.value==="true"),$.key==="ai_feature_enabled"&&_($.value==="true"),$.key==="document_access_members")try{const z=JSON.parse($.value);R(z||{})}catch{R({})}}).subscribe();return()=>{E.removeChannel(L)}},[]),o.useEffect(()=>{if(!c.stId){V(0);return}const h=async()=>{const{data:S}=await E.from("messages").select("id",{count:"exact"}).eq("receiver_st_id",c.stId).eq("status","pending");V((S==null?void 0:S.length)??0)};h();const L=E.channel(`nav-pending-${c.stId}`).on("postgres_changes",{event:"*",schema:"public",table:"messages"},()=>h()).subscribe();return()=>E.removeChannel(L)},[c.stId]),o.useEffect(()=>{let h=!0;(()=>{try{const z=new URLSearchParams(window.location.search),M=window.location.hash.startsWith("#")?window.location.hash.slice(1):"",U=new URLSearchParams(M),ae=z.get("error_description")||U.get("error_description"),O=z.get("error")||U.get("error");if(ae||O){const X=ae?decodeURIComponent(ae.replace(/\+/g," ")):O,fe=/database error|not registered|student id|registration/i.test(X),be={message:fe?"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.":X,showRegister:fe};sessionStorage.setItem("adss-login-error",JSON.stringify(be)),sessionStorage.removeItem("adss-google-signin-attempt"),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:be}))}}catch{}})();const S=async z=>{var fe,be,Ke;const M=z==null?void 0:z.user;if(!M){h&&(u({role:"guest",stId:"",name:"",email:"",userId:""}),k(!1),r("dashboard"),w(!1));return}let U=!1;try{U=!!sessionStorage.getItem("adss-google-signin-attempt"),U&&sessionStorage.removeItem("adss-google-signin-attempt")}catch{}const ae=U||((fe=M.app_metadata)==null?void 0:fe.provider)==="google"||Array.isArray((be=M.app_metadata)==null?void 0:be.providers)&&M.app_metadata.providers.includes("google")&&((Ke=M.app_metadata)==null?void 0:Ke.provider)!=="email";let O=null;try{const j=sessionStorage.getItem("adss-google-pending-reg");j&&(O=JSON.parse(j),sessionStorage.removeItem("adss-google-pending-reg"))}catch{}if(O&&O.full_name){const j=O.member_type==="executive";window.__adssGoogleReg=E.rpc("complete_google_registration",{p_full_name:O.full_name,p_preferred_name:O.preferred_name||"",p_st_id:O.st_id||"",p_level:parseInt(O.level,10)||1,p_mobile:O.phone||"",p_membership_status:j?"executive":"member",p_member_function:j?O.executive_function||"":O.member_function||"",p_st_position:j?O.executive_manager||"":"Member",p_is_appeal:O.wants_appeal==="yes"}).then(se=>{if(se.error){console.error("Google registration failed:",se.error);try{localStorage.setItem("adss-google-reg-error",se.error.message)}catch{}alert("Registration could not be saved: "+se.error.message)}return se})}window.__adssGoogleReg&&(await window.__adssGoogleReg,O=O||{full_name:"done"});const{data:X}=await E.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",M.id).maybeSingle();if(h){let j=X;if(O&&O.full_name){const{data:q}=await E.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",M.id).maybeSingle();q&&(j=q)}const se=((j==null?void 0:j.st_id)||"").trim();let le=se;const De=((j==null?void 0:j.email)||M.email||"").trim(),ue=(j==null?void 0:j.role)||"member";let re=null,Le=null;if(De)try{const{data:q,error:Ne}=await E.from("members").select("st_id, email").ilike("email",De).maybeSingle();re=q||null,Le=Ne||null}catch(q){Le=q}!le&&(re!=null&&re.st_id)&&(le=re.st_id.trim(),E.rpc("sync_own_profile_st_id").then(()=>{},()=>{}));const St=ue==="member"&&!Le&&(!(re!=null&&re.st_id)||!le||se&&se.toLowerCase()!==re.st_id.trim().toLowerCase());if(ue==="member"&&(ae&&(St||!le)||!le&&((j==null?void 0:j.status)==="pending"||!j))){const q={message:"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.",showRegister:!0};try{sessionStorage.setItem("adss-login-error",JSON.stringify(q))}catch{}try{await E.rpc("cleanup_unregistered_google_user")}catch{}ht();try{await E.auth.signOut()}catch{}h&&(u({role:"guest",stId:"",name:"",email:"",userId:""}),k(!1),w(!1),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:q})));return}const Pe=(j==null?void 0:j.status)||(O?"pending":"approved"),Xe={role:ue,stId:le,name:(j==null?void 0:j.preferred_name)||(j==null?void 0:j.full_name)||M.email||"",fullName:(j==null?void 0:j.full_name)||"",preferredName:(j==null?void 0:j.preferred_name)||"",email:De,userId:M.id,status:Pe};u(Xe),ge(Xe),k(!1),r(q=>Pe==="pending"||Pe==="pending_editor_review"?ue==="member"?"my_info":"dashboard":ue==="member"&&(q==="dashboard"||q==="members"||q==="access"||q==="letters"||q==="about")?"my_info":q==="about"?"dashboard":q),w(!1);const Qe=window.location.pathname,ke=window.location.hash;(Qe==="/login"||ke==="#/login"||ke==="#login"||Qe==="/register"||ke==="#/register"||ke==="#register")&&(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")))}};E.auth.getSession().then(({data:z})=>S(z.session));const{data:$}=E.auth.onAuthStateChange((z,M)=>{w(!0),S(M)});return()=>{h=!1,$.subscription.unsubscribe()}},[]),o.useEffect(()=>{if(!c.userId||c.status!=="pending"&&c.status!=="pending_editor_review")return;const h=E.channel(`profile-status-${c.userId}`).on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${c.userId}`},L=>{const S=L.new;if(S&&(S.status==="approved"||S.status==="active")){const $=S.role||c.role||"member",z={...c,status:S.status,role:$,stId:S.st_id||c.stId,name:S.preferred_name||S.full_name||c.name,fullName:S.full_name||c.fullName,preferredName:S.preferred_name||c.preferredName};ge(z),u(z),r($==="admin"||$==="editor"?"dashboard":"my_info")}}).subscribe();return()=>{E.removeChannel(h)}},[c.userId,c.status]);const G=pt(c.role),Y=y&&G?"member":c.role,J=pt(Y),ee=J||A;o.useEffect(()=>{c.role==="guest"||c.status==="pending"||c.status==="pending_editor_review"||c.status==="rejected"||!J&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")&&r("my_info")},[s,J,c.role,c.status]);const he=h=>{r(!J&&(h==="dashboard"||h==="members"||h==="access"||h==="letters")?"my_info":h)},$e=!J&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")?Se:{dashboard:it,notices:Sa,members:ba,committee:va,events:ua,attendance:ga,access:wa,setup:ya,my_info:Se,profile:Se,messages:ja,tasks:ka,letters:Aa,assistant:ct,privacy:lt,terms:dt,documents:Ia}[s]||(J?it:Se),we=async()=>{var h;N(!0);try{const{data:L}=await E.auth.getSession(),S=(h=L==null?void 0:L.session)==null?void 0:h.user;if(S){const{data:$}=await E.from("profiles").select("id, status, role, st_id, full_name, preferred_name, email").eq("id",S.id).maybeSingle();if($){let z=($.st_id||c.stId||"").trim();const M=($.email||S.email||c.email||"").trim();if(!z&&M)try{const{data:X}=await E.from("members").select("st_id").ilike("email",M).maybeSingle();X!=null&&X.st_id&&(z=X.st_id.trim())}catch{}const U=$.role||"member",ae=$.status||"approved",O={...c,status:ae,role:U,stId:z,name:$.preferred_name||$.full_name||c.name,fullName:$.full_name||c.fullName||"",preferredName:$.preferred_name||c.preferredName||"",email:M,userId:S.id};ge(O),u(O),k(!1),ae!=="pending"&&ae!=="pending_editor_review"&&r(U==="admin"||U==="editor"?"dashboard":"my_info")}}}catch(L){console.error("Error refreshing status:",L)}finally{N(!1)}},Ye=h=>Y==="guest"?h.id==="privacy"||h.id==="terms"||h.id==="assistant"&&ee:h.id==="access"?Y==="admin":h.id==="letters"?J:h.id==="my_info"?!!c.stId:h.id==="members"?J:h.id==="assistant"?ee:h.id==="documents"?J?!0:$a(c.stId,c.email,I).length>0:J||h.id!=="dashboard";Ra.filter(Ye);const Je=kt.map(h=>({...h,items:h.items.filter(Ye)})).filter(h=>h.items.length>0),xe=async()=>{ht(),await E.auth.signOut(),u({role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),k(!1),r("dashboard")},je=()=>l(h=>h==="dark"?"light":"dark"),Ge=()=>{k(h=>{const L=!h;return L?(s==="dashboard"||s==="members"||s==="access")&&r("my_info"):s==="my_info"&&r("dashboard"),L})};if(oe)return e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(_a,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ie)return e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(Ca,{theme:i,onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ce)return e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(Ea,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(T)return e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(lt,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(H)return e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(dt,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(f)return ee?e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(ct,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},role:Y,session:c,theme:i})}):e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"2rem",color:"var(--text)"},children:e.jsxs("div",{className:"card",style:{maxWidth:"440px",width:"100%",textAlign:"center",padding:"2.5rem 2rem",boxShadow:"var(--shadow-xl)"},children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"48px",color:"var(--amber)",marginBottom:"1rem"},children:"lock"}),e.jsx("h2",{style:{margin:"0 0 8px 0",fontSize:"20px"},children:"AI Assistant Disabled"}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"14px",margin:0,lineHeight:1.5},children:"The AI Assistant feature is currently disabled for members by an administrator."}),e.jsx("button",{className:"btn btn-primary",style:{marginTop:"1.5rem",width:"100%"},onClick:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},children:"Back to Home"})]})});if(F)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(xa,{theme:i,onNavigate:h=>{window.history.pushState({},"",h==="register"?"/register":"/"),window.dispatchEvent(new Event("popstate"))},onLoginSuccess:h=>{u(h),ge(h),k(!1);const L=h.role==="admin"||h.role==="editor";r(L?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(Z)return c.userId&&c.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx(fa,{theme:i,regEnabled:v,onNavigate:h=>{window.history.pushState({},"",h==="login"?"/login":"/"),window.dispatchEvent(new Event("popstate"))},onRegisterSuccess:(h,L)=>{u(h),ge(h),k(!1);const S=h.role==="admin"||h.role==="editor";r(S?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(c.userId&&(c.status==="pending"||c.status==="pending_editor_review")){const h=c.status==="pending_editor_review";return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--amber)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:h?"rate_review":"hourglass_top"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:h?"Registration Under Editorial Review":"Registration Pending"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:h?"Your application and placement skills assessment have been submitted.":"Your account is currently under review by an administrator or editor."})]}),e.jsxs("div",{style:{textAlign:"left",marginBottom:"1.75rem",padding:"1rem 1.25rem",borderRadius:"12px",background:"rgba(0, 122, 255, 0.06)",border:"1px solid rgba(0, 122, 255, 0.18)",display:"flex",flexDirection:"column",gap:"10px",boxSizing:"border-box",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Name"}),e.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"var(--text)",wordBreak:"break-word"},children:c.name||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Student ID"}),e.jsx("span",{style:{fontSize:"13.5px",fontWeight:600,fontFamily:"var(--mono, monospace)",color:"var(--text)",wordBreak:"break-all"},children:c.stId||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Email"}),e.jsx("span",{style:{fontSize:"13.5px",color:"var(--text)",wordBreak:"break-all"},children:c.email||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px",paddingTop:"2px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Review Status"}),e.jsx("div",{children:e.jsx("span",{className:"badge badge-purple",style:{display:"inline-block",fontSize:"11px",fontWeight:600,letterSpacing:"0.04em",padding:"4px 10px",borderRadius:"6px"},children:h?"PENDING EDITORIAL REVIEW":(c.role||"MEMBER").toUpperCase()})})]})]}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",margin:"0 0 1.75rem 0",lineHeight:"1.6"},children:h?"Registration submitted for editorial review. Your functional team will be assigned by the executive committee based on your skills assessment.":"Once approved, you will be granted access to the society portal. Thank you for your patience!"}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",width:"100%"},children:[e.jsxs("button",{className:"btn btn-primary",type:"button",disabled:K,style:{minWidth:"140px",flex:"1 1 140px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:we,children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"18px",animation:K?"spin 0.8s linear infinite":"none"},children:"refresh"}),K?"Checking...":"Refresh Status"]}),e.jsx("button",{className:"btn btn-ghost",type:"button",style:{minWidth:"100px",flex:"0 1 100px"},onClick:xe,children:"Logout"})]})]})})}return c.userId&&c.status==="rejected"?e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--red)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:"cancel"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:"Registration Rejected"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:"Your registration request has been rejected by the administrator or editor"})]}),e.jsx("div",{style:{textAlign:"center",marginBottom:"1.75rem",padding:"1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.2)"},children:e.jsx("p",{style:{margin:0,fontSize:"14px",fontWeight:"600",color:"var(--red)"},children:"Your registration has been rejected."})}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",marginBottom:"1.75rem",lineHeight:"1.6"},children:"Please contact the society administrators if you believe this was in error or if you need to submit correct information."}),e.jsx("div",{style:{display:"flex",gap:"10px",justifyContent:"center"},children:e.jsx("button",{className:"btn btn-ghost",type:"button",onClick:xe,children:"Logout"})})]})}):g&&!c.userId?e.jsxs("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",flexDirection:"column",position:"relative"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",borderRadius:"50%",animation:"spin 0.6s linear infinite",margin:"0 auto 12px"}}),e.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}),e.jsx("div",{style:{position:"fixed",bottom:"24px",left:0,right:0},children:e.jsx(ma,{session:c})})]}):c.role==="guest"?e.jsxs(o.Suspense,{fallback:e.jsx(te,{}),children:[e.jsx(Na,{theme:i,onThemeToggle:je,regEnabled:v,aiEnabled:ee,onLoginClick:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},onRegisterClick:()=>{window.history.pushState({},"","/register"),window.dispatchEvent(new Event("popstate"))}}),ee&&e.jsx(ot,{role:"guest",session:c,theme:i,onNavigate:h=>{h==="assistant"?(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate"))):r(h)},currentPage:"landing"})]}):e.jsxs("div",{className:"app-shell",children:[e.jsx(da,{page:s,setPage:he,visibleSections:Je,session:c,pendingMsgCount:P,theme:i,toggleTheme:je,isRealStaff:G,viewAsMember:y,handleToggleViewAsMember:Ge,handleLogout:xe,connected:m,canAccessAi:ee}),e.jsxs("aside",{className:`sidebar ${d?"open":"collapsed"}`,children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsxs("div",{className:"flex items-center gap-2.5 min-w-0 flex-1",children:[e.jsx("img",{src:`/${i==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"logo-img",alt:"ADSS Logo"}),d&&e.jsx("div",{className:"logo-text min-w-0",children:e.jsx("span",{className:"logo-title",children:"ADSS RUHUNA"})})]}),e.jsx("button",{className:"sidebar-toggle",onClick:()=>D(!d),"aria-label":"Toggle navigation menu",children:d?e.jsx(Ft,{className:"w-4 h-4 text-[#8a8f98] hover:text-white transition-colors"}):e.jsx(Ae,{className:"w-4 h-4 text-[#8a8f98] hover:text-white transition-colors"})})]}),e.jsxs("div",{className:"connection-badge",children:[e.jsx("span",{className:`dot ${m===null?"pending":m?"ok":"err"}`}),d&&e.jsx("span",{className:"text-[10px] font-berkeley-mono uppercase tracking-wider text-[#8a8f98]",children:m===null?"SYNCHRONIZING...":m?"DB SYNCHRONIZED":"OFFLINE"})]}),e.jsx("nav",{className:"sidebar-nav",children:Je.map(h=>e.jsxs("div",{className:"sidebar-group",children:[d&&e.jsx("div",{className:"sidebar-group-title",children:h.title}),e.jsx("div",{className:"sidebar-group-items",children:h.items.map(L=>{const S=L.icon,$=s===L.id;return e.jsxs("button",{className:`nav-item ${$?"active":""}`,onClick:()=>{r(L.id),window.innerWidth<=768&&D(!1)},title:d?void 0:L.label,children:[e.jsx("span",{className:"nav-icon",children:e.jsx(S,{className:"w-4 h-4"})}),d&&e.jsx("span",{className:"nav-label",children:L.label}),L.id==="messages"&&P>0&&e.jsx("span",{className:"nav-badge-pill",children:P>99?"99+":P})]},L.id)})})]},h.title))}),d?e.jsxs("div",{className:"sidebar-footer",children:[e.jsxs("div",{className:`sidebar-grid-row ${G?"two-cols":"one-col"}`,children:[G&&e.jsxs("div",{className:`sidebar-compact-card ${y?"":"active-staff"}`,onClick:Ge,title:y?"Switch to Staff View":"Switch to Member View",children:[e.jsxs("div",{className:"sidebar-compact-header",children:[e.jsx(Ve,{className:"w-3.5 h-3.5 icon text-[#6366f1]"}),e.jsx("span",{className:"sidebar-compact-title",children:y?"Member":"Staff"})]}),e.jsx("div",{className:"sidebar-compact-badge",children:y?"OFF":"ON"})]}),e.jsxs("div",{className:`sidebar-compact-card ${i==="dark"?"active-dark":""}`,onClick:je,title:`Switch to ${i==="dark"?"light":"dark"} mode`,children:[e.jsxs("div",{className:"sidebar-compact-header",children:[i==="dark"?e.jsx(ze,{className:"w-3.5 h-3.5 icon text-amber-400"}):e.jsx(Me,{className:"w-3.5 h-3.5 icon text-amber-500"}),e.jsx("span",{className:"sidebar-compact-title",children:i==="dark"?"Dark":"Light"})]}),e.jsx("div",{className:`sidebar-toggle-switch mini ${i==="dark"?"active":""}`,children:e.jsx("div",{className:"sidebar-toggle-thumb"})})]})]}),e.jsx("div",{className:"sidebar-divider"}),e.jsxs("div",{className:"sidebar-pref-card logout-card",onClick:c.role!=="guest"?xe:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.innerWidth<=768&&D(!1)},children:[e.jsxs("div",{className:"sidebar-pref-left",children:[e.jsx(Be,{className:"w-3.5 h-3.5 text-[#eb5757]"}),e.jsx("span",{className:"sidebar-logout-title",children:c.role!=="guest"?"Logout":"Login"})]}),e.jsx(Ae,{className:"w-3.5 h-3.5 text-[#62666d]"})]})]}):e.jsxs("div",{className:"p-2 border-t border-[#23252a] flex flex-col items-center gap-2",children:[e.jsx("button",{onClick:je,className:"w-9 h-9 rounded-[6px] flex items-center justify-center text-[#8a8f98] hover:text-white hover:bg-[#161718] transition-colors",title:`Switch to ${i==="dark"?"light":"dark"} mode`,children:i==="dark"?e.jsx(ze,{className:"w-4 h-4 text-amber-400"}):e.jsx(Me,{className:"w-4 h-4 text-amber-500"})}),e.jsx("button",{onClick:c.role!=="guest"?xe:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},className:"w-9 h-9 rounded-[6px] flex items-center justify-center text-[#eb5757] hover:bg-[#eb5757]/10 transition-colors",title:c.role!=="guest"?"Logout":"Login",children:e.jsx(Be,{className:"w-4 h-4"})})]})]}),e.jsx("main",{className:"main-content",children:e.jsx("div",{className:"page-wrapper",children:e.jsx(la,{onNavigate:he,children:e.jsx(o.Suspense,{fallback:e.jsx(te,{}),children:e.jsx($e,{onNavigate:he,isAdmin:J,role:Y,session:c,theme:i,docAccessMembers:I,setDocAccessMembers:R})})},s)})}),ee&&s!=="assistant"&&e.jsx(ot,{role:Y,session:c,onNavigate:he,currentPage:s,theme:i})]})}function Oa({phone:a}){const[n,t]=o.useState(!1);if(!a)return e.jsx("span",{className:"text-muted",children:"Not provided"});const i=s=>{let r=s.replace(/\D/g,"");return r.startsWith("0")&&r.length===10&&(r="94"+r.substring(1)),`https://wa.me/${r}`},l=s=>`tel:${s.replace(/[^\d+]/g,"")}`;return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"contact-number-link",onClick:()=>t(!0),children:a}),n&&e.jsx("div",{className:"contact-choice-overlay",onClick:s=>s.target===s.currentTarget&&t(!1),children:e.jsxs("div",{className:"contact-choice-card",children:[e.jsxs("div",{className:"contact-choice-header",children:[e.jsx("h3",{className:"contact-choice-title",children:"Contact Options"}),e.jsx("button",{className:"contact-choice-close",onClick:()=>t(!1),children:"×"})]}),e.jsxs("div",{className:"contact-choice-body",children:[e.jsxs("a",{href:l(a),className:"contact-choice-btn call",onClick:()=>t(!1),children:[e.jsx("span",{children:"📞"}),e.jsx("span",{children:"Call Phone"})]}),e.jsxs("a",{href:i(a),target:"_blank",rel:"noopener noreferrer",className:"contact-choice-btn whatsapp",onClick:()=>t(!1),children:[e.jsx("span",{children:"💬"}),e.jsx("span",{children:"WhatsApp Message"})]})]})]})})]})}function Ta({stId:a,onClose:n}){var P,V,K,N,x,W,C,Q,oe,ie,ce;const[t,i]=o.useState(null),[l,s]=o.useState(!0),[r,m]=o.useState("overview"),[b,d]=o.useState(null),[D,c]=o.useState(!1),u=(f,T)=>{f&&navigator.clipboard.writeText(f).then(()=>{d(T),setTimeout(()=>d(null),1800)})},g=()=>{var F,Z,G;if(!t)return;const f=((F=t.letters)==null?void 0:F.filter(Y=>Y.status==="done"||Y.status==="completed").length)||0,T=((Z=t.letters)==null?void 0:Z.length)||0,H=`STUDENT DOSSIER: ${t.preferred_name||t.name}
ID: ${t.st_id}
Full Name: ${t.name||"—"}
Calling Name: ${t.preferred_name||"—"}
Academic Level: Year ${t.level||"—"}
Society Position: ${t.st_position||"General Member"}
Function: ${t.member_function||"Unassigned"}
Email: ${t.email||"—"}
Phone: ${t.mobile_number||"—"}
Attendance Rate: ${p}% (${v}/${w} events)
OC Positions: ${((G=t.oc)==null?void 0:G.length)||0}
Letter Requests: ${T} (${f} Issued)
LinkedIn: ${t.linkedin_url||"None"}`;navigator.clipboard.writeText(H).then(()=>{c(!0),setTimeout(()=>c(!1),2e3)})};if(o.useEffect(()=>{if(!a)return;let f=!0;const T=F=>{F.key==="Escape"&&(n==null||n())};return window.addEventListener("keydown",T),(async()=>{s(!0);try{const F=typeof a=="string"?a.trim():String(a),{data:Z,error:G}=await E.from("members").select("*").eq("st_id",F).maybeSingle();if(G)throw G;if(!Z){alert(`Student profile not found for ID: ${F}`),n==null||n();return}const Y=Z.st_id||F,{data:J,error:ee}=await E.from("oc").select("oc_position, apply_status, events(name, date), functions(function_name)").eq("st_id",Y);if(ee)throw ee;const{data:he,error:Re}=await E.from("attendance").select("attend, events(name, date)").eq("st_id",Y);if(Re)throw Re;const{data:$e,error:we}=await E.from("letter_requests").select("id, st_id, name_on_letter, selected_events, additional_details, status, created_at").eq("st_id",Y).order("created_at",{ascending:!1});we&&console.warn("Could not fetch letter requests:",we),f&&i({...Z,oc:J||[],attendance:he||[],letters:$e||[]})}catch(F){f&&(alert("Error loading profile: "+F.message),n==null||n())}finally{f&&s(!1)}})(),()=>{f=!1,window.removeEventListener("keydown",T)}},[a,n]),!a)return null;const w=((P=t==null?void 0:t.attendance)==null?void 0:P.length)||0,v=((V=t==null?void 0:t.attendance)==null?void 0:V.filter(f=>f.attend==="YES").length)||0,p=w>0?Math.round(v/w*100):0,A=((K=t==null?void 0:t.oc)==null?void 0:K.filter(f=>f.apply_status==="Accept").length)||0,_=((N=t==null?void 0:t.letters)==null?void 0:N.filter(f=>f.status==="done"||f.status==="completed").length)||0,I=((t==null?void 0:t.mobile_number)||"").replace(/\D/g,""),R=I?`https://wa.me/${I.startsWith("0")?"94"+I.substring(1):I}`:null,y=t!=null&&t.linkedin_url?t.linkedin_url.trim().toLowerCase().startsWith("http")?t.linkedin_url.trim():`https://${t.linkedin_url.trim()}`:null,k=f=>{if(!f)return"S";const T=f.trim().split(/\s+/);return T.length===1?T[0].substring(0,2).toUpperCase():(T[0][0]+T[T.length-1][0]).toUpperCase()};return e.jsx("div",{className:"fixed inset-0 z-[120] bg-black/40 dark:bg-[#08090a]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150",onClick:f=>f.target===f.currentTarget&&(n==null?void 0:n()),role:"dialog","aria-modal":"true",children:e.jsxs("div",{className:"bg-[#ffffff] dark:bg-[#0f1011] border border-[#e4e4e7] dark:border-[#23252a] rounded-[12px] shadow-[0_24px_48px_rgba(0,0,0,0.25),inset_0_0_0_1px_#e4e4e7] dark:shadow-[0_24px_48px_rgba(0,0,0,0.8),inset_0_0_0_1px_#23252a] w-full max-w-[680px] max-h-[92vh] flex flex-col overflow-hidden text-[#3f3f46] dark:text-[#d0d6e0] my-auto",children:[e.jsxs("div",{className:"px-5 py-3.5 border-b border-[#e4e4e7] dark:border-[#23252a] bg-[#f7f8f8]/50 dark:bg-[#08090a]/50 flex items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] tracking-wider text-[#62666d] dark:text-[#8a8f98] uppercase bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] px-2 py-0.5 rounded-[4px] font-[510]",children:"STUDENT DOSSIER"}),t&&e.jsx("span",{className:"font-berkeley-mono text-[11px] text-[#8a8f98] dark:text-[#62666d] truncate",children:t.st_id})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[t&&e.jsx("button",{type:"button",onClick:g,className:"h-7 px-2.5 rounded-[6px] bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] text-[#62666d] dark:text-[#8a8f98] hover:text-[#0a0a0b] dark:hover:text-[#ffffff] hover:border-[#d4d4d8] dark:hover:border-[#383b3f] transition-colors font-berkeley-mono text-[11px] flex items-center gap-1.5",title:"Copy dossier summary to clipboard",children:D?e.jsxs(e.Fragment,{children:[e.jsx(ne,{className:"w-3 h-3 text-[#27a644]"}),e.jsx("span",{className:"text-[#27a644]",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Vt,{className:"w-3 h-3"}),e.jsx("span",{children:"Share"})]})}),e.jsx("button",{type:"button",onClick:n,className:"w-7 h-7 rounded-[6px] bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] text-[#62666d] dark:text-[#8a8f98] hover:text-[#0a0a0b] dark:hover:text-[#ffffff] hover:border-[#d4d4d8] dark:hover:border-[#383b3f] transition-colors flex items-center justify-center text-[13px]",title:"Close (ESC)",children:e.jsx(me,{className:"w-4 h-4"})})]})]}),e.jsx("div",{className:"overflow-y-auto p-5 space-y-5 flex-1 custom-scrollbar",children:l||!t?e.jsxs("div",{className:"py-16 text-center flex flex-col items-center justify-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 border-2 border-[#e4f222] border-t-transparent rounded-full animate-spin"}),e.jsx("p",{className:"font-berkeley-mono text-[12px] text-[#62666d] dark:text-[#8a8f98]",children:"Retrieving student dossier telemetry..."})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"dossier-hero flex flex-col sm:!flex-row gap-4 sm:gap-5 items-center sm:!items-center text-center sm:!text-left bg-[#f4f5f6]/40 dark:bg-[#161718]/40 border border-[#e4e4e7] dark:border-[#23252a] rounded-[10px] p-4 sm:p-5",children:[e.jsx("div",{className:"relative flex-shrink-0",children:t.profile_image_url?e.jsx("img",{src:t.profile_image_url,alt:t.preferred_name||t.name,className:"dossier-avatar w-20 h-20 sm:!w-28 sm:!h-28 rounded-[10px] sm:rounded-[12px] object-cover border border-[#e4e4e7] dark:border-[#23252a] shadow-sm bg-[#f4f5f6] dark:bg-[#161718]",onError:f=>{f.target.onerror=null,f.target.src="https://api.dicebear.com/7.x/initials/svg?seed="+encodeURIComponent(t.preferred_name||t.name)}}):e.jsx("div",{className:"dossier-avatar w-20 h-20 sm:!w-28 sm:!h-28 rounded-[10px] sm:rounded-[12px] bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] flex items-center justify-center font-berkeley-mono text-[24px] sm:text-[32px] font-[510] text-[#3f3f46] dark:text-[#d0d6e0]",children:k(t.preferred_name||t.name)})}),e.jsxs("div",{className:"dossier-hero-info flex-1 min-w-0 w-full space-y-1.5 sm:space-y-2",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dossier-hero-row flex items-baseline justify-center sm:!justify-start gap-2 flex-wrap",children:[e.jsx("h1",{className:"text-[20px] sm:text-[23px] font-[510] text-[#0a0a0b] dark:text-[#ffffff] tracking-[-0.022em] leading-tight",children:t.preferred_name||t.name}),t.preferred_name&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-[#62666d] dark:text-[#8a8f98] bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] px-1.5 py-0.5 rounded-[3px]",children:"Calling Name"})]}),t.preferred_name&&t.name&&e.jsxs("div",{className:"text-[12.5px] sm:text-[13px] text-[#62666d] dark:text-[#8a8f98] mt-1 font-[400] truncate",children:["Full Name: ",e.jsx("span",{className:"text-[#3f3f46] dark:text-[#d0d6e0] font-[510]",children:t.name})]})]}),e.jsxs("div",{className:"dossier-hero-row flex items-center justify-center sm:!justify-start gap-1.5 flex-wrap pt-0.5",children:[e.jsxs("button",{type:"button",onClick:()=>u(t.st_id,"st_id"),className:"font-berkeley-mono text-[11px] text-[#3f3f46] dark:text-[#d0d6e0] bg-[#f4f5f6] dark:bg-[#161718] hover:bg-[#e4e4e7] dark:hover:bg-[#23252a] border border-[#e4e4e7] dark:border-[#23252a] px-2 py-0.5 rounded-[4px] inline-flex items-center gap-1.5 transition-colors group/copy",title:"Click to copy Student ID",children:[e.jsx("span",{children:t.st_id}),b==="st_id"?e.jsx(ne,{className:"w-3 h-3 text-[#27a644]"}):e.jsx(ve,{className:"w-3 h-3 text-[#8a8f98] dark:text-[#62666d] group-hover/copy:text-[#0a0a0b] dark:group-hover/copy:text-white transition-colors"})]}),t.level?e.jsx("span",{className:`font-berkeley-mono text-[10.5px] px-2 py-0.5 rounded-[4px] border uppercase ${t.level>4?"bg-[#f4f5f6] dark:bg-[#161718] text-[#62666d] dark:text-[#8a8f98] border-[#e4e4e7] dark:border-[#23252a]":"bg-[#6366f1]/10 text-[#4f46e5] dark:text-[#818cf8] border-[#6366f1]/30"}`,children:t.level>4?"ALUMNI":`YEAR ${t.level}`}):null,t.st_position&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#e4f222]/10 text-[#5f6b00] dark:text-[#e4f222] border border-[#e4f222]/30",children:t.st_position}),t.member_function&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#f4f5f6] dark:bg-[#161718] text-[#3f3f46] dark:text-[#d0d6e0] border border-[#e4e4e7] dark:border-[#23252a]",children:t.member_function})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 font-berkeley-mono text-[11px]",children:[e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-2.5 space-y-1",children:[e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d] text-[10px] uppercase block",children:"Attendance Rate"}),e.jsxs("div",{className:"flex items-baseline justify-between",children:[e.jsxs("span",{className:"text-[15px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:[p,"%"]}),e.jsxs("span",{className:"text-[#62666d] dark:text-[#8a8f98] text-[10px]",children:[v,"/",w]})]}),e.jsx("div",{className:"w-full bg-[#e4e4e7] dark:bg-[#08090a] h-1 rounded-full overflow-hidden",children:e.jsx("div",{className:"bg-[#27a644] h-full rounded-full transition-all duration-300",style:{width:`${p}%`}})})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-2.5 space-y-1",children:[e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d] text-[10px] uppercase block",children:"OC Engagements"}),e.jsxs("div",{className:"flex items-baseline justify-between",children:[e.jsx("span",{className:"text-[15px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:((x=t.oc)==null?void 0:x.length)||0}),e.jsxs("span",{className:"text-[#62666d] dark:text-[#8a8f98] text-[10px]",children:[A," Accepted"]})]}),e.jsx("div",{className:"text-[10px] text-[#62666d] dark:text-[#8a8f98] truncate",children:((W=t.oc)==null?void 0:W.length)>0?"Active committee":"No assignments"})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-2.5 space-y-1",children:[e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d] text-[10px] uppercase block",children:"Letter Requests"}),e.jsxs("div",{className:"flex items-baseline justify-between",children:[e.jsx("span",{className:"text-[15px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:((C=t.letters)==null?void 0:C.length)||0}),e.jsxs("span",{className:"text-[#62666d] dark:text-[#8a8f98] text-[10px]",children:[_," Issued"]})]}),e.jsx("div",{className:"text-[10px] text-[#62666d] dark:text-[#8a8f98] truncate",children:((Q=t.letters)==null?void 0:Q.length)>0?"Dossier logged":"No requests"})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-2.5 space-y-1",children:[e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d] text-[10px] uppercase block",children:"Membership"}),e.jsx("div",{className:"flex items-baseline justify-between",children:e.jsx("span",{className:"text-[13px] font-[510] text-[#0a0a0b] dark:text-[#ffffff] uppercase truncate",children:t.role||"Member"})}),e.jsx("div",{className:"text-[10px] text-[#27a644] truncate",children:"✓ Verified Profile"})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap bg-[#f4f5f6]/40 dark:bg-[#161718]/40 border border-[#e4e4e7] dark:border-[#23252a] p-2 rounded-[8px]",children:[t.email?e.jsxs("div",{className:"flex items-center gap-1 bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[6px] px-2.5 py-1",children:[e.jsx(Ie,{className:"w-3.5 h-3.5 text-[#62666d] dark:text-[#8a8f98]"}),e.jsx("a",{href:`mailto:${t.email}`,className:"text-[11.5px] text-[#3f3f46] dark:text-[#d0d6e0] hover:text-[#0a0a0b] dark:hover:text-[#ffffff] transition-colors truncate max-w-[170px]",title:`Send email to ${t.email}`,children:t.email}),e.jsx("button",{type:"button",onClick:()=>u(t.email,"email"),className:"p-1 text-[#8a8f98] dark:text-[#62666d] hover:text-[#0a0a0b] dark:hover:text-[#ffffff] rounded transition-colors ml-1",title:"Copy Email",children:b==="email"?e.jsx(ne,{className:"w-3 h-3 text-[#27a644]"}):e.jsx(ve,{className:"w-3 h-3"})})]}):e.jsx("span",{className:"text-[11px] font-berkeley-mono text-[#8a8f98] dark:text-[#62666d] px-2",children:"No email provided"}),t.mobile_number?e.jsxs("div",{className:"flex items-center gap-1 bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[6px] px-2.5 py-1 font-berkeley-mono text-[11px]",children:[e.jsx(qt,{className:"w-3.5 h-3.5 text-[#62666d] dark:text-[#8a8f98]"}),e.jsx(Oa,{phone:t.mobile_number}),R&&e.jsxs("a",{href:R,target:"_blank",rel:"noreferrer",className:"ml-1 text-[10px] text-[#27a644] hover:underline flex items-center gap-0.5",title:"Chat on WhatsApp",children:[e.jsx(Ht,{className:"w-3 h-3"}),e.jsx("span",{children:"WA"})]})]}):e.jsx("span",{className:"text-[11px] font-berkeley-mono text-[#8a8f98] dark:text-[#62666d] px-2",children:"No phone provided"}),y&&e.jsxs("a",{href:y,target:"_blank",rel:"noreferrer",className:"flex items-center gap-1.5 bg-[#f4f5f6] dark:bg-[#161718] hover:bg-[#e4e4e7] dark:hover:bg-[#23252a] border border-[#e4e4e7] dark:border-[#23252a] text-[#4f46e5] dark:text-[#818cf8] px-2.5 py-1 rounded-[6px] font-berkeley-mono text-[11px] transition-colors ml-auto",title:"Open LinkedIn in new tab",children:[e.jsx("span",{children:"LinkedIn Profile"}),e.jsx(wt,{className:"w-3 h-3"})]})]}),e.jsxs("div",{className:"border-b border-[#e4e4e7] dark:border-[#23252a] flex items-center gap-1 font-berkeley-mono text-[11.5px] overflow-x-auto",children:[e.jsxs("button",{type:"button",onClick:()=>m("overview"),className:`pb-2 px-3 transition-colors border-b-2 font-[510] flex items-center gap-1.5 whitespace-nowrap ${r==="overview"?"border-[#e4f222] text-[#0a0a0b] dark:text-[#ffffff]":"border-transparent text-[#62666d] dark:text-[#8a8f98] hover:text-[#3f3f46] dark:hover:text-[#d0d6e0]"}`,children:[e.jsx(qe,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Dossier Overview"})]}),e.jsxs("button",{type:"button",onClick:()=>m("attendance"),className:`pb-2 px-3 transition-colors border-b-2 font-[510] flex items-center gap-1.5 whitespace-nowrap ${r==="attendance"?"border-[#e4f222] text-[#0a0a0b] dark:text-[#ffffff]":"border-transparent text-[#62666d] dark:text-[#8a8f98] hover:text-[#3f3f46] dark:hover:text-[#d0d6e0]"}`,children:[e.jsx(pe,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Attendance Record"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] text-[#62666d] dark:text-[#8a8f98]",children:((oe=t.attendance)==null?void 0:oe.length)||0})]}),e.jsxs("button",{type:"button",onClick:()=>m("oc"),className:`pb-2 px-3 transition-colors border-b-2 font-[510] flex items-center gap-1.5 whitespace-nowrap ${r==="oc"?"border-[#e4f222] text-[#0a0a0b] dark:text-[#ffffff]":"border-transparent text-[#62666d] dark:text-[#8a8f98] hover:text-[#3f3f46] dark:hover:text-[#d0d6e0]"}`,children:[e.jsx(Ee,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Committee (OC)"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] text-[#62666d] dark:text-[#8a8f98]",children:((ie=t.oc)==null?void 0:ie.length)||0})]}),e.jsxs("button",{type:"button",onClick:()=>m("letters"),className:`pb-2 px-3 transition-colors border-b-2 font-[510] flex items-center gap-1.5 whitespace-nowrap ${r==="letters"?"border-[#e4f222] text-[#0a0a0b] dark:text-[#ffffff]":"border-transparent text-[#62666d] dark:text-[#8a8f98] hover:text-[#3f3f46] dark:hover:text-[#d0d6e0]"}`,children:[e.jsx(tt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Letters"}),e.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] text-[#62666d] dark:text-[#8a8f98]",children:((ce=t.letters)==null?void 0:ce.length)||0})]})]}),e.jsxs("div",{children:[r==="overview"&&e.jsx("div",{className:"space-y-3 font-sans",children:e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Full Legal Name"}),e.jsx("div",{className:"text-[13px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:t.name||"—"})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Preferred Calling Name"}),e.jsx("div",{className:"text-[13px] font-[510] text-[#5f6b00] dark:text-[#e4f222]",children:t.preferred_name||e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d] italic",children:"Not provided"})})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Functional Division"}),e.jsx("div",{className:"text-[13px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:t.member_function||e.jsx("span",{className:"text-[#8a8f98] dark:text-[#62666d]",children:"General Pool"})})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Society Position / Rank"}),e.jsx("div",{className:"text-[13px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:t.st_position||"Active Society Member"})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Academic Standing"}),e.jsx("div",{className:"text-[13px] font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:t.level?`Undergraduate Year ${t.level}`:"Undergraduate"})]}),e.jsxs("div",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] p-3 space-y-1",children:[e.jsx("span",{className:"font-berkeley-mono text-[10px] text-[#8a8f98] dark:text-[#62666d] uppercase",children:"Profile Registration Date"}),e.jsx("div",{className:"font-berkeley-mono text-[12px] text-[#62666d] dark:text-[#8a8f98]",children:t.created_at?new Date(t.created_at).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}):"Legacy Database Record"})]})]})}),r==="attendance"&&e.jsx("div",{className:"space-y-3",children:t.attendance.length===0?e.jsxs("div",{className:"py-10 text-center bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] font-berkeley-mono text-[12px] text-[#62666d] dark:text-[#8a8f98] space-y-1",children:[e.jsx(pe,{className:"w-5 h-5 mx-auto text-[#8a8f98] dark:text-[#62666d]"}),e.jsx("p",{children:"No event attendance records on file for this student."})]}):e.jsx("div",{className:"border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] overflow-hidden bg-[#f4f5f6]/30 dark:bg-[#161718]/30",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left font-sans text-[12.5px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#f4f5f6] dark:bg-[#161718] border-b border-[#e4e4e7] dark:border-[#23252a] font-berkeley-mono text-[10px] uppercase text-[#62666d] dark:text-[#8a8f98]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Event Name"}),e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Event Date"}),e.jsx("th",{className:"py-2 px-3 font-[510] text-right",children:"Attendance"})]})}),e.jsx("tbody",{className:"divide-y divide-[#e4e4e7] dark:divide-[#23252a]",children:t.attendance.map((f,T)=>{var H,F;return e.jsxs("tr",{className:"hover:bg-[#f4f5f6]/60 dark:hover:bg-[#161718]/60 transition-colors",children:[e.jsx("td",{className:"py-2.5 px-3",children:e.jsx("span",{className:"font-[510] text-[#0a0a0b] dark:text-[#ffffff] block",children:((H=f.events)==null?void 0:H.name)||"Official Society Session"})}),e.jsx("td",{className:"py-2.5 px-3 font-berkeley-mono text-[11px] text-[#62666d] dark:text-[#8a8f98]",children:((F=f.events)==null?void 0:F.date)||"—"}),e.jsx("td",{className:"py-2.5 px-3 text-right",children:e.jsx("span",{className:`font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] border uppercase inline-flex items-center gap-1 ${f.attend==="YES"?"bg-[#27a644]/10 text-[#27a644] border-[#27a644]/30":"bg-[#eb5757]/10 text-[#eb5757] border-[#eb5757]/30"}`,children:f.attend==="YES"?e.jsxs(e.Fragment,{children:[e.jsx(Ue,{className:"w-2.5 h-2.5"}),e.jsx("span",{children:"Attended"})]}):e.jsxs(e.Fragment,{children:[e.jsx(at,{className:"w-2.5 h-2.5"}),e.jsx("span",{children:"Absent"})]})})})]},T)})})]})})})}),r==="oc"&&e.jsx("div",{className:"space-y-3",children:t.oc.length===0?e.jsxs("div",{className:"py-10 text-center bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] font-berkeley-mono text-[12px] text-[#62666d] dark:text-[#8a8f98] space-y-1",children:[e.jsx(Ee,{className:"w-5 h-5 mx-auto text-[#8a8f98] dark:text-[#62666d]"}),e.jsx("p",{children:"No organizing committee appointments logged for this student."})]}):e.jsx("div",{className:"border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] overflow-hidden bg-[#f4f5f6]/30 dark:bg-[#161718]/30",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left font-sans text-[12.5px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#f4f5f6] dark:bg-[#161718] border-b border-[#e4e4e7] dark:border-[#23252a] font-berkeley-mono text-[10px] uppercase text-[#62666d] dark:text-[#8a8f98]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Event & Team"}),e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Assigned Role(s)"}),e.jsx("th",{className:"py-2 px-3 font-[510] text-right",children:"Selection Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#e4e4e7] dark:divide-[#23252a]",children:t.oc.map((f,T)=>{var H,F;return e.jsxs("tr",{className:"hover:bg-[#f4f5f6]/60 dark:hover:bg-[#161718]/60 transition-colors",children:[e.jsxs("td",{className:"py-2.5 px-3",children:[e.jsx("span",{className:"font-[510] text-[#0a0a0b] dark:text-[#ffffff] block",children:((H=f.events)==null?void 0:H.name)||"Official Event"}),e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-[#4f46e5] dark:text-[#818cf8]",children:((F=f.functions)==null?void 0:F.function_name)||"General Committee"})]}),e.jsx("td",{className:"py-2.5 px-3",children:e.jsx("div",{className:"flex flex-wrap gap-1",children:f.oc_position?f.oc_position.split(",").map((Z,G)=>e.jsx("span",{className:"font-berkeley-mono text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#6366f1]/10 text-[#4f46e5] dark:text-[#818cf8] border border-[#6366f1]/30",children:Z.trim()},G)):e.jsx("span",{className:"font-berkeley-mono text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#f4f5f6] dark:bg-[#161718] text-[#62666d] dark:text-[#8a8f98] border border-[#e4e4e7] dark:border-[#23252a]",children:"Committee Member"})})}),e.jsx("td",{className:"py-2.5 px-3 text-right",children:f.apply_status==="Accept"?e.jsxs("span",{className:"font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] bg-[#27a644]/10 text-[#27a644] border border-[#27a644]/30 uppercase inline-flex items-center gap-1",children:[e.jsx(ne,{className:"w-2.5 h-2.5"})," Accepted"]}):f.apply_status==="Reject"?e.jsxs("span",{className:"font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] bg-[#eb5757]/10 text-[#eb5757] border border-[#eb5757]/30 uppercase inline-flex items-center gap-1",children:[e.jsx(me,{className:"w-2.5 h-2.5"})," Rejected"]}):f.apply_status==="Interview Scheduled"?e.jsxs("span",{className:"font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] bg-[#02b8cc]/10 text-[#02b8cc] border border-[#02b8cc]/30 uppercase inline-flex items-center gap-1",children:[e.jsx(_e,{className:"w-2.5 h-2.5"})," Interview"]}):e.jsxs("span",{className:"font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] bg-[#f59e0b]/10 text-[#b45309] dark:text-[#f59e0b] border border-[#f59e0b]/30 uppercase inline-flex items-center gap-1",children:[e.jsx(_e,{className:"w-2.5 h-2.5"})," Pending"]})})]},T)})})]})})})}),r==="letters"&&e.jsx("div",{className:"space-y-3",children:t.letters.length===0?e.jsxs("div",{className:"py-10 text-center bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] font-berkeley-mono text-[12px] text-[#62666d] dark:text-[#8a8f98] space-y-1",children:[e.jsx(tt,{className:"w-5 h-5 mx-auto text-[#8a8f98] dark:text-[#62666d]"}),e.jsx("p",{children:"No letter requests or issued certificates found for this student."})]}):e.jsx("div",{className:"border border-[#e4e4e7] dark:border-[#23252a] rounded-[8px] overflow-hidden bg-[#f4f5f6]/30 dark:bg-[#161718]/30",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left font-sans text-[12.5px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#f4f5f6] dark:bg-[#161718] border-b border-[#e4e4e7] dark:border-[#23252a] font-berkeley-mono text-[10px] uppercase text-[#62666d] dark:text-[#8a8f98]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Document & Events"}),e.jsx("th",{className:"py-2 px-3 font-[510]",children:"Submitted"}),e.jsx("th",{className:"py-2 px-3 font-[510] text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#e4e4e7] dark:divide-[#23252a]",children:t.letters.map(f=>e.jsxs("tr",{className:"hover:bg-[#f4f5f6]/60 dark:hover:bg-[#161718]/60 transition-colors",children:[e.jsxs("td",{className:"py-2.5 px-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[e.jsx("span",{className:"font-[510] text-[#0a0a0b] dark:text-[#ffffff]",children:"Appreciation Letter"}),f.name_on_letter&&e.jsxs("span",{className:"font-berkeley-mono text-[10px] px-1.5 py-0.5 rounded-[3px] bg-[#f4f5f6] dark:bg-[#161718] text-[#62666d] dark:text-[#8a8f98] border border-[#e4e4e7] dark:border-[#23252a]",children:["Name: ",f.name_on_letter]})]}),f.selected_events&&Array.isArray(f.selected_events)&&f.selected_events.length>0&&e.jsx("div",{className:"flex flex-wrap gap-1 mt-1.5",children:f.selected_events.map((T,H)=>e.jsx("span",{className:"font-berkeley-mono text-[10px] px-1.5 py-0.5 rounded-[3px] bg-[#6366f1]/10 text-[#4f46e5] dark:text-[#818cf8] border border-[#6366f1]/30",children:T},H))}),f.additional_details&&e.jsx("p",{className:"text-[11px] text-[#62666d] dark:text-[#8a8f98] mt-1 line-clamp-2",children:f.additional_details})]}),e.jsx("td",{className:"py-2.5 px-3 font-berkeley-mono text-[11px] text-[#62666d] dark:text-[#8a8f98] whitespace-nowrap align-top",children:f.created_at?new Date(f.created_at).toLocaleDateString():"—"}),e.jsx("td",{className:"py-2.5 px-3 text-right whitespace-nowrap align-top",children:e.jsx("span",{className:`font-berkeley-mono text-[10px] px-2 py-0.5 rounded-[4px] border uppercase inline-flex items-center gap-1 ${f.status==="done"||f.status==="completed"?"bg-[#27a644]/10 text-[#27a644] border-[#27a644]/30":f.status==="inprogress"?"bg-[#818cf8]/10 text-[#4f46e5] dark:text-[#818cf8] border-[#818cf8]/30":f.status==="rejected"?"bg-[#eb5757]/10 text-[#eb5757] border-[#eb5757]/30":"bg-[#f59e0b]/10 text-[#b45309] dark:text-[#f59e0b] border-[#f59e0b]/30"}`,children:f.status==="done"||f.status==="completed"?e.jsxs(e.Fragment,{children:[e.jsx(Ue,{className:"w-2.5 h-2.5 text-[#27a644]"}),e.jsx("span",{children:"Issued"})]}):f.status==="inprogress"?e.jsxs(e.Fragment,{children:[e.jsx(_e,{className:"w-2.5 h-2.5 text-[#4f46e5] dark:text-[#818cf8]"}),e.jsx("span",{children:"In Progress"})]}):f.status==="rejected"?e.jsxs(e.Fragment,{children:[e.jsx(at,{className:"w-2.5 h-2.5 text-[#eb5757]"}),e.jsx("span",{children:"Rejected"})]}):e.jsxs(e.Fragment,{children:[e.jsx(_e,{className:"w-2.5 h-2.5 text-[#b45309] dark:text-[#f59e0b]"}),e.jsx("span",{children:"Pending"})]})})})]},f.id))})]})})})})]})]})}),e.jsxs("div",{className:"px-5 py-3.5 border-t border-[#e4e4e7] dark:border-[#23252a] bg-[#f7f8f8]/50 dark:bg-[#08090a]/50 flex items-center justify-between gap-3",children:[e.jsxs("div",{className:"font-berkeley-mono text-[11px] text-[#8a8f98] dark:text-[#62666d] hidden sm:block",children:["Press ",e.jsx("kbd",{className:"bg-[#f4f5f6] dark:bg-[#161718] border border-[#e4e4e7] dark:border-[#23252a] px-1 py-0.5 rounded text-[#62666d] dark:text-[#8a8f98]",children:"ESC"})," to exit"]}),e.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[e.jsxs("button",{type:"button",onClick:g,className:"h-8 px-3.5 rounded-[6px] bg-[#f4f5f6] dark:bg-[#161718] hover:bg-[#e4e4e7] dark:hover:bg-[#23252a] border border-[#e4e4e7] dark:border-[#23252a] text-[#3f3f46] dark:text-[#d0d6e0] hover:text-[#0a0a0b] dark:hover:text-[#ffffff] font-berkeley-mono text-[11.5px] transition-colors flex items-center gap-1.5",children:[D?e.jsx(ne,{className:"w-3.5 h-3.5 text-[#27a644]"}):e.jsx(ve,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:D?"Copied":"Copy Summary"})]}),e.jsx("button",{type:"button",onClick:n,className:"h-8 px-4 rounded-[6px] bg-[#e4f222] text-[#08090a] font-[510] text-[12.5px] hover:bg-[#d5e31f] transition-all flex items-center gap-1.5 shadow-sm active:scale-[0.98]",children:e.jsx("span",{children:"Close Dossier"})})]})]})]})})}const Nt=o.createContext({activeStudentId:null,openStudentProfile:()=>{},closeStudentProfile:()=>{}});function za({children:a}){const[n,t]=o.useState(null),i=o.useCallback(s=>{s&&typeof s=="string"?t(s.trim()):s&&t(String(s))},[]),l=o.useCallback(()=>{t(null)},[]);return e.jsxs(Nt.Provider,{value:{activeStudentId:n,openStudentProfile:i,closeStudentProfile:l},children:[a,n&&e.jsx(Ta,{stId:n,onClose:l})]})}function Ma(){const a=o.useContext(Nt);return a||{activeStudentId:null,openStudentProfile:n=>{console.warn("StudentProfileProvider missing, cannot open:",n)},closeStudentProfile:()=>{}}}function Ga({stId:a,name:n,subtext:t,showIcon:i=!0,showAvatar:l=!1,showId:s=!1,avatarUrl:r,className:m="",size:b="md",children:d}){const{openStudentProfile:D}=Ma(),c=n||d||(a?`Student (${a})`:"Unknown Student");if(!a)return e.jsx("span",{className:`text-gray-600 dark:text-[#8a8f98] font-[400] ${m}`,children:c});const u=v=>{v.stopPropagation(),D(a)},g={sm:"text-[12px] gap-1",md:"text-[13px] gap-1.5",lg:"text-[15px] gap-2"},w=v=>{if(!v)return"S";const p=v.trim().split(/\s+/);return p.length===1?p[0].substring(0,2).toUpperCase():(p[0][0]+p[p.length-1][0]).toUpperCase()};return e.jsxs("button",{type:"button",onClick:u,title:`Inspect Student Dossier (${a})`,className:`inline-flex items-center text-left group/student transition-all duration-150 rounded-[4px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 dark:focus:ring-[#e4f222]/50 ${g[b]||g.md} ${m}`,children:[l&&e.jsx("span",{className:"w-6 h-6 rounded-[4px] bg-gray-100 dark:bg-[#161718] border border-gray-200 dark:border-[#23252a] overflow-hidden flex items-center justify-center font-berkeley-mono text-[10px] text-gray-700 dark:text-[#ffffff] flex-shrink-0 group-hover/student:border-indigo-500/40 dark:group-hover/student:border-[#e4f222]/40 transition-colors",children:r?e.jsx("img",{src:r,alt:"",className:"w-full h-full object-cover"}):w(c)}),e.jsxs("span",{className:"flex flex-col min-w-0",children:[e.jsxs("span",{className:"flex items-center gap-1 leading-snug",children:[e.jsx("span",{className:"font-[510] text-gray-900 dark:text-[#ffffff] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] transition-colors truncate",children:c}),i&&e.jsx("span",{className:"inline-flex items-center text-gray-400 dark:text-[#62666d] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] group-hover/student:translate-x-0.5 transition-all flex-shrink-0","aria-hidden":"true",children:e.jsx(wt,{className:"w-2.5 h-2.5 opacity-60 group-hover/student:opacity-100"})})]}),(t||s)&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-gray-500 dark:text-[#8a8f98] group-hover/student:text-gray-700 dark:group-hover/student:text-[#d0d6e0] transition-colors truncate",children:t||a})]})]})}const _t=o.createContext(null),Te=[{id:"cycle-2024-2025",name:"2024/2025",startDate:"2024-01-01",endDate:"2025-12-31",isActive:!0,isVisible:!0,description:"ADSS Academic Cycle 2024/2025"},{id:"cycle-2023-2024",name:"2023/2024",startDate:"2023-01-01",endDate:"2023-12-31",isActive:!1,isVisible:!0,description:"ADSS Academic Cycle 2023/2024"}];function Ba({children:a}){const[n,t]=o.useState(()=>{try{const p=localStorage.getItem("adss_cycles_cache");return p?JSON.parse(p):Te}catch{return Te}}),[i,l]=o.useState(()=>{try{return localStorage.getItem("adss_active_cycle_id")||"cycle-2024-2025"}catch{return"cycle-2024-2025"}}),[s,r]=o.useState(()=>{try{return localStorage.getItem("adss_selected_cycle_id")||"active"}catch{return"active"}}),[m,b]=o.useState(!0),d=o.useMemo(()=>n.find(p=>p.id===i||p.isActive)||n[0]||Te[0],[n,i]),D=o.useMemo(()=>s==="all"?null:s==="active"?d:n.find(p=>p.id===s)||d,[n,s,d]),c=o.useMemo(()=>n.filter(p=>p.isVisible!==!1||p.id===(d==null?void 0:d.id)),[n,d]),u=o.useCallback(async()=>{try{const{data:p,error:A}=await E.from("system_settings").select("key, value").in("key",["academic_cycles","active_cycle_id"]);if(!A&&p&&p.length>0){const _=p.find(k=>k.key==="academic_cycles"),I=p.find(k=>k.key==="active_cycle_id");let R=null;if(_&&_.value)try{const k=JSON.parse(_.value);Array.isArray(k)&&k.length>0&&(R=k)}catch(k){console.error("Failed to parse academic_cycles:",k)}let y=(I==null?void 0:I.value)||null;if(R){if(!y){const k=R.find(P=>P.isActive);y=k?k.id:R[0].id}t(R),l(y);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(R)),localStorage.setItem("adss_active_cycle_id",y)}catch{}}}}catch(p){console.warn("Could not load cycles from DB, using fallback:",p)}finally{b(!1)}},[]);o.useEffect(()=>{u();const p=E.channel("system-settings-cycles-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},A=>{var I;const _=(I=A.new)==null?void 0:I.key;(_==="academic_cycles"||_==="active_cycle_id")&&u()}).subscribe();return()=>{E.removeChannel(p)}},[u]);const g=o.useCallback(p=>{r(p);try{localStorage.setItem("adss_selected_cycle_id",p)}catch{}},[]),w=o.useCallback((p,A=D)=>{if(!A)return!0;if(!p)return!1;try{let _="";return typeof p=="string"?_=p.substring(0,10):p instanceof Date?_=p.toISOString().substring(0,10):_=String(p).substring(0,10),!(A.startDate&&_<A.startDate||A.endDate&&_>A.endDate)}catch{return!0}},[D]),v=o.useCallback(async(p,A)=>{var _,I;try{const R=A||((_=p.find(V=>V.isActive))==null?void 0:_.id)||((I=p[0])==null?void 0:I.id),y=p.map(V=>({...V,isActive:V.id===R})),[k,P]=await Promise.all([E.from("system_settings").upsert({key:"academic_cycles",value:JSON.stringify(y)},{onConflict:"key"}),E.from("system_settings").upsert({key:"active_cycle_id",value:R},{onConflict:"key"})]);if(k.error)throw k.error;if(P.error)throw P.error;t(y),l(R);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(y)),localStorage.setItem("adss_active_cycle_id",R)}catch{}return{success:!0}}catch(R){return console.error("Error saving cycles to system_settings:",R),{success:!1,error:R.message||"Failed to save cycles"}}},[]);return e.jsx(_t.Provider,{value:{cycles:n,visibleCycles:c,activeCycle:d,activeCycleId:i,selectedCycleId:s,selectedCycle:D,setSelectedCycleId:g,isWithinCycle:w,saveCycles:v,reloadCycles:u,loading:m},children:a})}function Ka(){const a=o.useContext(_t);if(!a)throw new Error("useCycle must be used within a CycleProvider");return a}At.createRoot(document.getElementById("root")).render(e.jsx(Fe.StrictMode,{children:e.jsx(Ba,{children:e.jsx(za,{children:e.jsx(Zt,{children:e.jsx(Pa,{})})})})}));export{ye as A,ca as C,ma as M,Oa as P,Ga as S,Ta as a,aa as b,Ka as c,Ja as d,Ma as e,Ya as f,$a as g,ia as r,E as s,ea as u};
