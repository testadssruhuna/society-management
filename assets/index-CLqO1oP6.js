const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-D7AUGyG_.js","assets/vendor-react-DFHPY69B.js","assets/vendor-icons-vVn0q_Ki.js","assets/vendor-supabase-DqvqN50L.js","assets/vendor-6pgEYSA5.js","assets/Register-DM0TQ-Dc.js","assets/imageOptimizer-C6XJLj2L.js","assets/PlacementQuestionnaire-BjwBCjWD.js","assets/Dashboard-5z94iDDk.js","assets/queryCache-9w56PyI2.js","assets/CycleSelector-D8Mc1bwm.js","assets/Members-C9p1Ewzs.js","assets/Pagination-kQxqtPAr.js","assets/NotionMemberFilter-CByh6vTc.js","assets/Events-CB2bRwKI.js","assets/DatePicker-kEb5ri2t.js","assets/DatePicker-CPVejJYq.css","assets/Attendance-BokuU2S4.js","assets/EventSelect-BrvuJg3n.js","assets/vendor-scanner-CRRJkh5G.js","assets/Committee-DXto9qyd.js","assets/Setup-CpCHcoH8.js","assets/Access-DMZBiFlF.js","assets/documentService-Cg38ftCO.js","assets/MyInfo-DS0yU2uF.js","assets/Messages-Y9BzuMvj.js","assets/Tasks-DXGljxR4.js","assets/Landing-Cjy1uX6h.js","assets/PublicEvent-stdqi1HP.js","assets/Notices-D-yu7x02.js","assets/vendor-markdown-C_9llh6Y.js","assets/PublicNotice-Cnxf0aam.js","assets/ScanAttendance-fDPOuHEU.js","assets/Letters-CGsBgaxz.js","assets/AssistantPage-KPFcpgjO.js","assets/PrivacyPolicy-Cw076up-.js","assets/TermsOfService-DhkkJTc3.js","assets/Documents-ChAu-rVV.js"])))=>i.map(i=>d[i]);
var jt=Object.defineProperty;var kt=(a,n,t)=>n in a?jt(a,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[n]=t;var Fe=(a,n,t)=>kt(a,typeof n!="symbol"?n+"":n,t);import{r as i,j as e,R as Me,c as Nt}from"./vendor-react-DFHPY69B.js";import{c as _t}from"./vendor-supabase-DqvqN50L.js";import{D as qe,aT as St,ay as Ct,C as we,ao as at,aO as st,T as rt,f as nt,Q as it,b as Et,p as ot,j as pe,w as ve,ar as dt,au as At,P as It,E as $t,aF as Rt,aS as me,aG as Dt,a9 as Lt,aI as zt,aq as Pt,F as Ot,ah as ct,aD as lt,a7 as ht,$ as pt,aL as Te,aa as Ee,a8 as Ae,g as mt,ad as Ie,q as Tt,aA as Mt,ai as Wt,aj as Bt,al as xt,G as ut}from"./vendor-icons-vVn0q_Ki.js";import"./vendor-6pgEYSA5.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))d(c);new MutationObserver(c=>{for(const s of c)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&d(r)}).observe(document,{childList:!0,subtree:!0});function t(c){const s={};return c.integrity&&(s.integrity=c.integrity),c.referrerPolicy&&(s.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?s.credentials="include":c.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function d(c){if(c.ep)return;c.ep=!0;const s=t(c);fetch(c.href,s)}})();const Ut="modulepreload",Vt=function(a){return"/"+a},He={},U=function(n,t,d){let c=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),u=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));c=Promise.allSettled(t.map(b=>{if(b=Vt(b),b in He)return;He[b]=!0;const l=b.endsWith(".css"),z=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${b}"]${z}`))return;const o=document.createElement("link");if(o.rel=l?"stylesheet":Ut,l||(o.as="script"),o.crossOrigin="",o.href=b,u&&o.setAttribute("nonce",u),document.head.appendChild(o),l)return new Promise((g,f)=>{o.addEventListener("load",g),o.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${b}`)))})}))}function s(r){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=r,window.dispatchEvent(u),!u.defaultPrevented)throw r}return c.then(r=>{for(const u of r||[])u.status==="rejected"&&s(u.reason);return n().catch(s)})},Ft="https://zbhwelmxdgldbwbnsfhd.supabase.co",qt="sb_publishable_xPa0SGJFvPb3bqtmcsRkSg_-MlmlDdR",I=_t(Ft,qt,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"adss-auth",storage:window.localStorage}}),Ye=6,Je=500;function Ht(a=[]){return(a.length>Ye?a.slice(a.length-Ye):a).filter(t=>t&&typeof t.text=="string"&&t.text.trim()).map(t=>{let d=t.text.replace(/```csv[\s\S]*?```/g,"[CSV exported]");return d.length>Je&&(d=`${d.slice(0,Je)}…`),{role:t.role==="model"?"model":"user",text:d}})}async function Yt(a,n=[],t="guest"){if(!a||!a.trim())return{success:!1,error:"Message cannot be empty."};const d=Ht(n);try{const{data:c,error:s}=await I.functions.invoke("chat-assistant",{body:{userMessage:a.trim(),history:d,userRole:t}});return s?{success:!1,error:s.message||"Failed to communicate with AI Assistant service."}:c||{success:!1,error:"No response received from AI Assistant service."}}catch(c){return{success:!1,error:c.message||"Unexpected error connecting to AI Assistant."}}}async function Fa({roleFilter:a="all",limit:n=100}={}){try{let t=I.from("ai_chat_logs").select("id, user_id, st_id, user_name, user_email, user_role, question, answer, tools_used, model_used, prompt_tokens, output_tokens, total_tokens, created_at").order("created_at",{ascending:!1}).limit(n);a==="students"?t=t.in("user_role",["member","guest"]):a==="member"||a==="guest"?t=t.eq("user_role",a):a==="staff"&&(t=t.in("user_role",["editor","admin"]));const{data:d,error:c}=await t;return c?{success:!1,error:c.message,code:c.code,logs:[]}:{success:!0,logs:d||[]}}catch(t){return{success:!1,error:t.message||"Failed to fetch Q&A logs.",logs:[]}}}async function qa(a){try{const{error:n}=await I.from("ai_chat_logs").delete().eq("id",a);return n?{success:!1,error:n.message}:{success:!0}}catch(n){return{success:!1,error:n.message||"Failed to delete log."}}}const bt=i.createContext(null),Pe="adss_ai_assistant_history_v2";function Jt({children:a,role:n="guest"}){const[t,d]=i.useState(()=>{try{const p=sessionStorage.getItem(Pe);return p?JSON.parse(p):[]}catch{return[]}}),[c,s]=i.useState(""),[r,u]=i.useState(!1),[b,l]=i.useState(!1);i.useEffect(()=>{try{sessionStorage.setItem(Pe,JSON.stringify(t))}catch{}},[t]);const z=i.useCallback(()=>{l(p=>!p)},[]),o=i.useCallback(()=>{l(!0)},[]),g=i.useCallback(()=>{l(!1)},[]),f=i.useCallback(()=>{d([]);try{sessionStorage.removeItem(Pe)}catch{}},[]),j=i.useCallback(async(p,C=n)=>{const k=p.trim();if(!k||r)return;const R={role:"user",text:k,id:`u-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})},D=t.map(y=>({role:y.role==="user"?"user":"model",text:y.text}));d(y=>[...y,R]),s(""),u(!0);try{const y=await Yt(k,D,C),N={role:"assistant",text:y.success?y.text:`${y.error??"Something went wrong. Please try again."}`,isError:!y.success,meta:y.success&&y.meta||null,id:`a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};d(L=>[...L,N])}catch{d(y=>[...y,{role:"assistant",text:"Unexpected error connecting to ADSS Intelligence. Please try again.",isError:!0,id:`err-${Date.now()}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}])}finally{u(!1)}},[r,t,n]),v={messages:t,input:c,setInput:s,loading:r,sendMessage:j,clearChat:f,isWidgetOpen:b,setIsWidgetOpen:l,toggleWidget:z,openWidget:o,closeWidget:g};return e.jsx(bt.Provider,{value:v,children:a})}function Gt(){const a=i.useContext(bt);if(!a)throw new Error("useAiChat must be used within an AiChatProvider");return a}function ye({size:a=20,className:n="",variant:t="brand",animate:d=!1,style:c={}}){const s=t==="monochrome"?"currentColor":"#e4f222",r=t==="monochrome"?"currentColor":"#8a8f98",u=t==="glow"?"drop-shadow(0 0 6px rgba(228, 242, 34, 0.4))":void 0;return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:`adss-ai-icon ${d?"adss-ai-icon--pulse":""} ${n}`,style:{filter:u,flexShrink:0,...c},"aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"2.5",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"20.2",cy:"7.25",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"20.2",cy:"16.75",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"12",cy:"21.5",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"3.8",cy:"16.75",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("circle",{cx:"3.8",cy:"7.25",r:"1.25",fill:r,fillOpacity:"0.5"}),e.jsx("line",{x1:"12",y1:"3.75",x2:"12",y2:"7.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"12",y1:"16.5",x2:"12",y2:"20.25",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"4.8",y1:"8",x2:"8.5",y2:"10.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("line",{x1:"19.2",y1:"16",x2:"15.5",y2:"13.5",stroke:r,strokeWidth:"1",strokeOpacity:"0.3",strokeDasharray:"1.5 1.5"}),e.jsx("path",{d:"M12 4.5 C12 8.6 15.4 12 19.5 12 C15.4 12 12 15.4 12 19.5 C12 15.4 8.6 12 4.5 12 C8.6 12 12 8.6 12 4.5 Z",fill:s}),e.jsx("circle",{cx:"12",cy:"12",r:"1.75",fill:"#08090a"}),e.jsx("circle",{cx:"12",cy:"12",r:"0.75",fill:"#ffffff"})]})}const Kt={get_member_info:"Members DB",get_attendance_summary:"Attendance DB",get_member_events:"My Attendance DB",get_oc_applications:"Committee DB",get_my_tasks:"OC Tasks DB",export_attendance_csv:"CSV Export",get_notices:"Notices DB",get_my_letter_requests:"Letters DB",get_system_status:"Portal Settings",list_upcoming_events:"Events DB",search_society_documents:"Documents DB"};function Qt(a){return Kt[a]||a.replace(/_/g," ")}const Xt=[{tag:"EVENTS",title:"Upcoming Events",text:"List all upcoming ADSS events and OC application windows",icon:we,accent:"lime"},{tag:"ATTENDANCE",title:"QR Check-In Setup",text:"How do I generate a time-limited QR code for event attendance?",icon:at,accent:"teal"},{tag:"IMPORT",title:"Bulk CSV Import",text:"How do I import society members via CSV and handle duplicates?",icon:st,accent:"violet"},{tag:"DOCS",title:"Document Visibility",text:"How do I upload documents and restrict access to officers only?",icon:rt,accent:"green"}],Zt=[{tag:"EVENTS",title:"Upcoming Events",text:"What upcoming ADSS events are open right now?",icon:we,accent:"lime"},{tag:"ATTENDANCE",title:"My Attendance",text:"Show my event attendance history and total events attended",icon:at,accent:"teal"},{tag:"COMMITTEE",title:"Apply for OC",text:"How do I apply for an Organizing Committee (OC) position?",icon:nt,accent:"violet"},{tag:"LETTERS",title:"Official Letters",text:"How do I request an official ADSS certification letter?",icon:it,accent:"green"}];function ea({filename:a="event_attendance.csv",csvData:n}){const[t,d]=i.useState(!1),c=Math.max(0,n.split(`
`).filter(r=>r.trim()).length-1),s=()=>{const r=new Blob([n],{type:"text/csv;charset=utf-8;"}),u=URL.createObjectURL(r),b=document.createElement("a");b.setAttribute("href",u),b.setAttribute("download",a),document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(u),d(!0),setTimeout(()=>d(!1),2500)};return e.jsx("div",{className:"chat-csv-wrapper",children:e.jsxs("button",{type:"button",onClick:s,className:"chat-csv-btn",title:"Export CSV data",children:[e.jsx("div",{className:"chat-csv-icon-box",children:t?e.jsx(pe,{className:"w-4 h-4 text-[#27a644]"}):e.jsx(It,{className:"w-4 h-4 chat-csv-icon"})}),e.jsxs("div",{className:"text-left min-w-0 flex-1",children:[e.jsx("div",{className:"font-berkeley-mono text-[12px] font-semibold tracking-tight",children:t?"CSV EXPORTED":"DOWNLOAD ATTENDANCE CSV"}),e.jsxs("div",{className:"text-[11px] opacity-65",children:[c," ",c===1?"record":"records"," ready · ",a]})]}),e.jsx($t,{className:"w-4 h-4 chat-csv-download-icon shrink-0"})]})})}function ta({code:a,lang:n="SNIPPET"}){const[t,d]=i.useState(!1),c=async()=>{try{await navigator.clipboard.writeText(a),d(!0),setTimeout(()=>d(!1),2e3)}catch{}};return e.jsxs("div",{className:"chat-codeblock",children:[e.jsxs("div",{className:"chat-codeblock-header",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-[10.5px] font-berkeley-mono chat-codeblock-label uppercase",children:[e.jsx(Rt,{className:"w-3 h-3 chat-codeblock-term-icon"}),e.jsx("span",{children:n||"SNIPPET"})]}),e.jsxs("button",{type:"button",onClick:c,className:"chat-copy-code-btn",title:"Copy code",children:[t?e.jsx(pe,{className:"w-3 h-3 text-[#27a644]"}):e.jsx(ve,{className:"w-3 h-3"}),e.jsx("span",{className:"text-[10px] font-berkeley-mono",children:t?"COPIED":"COPY"})]})]}),e.jsx("pre",{className:"chat-codeblock-content",children:e.jsx("code",{children:a})})]})}function he(a,n){const t=[],d=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<]+)/g;let c=0,s,r=0;for(;(s=d.exec(a))!==null;)s.index>c&&t.push(e.jsx("span",{children:a.slice(c,s.index)},`${n}-t-${r++}`)),s[1]!==void 0&&s[2]!==void 0?t.push(e.jsx("a",{href:s[2],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[1]},`${n}-a-${r++}`)):s[3]!==void 0?t.push(e.jsx("strong",{className:"font-semibold chat-md-strong",children:s[3]},`${n}-b-${r++}`)):s[4]!==void 0?t.push(e.jsx("em",{className:"italic chat-md-em",children:s[4]},`${n}-i-${r++}`)):s[5]!==void 0?t.push(e.jsx("code",{className:"chat-inline-code",children:s[5]},`${n}-c-${r++}`)):s[6]!==void 0&&t.push(e.jsx("a",{href:s[6],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[6]},`${n}-u-${r++}`)),c=s.index+s[0].length;return c<a.length&&t.push(e.jsx("span",{children:a.slice(c)},`${n}-end-${r++}`)),t}function aa(a){if(!a)return null;const n=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/g,t=[];let d=0,c;for(;(c=n.exec(a))!==null;){c.index>d&&t.push({type:"text",content:a.slice(d,c.index)});const s=(c[1]||"").toLowerCase(),r=c[2].trim(),u=s==="csv"||r.includes(",")&&(r.toLowerCase().includes("st id")||r.toLowerCase().includes("email")||r.toLowerCase().includes("attended"));t.push(u?{type:"csv",content:r}:{type:"code",lang:s||"snippet",content:r}),d=c.index+c[0].length}return d<a.length&&t.push({type:"text",content:a.slice(d)}),e.jsx("div",{className:"chat-md-root",children:t.map((s,r)=>{if(s.type==="csv")return e.jsx(ea,{csvData:s.content},`csv-${r}`);if(s.type==="code")return e.jsx(ta,{code:s.content,lang:s.lang},`code-${r}`);const u=s.content.split(`
`),b=[];let l=0;for(;l<u.length;){const z=u[l],o=z.trim();if(!o){l++;continue}if(o.startsWith("|")&&l+1<u.length&&/^\|?[\s:-]+\|[\s|:-]+$/.test(u[l+1].trim())){const f=p=>p.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(C=>C.trim()),j=f(z);l+=2;const v=[];for(;l<u.length&&u[l].trim().startsWith("|");)v.push(f(u[l])),l++;b.push(e.jsx("div",{className:"chat-md-table-wrap",children:e.jsxs("table",{className:"chat-md-table",children:[e.jsx("thead",{children:e.jsx("tr",{children:j.map((p,C)=>e.jsx("th",{children:he(p,`th-${r}-${l}-${C}`)},C))})}),e.jsx("tbody",{children:v.map((p,C)=>e.jsx("tr",{children:p.map((k,R)=>e.jsx("td",{children:he(k,`td-${r}-${l}-${C}-${R}`)},R))},C))})]})},`tbl-${r}-${l}`));continue}const g=o.match(/^#{1,4}\s+(.+)$/);if(g){b.push(e.jsx("div",{className:"chat-md-heading",children:he(g[1],`h-${r}-${l}`)},`h-${r}-${l}`)),l++;continue}if(o.startsWith("> ")){const f=[];for(;l<u.length&&u[l].trim().startsWith("> ");)f.push(u[l].trim().slice(2)),l++;b.push(e.jsx("blockquote",{className:"chat-md-quote",children:f.map((j,v)=>e.jsx("div",{children:he(j,`bq-${r}-${l}-${v}`)},v))},`bq-${r}-${l}`));continue}if(/^[-*•]\s+/.test(o)){const f=[];for(;l<u.length&&/^[-*•]\s+/.test(u[l].trim());)f.push(u[l].trim().replace(/^[-*•]\s+/,"")),l++;b.push(e.jsx("ul",{className:"chat-md-ul",children:f.map((j,v)=>e.jsx("li",{children:he(j,`ul-${r}-${l}-${v}`)},v))},`ul-${r}-${l}`));continue}if(/^\d+\.\s+/.test(o)){const f=[];for(;l<u.length&&/^\d+\.\s+/.test(u[l].trim());)f.push(u[l].trim().replace(/^\d+\.\s+/,"")),l++;b.push(e.jsx("ol",{className:"chat-md-ol",children:f.map((j,v)=>e.jsx("li",{children:he(j,`ol-${r}-${l}-${v}`)},v))},`ol-${r}-${l}`));continue}b.push(e.jsx("p",{className:"chat-md-p",children:he(o,`p-${r}-${l}`)},`p-${r}-${l}`)),l++}return e.jsx(Me.Fragment,{children:b},`seg-${r}`)})})}function sa({messages:a=[],loading:n=!1,input:t="",onInputChange:d,onSendMessage:c,role:s="guest",userName:r="",compact:u=!1,inputRef:b,className:l="",theme:z}){const o=i.useRef(null),g=i.useRef(null),f=b||g,[j,v]=i.useState(null),[p,C]=i.useState(!1),k=s==="admin"||s==="editor",R=k?Xt:Zt,D=r?r.split(" ")[0]:"";i.useEffect(()=>{var m;(m=o.current)==null||m.scrollIntoView({behavior:"smooth"})},[a,n]),i.useEffect(()=>{const m=f.current;!m||m.tagName!=="TEXTAREA"||(m.style.height="auto",m.style.height=`${Math.min(m.scrollHeight,u?96:132)}px`)},[t,u,f]);const y=m=>{const W=m.trim();!W||n||p||(c(W,s),C(!0),setTimeout(()=>C(!1),1200))},N=m=>{m.preventDefault(),y(t)},L=m=>{m.key==="Enter"&&!m.shiftKey&&(m.preventDefault(),y(t))},Y=async(m,W)=>{try{await navigator.clipboard.writeText(W),v(m),setTimeout(()=>v(null),2e3)}catch{}},G=m=>{var W;if(!(n||p)){for(let E=m-1;E>=0;E--)if(((W=a[E])==null?void 0:W.role)==="user"){y(a[E].text);break}}},w=n||p||!t.trim();return e.jsxs("div",{className:`chat-conversation ${u?"chat-conv--compact":"chat-conv--full"} ${l}`,"data-theme":z,children:[e.jsx("div",{className:"chat-ambient-bg","aria-hidden":"true"}),e.jsxs("div",{className:"chat-conv-messages",role:"log","aria-live":"polite","aria-label":"Conversation History",children:[a.length===0&&!n&&e.jsxs("div",{className:"chat-conv-empty",children:[e.jsxs("div",{className:"chat-hero-emblem-shell",children:[e.jsx("div",{className:"chat-hero-orbit"}),e.jsx("div",{className:"chat-conv-empty-icon-wrap",children:e.jsx(ye,{size:u?32:44,animate:!0,variant:"glow"})})]}),e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"chat-hero-pills",children:[e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--lime",children:[e.jsx(qe,{className:"w-3 h-3"}),"Live DB Grounded"]}),e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--teal",children:[e.jsx(St,{className:"w-3 h-3"}),"Token Optimized"]}),e.jsxs("span",{className:"chat-hero-pill chat-hero-pill--violet",children:[e.jsx(Ct,{className:"w-3 h-3"}),s.toUpperCase()]})]}),e.jsx("h2",{className:"chat-conv-empty-title",children:D?`How can I help, ${D}?`:"ADSS Portal Intelligence"}),e.jsx("p",{className:"chat-conv-empty-sub",children:k?"Query live society records, verify attendance, check OC applications, or get instant step-by-step admin guidance.":"Ask about upcoming events, your attendance history, OC applications, official letters, or how to use the portal."})]}),e.jsx("div",{className:"chat-conv-chips",children:R.map((m,W)=>{const E=m.icon;return e.jsxs("button",{type:"button",className:`chat-conv-chip chat-conv-chip--${m.accent}`,onClick:()=>y(m.text),disabled:n||p,children:[e.jsx("div",{className:`chat-chip-icon chat-chip-icon--${m.accent}`,children:e.jsx(E,{className:"w-4 h-4"})}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"chat-chip-head",children:[e.jsx("span",{className:"chat-chip-title",children:m.title}),e.jsx("span",{className:"chat-conv-chip-tag",children:m.tag})]}),e.jsx("div",{className:"chat-conv-chip-text",children:m.text})]}),e.jsx(Et,{className:"w-4 h-4 chat-conv-chip-arrow shrink-0"})]},W)})})]}),a.map((m,W)=>{var ne,ie,oe;const E=m.role==="user",q=m.id||`msg-${W}`,se=((ne=m.meta)==null?void 0:ne.toolsUsed)||[],re=(oe=(ie=m.meta)==null?void 0:ie.tokens)==null?void 0:oe.total;return e.jsxs("div",{className:`chat-conv-msg-row ${E?"chat-conv-msg-row--user":"chat-conv-msg-row--assistant"}`,children:[!E&&e.jsx("div",{className:"chat-conv-avatar-wrap",title:"ADSS Portal Intelligence",children:e.jsx(ye,{size:17,variant:"glow"})}),e.jsxs("div",{className:"chat-conv-msg-body",children:[e.jsx("div",{className:`chat-conv-bubble ${E?"chat-conv-bubble--user":m.isError?"chat-conv-bubble--error":"chat-conv-bubble--assistant"}`,children:E?e.jsx("span",{className:"whitespace-pre-wrap",children:m.text}):m.isError?e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(ot,{className:"w-4 h-4 text-[#eb5757] shrink-0 mt-0.5"}),e.jsx("span",{children:m.text})]}):aa(m.text)}),!E&&e.jsxs("div",{className:"chat-conv-msg-meta",children:[e.jsx("span",{className:"chat-conv-msg-time",children:m.timestamp||"ADSS INTEL"}),se.length>0&&e.jsx("div",{className:"chat-meta-sources",children:se.map(de=>e.jsxs("span",{className:"chat-source-pill",children:[e.jsx(qe,{className:"w-2.5 h-2.5"}),Qt(de)]},de))}),re>0&&e.jsxs("span",{className:"chat-meta-tokens",title:"Total tokens used for this response",children:[re," tok"]}),e.jsxs("div",{className:"chat-meta-actions",children:[e.jsx("button",{type:"button",onClick:()=>Y(q,m.text),className:"chat-conv-copy-action",title:"Copy response",children:j===q?e.jsxs(e.Fragment,{children:[e.jsx(pe,{className:"w-3 h-3 text-[#27a644]"}),e.jsx("span",{className:"text-[#27a644]",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{className:"w-3 h-3"}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:()=>G(W),className:"chat-conv-copy-action",disabled:n||p,title:"Ask again",children:[e.jsx(dt,{className:"w-3 h-3"}),e.jsx("span",{children:"Retry"})]})]})]})]})]},q)}),n&&e.jsxs("div",{className:"chat-conv-msg-row chat-conv-msg-row--assistant",children:[e.jsx("div",{className:"chat-conv-avatar-wrap",children:e.jsx(ye,{size:17,animate:!0,variant:"glow"})}),e.jsx("div",{className:"chat-conv-msg-body",children:e.jsxs("div",{className:"chat-conv-bubble chat-conv-bubble--assistant chat-conv-thinking-card",children:[e.jsxs("div",{className:"chat-thinking-head",children:[e.jsx("div",{className:"chat-pulse-node"}),e.jsx("span",{className:"font-berkeley-mono text-[11px] chat-thinking-text tracking-wider uppercase",children:"Querying ADSS Intelligence…"})]}),e.jsxs("div",{className:"chat-shimmer-lines",children:[e.jsx("div",{className:"chat-shimmer-bar",style:{width:"86%"}}),e.jsx("div",{className:"chat-shimmer-bar",style:{width:"62%"}})]})]})})]}),e.jsx("div",{ref:o})]}),e.jsx("form",{className:"chat-conv-input-bar",onSubmit:N,children:e.jsxs("div",{className:"chat-conv-input-wrapper",children:[e.jsx("textarea",{ref:f,rows:1,className:"chat-conv-input",placeholder:p?"Ready in a moment…":n?"ADSS Intelligence is thinking…":"Ask about events, your attendance, OC, letters, or portal help…",value:t,onChange:m=>d(m.target.value),onKeyDown:L,disabled:n||p,"aria-label":"Message to ADSS AI Assistant"}),e.jsxs("div",{className:"chat-composer-right",children:[!u&&e.jsx("span",{className:"chat-enter-hint",children:"Enter ↵"}),e.jsx("button",{type:"submit",className:"chat-conv-send-btn",disabled:w,"aria-label":"Send query",title:"Send message (Enter)",children:e.jsx(At,{className:"w-3.5 h-3.5"})})]})]})}),e.jsx("style",{children:`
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
      `})]})}function Ge({role:a="guest",session:n={},onNavigate:t,currentPage:d,theme:c}){const s=(n==null?void 0:n.role)||a||"guest",{messages:r,input:u,setInput:b,loading:l,sendMessage:z,clearChat:o,isWidgetOpen:g,setIsWidgetOpen:f,toggleWidget:j,closeWidget:v}=Gt(),p=i.useRef(null),C=i.useRef(null),k=i.useRef(null);i.useEffect(()=>{g&&setTimeout(()=>{var N;return(N=C.current)==null?void 0:N.focus()},100)},[g]),i.useEffect(()=>{const N=L=>{var Y;if((L.ctrlKey||L.metaKey)&&L.key==="/"){L.preventDefault(),j();return}L.key==="Escape"&&g&&(v(),(Y=k.current)==null||Y.focus())};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[g,j,v]);const R=()=>{v(),t?t("assistant"):(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate")))},D=()=>{r.length!==0&&window.confirm("Clear active ADSS intelligence conversation?")&&o()},y=s==="admin"?"STAFF COMMAND":s==="editor"?"EDITOR PORTAL":s==="member"?"MEMBER PORTAL":"GUEST ACCESS";return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adss-ai-trigger-container",children:e.jsxs("button",{ref:k,id:"adss-ai-widget-toggle",className:`adss-ai-trigger-btn ${g?"adss-ai-trigger-btn--open":""}`,onClick:j,"aria-label":g?"Close ADSS AI assistant":"Open ADSS AI assistant","aria-expanded":g,"aria-controls":"adss-ai-widget-panel",title:"ADSS Portal AI Assistant (Ctrl+/)",children:[g?e.jsx(me,{className:"w-5 h-5 text-current transition-transform duration-200"}):e.jsxs("div",{className:"relative flex items-center justify-center",children:[e.jsx(ye,{size:22,variant:"brand",animate:l}),e.jsx("span",{className:"adss-ai-status-indicator"})]}),!g&&e.jsxs("div",{className:"adss-ai-trigger-tooltip",children:[e.jsx("span",{className:"font-sans text-[12px] font-medium adss-ai-tooltip-text",children:"ADSS AI"}),e.jsx("span",{className:"adss-ai-shortcut-badge",children:"Ctrl /"})]})]})}),e.jsxs("div",{id:"adss-ai-widget-panel",ref:p,className:`adss-ai-panel ${g?"adss-ai-panel--open":""}`,"data-theme":c,role:"dialog","aria-modal":"true","aria-label":"ADSS Portal AI Assistant",children:[e.jsx("div",{className:"adss-ai-mobile-handle"}),e.jsxs("div",{className:"adss-ai-header",children:[e.jsxs("div",{className:"adss-ai-header-left",children:[e.jsx("div",{className:"adss-ai-header-emblem",children:e.jsx(ye,{size:18,variant:"brand"})}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("h3",{className:"adss-ai-title",children:"ADSS Intelligence"}),e.jsx("span",{className:"adss-ai-role-badge",children:y})]})]}),e.jsxs("div",{className:"adss-ai-header-actions",children:[r.length>0&&e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:D,title:"Clear conversation","aria-label":"Clear conversation history",children:e.jsx(Dt,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:R,title:"Expand to full workspace view (/assistant)","aria-label":"Open in full screen page",children:e.jsx(Lt,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:v,title:"Close panel (Esc)","aria-label":"Close assistant",children:e.jsx(me,{className:"w-4 h-4"})})]})]}),e.jsx("div",{className:"adss-ai-content",children:e.jsx(sa,{messages:r,loading:l,input:u,onInputChange:b,onSendMessage:z,compact:!0,inputRef:C,role:s,userName:(n==null?void 0:n.name)||"",theme:c})})]}),g&&e.jsx("div",{className:"adss-ai-backdrop",onClick:v,"aria-hidden":"true"}),e.jsx("style",{children:`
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
      `})]})}class ra extends Me.Component{constructor(t){super(t);Fe(this,"handleReset",()=>{this.setState({hasError:!1,error:null}),this.props.onReset&&this.props.onReset()});this.state={hasError:!1,error:null}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,d){console.error("ErrorBoundary caught an error:",t,d)}render(){return this.state.hasError?e.jsxs("div",{className:"p-8 my-6 max-w-xl mx-auto rounded-[12px] bg-[#0f1011] border border-[#eb5757]/30 text-[#ffffff] space-y-4 shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-[#eb5757] pb-2 border-b border-[#23252a]",children:[e.jsx(zt,{className:"w-5 h-5 flex-shrink-0"}),e.jsx("h3",{className:"text-[15px] font-[510] tracking-tight",children:"Section Encountered an Error"})]}),e.jsx("p",{className:"text-[12px] text-[#8a8f98] leading-relaxed",children:"An unexpected error occurred while rendering this section. You can retry rendering or return to the main dashboard."}),this.state.error&&e.jsx("pre",{className:"p-3 rounded-[6px] bg-[#161718] border border-[#23252a] text-[11px] font-berkeley-mono text-[#eb5757] overflow-x-auto whitespace-pre-wrap break-all",children:this.state.error.message||String(this.state.error)}),e.jsxs("div",{className:"flex items-center gap-2.5 pt-2",children:[e.jsxs("button",{onClick:this.handleReset,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#e4f222] text-[#08090a] text-[12px] font-[510] hover:bg-[#d8e61e] transition-colors cursor-pointer",children:[e.jsx(Pt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Retry View"})]}),e.jsxs("button",{onClick:()=>{this.handleReset(),this.props.onNavigate?this.props.onNavigate("dashboard"):typeof window<"u"&&window.location.reload()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#161718] border border-[#23252a] text-[#d0d6e0] text-[12px] hover:bg-[#23252a] transition-colors cursor-pointer",children:[e.jsx(dt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Back to Dashboard"})]})]})]}):this.props.children}}function na({page:a,setPage:n,visibleSections:t=[],session:d={},pendingMsgCount:c=0,theme:s="dark",toggleTheme:r,isRealStaff:u=!1,viewAsMember:b=!1,handleToggleViewAsMember:l,handleLogout:z,connected:o=null,canAccessAi:g=!1}){const[f,j]=i.useState(!1);i.useEffect(()=>{const w=m=>{m.key==="Escape"&&f&&j(!1)};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[f]),i.useEffect(()=>(f?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[f]);const v=w=>{if(!w)return"U";const m=w.trim().split(/\s+/);return m.length===1?m[0].substring(0,2).toUpperCase():(m[0][0]+m[m.length-1][0]).toUpperCase()},p=d.role==="admin"||d.role==="editor",C=d.role==="member",k=!!d.stId;let R=[];p&&!b?R=[{id:"dashboard",label:"Dashboard",icon:pt},{id:"my_info",label:"My info",icon:Te},{id:"notices",label:"Notices",icon:Ee},{id:"messages",label:"Messages",icon:Ae,badge:c}]:C||b?R=[{id:"attendance",label:"Attendance",icon:mt},{id:k?"my_info":"events",label:k?"My info":"Events",icon:k?Te:we},{id:"notices",label:"Notices",icon:Ee},{id:"messages",label:"Messages",icon:Ae,badge:c}]:R=[{id:"events",label:"Events",icon:we},{id:"notices",label:"Notices",icon:Ee},{id:"assistant",label:"Assistant",icon:Ie}];const y=!new Set(R.map(w=>w.id)).has(a)||f,L=t.flatMap(w=>w.items).find(w=>w.id===a),Y=L?L.label:a?String(a).replace(/_/g," "):p&&!b?"Dashboard":"Attendance",G=w=>{j(!1),n(w)};return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mobile-topbar",role:"banner",children:[e.jsxs("div",{className:"mobile-topbar-left cursor-pointer",onClick:()=>G(p&&!b?"dashboard":"attendance"),children:[e.jsx("img",{src:`/${s==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"mobile-topbar-logo",alt:"ADSS"}),e.jsxs("div",{className:"mobile-topbar-title-wrap",children:[e.jsx("div",{className:"mobile-topbar-brand",children:"ADSS Ruhuna"}),e.jsx("div",{className:"mobile-topbar-page",children:Y})]})]}),e.jsx("div",{className:"mobile-topbar-right",children:e.jsx("div",{className:"mobile-telemetry-dot",title:o===null?"Syncing":o?"Synced":"Offline",children:e.jsx("span",{className:`dot ${o===null?"pending":o?"ok":"err"}`})})})]}),e.jsx("nav",{className:"mobile-bottom-bar",role:"navigation","aria-label":"Mobile Navigation",children:e.jsxs("div",{className:"mobile-bottom-grid",children:[R.map(w=>{const m=w.icon,W=a===w.id&&!f;return e.jsxs("button",{type:"button",className:`mobile-tab-btn ${W?"active":""}`,onClick:()=>G(w.id),"aria-label":w.label,"aria-current":W?"page":void 0,children:[e.jsxs("div",{className:"mobile-tab-icon-box",children:[e.jsx(m,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"}),w.badge>0&&e.jsx("span",{className:"mobile-tab-badge",children:w.badge>99?"99+":w.badge})]}),e.jsx("span",{className:"mobile-tab-label",children:w.label})]},w.id)}),e.jsxs("button",{type:"button",className:`mobile-tab-btn ${y?"active":""}`,onClick:()=>j(w=>!w),"aria-label":"More navigation options","aria-expanded":f,children:[e.jsx("div",{className:"mobile-tab-icon-box",children:e.jsx(Ot,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"})}),e.jsx("span",{className:"mobile-tab-label",children:"More"})]})]})}),e.jsx("div",{className:`mobile-drawer-backdrop ${f?"open":""}`,onClick:()=>j(!1),"aria-hidden":!f}),e.jsx("aside",{className:`mobile-drawer ${f?"open":""}`,"aria-label":"Additional Navigation","aria-hidden":!f,children:e.jsxs("div",{className:"mobile-drawer-inner",children:[e.jsxs("div",{className:"mobile-drawer-header",children:[e.jsxs("div",{className:"mobile-drawer-header-left",children:[e.jsx("div",{className:"mobile-drawer-title",children:"ADSS Ruhuna"}),e.jsxs("div",{className:"mobile-drawer-subtitle",children:[e.jsx("span",{className:`dot ${o===null?"pending":o?"ok":"err"}`}),e.jsx("span",{children:o===null?"Syncing":o?"Synced":"Offline"})]})]}),e.jsx("button",{type:"button",className:"mobile-drawer-close-btn",onClick:()=>j(!1),"aria-label":"Close menu",children:e.jsx(me,{size:16,strokeWidth:1.5})})]}),d.role!=="guest"&&e.jsxs("div",{className:"mobile-drawer-profile-card",children:[e.jsx("div",{className:"mobile-drawer-avatar",children:v(d.name||d.email)}),e.jsxs("div",{className:"mobile-drawer-user-info",children:[e.jsx("div",{className:"mobile-drawer-user-name",children:d.preferredName||d.name||"Member"}),e.jsxs("div",{className:"mobile-drawer-user-meta",children:[e.jsx("span",{className:"mobile-drawer-role-badge",children:d.role?d.role.charAt(0).toUpperCase()+d.role.slice(1):"Member"}),d.stId&&e.jsx("span",{className:"mobile-drawer-stid",children:d.stId})]})]})]}),e.jsx("div",{className:"mobile-drawer-nav-scroll",children:t.map(w=>e.jsxs("div",{className:"mobile-drawer-group",children:[e.jsx("div",{className:"mobile-drawer-group-title",children:w.title}),e.jsx("div",{className:"mobile-drawer-group-items",children:w.items.map(m=>{const W=m.icon,E=a===m.id,q=m.id==="messages"&&c>0;return e.jsxs("button",{type:"button",className:`mobile-drawer-item ${E?"active":""}`,"aria-current":E?"page":void 0,onClick:()=>{n(m.id),j(!1)},children:[e.jsxs("div",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(W,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:m.label})]}),q&&e.jsx("span",{className:"mobile-drawer-badge",children:c>99?"99+":c})]},m.id)})})]},w.title))}),e.jsxs("div",{className:"mobile-drawer-footer",children:[e.jsxs("button",{type:"button",className:"mobile-drawer-action-row",onClick:r,"aria-pressed":s==="dark",children:[e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:s==="dark"?e.jsx(ct,{size:16,strokeWidth:1.5}):e.jsx(lt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:"Appearance"})]}),e.jsx("span",{className:"mobile-drawer-action-meta",children:s==="dark"?"Dark":"Light"})]}),e.jsx("button",{type:"button",className:"mobile-drawer-action-row is-danger",onClick:()=>{j(!1),d.role!=="guest"?z():(window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")))},children:e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(ht,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:d.role!=="guest"?"Sign out":"Sign in"})]})})]})]})})]})}const ia="bhanukadilshan2002@gmail.com";function oa({isOpen:a,onClose:n,session:t,isDark:d=!0}){const[c,s]=i.useState(""),[r,u]=i.useState(!1),[b,l]=i.useState(null);if(!a)return null;const z=async o=>{if(o.preventDefault(),!c.trim()){l({type:"error",text:"Please enter a message before sending."});return}u(!0),l(null);const g=new FormData;g.append("access_key","a550f902-9114-4a93-be4f-44fd2145d58e"),g.append("subject","Society Management System - Issue Report"),g.append("name",(t==null?void 0:t.name)||"Guest User"),g.append("email",(t==null?void 0:t.email)||"no-reply@society.com");const f=`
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
${c.trim()}
`;g.append("message",f);try{const v=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:g})).json();v.success?(l({type:"success",text:"Your message has been sent successfully!"}),s("")):l({type:"error",text:v.message||"Failed to send the email. Please try again."})}catch{l({type:"error",text:"A network error occurred. Please check your connection."})}finally{u(!1)}};return e.jsx("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",onClick:o=>{o.target===o.currentTarget&&n()},children:e.jsxs("div",{className:`w-full max-w-[620px] rounded-[10px] p-6 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-150 border ${d?"bg-[#121316] border-[#23252a] text-[#e5e5e6]":"bg-white border-gray-200 text-gray-900"}`,role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3",children:[e.jsx("span",{className:`text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono ${d?"text-[#8a8f98]":"text-gray-500"}`,children:"CONTACT FOR ISSUES"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-berkeley-mono ${d?"bg-[#18191c] border border-[#26282d] text-[#a0a5ad]":"bg-gray-100 border border-gray-200 text-gray-600"}`,children:ia}),e.jsx("button",{type:"button",onClick:n,className:`transition-colors cursor-pointer p-1 rounded ${d?"text-[#8a8f98] hover:text-white hover:bg-[#23252a]/60":"text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,title:"Close",children:e.jsx(me,{className:"w-4 h-4"})})]})]}),e.jsxs("p",{className:`text-[13.5px] leading-relaxed mb-4 ${d?"text-[#9da3ad]":"text-gray-600"}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`font-bold hover:underline ${d?"text-white":"text-gray-900"}`,children:"Bhanuka Dilshan"}),". If you encounter any bugs, issues, or have feedback, please write a message below to send an email."]}),b&&e.jsxs("div",{className:`p-3 rounded-[6px] mb-4 text-[12.5px] flex items-center gap-2 ${b.type==="success"?"bg-[#27a644]/15 border border-[#27a644]/30 text-[#4ade80]":"bg-[#eb5757]/15 border border-[#eb5757]/30 text-[#f87171]"}`,children:[b.type==="success"?e.jsx(Tt,{className:"w-4 h-4 flex-shrink-0"}):e.jsx(ot,{className:"w-4 h-4 flex-shrink-0"}),e.jsx("span",{children:b.text})]}),e.jsxs("form",{onSubmit:z,children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:`block text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono mb-2 ${d?"text-[#8a8f98]":"text-gray-600"}`,children:"SHORT MESSAGE"}),e.jsx("textarea",{rows:4,placeholder:"Write the issue shortly...",value:c,onChange:o=>s(o.target.value),disabled:r,className:`w-full rounded-[6px] p-3 text-[13.5px] focus:outline-none resize-y transition-colors border ${d?"bg-[#0d0e10] border-[#23252a] text-white placeholder:text-[#525866] focus:border-[#4b5563]":"bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"}`})]}),e.jsx("div",{className:"flex items-center justify-end",children:e.jsx("button",{type:"submit",disabled:r,className:`font-[510] text-[13px] px-4 py-2 rounded-[6px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${d?"bg-white hover:bg-[#e4e7eb] text-black":"bg-gray-900 hover:bg-black text-white"}`,children:r?"Sending...":"Send Email"})})]})]})})}function da({session:a,isDark:n,className:t=""}){const[d,c]=i.useState(!1),s=n!==void 0?n:typeof document<"u"?document.documentElement.classList.contains("dark"):!0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`text-center text-[12px] font-berkeley-mono transition-colors ${s?"text-[#62666d]":"text-gray-500"} ${t}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`underline transition-colors ${s?"text-[#8a8f98] hover:text-white":"text-gray-600 hover:text-gray-900"}`,children:"Bhanuka Dilshan"})," • ",e.jsx("button",{type:"button",onClick:()=>c(!0),className:`transition-colors duration-150 cursor-pointer inline-flex items-center ${s?"text-[#a3a9b8] hover:text-[#eef0f5]":"text-[#4b5565] hover:text-[#111827] font-medium"}`,children:"Contact for issues"})]}),e.jsx(oa,{isOpen:d,onClose:()=>c(!1),session:a,isDark:s})]})}const ca=i.lazy(()=>U(()=>import("./Login-D7AUGyG_.js"),__vite__mapDeps([0,1,2,3,4]))),la=i.lazy(()=>U(()=>import("./Register-DM0TQ-Dc.js"),__vite__mapDeps([5,1,6,7,2,3,4]))),Ke=i.lazy(()=>U(()=>import("./Dashboard-5z94iDDk.js"),__vite__mapDeps([8,1,9,10,2,3,4]))),ha=i.lazy(()=>U(()=>import("./Members-C9p1Ewzs.js"),__vite__mapDeps([11,1,12,7,2,13,3,4]))),pa=i.lazy(()=>U(()=>import("./Events-CB2bRwKI.js"),__vite__mapDeps([14,1,6,12,15,16,10,2,3,4]))),ma=i.lazy(()=>U(()=>import("./Attendance-BokuU2S4.js"),__vite__mapDeps([17,1,18,2,19,10,3,4]))),xa=i.lazy(()=>U(()=>import("./Committee-DXto9qyd.js"),__vite__mapDeps([20,1,12,18,2,10,3,4]))),ua=i.lazy(()=>U(()=>import("./Setup-CpCHcoH8.js"),__vite__mapDeps([21,1]))),ba=i.lazy(()=>U(()=>import("./Access-DMZBiFlF.js"),__vite__mapDeps([22,1,23,2,3,4]))),Ce=i.lazy(()=>U(()=>import("./MyInfo-DS0yU2uF.js"),__vite__mapDeps([24,1,9,6,7,2,3,4]))),ga=i.lazy(()=>U(()=>import("./Messages-Y9BzuMvj.js"),__vite__mapDeps([25,1,7,2,13,3,4]))),fa=i.lazy(()=>U(()=>import("./Tasks-DXGljxR4.js"),__vite__mapDeps([26,1,18,2,15,16,10,3,4]))),va=i.lazy(()=>U(()=>import("./Landing-Cjy1uX6h.js"),__vite__mapDeps([27,1,2,3,4]))),ya=i.lazy(()=>U(()=>import("./PublicEvent-stdqi1HP.js"),__vite__mapDeps([28,1,3,4,2]))),wa=i.lazy(()=>U(()=>import("./Notices-D-yu7x02.js"),__vite__mapDeps([29,1,12,30,10,2,4,3]))),ja=i.lazy(()=>U(()=>import("./PublicNotice-Cnxf0aam.js"),__vite__mapDeps([31,1,30,2,3,4]))),ka=i.lazy(()=>U(()=>import("./ScanAttendance-fDPOuHEU.js"),__vite__mapDeps([32,1,2,3,4]))),Na=i.lazy(()=>U(()=>import("./Letters-CGsBgaxz.js"),__vite__mapDeps([33,1,9,10,2,3,4]))),Qe=i.lazy(()=>U(()=>import("./AssistantPage-KPFcpgjO.js"),__vite__mapDeps([34,1,2,3,4]))),Xe=i.lazy(()=>U(()=>import("./PrivacyPolicy-Cw076up-.js"),__vite__mapDeps([35,1,2]))),Ze=i.lazy(()=>U(()=>import("./TermsOfService-DhkkJTc3.js"),__vite__mapDeps([36,1,2]))),_a=i.lazy(()=>U(()=>import("./Documents-ChAu-rVV.js"),__vite__mapDeps([37,1,12,23,10,2,3,4])));function Z(){return e.jsx("div",{style:{display:"flex",minHeight:"50vh",alignItems:"center",justifyContent:"center",width:"100%"},children:e.jsx("div",{style:{width:"32px",height:"32px",border:"2px solid rgba(129, 140, 248, 0.2)",borderTop:"2px solid #818cf8",borderRadius:"50%",animation:"spin 0.8s linear infinite"}})})}const gt=[{title:"Workspace",items:[{id:"dashboard",label:"Dashboard",icon:pt},{id:"notices",label:"Notices",icon:Ee},{id:"my_info",label:"My credentials",icon:Te},{id:"messages",label:"Messages",icon:Ae}]},{title:"Operations",items:[{id:"events",label:"Events",icon:we},{id:"attendance",label:"Attendance",icon:mt},{id:"committee",label:"Committee",icon:nt},{id:"letters",label:"Letter requests",icon:it},{id:"documents",label:"Documents",icon:rt}]},{title:"Directory",items:[{id:"members",label:"Members",icon:st},{id:"assistant",label:"Assistant",icon:Ie},{id:"access",label:"Access control",icon:Mt}]}],Sa=gt.flatMap(a=>a.items),et=a=>a==="admin"||a==="editor",Ca=(a,n,t)=>{if(!t)return[];const d=(a||"").trim().toUpperCase(),c=(n||"").trim().toLowerCase();if(Array.isArray(t))return t.some(r=>{const u=(r||"").trim();return d&&u.toUpperCase()===d||c&&u.toLowerCase()===c})?["Events","Budgets","Permissions","Guidance"]:[];if(typeof t=="object")for(const[s,r]of Object.entries(t)){const u=(s||"").trim();if(d&&u.toUpperCase()===d||c&&u.toLowerCase()===c)return Array.isArray(r)?r:[]}return[]},We="adss-profile-cache",Ea=()=>{try{const a=localStorage.getItem(We);return a?JSON.parse(a):null}catch{return null}},fe=a=>{try{localStorage.setItem(We,JSON.stringify(a))}catch{}},tt=()=>{try{localStorage.removeItem(We)}catch{}},Aa=()=>{var a;try{const n=localStorage.getItem("adss-auth");return n&&((a=JSON.parse(n))==null?void 0:a.user)}catch{return!1}},Ia=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",$a=()=>{try{const a=localStorage.getItem("theme");if(a==="light"||a==="dark")return a}catch{}return Ia()};function Ra(){const a=Ea(),n=Aa(),t=!!(a&&n&&a.userId&&a.userId===n.id&&(a.role!=="member"||a.stId)),[d,c]=i.useState($a),[s,r]=i.useState(()=>t&&a.role==="member"?"my_info":"dashboard"),[u,b]=i.useState(null),[l,z]=i.useState(()=>window.innerWidth>768),[o,g]=i.useState(()=>t?a:{role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),[f,j]=i.useState(!t),[v,p]=i.useState(!0),[C,k]=i.useState(!0),[R,D]=i.useState([]),[y,N]=i.useState(!1),[L,Y]=i.useState(0),[G,w]=i.useState(!1),[m,W]=i.useState(window.location.pathname),[E,q]=i.useState(window.location.hash);i.useEffect(()=>{const h=()=>{W(window.location.pathname),q(window.location.hash)};return window.addEventListener("popstate",h),window.addEventListener("hashchange",h),()=>{window.removeEventListener("popstate",h),window.removeEventListener("hashchange",h)}},[]);const se=m.startsWith("/event")||E.startsWith("#/event")||E.startsWith("#event"),re=m.startsWith("/notice")||E.startsWith("#/notice")||E.startsWith("#notice"),ne=m.startsWith("/scan-attendance")||E.startsWith("#/scan-attendance")||E.startsWith("#scan-attendance"),ie=m.startsWith("/assistant")||E.startsWith("#/assistant")||E.startsWith("#assistant"),oe=m.startsWith("/privacy")||E.startsWith("#/privacy")||E.startsWith("#privacy"),de=m.startsWith("/terms")||E.startsWith("#/terms")||E.startsWith("#terms"),x=m==="/login"||E==="#/login"||E==="#login",P=m==="/register"||E==="#/register"||E==="#register";i.useEffect(()=>{document.documentElement.classList.toggle("dark",d==="dark"),document.documentElement.setAttribute("data-theme",d),document.documentElement.style.background=d==="dark"?"#08090a":"#ffffff";const h=document.querySelector('meta[name="theme-color"]');h&&h.setAttribute("content",d==="dark"?"#08090a":"#ffffff")},[d]),i.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const h=window.matchMedia("(prefers-color-scheme: dark)"),A=S=>{try{const $=localStorage.getItem("theme");if($==="light"||$==="dark")return}catch{}c(S.matches?"dark":"light")};return h.addEventListener("change",A),()=>h.removeEventListener("change",A)},[]),i.useEffect(()=>{I.from("members").select("count",{count:"exact",head:!0}).then(({error:S})=>b(!S));const h=()=>{I.from("system_settings").select("key, value").in("key",["registration_enabled","ai_feature_enabled","document_access_members"]).then(({data:S})=>{if(S){const $=S.find(F=>F.key==="registration_enabled"),M=S.find(F=>F.key==="ai_feature_enabled"),B=S.find(F=>F.key==="document_access_members");if($&&p($.value==="true"),M&&k(M.value==="true"),B)try{const F=JSON.parse(B.value);D(F||{})}catch{D({})}}})};h();const A=I.channel("app-system-settings-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},S=>{const $=S.new;if(!$||!$.key){h();return}if($.key==="registration_enabled"&&p($.value==="true"),$.key==="ai_feature_enabled"&&k($.value==="true"),$.key==="document_access_members")try{const M=JSON.parse($.value);D(M||{})}catch{D({})}}).subscribe();return()=>{I.removeChannel(A)}},[]),i.useEffect(()=>{if(!o.stId){Y(0);return}const h=async()=>{const{data:S}=await I.from("messages").select("id",{count:"exact"}).eq("receiver_st_id",o.stId).eq("status","pending");Y((S==null?void 0:S.length)??0)};h();const A=I.channel(`nav-pending-${o.stId}`).on("postgres_changes",{event:"*",schema:"public",table:"messages"},()=>h()).subscribe();return()=>I.removeChannel(A)},[o.stId]),i.useEffect(()=>{let h=!0;(()=>{try{const M=new URLSearchParams(window.location.search),B=window.location.hash.startsWith("#")?window.location.hash.slice(1):"",F=new URLSearchParams(B),ee=M.get("error_description")||F.get("error_description"),O=M.get("error")||F.get("error");if(ee||O){const K=ee?decodeURIComponent(ee.replace(/\+/g," ")):O,ue=/database error|not registered|student id|registration/i.test(K),be={message:ue?"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.":K,showRegister:ue};sessionStorage.setItem("adss-login-error",JSON.stringify(be)),sessionStorage.removeItem("adss-google-signin-attempt"),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:be}))}}catch{}})();const S=async M=>{var ue,be,Be;const B=M==null?void 0:M.user;if(!B){h&&(g({role:"guest",stId:"",name:"",email:"",userId:""}),N(!1),r("dashboard"),j(!1));return}let F=!1;try{F=!!sessionStorage.getItem("adss-google-signin-attempt"),F&&sessionStorage.removeItem("adss-google-signin-attempt")}catch{}const ee=F||((ue=B.app_metadata)==null?void 0:ue.provider)==="google"||Array.isArray((be=B.app_metadata)==null?void 0:be.providers)&&B.app_metadata.providers.includes("google")&&((Be=B.app_metadata)==null?void 0:Be.provider)!=="email";let O=null;try{const _=sessionStorage.getItem("adss-google-pending-reg");_&&(O=JSON.parse(_),sessionStorage.removeItem("adss-google-pending-reg"))}catch{}if(O&&O.full_name){const _=O.member_type==="executive";window.__adssGoogleReg=I.rpc("complete_google_registration",{p_full_name:O.full_name,p_preferred_name:O.preferred_name||"",p_st_id:O.st_id||"",p_level:parseInt(O.level,10)||1,p_mobile:O.phone||"",p_membership_status:_?"executive":"member",p_member_function:_?O.executive_function||"":O.member_function||"",p_st_position:_?O.executive_manager||"":"Member",p_is_appeal:O.wants_appeal==="yes"}).then(te=>{if(te.error){console.error("Google registration failed:",te.error);try{localStorage.setItem("adss-google-reg-error",te.error.message)}catch{}alert("Registration could not be saved: "+te.error.message)}return te})}window.__adssGoogleReg&&(await window.__adssGoogleReg,O=O||{full_name:"done"});const{data:K}=await I.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();if(h){let _=K;if(O&&O.full_name){const{data:H}=await I.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",B.id).maybeSingle();H&&(_=H)}const te=((_==null?void 0:_.st_id)||"").trim();let le=te;const De=((_==null?void 0:_.email)||B.email||"").trim(),ge=(_==null?void 0:_.role)||"member";let ae=null,Le=null;if(De)try{const{data:H,error:Se}=await I.from("members").select("st_id, email").ilike("email",De).maybeSingle();ae=H||null,Le=Se||null}catch(H){Le=H}!le&&(ae!=null&&ae.st_id)&&(le=ae.st_id.trim(),I.rpc("sync_own_profile_st_id").then(()=>{},()=>{}));const wt=ge==="member"&&!Le&&(!(ae!=null&&ae.st_id)||!le||te&&te.toLowerCase()!==ae.st_id.trim().toLowerCase());if(ge==="member"&&(ee&&(wt||!le)||!le&&((_==null?void 0:_.status)==="pending"||!_))){const H={message:"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.",showRegister:!0};try{sessionStorage.setItem("adss-login-error",JSON.stringify(H))}catch{}try{await I.rpc("cleanup_unregistered_google_user")}catch{}tt();try{await I.auth.signOut()}catch{}h&&(g({role:"guest",stId:"",name:"",email:"",userId:""}),N(!1),j(!1),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:H})));return}const ze=(_==null?void 0:_.status)||(O?"pending":"approved"),Ue={role:ge,stId:le,name:(_==null?void 0:_.preferred_name)||(_==null?void 0:_.full_name)||B.email||"",fullName:(_==null?void 0:_.full_name)||"",preferredName:(_==null?void 0:_.preferred_name)||"",email:De,userId:B.id,status:ze};g(Ue),fe(Ue),N(!1),r(H=>ze==="pending"||ze==="pending_editor_review"?ge==="member"?"my_info":"dashboard":ge==="member"&&(H==="dashboard"||H==="members"||H==="access"||H==="letters"||H==="about")?"my_info":H==="about"?"dashboard":H),j(!1);const Ve=window.location.pathname,_e=window.location.hash;(Ve==="/login"||_e==="#/login"||_e==="#login"||Ve==="/register"||_e==="#/register"||_e==="#register")&&(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")))}};I.auth.getSession().then(({data:M})=>S(M.session));const{data:$}=I.auth.onAuthStateChange((M,B)=>{j(!0),S(B)});return()=>{h=!1,$.subscription.unsubscribe()}},[]),i.useEffect(()=>{if(!o.userId||o.status!=="pending"&&o.status!=="pending_editor_review")return;const h=I.channel(`profile-status-${o.userId}`).on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${o.userId}`},A=>{const S=A.new;if(S&&(S.status==="approved"||S.status==="active")){const $=S.role||o.role||"member",M={...o,status:S.status,role:$,stId:S.st_id||o.stId,name:S.preferred_name||S.full_name||o.name,fullName:S.full_name||o.fullName,preferredName:S.preferred_name||o.preferredName};fe(M),g(M),r($==="admin"||$==="editor"?"dashboard":"my_info")}}).subscribe();return()=>{I.removeChannel(h)}},[o.userId,o.status]);const Q=et(o.role),V=y&&Q?"member":o.role,T=et(V),J=T||C;i.useEffect(()=>{o.role==="guest"||o.status==="pending"||o.status==="pending_editor_review"||o.status==="rejected"||!T&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")&&r("my_info")},[s,T,o.role,o.status]);const X=h=>{r(!T&&(h==="dashboard"||h==="members"||h==="access"||h==="letters")?"my_info":h)},ke=!T&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")?Ce:{dashboard:Ke,notices:wa,members:ha,committee:xa,events:pa,attendance:ma,access:ba,setup:ua,my_info:Ce,profile:Ce,messages:ga,tasks:fa,letters:Na,assistant:Qe,privacy:Xe,terms:Ze,documents:_a}[s]||(T?Ke:Ce),$e=async()=>{var h;w(!0);try{const{data:A}=await I.auth.getSession(),S=(h=A==null?void 0:A.session)==null?void 0:h.user;if(S){const{data:$}=await I.from("profiles").select("id, status, role, st_id, full_name, preferred_name, email").eq("id",S.id).maybeSingle();if($){let M=($.st_id||o.stId||"").trim();const B=($.email||S.email||o.email||"").trim();if(!M&&B)try{const{data:K}=await I.from("members").select("st_id").ilike("email",B).maybeSingle();K!=null&&K.st_id&&(M=K.st_id.trim())}catch{}const F=$.role||"member",ee=$.status||"approved",O={...o,status:ee,role:F,stId:M,name:$.preferred_name||$.full_name||o.name,fullName:$.full_name||o.fullName||"",preferredName:$.preferred_name||o.preferredName||"",email:B,userId:S.id};fe(O),g(O),N(!1),ee!=="pending"&&ee!=="pending_editor_review"&&r(F==="admin"||F==="editor"?"dashboard":"my_info")}}}catch(A){console.error("Error refreshing status:",A)}finally{w(!1)}},xe=h=>V==="guest"?h.id==="privacy"||h.id==="terms"||h.id==="assistant"&&J:h.id==="access"?V==="admin":h.id==="letters"?T:h.id==="my_info"?!!o.stId:h.id==="members"?T:h.id==="assistant"?J:h.id==="documents"?T?!0:Ca(o.stId,o.email,R).length>0:T||h.id!=="dashboard";Sa.filter(xe);const Ne=gt.map(h=>({...h,items:h.items.filter(xe)})).filter(h=>h.items.length>0),ce=async()=>{tt(),await I.auth.signOut(),g({role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),N(!1),r("dashboard")},Re=()=>{c(h=>{const A=h==="dark"?"light":"dark";try{localStorage.setItem("theme",A)}catch{}return A})},yt=()=>{N(h=>{const A=!h;return A?(s==="dashboard"||s==="members"||s==="access")&&r("my_info"):s==="my_info"&&r("dashboard"),A})};if(se)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ya,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(re)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ja,{theme:d,onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ne)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ka,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(oe)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Xe,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(de)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Ze,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ie)return J?e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Qe,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},role:V,session:o,theme:d})}):e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"2rem",color:"var(--text)"},children:e.jsxs("div",{className:"card",style:{maxWidth:"440px",width:"100%",textAlign:"center",padding:"2.5rem 2rem",boxShadow:"var(--shadow-xl)"},children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"48px",color:"var(--amber)",marginBottom:"1rem"},children:"lock"}),e.jsx("h2",{style:{margin:"0 0 8px 0",fontSize:"20px"},children:"AI Assistant Disabled"}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"14px",margin:0,lineHeight:1.5},children:"The AI Assistant feature is currently disabled for members by an administrator."}),e.jsx("button",{className:"btn btn-primary",style:{marginTop:"1.5rem",width:"100%"},onClick:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},children:"Back to Home"})]})});if(x)return o.userId&&o.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ca,{theme:d,onNavigate:h=>{window.history.pushState({},"",h==="register"?"/register":"/"),window.dispatchEvent(new Event("popstate"))},onLoginSuccess:h=>{g(h),fe(h),N(!1);const A=h.role==="admin"||h.role==="editor";r(A?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(P)return o.userId&&o.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(la,{theme:d,regEnabled:v,onNavigate:h=>{window.history.pushState({},"",h==="login"?"/login":"/"),window.dispatchEvent(new Event("popstate"))},onRegisterSuccess:(h,A)=>{g(h),fe(h),N(!1);const S=h.role==="admin"||h.role==="editor";r(S?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(o.userId&&(o.status==="pending"||o.status==="pending_editor_review")){const h=o.status==="pending_editor_review";return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--amber)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:h?"rate_review":"hourglass_top"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:h?"Registration Under Editorial Review":"Registration Pending"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:h?"Your application and placement skills assessment have been submitted.":"Your account is currently under review by an administrator or editor."})]}),e.jsxs("div",{style:{textAlign:"left",marginBottom:"1.75rem",padding:"1rem 1.25rem",borderRadius:"12px",background:"rgba(0, 122, 255, 0.06)",border:"1px solid rgba(0, 122, 255, 0.18)",display:"flex",flexDirection:"column",gap:"10px",boxSizing:"border-box",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Name"}),e.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"var(--text)",wordBreak:"break-word"},children:o.name||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Student ID"}),e.jsx("span",{style:{fontSize:"13.5px",fontWeight:600,fontFamily:"var(--mono, monospace)",color:"var(--text)",wordBreak:"break-all"},children:o.stId||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Email"}),e.jsx("span",{style:{fontSize:"13.5px",color:"var(--text)",wordBreak:"break-all"},children:o.email||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px",paddingTop:"2px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Review Status"}),e.jsx("div",{children:e.jsx("span",{className:"badge badge-purple",style:{display:"inline-block",fontSize:"11px",fontWeight:600,letterSpacing:"0.04em",padding:"4px 10px",borderRadius:"6px"},children:h?"PENDING EDITORIAL REVIEW":(o.role||"MEMBER").toUpperCase()})})]})]}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",margin:"0 0 1.75rem 0",lineHeight:"1.6"},children:h?"Registration submitted for editorial review. Your functional team will be assigned by the executive committee based on your skills assessment.":"Once approved, you will be granted access to the society portal. Thank you for your patience!"}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",width:"100%"},children:[e.jsxs("button",{className:"btn btn-primary",type:"button",disabled:G,style:{minWidth:"140px",flex:"1 1 140px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:$e,children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"18px",animation:G?"spin 0.8s linear infinite":"none"},children:"refresh"}),G?"Checking...":"Refresh Status"]}),e.jsx("button",{className:"btn btn-ghost",type:"button",style:{minWidth:"100px",flex:"0 1 100px"},onClick:ce,children:"Logout"})]})]})})}return o.userId&&o.status==="rejected"?e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--red)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:"cancel"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:"Registration Rejected"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:"Your registration request has been rejected by the administrator or editor"})]}),e.jsx("div",{style:{textAlign:"center",marginBottom:"1.75rem",padding:"1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.2)"},children:e.jsx("p",{style:{margin:0,fontSize:"14px",fontWeight:"600",color:"var(--red)"},children:"Your registration has been rejected."})}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",marginBottom:"1.75rem",lineHeight:"1.6"},children:"Please contact the society administrators if you believe this was in error or if you need to submit correct information."}),e.jsx("div",{style:{display:"flex",gap:"10px",justifyContent:"center"},children:e.jsx("button",{className:"btn btn-ghost",type:"button",onClick:ce,children:"Logout"})})]})}):f&&!o.userId?e.jsxs("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",flexDirection:"column",position:"relative"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",borderRadius:"50%",animation:"spin 0.6s linear infinite",margin:"0 auto 12px"}}),e.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}),e.jsx("div",{style:{position:"fixed",bottom:"24px",left:0,right:0},children:e.jsx(da,{session:o})})]}):o.role==="guest"?e.jsxs(i.Suspense,{fallback:e.jsx(Z,{}),children:[e.jsx(va,{theme:d,onThemeToggle:Re,regEnabled:v,aiEnabled:J,onLoginClick:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},onRegisterClick:()=>{window.history.pushState({},"","/register"),window.dispatchEvent(new Event("popstate"))}}),J&&e.jsx(Ge,{role:"guest",session:o,theme:d,onNavigate:h=>{h==="assistant"?(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate"))):r(h)},currentPage:"landing"})]}):e.jsxs("div",{className:"app-shell",children:[e.jsx(na,{page:s,setPage:X,visibleSections:Ne,session:o,pendingMsgCount:L,theme:d,toggleTheme:Re,isRealStaff:Q,viewAsMember:y,handleToggleViewAsMember:yt,handleLogout:ce,connected:u,canAccessAi:J}),e.jsxs("aside",{className:`sidebar ${l?"open":"collapsed"}`,"aria-label":"Main navigation",children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsxs("div",{className:"sidebar-brand",children:[e.jsx("img",{src:`/${d==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"logo-img",alt:"ADSS Ruhuna"}),l&&e.jsx("div",{className:"logo-text",children:e.jsx("span",{className:"logo-title",children:"ADSS Ruhuna"})})]}),e.jsx("button",{type:"button",className:"sidebar-toggle",onClick:()=>z(!l),"aria-label":l?"Collapse sidebar":"Expand sidebar",title:l?"Collapse sidebar":"Expand sidebar",children:l?e.jsx(Wt,{size:16,strokeWidth:1.5}):e.jsx(Bt,{size:16,strokeWidth:1.5})})]}),e.jsxs("div",{className:"connection-badge",title:u===null?"Syncing":u?"Synced":"Offline",children:[e.jsx("span",{className:`dot ${u===null?"pending":u?"ok":"err"}`}),l&&e.jsx("span",{className:"connection-label",children:u===null?"Syncing":u?"Synced":"Offline"})]}),e.jsx("nav",{className:"sidebar-nav",children:Ne.map(h=>e.jsxs("div",{className:"sidebar-group",children:[l&&e.jsx("div",{className:"sidebar-group-title",children:h.title}),e.jsx("div",{className:"sidebar-group-items",children:h.items.map(A=>{const S=A.icon,$=s===A.id;return e.jsxs("button",{type:"button",className:`nav-item ${$?"active":""}`,"aria-current":$?"page":void 0,onClick:()=>{r(A.id),window.innerWidth<=768&&z(!1)},title:l?void 0:A.label,children:[e.jsx("span",{className:"nav-icon",children:e.jsx(S,{size:16,strokeWidth:1.5})}),l&&e.jsx("span",{className:"nav-label",children:A.label}),A.id==="messages"&&L>0&&l&&e.jsx("span",{className:"nav-badge-count",children:L>99?"99+":L}),A.id==="messages"&&L>0&&!l&&e.jsx("span",{className:"nav-badge-dot","aria-label":`${L} pending messages`})]},A.id)})})]},h.title))}),e.jsxs("div",{className:"sidebar-footer",children:[e.jsxs("button",{type:"button",className:"sidebar-action-row",onClick:Re,"aria-pressed":d==="dark",title:d==="dark"?"Switch to light theme":"Switch to dark theme",children:[e.jsx("span",{className:"nav-icon",children:d==="dark"?e.jsx(ct,{size:16,strokeWidth:1.5}):e.jsx(lt,{size:16,strokeWidth:1.5})}),l&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"nav-label",children:"Appearance"}),e.jsx("span",{className:"sidebar-action-meta",children:d==="dark"?"Dark":"Light"})]})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row is-danger",onClick:o.role!=="guest"?ce:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.innerWidth<=768&&z(!1)},title:o.role!=="guest"?"Sign out":"Sign in",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(ht,{size:16,strokeWidth:1.5})}),l&&e.jsx("span",{className:"nav-label",children:o.role!=="guest"?"Sign out":"Sign in"})]})]})]}),e.jsx("main",{className:"main-content",children:e.jsx("div",{className:"page-wrapper",children:e.jsx(ra,{onNavigate:X,children:e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ke,{onNavigate:X,isAdmin:T,role:V,session:o,theme:d,docAccessMembers:R,setDocAccessMembers:D})})},s)})}),J&&s!=="assistant"&&e.jsx(Ge,{role:V,session:o,onNavigate:X,currentPage:s,theme:d})]})}function Da({phone:a}){const[n,t]=i.useState(!1);if(!a)return e.jsx("span",{className:"text-muted",children:"Not provided"});const d=s=>{let r=s.replace(/\D/g,"");return r.startsWith("0")&&r.length===10&&(r="94"+r.substring(1)),`https://wa.me/${r}`},c=s=>`tel:${s.replace(/[^\d+]/g,"")}`;return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"contact-number-link",onClick:()=>t(!0),children:a}),n&&e.jsx("div",{className:"contact-choice-overlay",onClick:s=>s.target===s.currentTarget&&t(!1),children:e.jsxs("div",{className:"contact-choice-card",children:[e.jsxs("div",{className:"contact-choice-header",children:[e.jsx("h3",{className:"contact-choice-title",children:"Contact options"}),e.jsx("button",{type:"button",className:"contact-choice-close",onClick:()=>t(!1),"aria-label":"Close contact options",children:e.jsx(me,{className:"w-4 h-4",strokeWidth:1.5})})]}),e.jsxs("div",{className:"contact-choice-body",children:[e.jsxs("a",{href:c(a),className:"contact-choice-btn call",onClick:()=>t(!1),children:[e.jsx(xt,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"Call phone"})]}),e.jsxs("a",{href:d(a),target:"_blank",rel:"noopener noreferrer",className:"contact-choice-btn whatsapp",onClick:()=>t(!1),children:[e.jsx(Ie,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp message"})]})]})]})})]})}function La({stId:a,onClose:n}){var se,re,ne,ie,oe,de;const[t,d]=i.useState(null),[c,s]=i.useState(!0),[r,u]=i.useState("overview"),[b,l]=i.useState(null),[z,o]=i.useState(!1),g=(x,P)=>{x&&navigator.clipboard.writeText(x).then(()=>{l(P),setTimeout(()=>l(null),1800)})};if(i.useEffect(()=>{if(!a)return;let x=!0;const P=V=>{V.key==="Escape"&&(n==null||n())};return window.addEventListener("keydown",P),(async()=>{s(!0);try{const V=typeof a=="string"?a.trim():String(a),{data:T,error:J}=await I.from("members").select("*").eq("st_id",V).maybeSingle();if(J)throw J;if(!T){alert(`Student profile not found for ID: ${V}`),n==null||n();return}const X=T.st_id||V,{data:je,error:ke}=await I.from("oc").select("oc_position, apply_status, events(name, date), functions(function_name)").eq("st_id",X);if(ke)throw ke;const{data:$e,error:xe}=await I.from("attendance").select("attend, events(name, date)").eq("st_id",X);if(xe)throw xe;const{data:Ne,error:ce}=await I.from("letter_requests").select("id, st_id, name_on_letter, selected_events, additional_details, status, created_at").eq("st_id",X).order("created_at",{ascending:!1});ce&&console.warn("Could not fetch letter requests:",ce),x&&d({...T,oc:je||[],attendance:$e||[],letters:Ne||[]})}catch(V){x&&(alert("Error loading profile: "+V.message),n==null||n())}finally{x&&s(!1)}})(),()=>{x=!1,window.removeEventListener("keydown",P)}},[a,n]),!a)return null;const f=((se=t==null?void 0:t.attendance)==null?void 0:se.length)||0,j=((re=t==null?void 0:t.attendance)==null?void 0:re.filter(x=>x.attend==="YES").length)||0,v=f>0?Math.round(j/f*100):0,p=((ne=t==null?void 0:t.oc)==null?void 0:ne.length)||0,C=((ie=t==null?void 0:t.oc)==null?void 0:ie.filter(x=>x.apply_status==="Accept").length)||0,k=((oe=t==null?void 0:t.letters)==null?void 0:oe.length)||0,R=((de=t==null?void 0:t.letters)==null?void 0:de.filter(x=>x.status==="done"||x.status==="completed").length)||0,D=()=>{if(!t)return;const x=`Student Dossier: ${t.preferred_name||t.name}
ID: ${t.st_id}
Full Name: ${t.name||"—"}
Calling Name: ${t.preferred_name||"—"}
Academic Level: ${t.level?t.level>4?"Alumni":`Year ${t.level}`:"—"}
Society Position: ${t.st_position||"General Member"}
Division: ${t.member_function||"Unassigned"}
Email: ${t.email||"—"}
Phone: ${t.mobile_number||"—"}
Attendance Rate: ${v}% (${j}/${f} events)
Committee Roles: ${p} (${C} accepted)
Letter Requests: ${k} (${R} issued)
LinkedIn: ${t.linkedin_url||"None"}`;navigator.clipboard.writeText(x).then(()=>{o(!0),setTimeout(()=>o(!1),2e3)})},y=((t==null?void 0:t.mobile_number)||"").replace(/\D/g,""),N=y?`https://wa.me/${y.startsWith("0")?"94"+y.substring(1):y}`:null,L=t!=null&&t.linkedin_url?t.linkedin_url.trim().toLowerCase().startsWith("http")?t.linkedin_url.trim():`https://${t.linkedin_url.trim()}`:null,Y=x=>{if(!x)return"S";const P=x.trim().split(/\s+/);return P.length===1?P[0].substring(0,2).toUpperCase():(P[0][0]+P[P.length-1][0]).toUpperCase()},G=x=>{if(!x)return"—";const P=new Date(x);return Number.isNaN(P.getTime())?String(x):P.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})},w=(t==null?void 0:t.preferred_name)||(t==null?void 0:t.name)||"",m=!!(t!=null&&t.preferred_name)&&!!(t!=null&&t.name)&&t.preferred_name.trim()!==t.name.trim(),W=t!=null&&t.level?t.level>4?"Alumni":`Year ${t.level}`:null,E=[{id:"overview",label:"Overview",count:null},{id:"attendance",label:"Attendance",count:f},{id:"oc",label:"Committee",count:p},{id:"letters",label:"Letters",count:k}],q="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2557c7] dark:focus-visible:ring-[#5b8def] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ffffff] dark:focus-visible:ring-offset-[#141415]";return e.jsx("div",{className:"fixed inset-0 z-[120] bg-[#0f0f10]/45 dark:bg-[#0f0f10]/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto",onClick:x=>x.target===x.currentTarget&&(n==null?void 0:n()),role:"dialog","aria-modal":"true","aria-label":"Student dossier",children:e.jsxs("div",{className:"dossier-modal-enter font-['IBM_Plex_Sans',ui-sans-serif,system-ui,sans-serif] bg-[#ffffff] dark:bg-[#141415] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] w-full max-w-[680px] max-h-[90vh] flex flex-col overflow-hidden text-[#171717] dark:text-[#ededed] my-auto",children:[e.jsxs("div",{className:"px-6 py-4 border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#fafafa] dark:bg-[#19191b] flex items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[e.jsx("span",{className:"text-[13px] leading-[20px] font-medium text-[#525252] dark:text-[#a1a1a6]",children:"Student dossier"}),(t==null?void 0:t.st_id)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-3 bg-[#171717]/[0.14] dark:bg-[#ededed]/[0.14]"}),e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] truncate",children:t.st_id})]})]}),e.jsx("button",{type:"button",onClick:n,className:`w-8 h-8 rounded-[8px] text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-[#171717]/[0.05] dark:hover:bg-[#ededed]/[0.06] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center ${q}`,"aria-label":"Close student dossier",title:"Close (Esc)",children:e.jsx(me,{className:"w-4 h-4",strokeWidth:1.5})})]}),e.jsx("div",{className:"overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar",children:c||!t?e.jsxs("div",{className:"py-16 flex flex-col items-center justify-center gap-3 text-center",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-[#2557c7] dark:border-[#5b8def] border-t-transparent rounded-full animate-spin"}),e.jsx("p",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"Loading student record"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"dossier-hero flex flex-col sm:!flex-row gap-4 sm:gap-5 items-center sm:!items-center text-center sm:!text-left",children:[e.jsx("div",{className:"flex-shrink-0",children:t.profile_image_url?e.jsx("img",{src:t.profile_image_url,alt:w,className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] object-cover border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#f4f4f5] dark:bg-[#19191b]",onError:x=>{x.target.onerror=null,x.target.src="https://api.dicebear.com/7.x/initials/svg?seed="+encodeURIComponent(w)}}):e.jsx("div",{className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] bg-[#f4f4f5] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center justify-center adss-mono text-[24px] font-medium text-[#525252] dark:text-[#a1a1a6]",children:Y(w)})}),e.jsxs("div",{className:"dossier-hero-info flex-1 min-w-0 w-full space-y-2",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h1",{className:"text-[20px] sm:text-[22px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed] truncate",children:w}),m&&e.jsx("p",{className:"text-[13px] leading-[20px] text-[#525252] dark:text-[#a1a1a6] truncate",children:t.name})]}),e.jsxs("div",{className:"dossier-hero-row flex items-center justify-center sm:!justify-start gap-2 flex-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>g(t.st_id,"st_id"),className:`h-7 px-2 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] hover:bg-[#ededef] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#171717] dark:text-[#ededed] adss-mono text-[12px] leading-[16px] inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${q}`,title:"Copy student ID",children:[e.jsx("span",{children:t.st_id}),b==="st_id"?e.jsx(pe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ve,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5})]}),W&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:W}),t.st_position&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.st_position}),t.member_function&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.member_function})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Attendance rate"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsxs("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:[v,"%"]}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[j,"/",f," events"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Committee roles"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:p}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[C," accepted"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Letter requests"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:k}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[R," issued"]})]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[t.email?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2 min-w-0 max-w-full",children:[e.jsx(Ae,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("a",{href:`mailto:${t.email}`,className:`text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed] hover:text-[#2557c7] dark:hover:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] truncate max-w-[200px] ${q} rounded-[4px]`,title:`Email ${t.email}`,children:t.email}),e.jsx("button",{type:"button",onClick:()=>g(t.email,"email"),className:`w-6 h-6 rounded-[6px] text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-[#171717]/[0.05] dark:hover:bg-[#ededed]/[0.06] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center flex-shrink-0 ${q}`,"aria-label":"Copy email address",title:"Copy email",children:b==="email"?e.jsx(pe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(ve,{className:"w-4 h-4",strokeWidth:1.5})})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No email on file"}),t.mobile_number?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2",children:[e.jsx(xt,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("span",{className:"adss-mono text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed]",children:e.jsx(Da,{phone:t.mobile_number})}),N&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-4 bg-[#171717]/[0.12] dark:bg-[#ededed]/[0.12]"}),e.jsxs("a",{href:N,target:"_blank",rel:"noreferrer",className:`text-[12px] leading-[16px] font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#16a34a] dark:hover:text-[#4cc38a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1 rounded-[4px] ${q}`,title:"Message on WhatsApp",children:[e.jsx(Ie,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp"})]})]})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No phone on file"}),L&&e.jsxs("a",{href:L,target:"_blank",rel:"noreferrer",className:`h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] hover:bg-[#f4f4f5] dark:hover:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[13px] leading-[20px] font-medium text-[#2557c7] dark:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2 sm:ml-auto ${q}`,title:"Open LinkedIn profile",children:[e.jsx("span",{children:"LinkedIn"}),e.jsx(ut,{className:"w-4 h-4",strokeWidth:1.5})]})]}),e.jsxs("div",{children:[e.jsx("div",{role:"tablist","aria-label":"Dossier sections",className:"border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center gap-6 overflow-x-auto",children:E.map(x=>{const P=r===x.id;return e.jsxs("button",{type:"button",role:"tab","aria-selected":P,onClick:()=>u(x.id),className:`relative pb-3 text-[14px] leading-[20px] font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${q} ${P?"text-[#171717] dark:text-[#ededed]":"text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed]"}`,children:[e.jsx("span",{children:x.label}),x.count!==null&&e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] font-normal text-[#6e6e73] dark:text-[#85858b]",children:x.count}),P&&e.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-[2px] bg-[#2557c7] dark:bg-[#5b8def]"})]},x.id)})}),e.jsxs("div",{className:"pt-5",children:[r==="overview"&&e.jsxs("dl",{className:"grid grid-cols-1 sm:grid-cols-2 border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] bg-[#fafafa]/60 dark:bg-[#19191b]/60 divide-y divide-[#171717]/[0.08] dark:divide-[#ededed]/[0.08] sm:divide-y-0",children:[e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Full legal name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.name||"—"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Calling name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.preferred_name||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"Not provided"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Division"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.member_function||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"General pool"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Society position"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.st_position||"Active member"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Academic standing"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.level?t.level>4?"Alumni":`Undergraduate year ${t.level}`:"Undergraduate"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Registered"}),e.jsx("dd",{className:"adss-mono text-[13px] leading-[20px] text-[#525252] dark:text-[#a1a1a6]",children:t.created_at?G(t.created_at):"Not recorded"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:col-span-2",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Membership status"}),e.jsxs("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed] flex items-center justify-between gap-4",children:[e.jsx("span",{className:"capitalize",children:t.role||"Member"}),e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] font-normal text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:"w-1.5 h-1.5 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]"}),"Verified profile"]})]})]})]}),r==="attendance"&&e.jsx("div",{children:t.attendance.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No attendance records on file"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Date"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.attendance.map((x,P)=>{var V,T;const Q=x.attend==="YES";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsx("td",{className:"py-3 px-4 font-medium text-[#171717] dark:text-[#ededed]",children:((V=x.events)==null?void 0:V.name)||"Society session"}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap",children:G((T=x.events)==null?void 0:T.date)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q?"bg-[#16a34a] dark:bg-[#4cc38a]":"bg-[#dc2626] dark:bg-[#e5484d]"}`}),Q?"Attended":"Absent"]})})]},P)})})]})})})}),r==="oc"&&e.jsx("div",{children:t.oc.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No committee appointments logged"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event and team"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Role"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.oc.map((x,P)=>{var T,J;const Q=x.apply_status==="Accept"?"bg-[#16a34a] dark:bg-[#4cc38a]":x.apply_status==="Reject"?"bg-[#dc2626] dark:bg-[#e5484d]":x.apply_status==="Interview Scheduled"?"bg-[#2557c7] dark:bg-[#5b8def]":"bg-[#b45309] dark:bg-[#d9a036]",V=x.apply_status==="Accept"?"Accepted":x.apply_status==="Reject"?"Rejected":x.apply_status==="Interview Scheduled"?"Interview":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("span",{className:"font-medium text-[#171717] dark:text-[#ededed] block",children:((T=x.events)==null?void 0:T.name)||"Society event"}),e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:((J=x.functions)==null?void 0:J.function_name)||"General committee"})]}),e.jsx("td",{className:"py-3 px-4",children:e.jsx("div",{className:"flex flex-wrap gap-2",children:x.oc_position?x.oc_position.split(",").map((X,je)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:X.trim()},je)):e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Committee member"})})}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q}`}),V]})})]},P)})})]})})})}),r==="letters"&&e.jsx("div",{children:t.letters.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No letter requests submitted"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Document"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Submitted"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.letters.map(x=>{const P=x.status==="done"||x.status==="completed",Q=P?"bg-[#16a34a] dark:bg-[#4cc38a]":x.status==="inprogress"?"bg-[#2557c7] dark:bg-[#5b8def]":x.status==="rejected"?"bg-[#dc2626] dark:bg-[#e5484d]":"bg-[#b45309] dark:bg-[#d9a036]",V=P?"Issued":x.status==="inprogress"?"In progress":x.status==="rejected"?"Rejected":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("div",{className:"font-medium text-[#171717] dark:text-[#ededed]",children:"Appreciation letter"}),x.name_on_letter&&e.jsxs("div",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] mt-0.5",children:["Name on letter: ",x.name_on_letter]}),x.selected_events&&Array.isArray(x.selected_events)&&x.selected_events.length>0&&e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:x.selected_events.map((T,J)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:T},J))}),x.additional_details&&e.jsx("p",{className:"text-[12px] leading-[18px] text-[#6e6e73] dark:text-[#85858b] mt-2 line-clamp-2",children:x.additional_details})]}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap align-top",children:G(x.created_at)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap align-top",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q}`}),V]})})]},x.id)})})]})})})})]})]})]})}),e.jsxs("div",{className:"px-6 py-4 border-t border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#fafafa] dark:bg-[#19191b] flex items-center justify-between gap-4",children:[e.jsxs("div",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] hidden sm:flex items-center gap-2",children:[e.jsx("span",{children:"Press"}),e.jsx("kbd",{className:"adss-mono text-[11px] leading-[16px] px-1.5 py-0.5 rounded-[4px] bg-[#ffffff] dark:bg-[#232325] border border-[#171717]/[0.12] dark:border-[#ededed]/[0.12] text-[#525252] dark:text-[#a1a1a6]",children:"Esc"}),e.jsx("span",{children:"to close"})]}),e.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[t&&e.jsx("button",{type:"button",onClick:D,className:`h-9 px-4 rounded-[8px] bg-[#ffffff] dark:bg-[#232325] hover:bg-[#f4f4f5] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.10] dark:border-[#ededed]/[0.10] text-[#171717] dark:text-[#ededed] text-[13px] leading-[20px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center gap-2 ${q}`,children:z?e.jsxs(e.Fragment,{children:[e.jsx(pe,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ve,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5}),e.jsx("span",{children:"Copy summary"})]})}),e.jsx("button",{type:"button",onClick:n,className:`h-9 px-4 rounded-[8px] bg-[#171717] dark:bg-[#ededed] hover:bg-[#2c2c30] dark:hover:bg-[#ffffff] text-[#ffffff] dark:text-[#141415] text-[13px] leading-[20px] font-medium transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center ${q}`,children:"Done"})]})]})]})})}const ft=i.createContext({activeStudentId:null,openStudentProfile:()=>{},closeStudentProfile:()=>{}});function za({children:a}){const[n,t]=i.useState(null),d=i.useCallback(s=>{s&&typeof s=="string"?t(s.trim()):s&&t(String(s))},[]),c=i.useCallback(()=>{t(null)},[]);return e.jsxs(ft.Provider,{value:{activeStudentId:n,openStudentProfile:d,closeStudentProfile:c},children:[a,n&&e.jsx(La,{stId:n,onClose:c})]})}function Pa(){const a=i.useContext(ft);return a||{activeStudentId:null,openStudentProfile:n=>{console.warn("StudentProfileProvider missing, cannot open:",n)},closeStudentProfile:()=>{}}}function Ha({stId:a,name:n,subtext:t,showIcon:d=!0,showAvatar:c=!1,showId:s=!1,avatarUrl:r,className:u="",size:b="md",children:l}){const{openStudentProfile:z}=Pa(),o=n||l||(a?`Student (${a})`:"Unknown Student");if(!a)return e.jsx("span",{className:`text-gray-600 dark:text-[#8a8f98] font-[400] ${u}`,children:o});const g=v=>{v.stopPropagation(),z(a)},f={sm:"text-[12px] gap-1",md:"text-[13px] gap-1.5",lg:"text-[15px] gap-2"},j=v=>{if(!v)return"S";const p=v.trim().split(/\s+/);return p.length===1?p[0].substring(0,2).toUpperCase():(p[0][0]+p[p.length-1][0]).toUpperCase()};return e.jsxs("button",{type:"button",onClick:g,title:`Inspect Student Dossier (${a})`,className:`inline-flex items-center text-left group/student transition-all duration-150 rounded-[4px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 dark:focus:ring-[#e4f222]/50 ${f[b]||f.md} ${u}`,children:[c&&e.jsx("span",{className:"w-6 h-6 rounded-[4px] bg-gray-100 dark:bg-[#161718] border border-gray-200 dark:border-[#23252a] overflow-hidden flex items-center justify-center font-berkeley-mono text-[10px] text-gray-700 dark:text-[#ffffff] flex-shrink-0 group-hover/student:border-indigo-500/40 dark:group-hover/student:border-[#e4f222]/40 transition-colors",children:r?e.jsx("img",{src:r,alt:"",className:"w-full h-full object-cover"}):j(o)}),e.jsxs("span",{className:"flex flex-col min-w-0",children:[e.jsxs("span",{className:"flex items-center gap-1 leading-snug",children:[e.jsx("span",{className:"font-[510] text-gray-900 dark:text-[#ffffff] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] transition-colors truncate",children:o}),d&&e.jsx("span",{className:"inline-flex items-center text-gray-400 dark:text-[#62666d] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] group-hover/student:translate-x-0.5 transition-all flex-shrink-0","aria-hidden":"true",children:e.jsx(ut,{className:"w-2.5 h-2.5 opacity-60 group-hover/student:opacity-100"})})]}),(t||s)&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-gray-500 dark:text-[#8a8f98] group-hover/student:text-gray-700 dark:group-hover/student:text-[#d0d6e0] transition-colors truncate",children:t||a})]})]})}const vt=i.createContext(null),Oe=[{id:"cycle-2024-2025",name:"2024/2025",startDate:"2024-01-01",endDate:"2025-12-31",isActive:!0,isVisible:!0,description:"ADSS Academic Cycle 2024/2025"},{id:"cycle-2023-2024",name:"2023/2024",startDate:"2023-01-01",endDate:"2023-12-31",isActive:!1,isVisible:!0,description:"ADSS Academic Cycle 2023/2024"}];function Oa({children:a}){const[n,t]=i.useState(()=>{try{const p=localStorage.getItem("adss_cycles_cache");return p?JSON.parse(p):Oe}catch{return Oe}}),[d,c]=i.useState(()=>{try{return localStorage.getItem("adss_active_cycle_id")||"cycle-2024-2025"}catch{return"cycle-2024-2025"}}),[s,r]=i.useState(()=>{try{return localStorage.getItem("adss_selected_cycle_id")||"active"}catch{return"active"}}),[u,b]=i.useState(!0),l=i.useMemo(()=>n.find(p=>p.id===d||p.isActive)||n[0]||Oe[0],[n,d]),z=i.useMemo(()=>s==="all"?null:s==="active"?l:n.find(p=>p.id===s)||l,[n,s,l]),o=i.useMemo(()=>n.filter(p=>p.isVisible!==!1||p.id===(l==null?void 0:l.id)),[n,l]),g=i.useCallback(async()=>{try{const{data:p,error:C}=await I.from("system_settings").select("key, value").in("key",["academic_cycles","active_cycle_id"]);if(!C&&p&&p.length>0){const k=p.find(N=>N.key==="academic_cycles"),R=p.find(N=>N.key==="active_cycle_id");let D=null;if(k&&k.value)try{const N=JSON.parse(k.value);Array.isArray(N)&&N.length>0&&(D=N)}catch(N){console.error("Failed to parse academic_cycles:",N)}let y=(R==null?void 0:R.value)||null;if(D){if(!y){const N=D.find(L=>L.isActive);y=N?N.id:D[0].id}t(D),c(y);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(D)),localStorage.setItem("adss_active_cycle_id",y)}catch{}}}}catch(p){console.warn("Could not load cycles from DB, using fallback:",p)}finally{b(!1)}},[]);i.useEffect(()=>{g();const p=I.channel("system-settings-cycles-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},C=>{var R;const k=(R=C.new)==null?void 0:R.key;(k==="academic_cycles"||k==="active_cycle_id")&&g()}).subscribe();return()=>{I.removeChannel(p)}},[g]);const f=i.useCallback(p=>{r(p);try{localStorage.setItem("adss_selected_cycle_id",p)}catch{}},[]),j=i.useCallback((p,C=z)=>{if(!C)return!0;if(!p)return!1;try{let k="";return typeof p=="string"?k=p.substring(0,10):p instanceof Date?k=p.toISOString().substring(0,10):k=String(p).substring(0,10),!(C.startDate&&k<C.startDate||C.endDate&&k>C.endDate)}catch{return!0}},[z]),v=i.useCallback(async(p,C)=>{var k,R;try{const D=C||((k=p.find(Y=>Y.isActive))==null?void 0:k.id)||((R=p[0])==null?void 0:R.id),y=p.map(Y=>({...Y,isActive:Y.id===D})),[N,L]=await Promise.all([I.from("system_settings").upsert({key:"academic_cycles",value:JSON.stringify(y)},{onConflict:"key"}),I.from("system_settings").upsert({key:"active_cycle_id",value:D},{onConflict:"key"})]);if(N.error)throw N.error;if(L.error)throw L.error;t(y),c(D);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(y)),localStorage.setItem("adss_active_cycle_id",D)}catch{}return{success:!0}}catch(D){return console.error("Error saving cycles to system_settings:",D),{success:!1,error:D.message||"Failed to save cycles"}}},[]);return e.jsx(vt.Provider,{value:{cycles:n,visibleCycles:o,activeCycle:l,activeCycleId:d,selectedCycleId:s,selectedCycle:z,setSelectedCycleId:f,isWithinCycle:j,saveCycles:v,reloadCycles:g,loading:u},children:a})}function Ya(){const a=i.useContext(vt);if(!a)throw new Error("useCycle must be used within a CycleProvider");return a}Nt.createRoot(document.getElementById("root")).render(e.jsx(Me.StrictMode,{children:e.jsx(Oa,{children:e.jsx(za,{children:e.jsx(Jt,{children:e.jsx(Ra,{})})})})}));export{ye as A,sa as C,da as M,Da as P,Ha as S,La as a,Qt as b,Ya as c,qa as d,Pa as e,Fa as f,Ca as g,aa as r,I as s,Gt as u};
