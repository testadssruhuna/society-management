const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-Bz7gUzL9.js","assets/vendor-react-DFHPY69B.js","assets/vendor-icons-CcM8ZE3b.js","assets/vendor-supabase-DqvqN50L.js","assets/vendor-6pgEYSA5.js","assets/Register-CtXU8aox.js","assets/imageOptimizer-C6XJLj2L.js","assets/PlacementQuestionnaire-B4jXjRxD.js","assets/Dashboard-D00NGkiC.js","assets/queryCache-9w56PyI2.js","assets/CycleSelector-DSgiVfZG.js","assets/Members-oSydWSG1.js","assets/Pagination-kQxqtPAr.js","assets/NotionMemberFilter-Vl5CcGrW.js","assets/Events-zcGihMuf.js","assets/DatePicker-kEb5ri2t.js","assets/DatePicker-CPVejJYq.css","assets/Attendance-ee0kjjRh.js","assets/EventSelect-X7GxFQ20.js","assets/vendor-scanner-CRRJkh5G.js","assets/Committee-zD8aeWP7.js","assets/Setup-CpCHcoH8.js","assets/Access-Du_Qc5GQ.js","assets/documentService-DpR9trU4.js","assets/MyInfo-BNwKhLV8.js","assets/Messages-yMzw3iSj.js","assets/Tasks-gQQpaso8.js","assets/Landing-DJdNdcqQ.js","assets/PublicEvent-B44EuWtC.js","assets/Notices-BuOGqc5I.js","assets/vendor-markdown-C_9llh6Y.js","assets/PublicNotice-B9OaiKOh.js","assets/ScanAttendance-Ho7GV9F2.js","assets/Letters-BRbaGRod.js","assets/AssistantPage-DKt4HEJ6.js","assets/PrivacyPolicy-BRxyDzU_.js","assets/TermsOfService-hlAqA6If.js","assets/Documents-mFPDQMRl.js"])))=>i.map(i=>d[i]);
var wt=Object.defineProperty;var jt=(a,n,t)=>n in a?wt(a,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[n]=t;var Fe=(a,n,t)=>jt(a,typeof n!="symbol"?n+"":n,t);import{r as i,j as e,R as Me,c as kt}from"./vendor-react-DFHPY69B.js";import{c as Nt}from"./vendor-supabase-DqvqN50L.js";import{C as ve,an as tt,aN as at,T as st,g as rt,Q as nt,c as _t,q as it,k as le,x as be,aq as ot,at as St,P as Ct,E as Et,aE as At,aR as pe,aF as It,a9 as $t,aH as Rt,ap as zt,F as Lt,ag as ct,aC as dt,a7 as lt,$ as pt,aK as Oe,aa as Ee,a8 as Ae,h as mt,ad as Ie,r as Pt,az as Dt,ah as Wt,ai as Ot,ak as ht,G as xt}from"./vendor-icons-CcM8ZE3b.js";import"./vendor-6pgEYSA5.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const s of d)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&c(o)}).observe(document,{childList:!0,subtree:!0});function t(d){const s={};return d.integrity&&(s.integrity=d.integrity),d.referrerPolicy&&(s.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?s.credentials="include":d.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function c(d){if(d.ep)return;d.ep=!0;const s=t(d);fetch(d.href,s)}})();const Mt="modulepreload",Tt=function(a){return"/"+a},qe={},B=function(n,t,c){let d=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),x=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));d=Promise.allSettled(t.map(g=>{if(g=Tt(g),g in qe)return;qe[g]=!0;const l=g.endsWith(".css"),L=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${L}`))return;const r=document.createElement("link");if(r.rel=l?"stylesheet":Mt,l||(r.as="script"),r.crossOrigin="",r.href=g,x&&r.setAttribute("nonce",x),document.head.appendChild(r),l)return new Promise((y,u)=>{r.addEventListener("load",y),r.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${g}`)))})}))}function s(o){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=o,window.dispatchEvent(x),!x.defaultPrevented)throw o}return d.then(o=>{for(const x of o||[])x.status==="rejected"&&s(x.reason);return n().catch(s)})},Bt="https://zbhwelmxdgldbwbnsfhd.supabase.co",Ut="sb_publishable_xPa0SGJFvPb3bqtmcsRkSg_-MlmlDdR",A=Nt(Bt,Ut,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"adss-auth",storage:window.localStorage}}),He=6,Je=500;function Vt(a=[]){return(a.length>He?a.slice(a.length-He):a).filter(t=>t&&typeof t.text=="string"&&t.text.trim()).map(t=>{let c=t.text.replace(/```csv[\s\S]*?```/g,"[CSV exported]");return c.length>Je&&(c=`${c.slice(0,Je)}…`),{role:t.role==="model"?"model":"user",text:c}})}async function Ft(a,n=[],t="guest"){if(!a||!a.trim())return{success:!1,error:"Message cannot be empty."};const c=Vt(n);try{const{data:d,error:s}=await A.functions.invoke("chat-assistant",{body:{userMessage:a.trim(),history:c,userRole:t}});return s?{success:!1,error:s.message||"Failed to communicate with AI Assistant service."}:d||{success:!1,error:"No response received from AI Assistant service."}}catch(d){return{success:!1,error:d.message||"Unexpected error connecting to AI Assistant."}}}async function Ba({roleFilter:a="all",limit:n=100}={}){try{let t=A.from("ai_chat_logs").select("id, user_id, st_id, user_name, user_email, user_role, question, answer, tools_used, model_used, prompt_tokens, output_tokens, total_tokens, created_at").order("created_at",{ascending:!1}).limit(n);a==="students"?t=t.in("user_role",["member","guest"]):a==="member"||a==="guest"?t=t.eq("user_role",a):a==="staff"&&(t=t.in("user_role",["editor","admin"]));const{data:c,error:d}=await t;return d?{success:!1,error:d.message,code:d.code,logs:[]}:{success:!0,logs:c||[]}}catch(t){return{success:!1,error:t.message||"Failed to fetch Q&A logs.",logs:[]}}}async function Ua(a){try{const{error:n}=await A.from("ai_chat_logs").delete().eq("id",a);return n?{success:!1,error:n.message}:{success:!0}}catch(n){return{success:!1,error:n.message||"Failed to delete log."}}}const ut=i.createContext(null),De="adss_ai_assistant_history_v2";function qt({children:a,role:n="guest"}){const[t,c]=i.useState(()=>{try{const h=sessionStorage.getItem(De);return h?JSON.parse(h):[]}catch{return[]}}),[d,s]=i.useState(""),[o,x]=i.useState(!1),[g,l]=i.useState(!1);i.useEffect(()=>{try{sessionStorage.setItem(De,JSON.stringify(t))}catch{}},[t]);const L=i.useCallback(()=>{l(h=>!h)},[]),r=i.useCallback(()=>{l(!0)},[]),y=i.useCallback(()=>{l(!1)},[]),u=i.useCallback(()=>{c([]);try{sessionStorage.removeItem(De)}catch{}},[]),N=i.useCallback(async(h,I=n)=>{const S=h.trim();if(!S||o)return;const $={role:"user",text:S,id:`u-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})},R=t.map(w=>({role:w.role==="user"?"user":"model",text:w.text}));c(w=>[...w,$]),s(""),x(!0);try{const w=await Ft(S,R,I),C={role:"assistant",text:w.success?w.text:`${w.error??"Something went wrong. Please try again."}`,isError:!w.success,meta:w.success&&w.meta||null,id:`a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};c(U=>[...U,C])}catch{c(w=>[...w,{role:"assistant",text:"Unexpected error connecting to ADSS Intelligence. Please try again.",isError:!0,id:`err-${Date.now()}`,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}])}finally{x(!1)}},[o,t,n]),v={messages:t,input:d,setInput:s,loading:o,sendMessage:N,clearChat:u,isWidgetOpen:g,setIsWidgetOpen:l,toggleWidget:L,openWidget:r,closeWidget:y};return e.jsx(ut.Provider,{value:v,children:a})}function Ht(){const a=i.useContext(ut);if(!a)throw new Error("useAiChat must be used within an AiChatProvider");return a}function ge({size:a=18,className:n="",variant:t="brand",style:c={}}){const d="currentColor",s=t==="monochrome"?"currentColor":"var(--sb-accent, #5b8def)";return e.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:`adss-ai-icon ${n}`,style:{flexShrink:0,...c},"aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"4",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.85"}),e.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"21",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12",stroke:d,strokeWidth:"1.5",strokeOpacity:"0.3"}),e.jsx("rect",{x:"14.5",y:"6.5",width:"3",height:"3",rx:"0.75",fill:s}),e.jsx("circle",{cx:"7.5",cy:"16.5",r:"1.25",fill:d,fillOpacity:"0.55"})]})}const Jt={get_member_info:"Members DB",get_attendance_summary:"Attendance DB",get_member_events:"My Attendance DB",get_oc_applications:"Committee DB",get_my_tasks:"OC Tasks DB",export_attendance_csv:"CSV Export",get_notices:"Notices DB",get_my_letter_requests:"Letters DB",get_system_status:"Portal Settings",list_upcoming_events:"Events DB",search_society_documents:"Documents DB"};function Yt(a){return Jt[a]||a.replace(/_/g," ")}const Gt=[{title:"Upcoming events",short:"Open events and OC windows",text:"List all upcoming ADSS events and OC application windows",icon:ve},{title:"QR check-in",short:"Create a time-limited attendance QR",text:"How do I generate a time-limited QR code for event attendance?",icon:tt},{title:"Bulk CSV import",short:"Import members and handle duplicates",text:"How do I import society members via CSV and handle duplicates?",icon:at},{title:"Document access",short:"Upload files for officers only",text:"How do I upload documents and restrict access to officers only?",icon:st}],Kt=[{title:"Upcoming events",short:"See open ADSS events right now",text:"What upcoming ADSS events are open right now?",icon:ve},{title:"My attendance",short:"View my events and total count",text:"Show my event attendance history and total events attended",icon:tt},{title:"Apply for OC",short:"How to join an Organizing Committee",text:"How do I apply for an Organizing Committee (OC) position?",icon:rt},{title:"Official letters",short:"Request a certification letter",text:"How do I request an official ADSS certification letter?",icon:nt}];function Qt({filename:a="event_attendance.csv",csvData:n}){const[t,c]=i.useState(!1),d=Math.max(0,n.split(`
`).filter(o=>o.trim()).length-1),s=()=>{const o=new Blob([n],{type:"text/csv;charset=utf-8;"}),x=URL.createObjectURL(o),g=document.createElement("a");g.setAttribute("href",x),g.setAttribute("download",a),document.body.appendChild(g),g.click(),document.body.removeChild(g),URL.revokeObjectURL(x),c(!0),setTimeout(()=>c(!1),2500)};return e.jsx("div",{className:"chat-csv-wrapper",children:e.jsxs("button",{type:"button",onClick:s,className:"chat-csv-btn",title:"Download CSV",children:[e.jsx("div",{className:"chat-csv-icon-box",children:t?e.jsx(le,{size:16,strokeWidth:1.5,className:"chat-csv-icon--done"}):e.jsx(Ct,{size:16,strokeWidth:1.5,className:"chat-csv-icon"})}),e.jsxs("div",{className:"chat-csv-meta",children:[e.jsx("div",{className:"chat-csv-title",children:t?"Attendance CSV downloaded":"Download attendance CSV"}),e.jsxs("div",{className:"chat-csv-sub",children:[d," ",d===1?"record":"records"," · ",a]})]}),e.jsx(Et,{size:16,strokeWidth:1.5,className:"chat-csv-download-icon"})]})})}function Xt({code:a,lang:n="code"}){const[t,c]=i.useState(!1),d=async()=>{try{await navigator.clipboard.writeText(a),c(!0),setTimeout(()=>c(!1),2e3)}catch{}};return e.jsxs("div",{className:"chat-codeblock",children:[e.jsxs("div",{className:"chat-codeblock-header",children:[e.jsxs("div",{className:"chat-codeblock-label",children:[e.jsx(At,{size:14,strokeWidth:1.5}),e.jsx("span",{children:n||"code"})]}),e.jsxs("button",{type:"button",onClick:d,className:"chat-copy-code-btn",title:"Copy code",children:[t?e.jsx(le,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}):e.jsx(be,{size:14,strokeWidth:1.5}),e.jsx("span",{children:t?"Copied":"Copy"})]})]}),e.jsx("pre",{className:"chat-codeblock-content",children:e.jsx("code",{children:a})})]})}function de(a,n){const t=[],c=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(https?:\/\/[^\s<]+)/g;let d=0,s,o=0;for(;(s=c.exec(a))!==null;)s.index>d&&t.push(e.jsx("span",{children:a.slice(d,s.index)},`${n}-t-${o++}`)),s[1]!==void 0&&s[2]!==void 0?t.push(e.jsx("a",{href:s[2],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[1]},`${n}-a-${o++}`)):s[3]!==void 0?t.push(e.jsx("strong",{className:"chat-md-strong",children:s[3]},`${n}-b-${o++}`)):s[4]!==void 0?t.push(e.jsx("span",{className:"chat-md-em",children:s[4]},`${n}-i-${o++}`)):s[5]!==void 0?t.push(e.jsx("code",{className:"chat-inline-code",children:s[5]},`${n}-c-${o++}`)):s[6]!==void 0&&t.push(e.jsx("a",{href:s[6],target:"_blank",rel:"noopener noreferrer",className:"chat-md-link",children:s[6]},`${n}-u-${o++}`)),d=s.index+s[0].length;return d<a.length&&t.push(e.jsx("span",{children:a.slice(d)},`${n}-end-${o++}`)),t}function Zt(a){if(!a)return null;const n=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/g,t=[];let c=0,d;for(;(d=n.exec(a))!==null;){d.index>c&&t.push({type:"text",content:a.slice(c,d.index)});const s=(d[1]||"").toLowerCase(),o=d[2].trim(),x=s==="csv"||o.includes(",")&&(o.toLowerCase().includes("st id")||o.toLowerCase().includes("email")||o.toLowerCase().includes("attended"));t.push(x?{type:"csv",content:o}:{type:"code",lang:s||"code",content:o}),c=d.index+d[0].length}return c<a.length&&t.push({type:"text",content:a.slice(c)}),e.jsx("div",{className:"chat-md-root",children:t.map((s,o)=>{if(s.type==="csv")return e.jsx(Qt,{csvData:s.content},`csv-${o}`);if(s.type==="code")return e.jsx(Xt,{code:s.content,lang:s.lang},`code-${o}`);const x=s.content.split(`
`),g=[];let l=0;for(;l<x.length;){const L=x[l],r=L.trim();if(!r){l++;continue}if(r.startsWith("|")&&l+1<x.length&&/^\|?[\s:-]+\|[\s|:-]+$/.test(x[l+1].trim())){const u=h=>h.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(I=>I.trim()),N=u(L);l+=2;const v=[];for(;l<x.length&&x[l].trim().startsWith("|");)v.push(u(x[l])),l++;g.push(e.jsx("div",{className:"chat-md-table-wrap",children:e.jsxs("table",{className:"chat-md-table",children:[e.jsx("thead",{children:e.jsx("tr",{children:N.map((h,I)=>e.jsx("th",{children:de(h,`th-${o}-${l}-${I}`)},I))})}),e.jsx("tbody",{children:v.map((h,I)=>e.jsx("tr",{children:h.map((S,$)=>e.jsx("td",{children:de(S,`td-${o}-${l}-${I}-${$}`)},$))},I))})]})},`tbl-${o}-${l}`));continue}const y=r.match(/^#{1,4}\s+(.+)$/);if(y){g.push(e.jsx("div",{className:"chat-md-heading",children:de(y[1],`h-${o}-${l}`)},`h-${o}-${l}`)),l++;continue}if(r.startsWith("> ")){const u=[];for(;l<x.length&&x[l].trim().startsWith("> ");)u.push(x[l].trim().slice(2)),l++;g.push(e.jsx("blockquote",{className:"chat-md-quote",children:u.map((N,v)=>e.jsx("div",{children:de(N,`bq-${o}-${l}-${v}`)},v))},`bq-${o}-${l}`));continue}if(/^[-*•]\s+/.test(r)){const u=[];for(;l<x.length&&/^[-*•]\s+/.test(x[l].trim());)u.push(x[l].trim().replace(/^[-*•]\s+/,"")),l++;g.push(e.jsx("ul",{className:"chat-md-ul",children:u.map((N,v)=>e.jsx("li",{children:de(N,`ul-${o}-${l}-${v}`)},v))},`ul-${o}-${l}`));continue}if(/^\d+\.\s+/.test(r)){const u=[];for(;l<x.length&&/^\d+\.\s+/.test(x[l].trim());)u.push(x[l].trim().replace(/^\d+\.\s+/,"")),l++;g.push(e.jsx("ol",{className:"chat-md-ol",children:u.map((N,v)=>e.jsx("li",{children:de(N,`ol-${o}-${l}-${v}`)},v))},`ol-${o}-${l}`));continue}g.push(e.jsx("p",{className:"chat-md-p",children:de(r,`p-${o}-${l}`)},`p-${o}-${l}`)),l++}return e.jsx(Me.Fragment,{children:g},`seg-${o}`)})})}function ea({messages:a=[],loading:n=!1,input:t="",onInputChange:c,onSendMessage:d,role:s="guest",compact:o=!1,inputRef:x,className:g="",theme:l}){const L=i.useRef(null),r=i.useRef(null),y=x||r,[u,N]=i.useState(null),[v,h]=i.useState(!1),I=s==="admin"||s==="editor",S=I?Gt:Kt;i.useEffect(()=>{var b;(b=L.current)==null||b.scrollIntoView({behavior:"smooth"})},[a,n]),i.useEffect(()=>{const b=y.current;!b||b.tagName!=="TEXTAREA"||(b.style.height="auto",b.style.height=`${Math.min(b.scrollHeight,o?96:128)}px`)},[t,o,y]);const $=b=>{const f=b.trim();!f||n||v||(d(f,s),h(!0),setTimeout(()=>h(!1),1200))},R=b=>{b.preventDefault(),$(t)},w=b=>{b.key==="Enter"&&!b.shiftKey&&(b.preventDefault(),$(t))},C=async(b,f)=>{try{await navigator.clipboard.writeText(f),N(b),setTimeout(()=>N(null),2e3)}catch{}},U=b=>{var f;if(!(n||v)){for(let j=b-1;j>=0;j--)if(((f=a[j])==null?void 0:f.role)==="user"){$(a[j].text);break}}},Y=n||v||!t.trim();return e.jsxs("div",{className:`chat-conversation ${o?"chat-conv--compact":"chat-conv--full"} ${g}`,"data-theme":l,children:[e.jsxs("div",{className:"chat-conv-messages",role:"log","aria-live":"polite","aria-label":"Conversation history",children:[a.length===0&&!n&&e.jsxs("div",{className:"chat-conv-empty",children:[e.jsxs("div",{className:"chat-empty-header",children:[!o&&e.jsx("div",{className:"chat-conv-empty-icon-wrap","aria-hidden":"true",children:e.jsx(ge,{size:20,variant:"brand"})}),e.jsxs("div",{className:"chat-empty-copy",children:[e.jsx("h2",{className:"chat-conv-empty-title",children:o?"Ask ADSS Intelligence":"Society records and portal help"}),e.jsx("p",{className:"chat-conv-empty-sub",children:o?"Events, attendance, committee, and portal help":I?"Look up members, attendance, OC applications, or export CSVs":"Check events, your attendance, OC applications, or letters"})]})]}),e.jsx("div",{className:"chat-conv-chips",children:S.map((b,f)=>{const j=b.icon;return e.jsxs("button",{type:"button",className:"chat-conv-chip",onClick:()=>$(b.text),disabled:n||v,children:[e.jsx("div",{className:"chat-chip-icon","aria-hidden":"true",children:e.jsx(j,{size:16,strokeWidth:1.5})}),e.jsxs("div",{className:"chat-chip-body",children:[e.jsx("div",{className:"chat-chip-title",children:b.title}),e.jsx("div",{className:"chat-conv-chip-text",children:b.short})]}),e.jsx(_t,{size:16,strokeWidth:1.5,className:"chat-conv-chip-arrow"})]},f)})})]}),a.map((b,f)=>{var se,re,ne;const j=b.role==="user",G=b.id||`msg-${f}`,D=((se=b.meta)==null?void 0:se.toolsUsed)||[],H=(ne=(re=b.meta)==null?void 0:re.tokens)==null?void 0:ne.total;return e.jsxs("div",{className:`chat-conv-msg-row ${j?"chat-conv-msg-row--user":"chat-conv-msg-row--assistant"}`,children:[!j&&e.jsx("div",{className:"chat-conv-avatar-wrap",title:"ADSS Portal Intelligence","aria-hidden":"true",children:e.jsx(ge,{size:16,variant:"brand"})}),e.jsxs("div",{className:"chat-conv-msg-body",children:[e.jsx("div",{className:`chat-conv-bubble ${j?"chat-conv-bubble--user":b.isError?"chat-conv-bubble--error":"chat-conv-bubble--assistant"}`,children:j?e.jsx("span",{className:"whitespace-pre-wrap",children:b.text}):b.isError?e.jsxs("div",{className:"chat-error-inline",children:[e.jsx(it,{size:16,strokeWidth:1.5,className:"chat-error-icon"}),e.jsx("span",{children:b.text})]}):Zt(b.text)}),!j&&e.jsxs("div",{className:"chat-conv-msg-meta",children:[e.jsxs("div",{className:"chat-meta-ledger",children:[e.jsx("span",{className:"chat-conv-msg-time",children:b.timestamp||"Just now"}),D.length>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsx("div",{className:"chat-meta-sources",children:D.map(ie=>e.jsx("span",{className:"chat-source-tag",children:Yt(ie)},ie))})]}),H>0&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"chat-meta-sep","aria-hidden":"true",children:"·"}),e.jsxs("span",{className:"chat-meta-tokens",title:"Total tokens used for this response",children:[H.toLocaleString()," tok"]})]})]}),e.jsxs("div",{className:"chat-meta-actions",children:[e.jsx("button",{type:"button",onClick:()=>C(G,b.text),className:"chat-conv-copy-action",title:"Copy response",children:u===G?e.jsxs(e.Fragment,{children:[e.jsx(le,{size:14,strokeWidth:1.5,className:"chat-positive-icon"}),e.jsx("span",{className:"chat-positive-text",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(be,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:()=>U(f),className:"chat-conv-copy-action",disabled:n||v,title:"Ask again",children:[e.jsx(ot,{size:14,strokeWidth:1.5}),e.jsx("span",{children:"Retry"})]})]})]})]})]},G)}),n&&e.jsxs("div",{className:"chat-conv-msg-row chat-conv-msg-row--assistant",children:[e.jsx("div",{className:"chat-conv-avatar-wrap","aria-hidden":"true",children:e.jsx(ge,{size:16,variant:"brand"})}),e.jsx("div",{className:"chat-conv-msg-body",children:e.jsxs("div",{className:"chat-conv-bubble chat-conv-bubble--assistant chat-conv-thinking-card",children:[e.jsxs("div",{className:"chat-thinking-head",children:[e.jsx("span",{className:"chat-live-dot","aria-hidden":"true"}),e.jsx("span",{className:"chat-thinking-text",children:"Querying society records"})]}),e.jsxs("div",{className:"chat-shimmer-lines",children:[e.jsx("div",{className:"chat-shimmer-bar",style:{width:"84%"}}),e.jsx("div",{className:"chat-shimmer-bar",style:{width:"56%"}})]})]})})]}),e.jsx("div",{ref:L})]}),e.jsx("form",{className:"chat-conv-input-bar",onSubmit:R,children:e.jsxs("div",{className:"chat-conv-input-wrapper",children:[e.jsx("textarea",{ref:y,rows:1,className:"chat-conv-input",placeholder:v?"Ready in a moment":n?"Querying society records":"Ask about events, attendance, or records",value:t,onChange:b=>c(b.target.value),onKeyDown:w,disabled:n||v,"aria-label":"Message ADSS Portal Intelligence"}),e.jsxs("div",{className:"chat-composer-right",children:[!o&&e.jsx("kbd",{className:"chat-enter-hint",children:"Enter"}),e.jsx("button",{type:"submit",className:"chat-conv-send-btn",disabled:Y,"aria-label":"Send message",title:"Send message",children:e.jsx(St,{size:16,strokeWidth:1.5})})]})]})}),e.jsx("style",{children:`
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
      `})]})}function Ye({role:a="guest",session:n={},onNavigate:t,theme:c}){const d=(n==null?void 0:n.role)||a||"guest",{messages:s,input:o,setInput:x,loading:g,sendMessage:l,clearChat:L,isWidgetOpen:r,toggleWidget:y,closeWidget:u}=Ht(),N=i.useRef(null),v=i.useRef(null),h=i.useRef(null);i.useEffect(()=>{r&&setTimeout(()=>{var R;return(R=v.current)==null?void 0:R.focus()},100)},[r]),i.useEffect(()=>{const R=w=>{var C;if((w.ctrlKey||w.metaKey)&&w.key==="/"){w.preventDefault(),y();return}w.key==="Escape"&&r&&(u(),(C=h.current)==null||C.focus())};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[r,y,u]);const I=()=>{u(),t?t("assistant"):(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate")))},S=()=>{s.length!==0&&window.confirm("Clear the current conversation?")&&L()},$=d==="admin"?"Admin":d==="editor"?"Editor":d==="member"?"Member":"Guest";return e.jsxs("div",{className:"adss-ai-widget-root","data-theme":c,children:[e.jsx("div",{className:"adss-ai-trigger-container",children:e.jsxs("button",{ref:h,id:"adss-ai-widget-toggle",type:"button",className:`adss-ai-trigger-btn ${r?"adss-ai-trigger-btn--open":""}`,onClick:y,"aria-label":r?"Close ADSS Portal Intelligence":"Open ADSS Portal Intelligence","aria-expanded":r,"aria-controls":"adss-ai-widget-panel",title:"ADSS Portal Intelligence (Ctrl+/)",children:[r?e.jsx(pe,{size:18,strokeWidth:1.5}):e.jsx(ge,{size:20,variant:"brand"}),!r&&e.jsxs("div",{className:"adss-ai-trigger-tooltip","aria-hidden":"true",children:[e.jsx("span",{className:"adss-ai-tooltip-text",children:"ADSS Intelligence"}),e.jsx("kbd",{className:"adss-ai-shortcut-keycap",children:"Ctrl /"})]})]})}),e.jsxs("div",{id:"adss-ai-widget-panel",ref:N,className:`adss-ai-panel ${r?"adss-ai-panel--open":""}`,"data-theme":c,role:"dialog","aria-modal":"true","aria-label":"ADSS Portal Intelligence",children:[e.jsx("div",{className:"adss-ai-mobile-handle"}),e.jsxs("div",{className:"adss-ai-header",children:[e.jsxs("div",{className:"adss-ai-header-left",children:[e.jsx("div",{className:"adss-ai-header-emblem","aria-hidden":"true",children:e.jsx(ge,{size:16,variant:"brand"})}),e.jsxs("div",{className:"adss-ai-title-row",children:[e.jsx("h3",{className:"adss-ai-title",children:"ADSS Intelligence"}),e.jsx("span",{className:"adss-ai-role-meta",children:$})]})]}),e.jsxs("div",{className:"adss-ai-header-actions",children:[s.length>0&&e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:S,title:"New chat","aria-label":"Clear conversation history",children:e.jsx(It,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:I,title:"Open full workspace","aria-label":"Open full workspace",children:e.jsx($t,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"adss-ai-action-btn",onClick:u,title:"Close (Esc)","aria-label":"Close assistant",children:e.jsx(pe,{size:16,strokeWidth:1.5})})]})]}),e.jsx("div",{className:"adss-ai-content",children:e.jsx(ea,{messages:s,loading:g,input:o,onInputChange:x,onSendMessage:l,compact:!0,inputRef:v,role:d,userName:(n==null?void 0:n.name)||"",theme:c})})]}),r&&e.jsx("div",{className:"adss-ai-backdrop",onClick:u,"aria-hidden":"true"}),e.jsx("style",{children:`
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

        .adss-ai-trigger-btn--open {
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
      `})]})}class ta extends Me.Component{constructor(t){super(t);Fe(this,"handleReset",()=>{this.setState({hasError:!1,error:null}),this.props.onReset&&this.props.onReset()});this.state={hasError:!1,error:null}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,c){console.error("ErrorBoundary caught an error:",t,c)}render(){return this.state.hasError?e.jsxs("div",{className:"p-8 my-6 max-w-xl mx-auto rounded-[12px] bg-[#0f1011] border border-[#eb5757]/30 text-[#ffffff] space-y-4 shadow-2xl",children:[e.jsxs("div",{className:"flex items-center gap-2.5 text-[#eb5757] pb-2 border-b border-[#23252a]",children:[e.jsx(Rt,{className:"w-5 h-5 flex-shrink-0"}),e.jsx("h3",{className:"text-[15px] font-[510] tracking-tight",children:"Section Encountered an Error"})]}),e.jsx("p",{className:"text-[12px] text-[#8a8f98] leading-relaxed",children:"An unexpected error occurred while rendering this section. You can retry rendering or return to the main dashboard."}),this.state.error&&e.jsx("pre",{className:"p-3 rounded-[6px] bg-[#161718] border border-[#23252a] text-[11px] font-berkeley-mono text-[#eb5757] overflow-x-auto whitespace-pre-wrap break-all",children:this.state.error.message||String(this.state.error)}),e.jsxs("div",{className:"flex items-center gap-2.5 pt-2",children:[e.jsxs("button",{onClick:this.handleReset,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#e4f222] text-[#08090a] text-[12px] font-[510] hover:bg-[#d8e61e] transition-colors cursor-pointer",children:[e.jsx(zt,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Retry View"})]}),e.jsxs("button",{onClick:()=>{this.handleReset(),this.props.onNavigate?this.props.onNavigate("dashboard"):typeof window<"u"&&window.location.reload()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-[#161718] border border-[#23252a] text-[#d0d6e0] text-[12px] hover:bg-[#23252a] transition-colors cursor-pointer",children:[e.jsx(ot,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Back to Dashboard"})]})]})]}):this.props.children}}function aa({page:a,setPage:n,visibleSections:t=[],session:c={},pendingMsgCount:d=0,theme:s="dark",toggleTheme:o,isRealStaff:x=!1,viewAsMember:g=!1,handleToggleViewAsMember:l,handleLogout:L,connected:r=null,canAccessAi:y=!1}){const[u,N]=i.useState(!1);i.useEffect(()=>{const f=j=>{j.key==="Escape"&&u&&N(!1)};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[u]),i.useEffect(()=>(u?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[u]);const v=f=>{if(!f)return"U";const j=f.trim().split(/\s+/);return j.length===1?j[0].substring(0,2).toUpperCase():(j[0][0]+j[j.length-1][0]).toUpperCase()},h=c.role==="admin"||c.role==="editor",I=c.role==="member",S=!!c.stId;let $=[];h&&!g?$=[{id:"dashboard",label:"Dashboard",icon:pt},{id:"my_info",label:"My info",icon:Oe},{id:"notices",label:"Notices",icon:Ee},{id:"messages",label:"Messages",icon:Ae,badge:d}]:I||g?$=[{id:"attendance",label:"Attendance",icon:mt},{id:S?"my_info":"events",label:S?"My info":"Events",icon:S?Oe:ve},{id:"notices",label:"Notices",icon:Ee},{id:"messages",label:"Messages",icon:Ae,badge:d}]:$=[{id:"events",label:"Events",icon:ve},{id:"notices",label:"Notices",icon:Ee},{id:"assistant",label:"Assistant",icon:Ie}];const w=!new Set($.map(f=>f.id)).has(a)||u,U=t.flatMap(f=>f.items).find(f=>f.id===a),Y=U?U.label:a?String(a).replace(/_/g," "):h&&!g?"Dashboard":"Attendance",b=f=>{N(!1),n(f)};return e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mobile-topbar",role:"banner",children:[e.jsxs("div",{className:"mobile-topbar-left cursor-pointer",onClick:()=>b(h&&!g?"dashboard":"attendance"),children:[e.jsx("img",{src:`/${s==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"mobile-topbar-logo",alt:"ADSS"}),e.jsxs("div",{className:"mobile-topbar-title-wrap",children:[e.jsx("div",{className:"mobile-topbar-brand",children:"ADSS Ruhuna"}),e.jsx("div",{className:"mobile-topbar-page",children:Y})]})]}),e.jsx("div",{className:"mobile-topbar-right",children:e.jsx("div",{className:"mobile-telemetry-dot",title:r===null?"Syncing":r?"Synced":"Offline",children:e.jsx("span",{className:`dot ${r===null?"pending":r?"ok":"err"}`})})})]}),e.jsx("nav",{className:"mobile-bottom-bar",role:"navigation","aria-label":"Mobile Navigation",children:e.jsxs("div",{className:"mobile-bottom-grid",children:[$.map(f=>{const j=f.icon,G=a===f.id&&!u;return e.jsxs("button",{type:"button",className:`mobile-tab-btn ${G?"active":""}`,onClick:()=>b(f.id),"aria-label":f.label,"aria-current":G?"page":void 0,children:[e.jsxs("div",{className:"mobile-tab-icon-box",children:[e.jsx(j,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"}),f.badge>0&&e.jsx("span",{className:"mobile-tab-badge",children:f.badge>99?"99+":f.badge})]}),e.jsx("span",{className:"mobile-tab-label",children:f.label})]},f.id)}),e.jsxs("button",{type:"button",className:`mobile-tab-btn ${w?"active":""}`,onClick:()=>N(f=>!f),"aria-label":"More navigation options","aria-expanded":u,children:[e.jsx("div",{className:"mobile-tab-icon-box",children:e.jsx(Lt,{size:18,strokeWidth:1.5,className:"mobile-tab-icon"})}),e.jsx("span",{className:"mobile-tab-label",children:"More"})]})]})}),e.jsx("div",{className:`mobile-drawer-backdrop ${u?"open":""}`,onClick:()=>N(!1),"aria-hidden":!u}),e.jsx("aside",{className:`mobile-drawer ${u?"open":""}`,"aria-label":"Additional Navigation","aria-hidden":!u,children:e.jsxs("div",{className:"mobile-drawer-inner",children:[e.jsxs("div",{className:"mobile-drawer-header",children:[e.jsxs("div",{className:"mobile-drawer-header-left",children:[e.jsx("div",{className:"mobile-drawer-title",children:"ADSS Ruhuna"}),e.jsxs("div",{className:"mobile-drawer-subtitle",children:[e.jsx("span",{className:`dot ${r===null?"pending":r?"ok":"err"}`}),e.jsx("span",{children:r===null?"Syncing":r?"Synced":"Offline"})]})]}),e.jsx("button",{type:"button",className:"mobile-drawer-close-btn",onClick:()=>N(!1),"aria-label":"Close menu",children:e.jsx(pe,{size:16,strokeWidth:1.5})})]}),c.role!=="guest"&&e.jsxs("div",{className:"mobile-drawer-profile-card",children:[e.jsx("div",{className:"mobile-drawer-avatar",children:v(c.name||c.email)}),e.jsxs("div",{className:"mobile-drawer-user-info",children:[e.jsx("div",{className:"mobile-drawer-user-name",children:c.preferredName||c.name||"Member"}),e.jsxs("div",{className:"mobile-drawer-user-meta",children:[e.jsx("span",{className:"mobile-drawer-role-badge",children:c.role?c.role.charAt(0).toUpperCase()+c.role.slice(1):"Member"}),c.stId&&e.jsx("span",{className:"mobile-drawer-stid",children:c.stId})]})]})]}),e.jsx("div",{className:"mobile-drawer-nav-scroll",children:t.map(f=>e.jsxs("div",{className:"mobile-drawer-group",children:[e.jsx("div",{className:"mobile-drawer-group-title",children:f.title}),e.jsx("div",{className:"mobile-drawer-group-items",children:f.items.map(j=>{const G=j.icon,D=a===j.id,H=j.id==="messages"&&d>0;return e.jsxs("button",{type:"button",className:`mobile-drawer-item ${D?"active":""}`,"aria-current":D?"page":void 0,onClick:()=>{n(j.id),N(!1)},children:[e.jsxs("div",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(G,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:j.label})]}),H&&e.jsx("span",{className:"mobile-drawer-badge",children:d>99?"99+":d})]},j.id)})})]},f.title))}),e.jsxs("div",{className:"mobile-drawer-footer",children:[e.jsxs("button",{type:"button",className:"mobile-drawer-action-row",onClick:o,"aria-pressed":s==="dark",children:[e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:s==="dark"?e.jsx(ct,{size:16,strokeWidth:1.5}):e.jsx(dt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:"Appearance"})]}),e.jsx("span",{className:"mobile-drawer-action-meta",children:s==="dark"?"Dark":"Light"})]}),e.jsx("button",{type:"button",className:"mobile-drawer-action-row is-danger",onClick:()=>{N(!1),c.role!=="guest"?L():(window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")))},children:e.jsxs("span",{className:"mobile-drawer-item-left",children:[e.jsx("span",{className:"mobile-drawer-item-icon",children:e.jsx(lt,{size:16,strokeWidth:1.5})}),e.jsx("span",{className:"mobile-drawer-item-label",children:c.role!=="guest"?"Sign out":"Sign in"})]})})]})]})})]})}const sa="bhanukadilshan2002@gmail.com";function ra({isOpen:a,onClose:n,session:t,isDark:c=!0}){const[d,s]=i.useState(""),[o,x]=i.useState(!1),[g,l]=i.useState(null);if(!a)return null;const L=async r=>{if(r.preventDefault(),!d.trim()){l({type:"error",text:"Please enter a message before sending."});return}x(!0),l(null);const y=new FormData;y.append("access_key","a550f902-9114-4a93-be4f-44fd2145d58e"),y.append("subject","Society Management System - Issue Report"),y.append("name",(t==null?void 0:t.name)||"Guest User"),y.append("email",(t==null?void 0:t.email)||"no-reply@society.com");const u=`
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
`;y.append("message",u);try{const v=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:y})).json();v.success?(l({type:"success",text:"Your message has been sent successfully!"}),s("")):l({type:"error",text:v.message||"Failed to send the email. Please try again."})}catch{l({type:"error",text:"A network error occurred. Please check your connection."})}finally{x(!1)}};return e.jsx("div",{className:"fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",onClick:r=>{r.target===r.currentTarget&&n()},children:e.jsxs("div",{className:`w-full max-w-[620px] rounded-[10px] p-6 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-150 border ${c?"bg-[#121316] border-[#23252a] text-[#e5e5e6]":"bg-white border-gray-200 text-gray-900"}`,role:"dialog","aria-modal":"true",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3",children:[e.jsx("span",{className:`text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono ${c?"text-[#8a8f98]":"text-gray-500"}`,children:"CONTACT FOR ISSUES"}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-berkeley-mono ${c?"bg-[#18191c] border border-[#26282d] text-[#a0a5ad]":"bg-gray-100 border border-gray-200 text-gray-600"}`,children:sa}),e.jsx("button",{type:"button",onClick:n,className:`transition-colors cursor-pointer p-1 rounded ${c?"text-[#8a8f98] hover:text-white hover:bg-[#23252a]/60":"text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,title:"Close",children:e.jsx(pe,{className:"w-4 h-4"})})]})]}),e.jsxs("p",{className:`text-[13.5px] leading-relaxed mb-4 ${c?"text-[#9da3ad]":"text-gray-600"}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`font-bold hover:underline ${c?"text-white":"text-gray-900"}`,children:"Bhanuka Dilshan"}),". If you encounter any bugs, issues, or have feedback, please write a message below to send an email."]}),g&&e.jsxs("div",{className:`p-3 rounded-[6px] mb-4 text-[12.5px] flex items-center gap-2 ${g.type==="success"?"bg-[#27a644]/15 border border-[#27a644]/30 text-[#4ade80]":"bg-[#eb5757]/15 border border-[#eb5757]/30 text-[#f87171]"}`,children:[g.type==="success"?e.jsx(Pt,{className:"w-4 h-4 flex-shrink-0"}):e.jsx(it,{className:"w-4 h-4 flex-shrink-0"}),e.jsx("span",{children:g.text})]}),e.jsxs("form",{onSubmit:L,children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:`block text-[11px] font-semibold tracking-wider uppercase font-berkeley-mono mb-2 ${c?"text-[#8a8f98]":"text-gray-600"}`,children:"SHORT MESSAGE"}),e.jsx("textarea",{rows:4,placeholder:"Write the issue shortly...",value:d,onChange:r=>s(r.target.value),disabled:o,className:`w-full rounded-[6px] p-3 text-[13.5px] focus:outline-none resize-y transition-colors border ${c?"bg-[#0d0e10] border-[#23252a] text-white placeholder:text-[#525866] focus:border-[#4b5563]":"bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500"}`})]}),e.jsx("div",{className:"flex items-center justify-end",children:e.jsx("button",{type:"submit",disabled:o,className:`font-[510] text-[13px] px-4 py-2 rounded-[6px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${c?"bg-white hover:bg-[#e4e7eb] text-black":"bg-gray-900 hover:bg-black text-white"}`,children:o?"Sending...":"Send Email"})})]})]})})}function na({session:a,isDark:n,className:t=""}){const[c,d]=i.useState(!1),s=n!==void 0?n:typeof document<"u"?document.documentElement.classList.contains("dark"):!0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`text-center text-[12px] font-berkeley-mono transition-colors ${s?"text-[#62666d]":"text-gray-500"} ${t}`,children:["Developed by"," ",e.jsx("a",{href:"https://bhanukadilshan.me/",target:"_blank",rel:"noopener noreferrer",className:`underline transition-colors ${s?"text-[#8a8f98] hover:text-white":"text-gray-600 hover:text-gray-900"}`,children:"Bhanuka Dilshan"})," • ",e.jsx("button",{type:"button",onClick:()=>d(!0),className:`transition-colors duration-150 cursor-pointer inline-flex items-center ${s?"text-[#a3a9b8] hover:text-[#eef0f5]":"text-[#4b5565] hover:text-[#111827] font-medium"}`,children:"Contact for issues"})]}),e.jsx(ra,{isOpen:c,onClose:()=>d(!1),session:a,isDark:s})]})}const ia=i.lazy(()=>B(()=>import("./Login-Bz7gUzL9.js"),__vite__mapDeps([0,1,2,3,4]))),oa=i.lazy(()=>B(()=>import("./Register-CtXU8aox.js"),__vite__mapDeps([5,1,6,7,2,3,4]))),Ge=i.lazy(()=>B(()=>import("./Dashboard-D00NGkiC.js"),__vite__mapDeps([8,1,9,10,2,3,4]))),ca=i.lazy(()=>B(()=>import("./Members-oSydWSG1.js"),__vite__mapDeps([11,1,12,7,2,13,3,4]))),da=i.lazy(()=>B(()=>import("./Events-zcGihMuf.js"),__vite__mapDeps([14,1,6,12,15,16,10,2,3,4]))),la=i.lazy(()=>B(()=>import("./Attendance-ee0kjjRh.js"),__vite__mapDeps([17,1,18,2,19,10,3,4]))),pa=i.lazy(()=>B(()=>import("./Committee-zD8aeWP7.js"),__vite__mapDeps([20,1,12,18,2,10,3,4]))),ma=i.lazy(()=>B(()=>import("./Setup-CpCHcoH8.js"),__vite__mapDeps([21,1]))),ha=i.lazy(()=>B(()=>import("./Access-Du_Qc5GQ.js"),__vite__mapDeps([22,1,23,2,3,4]))),Ce=i.lazy(()=>B(()=>import("./MyInfo-BNwKhLV8.js"),__vite__mapDeps([24,1,9,6,7,2,3,4]))),xa=i.lazy(()=>B(()=>import("./Messages-yMzw3iSj.js"),__vite__mapDeps([25,1,7,2,13,3,4]))),ua=i.lazy(()=>B(()=>import("./Tasks-gQQpaso8.js"),__vite__mapDeps([26,1,18,2,15,16,10,3,4]))),fa=i.lazy(()=>B(()=>import("./Landing-DJdNdcqQ.js"),__vite__mapDeps([27,1,2,3,4]))),ba=i.lazy(()=>B(()=>import("./PublicEvent-B44EuWtC.js"),__vite__mapDeps([28,1,3,4,2]))),ga=i.lazy(()=>B(()=>import("./Notices-BuOGqc5I.js"),__vite__mapDeps([29,1,12,30,10,2,4,3]))),va=i.lazy(()=>B(()=>import("./PublicNotice-B9OaiKOh.js"),__vite__mapDeps([31,1,30,2,3,4]))),ya=i.lazy(()=>B(()=>import("./ScanAttendance-Ho7GV9F2.js"),__vite__mapDeps([32,1,2,3,4]))),wa=i.lazy(()=>B(()=>import("./Letters-BRbaGRod.js"),__vite__mapDeps([33,1,9,10,2,3,4]))),Ke=i.lazy(()=>B(()=>import("./AssistantPage-DKt4HEJ6.js"),__vite__mapDeps([34,1,2,3,4]))),Qe=i.lazy(()=>B(()=>import("./PrivacyPolicy-BRxyDzU_.js"),__vite__mapDeps([35,1,2]))),Xe=i.lazy(()=>B(()=>import("./TermsOfService-hlAqA6If.js"),__vite__mapDeps([36,1,2]))),ja=i.lazy(()=>B(()=>import("./Documents-mFPDQMRl.js"),__vite__mapDeps([37,1,12,23,10,2,3,4])));function Z(){return e.jsx("div",{style:{display:"flex",minHeight:"50vh",alignItems:"center",justifyContent:"center",width:"100%"},children:e.jsx("div",{style:{width:"32px",height:"32px",border:"2px solid rgba(129, 140, 248, 0.2)",borderTop:"2px solid #818cf8",borderRadius:"50%",animation:"spin 0.8s linear infinite"}})})}const ft=[{title:"Workspace",items:[{id:"dashboard",label:"Dashboard",icon:pt},{id:"notices",label:"Notices",icon:Ee},{id:"my_info",label:"My credentials",icon:Oe},{id:"messages",label:"Messages",icon:Ae}]},{title:"Operations",items:[{id:"events",label:"Events",icon:ve},{id:"attendance",label:"Attendance",icon:mt},{id:"committee",label:"Committee",icon:rt},{id:"letters",label:"Letter requests",icon:nt},{id:"documents",label:"Documents",icon:st}]},{title:"Directory",items:[{id:"members",label:"Members",icon:at},{id:"assistant",label:"Assistant",icon:Ie},{id:"access",label:"Access control",icon:Dt}]}],ka=ft.flatMap(a=>a.items),Ze=a=>a==="admin"||a==="editor",Na=(a,n,t)=>{if(!t)return[];const c=(a||"").trim().toUpperCase(),d=(n||"").trim().toLowerCase();if(Array.isArray(t))return t.some(o=>{const x=(o||"").trim();return c&&x.toUpperCase()===c||d&&x.toLowerCase()===d})?["Events","Budgets","Permissions","Guidance"]:[];if(typeof t=="object")for(const[s,o]of Object.entries(t)){const x=(s||"").trim();if(c&&x.toUpperCase()===c||d&&x.toLowerCase()===d)return Array.isArray(o)?o:[]}return[]},Te="adss-profile-cache",_a=()=>{try{const a=localStorage.getItem(Te);return a?JSON.parse(a):null}catch{return null}},fe=a=>{try{localStorage.setItem(Te,JSON.stringify(a))}catch{}},et=()=>{try{localStorage.removeItem(Te)}catch{}},Sa=()=>{var a;try{const n=localStorage.getItem("adss-auth");return n&&((a=JSON.parse(n))==null?void 0:a.user)}catch{return!1}},Ca=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",Ea=()=>{try{const a=localStorage.getItem("theme");if(a==="light"||a==="dark")return a}catch{}return Ca()};function Aa(){const a=_a(),n=Sa(),t=!!(a&&n&&a.userId&&a.userId===n.id&&(a.role!=="member"||a.stId)),[c,d]=i.useState(Ea),[s,o]=i.useState(()=>t&&a.role==="member"?"my_info":"dashboard"),[x,g]=i.useState(null),[l,L]=i.useState(()=>window.innerWidth>768),[r,y]=i.useState(()=>t?a:{role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),[u,N]=i.useState(!t),[v,h]=i.useState(!0),[I,S]=i.useState(!0),[$,R]=i.useState([]),[w,C]=i.useState(!1),[U,Y]=i.useState(0),[b,f]=i.useState(!1),[j,G]=i.useState(window.location.pathname),[D,H]=i.useState(window.location.hash);i.useEffect(()=>{const p=()=>{G(window.location.pathname),H(window.location.hash)};return window.addEventListener("popstate",p),window.addEventListener("hashchange",p),()=>{window.removeEventListener("popstate",p),window.removeEventListener("hashchange",p)}},[]);const se=j.startsWith("/event")||D.startsWith("#/event")||D.startsWith("#event"),re=j.startsWith("/notice")||D.startsWith("#/notice")||D.startsWith("#notice"),ne=j.startsWith("/scan-attendance")||D.startsWith("#/scan-attendance")||D.startsWith("#scan-attendance"),ie=j.startsWith("/assistant")||D.startsWith("#/assistant")||D.startsWith("#assistant"),ye=j.startsWith("/privacy")||D.startsWith("#/privacy")||D.startsWith("#privacy"),we=j.startsWith("/terms")||D.startsWith("#/terms")||D.startsWith("#terms"),m=j==="/login"||D==="#/login"||D==="#login",P=j==="/register"||D==="#/register"||D==="#register";i.useEffect(()=>{document.documentElement.classList.toggle("dark",c==="dark"),document.documentElement.setAttribute("data-theme",c),document.documentElement.style.background=c==="dark"?"#08090a":"#ffffff";const p=document.querySelector('meta[name="theme-color"]');p&&p.setAttribute("content",c==="dark"?"#08090a":"#ffffff")},[c]),i.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const p=window.matchMedia("(prefers-color-scheme: dark)"),E=_=>{try{const z=localStorage.getItem("theme");if(z==="light"||z==="dark")return}catch{}d(_.matches?"dark":"light")};return p.addEventListener("change",E),()=>p.removeEventListener("change",E)},[]),i.useEffect(()=>{A.from("members").select("count",{count:"exact",head:!0}).then(({error:_})=>g(!_));const p=()=>{A.from("system_settings").select("key, value").in("key",["registration_enabled","ai_feature_enabled","document_access_members"]).then(({data:_})=>{if(_){const z=_.find(F=>F.key==="registration_enabled"),M=_.find(F=>F.key==="ai_feature_enabled"),T=_.find(F=>F.key==="document_access_members");if(z&&h(z.value==="true"),M&&S(M.value==="true"),T)try{const F=JSON.parse(T.value);R(F||{})}catch{R({})}}})};p();const E=A.channel("app-system-settings-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},_=>{const z=_.new;if(!z||!z.key){p();return}if(z.key==="registration_enabled"&&h(z.value==="true"),z.key==="ai_feature_enabled"&&S(z.value==="true"),z.key==="document_access_members")try{const M=JSON.parse(z.value);R(M||{})}catch{R({})}}).subscribe();return()=>{A.removeChannel(E)}},[]),i.useEffect(()=>{if(!r.stId){Y(0);return}const p=async()=>{const{data:_}=await A.from("messages").select("id",{count:"exact"}).eq("receiver_st_id",r.stId).eq("status","pending");Y((_==null?void 0:_.length)??0)};p();const E=A.channel(`nav-pending-${r.stId}`).on("postgres_changes",{event:"*",schema:"public",table:"messages"},()=>p()).subscribe();return()=>A.removeChannel(E)},[r.stId]),i.useEffect(()=>{let p=!0;(()=>{try{const M=new URLSearchParams(window.location.search),T=window.location.hash.startsWith("#")?window.location.hash.slice(1):"",F=new URLSearchParams(T),ee=M.get("error_description")||F.get("error_description"),W=M.get("error")||F.get("error");if(ee||W){const K=ee?decodeURIComponent(ee.replace(/\+/g," ")):W,he=/database error|not registered|student id|registration/i.test(K),xe={message:he?"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.":K,showRegister:he};sessionStorage.setItem("adss-login-error",JSON.stringify(xe)),sessionStorage.removeItem("adss-google-signin-attempt"),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:xe}))}}catch{}})();const _=async M=>{var he,xe,Be;const T=M==null?void 0:M.user;if(!T){p&&(y({role:"guest",stId:"",name:"",email:"",userId:""}),C(!1),o("dashboard"),N(!1));return}let F=!1;try{F=!!sessionStorage.getItem("adss-google-signin-attempt"),F&&sessionStorage.removeItem("adss-google-signin-attempt")}catch{}const ee=F||((he=T.app_metadata)==null?void 0:he.provider)==="google"||Array.isArray((xe=T.app_metadata)==null?void 0:xe.providers)&&T.app_metadata.providers.includes("google")&&((Be=T.app_metadata)==null?void 0:Be.provider)!=="email";let W=null;try{const k=sessionStorage.getItem("adss-google-pending-reg");k&&(W=JSON.parse(k),sessionStorage.removeItem("adss-google-pending-reg"))}catch{}if(W&&W.full_name){const k=W.member_type==="executive";window.__adssGoogleReg=A.rpc("complete_google_registration",{p_full_name:W.full_name,p_preferred_name:W.preferred_name||"",p_st_id:W.st_id||"",p_level:parseInt(W.level,10)||1,p_mobile:W.phone||"",p_membership_status:k?"executive":"member",p_member_function:k?W.executive_function||"":W.member_function||"",p_st_position:k?W.executive_manager||"":"Member",p_is_appeal:W.wants_appeal==="yes"}).then(te=>{if(te.error){console.error("Google registration failed:",te.error);try{localStorage.setItem("adss-google-reg-error",te.error.message)}catch{}alert("Registration could not be saved: "+te.error.message)}return te})}window.__adssGoogleReg&&(await window.__adssGoogleReg,W=W||{full_name:"done"});const{data:K}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",T.id).maybeSingle();if(p){let k=K;if(W&&W.full_name){const{data:q}=await A.from("profiles").select("id, email, full_name, preferred_name, role, st_id, status").eq("id",T.id).maybeSingle();q&&(k=q)}const te=((k==null?void 0:k.st_id)||"").trim();let ce=te;const ze=((k==null?void 0:k.email)||T.email||"").trim(),ue=(k==null?void 0:k.role)||"member";let ae=null,Le=null;if(ze)try{const{data:q,error:Se}=await A.from("members").select("st_id, email").ilike("email",ze).maybeSingle();ae=q||null,Le=Se||null}catch(q){Le=q}!ce&&(ae!=null&&ae.st_id)&&(ce=ae.st_id.trim(),A.rpc("sync_own_profile_st_id").then(()=>{},()=>{}));const yt=ue==="member"&&!Le&&(!(ae!=null&&ae.st_id)||!ce||te&&te.toLowerCase()!==ae.st_id.trim().toLowerCase());if(ue==="member"&&(ee&&(yt||!ce)||!ce&&((k==null?void 0:k.status)==="pending"||!k))){const q={message:"You are not registered, or your email does not match a registered Student ID. Please use the correct registered email or register first.",showRegister:!0};try{sessionStorage.setItem("adss-login-error",JSON.stringify(q))}catch{}try{await A.rpc("cleanup_unregistered_google_user")}catch{}et();try{await A.auth.signOut()}catch{}p&&(y({role:"guest",stId:"",name:"",email:"",userId:""}),C(!1),N(!1),window.history.replaceState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.dispatchEvent(new CustomEvent("adss-login-error",{detail:q})));return}const Pe=(k==null?void 0:k.status)||(W?"pending":"approved"),Ue={role:ue,stId:ce,name:(k==null?void 0:k.preferred_name)||(k==null?void 0:k.full_name)||T.email||"",fullName:(k==null?void 0:k.full_name)||"",preferredName:(k==null?void 0:k.preferred_name)||"",email:ze,userId:T.id,status:Pe};y(Ue),fe(Ue),C(!1),o(q=>Pe==="pending"||Pe==="pending_editor_review"?ue==="member"?"my_info":"dashboard":ue==="member"&&(q==="dashboard"||q==="members"||q==="access"||q==="letters"||q==="about")?"my_info":q==="about"?"dashboard":q),N(!1);const Ve=window.location.pathname,_e=window.location.hash;(Ve==="/login"||_e==="#/login"||_e==="#login"||Ve==="/register"||_e==="#/register"||_e==="#register")&&(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")))}};A.auth.getSession().then(({data:M})=>_(M.session));const{data:z}=A.auth.onAuthStateChange((M,T)=>{N(!0),_(T)});return()=>{p=!1,z.subscription.unsubscribe()}},[]),i.useEffect(()=>{if(!r.userId||r.status!=="pending"&&r.status!=="pending_editor_review")return;const p=A.channel(`profile-status-${r.userId}`).on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${r.userId}`},E=>{const _=E.new;if(_&&(_.status==="approved"||_.status==="active")){const z=_.role||r.role||"member",M={...r,status:_.status,role:z,stId:_.st_id||r.stId,name:_.preferred_name||_.full_name||r.name,fullName:_.full_name||r.fullName,preferredName:_.preferred_name||r.preferredName};fe(M),y(M),o(z==="admin"||z==="editor"?"dashboard":"my_info")}}).subscribe();return()=>{A.removeChannel(p)}},[r.userId,r.status]);const Q=Ze(r.role),V=w&&Q?"member":r.role,O=Ze(V),J=O||I;i.useEffect(()=>{r.role==="guest"||r.status==="pending"||r.status==="pending_editor_review"||r.status==="rejected"||!O&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")&&o("my_info")},[s,O,r.role,r.status]);const X=p=>{o(!O&&(p==="dashboard"||p==="members"||p==="access"||p==="letters")?"my_info":p)},ke=!O&&(s==="dashboard"||s==="members"||s==="access"||s==="letters")?Ce:{dashboard:Ge,notices:ga,members:ca,committee:pa,events:da,attendance:la,access:ha,setup:ma,my_info:Ce,profile:Ce,messages:xa,tasks:ua,letters:wa,assistant:Ke,privacy:Qe,terms:Xe,documents:ja}[s]||(O?Ge:Ce),$e=async()=>{var p;f(!0);try{const{data:E}=await A.auth.getSession(),_=(p=E==null?void 0:E.session)==null?void 0:p.user;if(_){const{data:z}=await A.from("profiles").select("id, status, role, st_id, full_name, preferred_name, email").eq("id",_.id).maybeSingle();if(z){let M=(z.st_id||r.stId||"").trim();const T=(z.email||_.email||r.email||"").trim();if(!M&&T)try{const{data:K}=await A.from("members").select("st_id").ilike("email",T).maybeSingle();K!=null&&K.st_id&&(M=K.st_id.trim())}catch{}const F=z.role||"member",ee=z.status||"approved",W={...r,status:ee,role:F,stId:M,name:z.preferred_name||z.full_name||r.name,fullName:z.full_name||r.fullName||"",preferredName:z.preferred_name||r.preferredName||"",email:T,userId:_.id};fe(W),y(W),C(!1),ee!=="pending"&&ee!=="pending_editor_review"&&o(F==="admin"||F==="editor"?"dashboard":"my_info")}}}catch(E){console.error("Error refreshing status:",E)}finally{f(!1)}},me=p=>V==="guest"?p.id==="privacy"||p.id==="terms"||p.id==="assistant"&&J:p.id==="access"?V==="admin":p.id==="letters"?O:p.id==="my_info"?!!r.stId:p.id==="members"?O:p.id==="assistant"?J:p.id==="documents"?O?!0:Na(r.stId,r.email,$).length>0:O||p.id!=="dashboard";ka.filter(me);const Ne=ft.map(p=>({...p,items:p.items.filter(me)})).filter(p=>p.items.length>0),oe=async()=>{et(),await A.auth.signOut(),y({role:"guest",stId:"",name:"",email:"",userId:"",status:"approved"}),C(!1),o("dashboard")},Re=()=>{d(p=>{const E=p==="dark"?"light":"dark";try{localStorage.setItem("theme",E)}catch{}return E})},vt=()=>{C(p=>{const E=!p;return E?(s==="dashboard"||s==="members"||s==="access")&&o("my_info"):s==="my_info"&&o("dashboard"),E})};if(se)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ba,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(re)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(va,{theme:c,onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ne)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ya,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ye)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Qe,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(we)return e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Xe,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(ie)return J?e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(Ke,{onBackToLanding:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},role:V,session:r,theme:c})}):e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"2rem",color:"var(--text)"},children:e.jsxs("div",{className:"card",style:{maxWidth:"440px",width:"100%",textAlign:"center",padding:"2.5rem 2rem",boxShadow:"var(--shadow-xl)"},children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"48px",color:"var(--amber)",marginBottom:"1rem"},children:"lock"}),e.jsx("h2",{style:{margin:"0 0 8px 0",fontSize:"20px"},children:"AI Assistant Disabled"}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"14px",margin:0,lineHeight:1.5},children:"The AI Assistant feature is currently disabled for members by an administrator."}),e.jsx("button",{className:"btn btn-primary",style:{marginTop:"1.5rem",width:"100%"},onClick:()=>{window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))},children:"Back to Home"})]})});if(m)return r.userId&&r.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ia,{theme:c,onNavigate:p=>{window.history.pushState({},"",p==="register"?"/register":"/"),window.dispatchEvent(new Event("popstate"))},onLoginSuccess:p=>{y(p),fe(p),C(!1);const E=p.role==="admin"||p.role==="editor";o(E?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(P)return r.userId&&r.role!=="guest"?(window.history.replaceState({},"","/"),window.dispatchEvent(new Event("popstate")),null):e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(oa,{theme:c,regEnabled:v,onNavigate:p=>{window.history.pushState({},"",p==="login"?"/login":"/"),window.dispatchEvent(new Event("popstate"))},onRegisterSuccess:(p,E)=>{y(p),fe(p),C(!1);const _=p.role==="admin"||p.role==="editor";o(_?"dashboard":"my_info"),window.history.pushState({},"","/"),window.dispatchEvent(new Event("popstate"))}})});if(r.userId&&(r.status==="pending"||r.status==="pending_editor_review")){const p=r.status==="pending_editor_review";return e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--amber)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:p?"rate_review":"hourglass_top"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:p?"Registration Under Editorial Review":"Registration Pending"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:p?"Your application and placement skills assessment have been submitted.":"Your account is currently under review by an administrator or editor."})]}),e.jsxs("div",{style:{textAlign:"left",marginBottom:"1.75rem",padding:"1rem 1.25rem",borderRadius:"12px",background:"rgba(0, 122, 255, 0.06)",border:"1px solid rgba(0, 122, 255, 0.18)",display:"flex",flexDirection:"column",gap:"10px",boxSizing:"border-box",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Name"}),e.jsx("span",{style:{fontSize:"14px",fontWeight:600,color:"var(--text)",wordBreak:"break-word"},children:r.name||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Student ID"}),e.jsx("span",{style:{fontSize:"13.5px",fontWeight:600,fontFamily:"var(--mono, monospace)",color:"var(--text)",wordBreak:"break-all"},children:r.stId||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px",borderBottom:"1px solid rgba(0, 122, 255, 0.1)",paddingBottom:"8px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Email"}),e.jsx("span",{style:{fontSize:"13.5px",color:"var(--text)",wordBreak:"break-all"},children:r.email||"—"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px",paddingTop:"2px"},children:[e.jsx("span",{style:{fontSize:"11px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",color:"var(--text3)"},children:"Review Status"}),e.jsx("div",{children:e.jsx("span",{className:"badge badge-purple",style:{display:"inline-block",fontSize:"11px",fontWeight:600,letterSpacing:"0.04em",padding:"4px 10px",borderRadius:"6px"},children:p?"PENDING EDITORIAL REVIEW":(r.role||"MEMBER").toUpperCase()})})]})]}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",margin:"0 0 1.75rem 0",lineHeight:"1.6"},children:p?"Registration submitted for editorial review. Your functional team will be assigned by the executive committee based on your skills assessment.":"Once approved, you will be granted access to the society portal. Thank you for your patience!"}),e.jsxs("div",{style:{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",width:"100%"},children:[e.jsxs("button",{className:"btn btn-primary",type:"button",disabled:b,style:{minWidth:"140px",flex:"1 1 140px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px"},onClick:$e,children:[e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"18px",animation:b?"spin 0.8s linear infinite":"none"},children:"refresh"}),b?"Checking...":"Refresh Status"]}),e.jsx("button",{className:"btn btn-ghost",type:"button",style:{minWidth:"100px",flex:"0 1 100px"},onClick:oe,children:"Logout"})]})]})})}return r.userId&&r.status==="rejected"?e.jsx("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:"1.25rem 1rem",boxSizing:"border-box"},children:e.jsxs("div",{className:"card",style:{maxWidth:"480px",width:"100%",textAlign:"center",boxShadow:"0 20px 40px rgba(0,0,0,0.3)",border:"1px solid var(--border)",padding:"1.75rem 1.25rem",boxSizing:"border-box",borderRadius:"16px"},children:[e.jsxs("div",{className:"page-header",style:{marginBottom:"1.5rem"},children:[e.jsx("div",{className:"icon",style:{fontSize:"2.75rem",color:"var(--red)",marginBottom:"0.75rem"},children:e.jsx("span",{className:"material-symbols-outlined",style:{fontSize:"44px"},children:"cancel"})}),e.jsx("h1",{className:"page-title",style:{fontSize:"clamp(1.2rem, 4.5vw, 1.45rem)",fontWeight:700,margin:"0 0 6px 0",lineHeight:1.3,letterSpacing:"-0.015em"},children:"Registration Rejected"}),e.jsx("p",{className:"page-subtitle",style:{fontSize:"13.5px",color:"var(--text3)",margin:0,lineHeight:1.5},children:"Your registration request has been rejected by the administrator or editor"})]}),e.jsx("div",{style:{textAlign:"center",marginBottom:"1.75rem",padding:"1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.2)"},children:e.jsx("p",{style:{margin:0,fontSize:"14px",fontWeight:"600",color:"var(--red)"},children:"Your registration has been rejected."})}),e.jsx("p",{style:{color:"var(--text3)",fontSize:"13.5px",marginBottom:"1.75rem",lineHeight:"1.6"},children:"Please contact the society administrators if you believe this was in error or if you need to submit correct information."}),e.jsx("div",{style:{display:"flex",gap:"10px",justifyContent:"center"},children:e.jsx("button",{className:"btn btn-ghost",type:"button",onClick:oe,children:"Logout"})})]})}):u&&!r.userId?e.jsxs("div",{style:{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",background:"var(--bg)",flexDirection:"column",position:"relative"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--border)",borderTop:"3px solid var(--accent)",borderRadius:"50%",animation:"spin 0.6s linear infinite",margin:"0 auto 12px"}}),e.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}),e.jsx("div",{style:{position:"fixed",bottom:"24px",left:0,right:0},children:e.jsx(na,{session:r})})]}):r.role==="guest"?e.jsxs(i.Suspense,{fallback:e.jsx(Z,{}),children:[e.jsx(fa,{theme:c,onThemeToggle:Re,regEnabled:v,aiEnabled:J,onLoginClick:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate"))},onRegisterClick:()=>{window.history.pushState({},"","/register"),window.dispatchEvent(new Event("popstate"))}}),J&&e.jsx(Ye,{role:"guest",session:r,theme:c,onNavigate:p=>{p==="assistant"?(window.history.pushState({},"","/assistant"),window.dispatchEvent(new Event("popstate"))):o(p)},currentPage:"landing"})]}):e.jsxs("div",{className:"app-shell",children:[e.jsx(aa,{page:s,setPage:X,visibleSections:Ne,session:r,pendingMsgCount:U,theme:c,toggleTheme:Re,isRealStaff:Q,viewAsMember:w,handleToggleViewAsMember:vt,handleLogout:oe,connected:x,canAccessAi:J}),e.jsxs("aside",{className:`sidebar ${l?"open":"collapsed"}`,"aria-label":"Main navigation",children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsxs("div",{className:"sidebar-brand",children:[e.jsx("img",{src:`/${c==="dark"?"logo_trans_light.png":"logo_trans_dark.png"}`,className:"logo-img",alt:"ADSS Ruhuna"}),l&&e.jsx("div",{className:"logo-text",children:e.jsx("span",{className:"logo-title",children:"ADSS Ruhuna"})})]}),e.jsx("button",{type:"button",className:"sidebar-toggle",onClick:()=>L(!l),"aria-label":l?"Collapse sidebar":"Expand sidebar",title:l?"Collapse sidebar":"Expand sidebar",children:l?e.jsx(Wt,{size:16,strokeWidth:1.5}):e.jsx(Ot,{size:16,strokeWidth:1.5})})]}),e.jsxs("div",{className:"connection-badge",title:x===null?"Syncing":x?"Synced":"Offline",children:[e.jsx("span",{className:`dot ${x===null?"pending":x?"ok":"err"}`}),l&&e.jsx("span",{className:"connection-label",children:x===null?"Syncing":x?"Synced":"Offline"})]}),e.jsx("nav",{className:"sidebar-nav",children:Ne.map(p=>e.jsxs("div",{className:"sidebar-group",children:[l&&e.jsx("div",{className:"sidebar-group-title",children:p.title}),e.jsx("div",{className:"sidebar-group-items",children:p.items.map(E=>{const _=E.icon,z=s===E.id;return e.jsxs("button",{type:"button",className:`nav-item ${z?"active":""}`,"aria-current":z?"page":void 0,onClick:()=>{o(E.id),window.innerWidth<=768&&L(!1)},title:l?void 0:E.label,children:[e.jsx("span",{className:"nav-icon",children:e.jsx(_,{size:16,strokeWidth:1.5})}),l&&e.jsx("span",{className:"nav-label",children:E.label}),E.id==="messages"&&U>0&&l&&e.jsx("span",{className:"nav-badge-count",children:U>99?"99+":U}),E.id==="messages"&&U>0&&!l&&e.jsx("span",{className:"nav-badge-dot","aria-label":`${U} pending messages`})]},E.id)})})]},p.title))}),e.jsxs("div",{className:"sidebar-footer",children:[e.jsxs("button",{type:"button",className:"sidebar-action-row",onClick:Re,"aria-pressed":c==="dark",title:c==="dark"?"Switch to light theme":"Switch to dark theme",children:[e.jsx("span",{className:"nav-icon",children:c==="dark"?e.jsx(ct,{size:16,strokeWidth:1.5}):e.jsx(dt,{size:16,strokeWidth:1.5})}),l&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"nav-label",children:"Appearance"}),e.jsx("span",{className:"sidebar-action-meta",children:c==="dark"?"Dark":"Light"})]})]}),e.jsxs("button",{type:"button",className:"sidebar-action-row is-danger",onClick:r.role!=="guest"?oe:()=>{window.history.pushState({},"","/login"),window.dispatchEvent(new Event("popstate")),window.innerWidth<=768&&L(!1)},title:r.role!=="guest"?"Sign out":"Sign in",children:[e.jsx("span",{className:"nav-icon",children:e.jsx(lt,{size:16,strokeWidth:1.5})}),l&&e.jsx("span",{className:"nav-label",children:r.role!=="guest"?"Sign out":"Sign in"})]})]})]}),e.jsx("main",{className:"main-content",children:e.jsx("div",{className:"page-wrapper",children:e.jsx(ta,{onNavigate:X,children:e.jsx(i.Suspense,{fallback:e.jsx(Z,{}),children:e.jsx(ke,{onNavigate:X,isAdmin:O,role:V,session:r,theme:c,docAccessMembers:$,setDocAccessMembers:R})})},s)})}),J&&s!=="assistant"&&e.jsx(Ye,{role:V,session:r,onNavigate:X,currentPage:s,theme:c})]})}function Ia({phone:a}){const[n,t]=i.useState(!1);if(!a)return e.jsx("span",{className:"text-muted",children:"Not provided"});const c=s=>{let o=s.replace(/\D/g,"");return o.startsWith("0")&&o.length===10&&(o="94"+o.substring(1)),`https://wa.me/${o}`},d=s=>`tel:${s.replace(/[^\d+]/g,"")}`;return e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"contact-number-link",onClick:()=>t(!0),children:a}),n&&e.jsx("div",{className:"contact-choice-overlay",onClick:s=>s.target===s.currentTarget&&t(!1),children:e.jsxs("div",{className:"contact-choice-card",children:[e.jsxs("div",{className:"contact-choice-header",children:[e.jsx("h3",{className:"contact-choice-title",children:"Contact options"}),e.jsx("button",{type:"button",className:"contact-choice-close",onClick:()=>t(!1),"aria-label":"Close contact options",children:e.jsx(pe,{className:"w-4 h-4",strokeWidth:1.5})})]}),e.jsxs("div",{className:"contact-choice-body",children:[e.jsxs("a",{href:d(a),className:"contact-choice-btn call",onClick:()=>t(!1),children:[e.jsx(ht,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"Call phone"})]}),e.jsxs("a",{href:c(a),target:"_blank",rel:"noopener noreferrer",className:"contact-choice-btn whatsapp",onClick:()=>t(!1),children:[e.jsx(Ie,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp message"})]})]})]})})]})}function $a({stId:a,onClose:n}){var se,re,ne,ie,ye,we;const[t,c]=i.useState(null),[d,s]=i.useState(!0),[o,x]=i.useState("overview"),[g,l]=i.useState(null),[L,r]=i.useState(!1),y=(m,P)=>{m&&navigator.clipboard.writeText(m).then(()=>{l(P),setTimeout(()=>l(null),1800)})};if(i.useEffect(()=>{if(!a)return;let m=!0;const P=V=>{V.key==="Escape"&&(n==null||n())};return window.addEventListener("keydown",P),(async()=>{s(!0);try{const V=typeof a=="string"?a.trim():String(a),{data:O,error:J}=await A.from("members").select("*").eq("st_id",V).maybeSingle();if(J)throw J;if(!O){alert(`Student profile not found for ID: ${V}`),n==null||n();return}const X=O.st_id||V,{data:je,error:ke}=await A.from("oc").select("oc_position, apply_status, events(name, date), functions(function_name)").eq("st_id",X);if(ke)throw ke;const{data:$e,error:me}=await A.from("attendance").select("attend, events(name, date)").eq("st_id",X);if(me)throw me;const{data:Ne,error:oe}=await A.from("letter_requests").select("id, st_id, name_on_letter, selected_events, additional_details, status, created_at").eq("st_id",X).order("created_at",{ascending:!1});oe&&console.warn("Could not fetch letter requests:",oe),m&&c({...O,oc:je||[],attendance:$e||[],letters:Ne||[]})}catch(V){m&&(alert("Error loading profile: "+V.message),n==null||n())}finally{m&&s(!1)}})(),()=>{m=!1,window.removeEventListener("keydown",P)}},[a,n]),!a)return null;const u=((se=t==null?void 0:t.attendance)==null?void 0:se.length)||0,N=((re=t==null?void 0:t.attendance)==null?void 0:re.filter(m=>m.attend==="YES").length)||0,v=u>0?Math.round(N/u*100):0,h=((ne=t==null?void 0:t.oc)==null?void 0:ne.length)||0,I=((ie=t==null?void 0:t.oc)==null?void 0:ie.filter(m=>m.apply_status==="Accept").length)||0,S=((ye=t==null?void 0:t.letters)==null?void 0:ye.length)||0,$=((we=t==null?void 0:t.letters)==null?void 0:we.filter(m=>m.status==="done"||m.status==="completed").length)||0,R=()=>{if(!t)return;const m=`Student Dossier: ${t.preferred_name||t.name}
ID: ${t.st_id}
Full Name: ${t.name||"—"}
Calling Name: ${t.preferred_name||"—"}
Academic Level: ${t.level?t.level>4?"Alumni":`Year ${t.level}`:"—"}
Society Position: ${t.st_position||"General Member"}
Division: ${t.member_function||"Unassigned"}
Email: ${t.email||"—"}
Phone: ${t.mobile_number||"—"}
Attendance Rate: ${v}% (${N}/${u} events)
Committee Roles: ${h} (${I} accepted)
Letter Requests: ${S} (${$} issued)
LinkedIn: ${t.linkedin_url||"None"}`;navigator.clipboard.writeText(m).then(()=>{r(!0),setTimeout(()=>r(!1),2e3)})},w=((t==null?void 0:t.mobile_number)||"").replace(/\D/g,""),C=w?`https://wa.me/${w.startsWith("0")?"94"+w.substring(1):w}`:null,U=t!=null&&t.linkedin_url?t.linkedin_url.trim().toLowerCase().startsWith("http")?t.linkedin_url.trim():`https://${t.linkedin_url.trim()}`:null,Y=m=>{if(!m)return"S";const P=m.trim().split(/\s+/);return P.length===1?P[0].substring(0,2).toUpperCase():(P[0][0]+P[P.length-1][0]).toUpperCase()},b=m=>{if(!m)return"—";const P=new Date(m);return Number.isNaN(P.getTime())?String(m):P.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})},f=(t==null?void 0:t.preferred_name)||(t==null?void 0:t.name)||"",j=!!(t!=null&&t.preferred_name)&&!!(t!=null&&t.name)&&t.preferred_name.trim()!==t.name.trim(),G=t!=null&&t.level?t.level>4?"Alumni":`Year ${t.level}`:null,D=[{id:"overview",label:"Overview",count:null},{id:"attendance",label:"Attendance",count:u},{id:"oc",label:"Committee",count:h},{id:"letters",label:"Letters",count:S}],H="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2557c7] dark:focus-visible:ring-[#5b8def] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ffffff] dark:focus-visible:ring-offset-[#141415]";return e.jsx("div",{className:"fixed inset-0 z-[120] bg-[#0f0f10]/45 dark:bg-[#0f0f10]/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto",onClick:m=>m.target===m.currentTarget&&(n==null?void 0:n()),role:"dialog","aria-modal":"true","aria-label":"Student dossier",children:e.jsxs("div",{className:"dossier-modal-enter font-['IBM_Plex_Sans',ui-sans-serif,system-ui,sans-serif] bg-[#ffffff] dark:bg-[#141415] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] w-full max-w-[680px] max-h-[90vh] flex flex-col overflow-hidden text-[#171717] dark:text-[#ededed] my-auto",children:[e.jsxs("div",{className:"px-6 py-3 border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#fafafa] dark:bg-[#19191b] flex items-center justify-between gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[e.jsx("span",{className:"text-[13px] leading-[20px] font-medium text-[#525252] dark:text-[#a1a1a6] whitespace-nowrap",children:"Student dossier"}),(t==null?void 0:t.st_id)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-3 bg-[#171717]/[0.14] dark:bg-[#ededed]/[0.14] flex-shrink-0"}),e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] truncate",children:t.st_id})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-shrink-0",children:[t&&e.jsx("button",{type:"button",onClick:R,className:`h-8 px-3 rounded-[8px] bg-[#ffffff] dark:bg-[#232325] hover:bg-[#f4f4f5] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.10] dark:border-[#ededed]/[0.12] text-[#171717] dark:text-[#ededed] text-[12px] leading-[16px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center gap-2 whitespace-nowrap ${H}`,title:"Copy dossier summary",children:L?e.jsxs(e.Fragment,{children:[e.jsx(le,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(be,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5}),e.jsx("span",{children:"Copy summary"})]})}),e.jsx("button",{type:"button",onClick:n,className:`w-8 h-8 rounded-[8px] bg-[#171717] dark:bg-[#ededed] hover:bg-[#2c2c30] dark:hover:bg-[#ffffff] text-[#ffffff] dark:text-[#141415] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] inline-flex items-center justify-center ${H}`,"aria-label":"Close student dossier",title:"Close (Esc)",children:e.jsx(pe,{className:"w-4 h-4",strokeWidth:1.5})})]})]}),e.jsx("div",{className:"overflow-y-auto p-6 space-y-6 flex-1 custom-scrollbar",children:d||!t?e.jsxs("div",{className:"py-16 flex flex-col items-center justify-center gap-3 text-center",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-[#2557c7] dark:border-[#5b8def] border-t-transparent rounded-full animate-spin"}),e.jsx("p",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"Loading student record"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"dossier-hero flex flex-col sm:!flex-row gap-4 sm:gap-5 items-center sm:!items-center text-center sm:!text-left",children:[e.jsx("div",{className:"flex-shrink-0",children:t.profile_image_url?e.jsx("img",{src:t.profile_image_url,alt:f,className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] object-cover border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] bg-[#f4f4f5] dark:bg-[#19191b]",onError:m=>{m.target.onerror=null,m.target.src="https://api.dicebear.com/7.x/initials/svg?seed="+encodeURIComponent(f)}}):e.jsx("div",{className:"dossier-avatar w-20 h-20 sm:!w-24 sm:!h-24 rounded-[12px] bg-[#f4f4f5] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center justify-center adss-mono text-[24px] font-medium text-[#525252] dark:text-[#a1a1a6]",children:Y(f)})}),e.jsxs("div",{className:"dossier-hero-info flex-1 min-w-0 w-full space-y-2",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h1",{className:"text-[20px] sm:text-[22px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed] truncate",children:f}),j&&e.jsx("p",{className:"text-[13px] leading-[20px] text-[#525252] dark:text-[#a1a1a6] truncate",children:t.name})]}),e.jsxs("div",{className:"dossier-hero-row flex items-center justify-center sm:!justify-start gap-2 flex-wrap",children:[e.jsxs("button",{type:"button",onClick:()=>y(t.st_id,"st_id"),className:`h-7 px-2 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] hover:bg-[#ededef] dark:hover:bg-[#2c2c30] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#171717] dark:text-[#ededed] adss-mono text-[12px] leading-[16px] inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${H}`,title:"Copy student ID",children:[e.jsx("span",{children:t.st_id}),g==="st_id"?e.jsx(le,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(be,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b]",strokeWidth:1.5})]}),G&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:G}),t.st_position&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.st_position}),t.member_function&&e.jsx("span",{className:"h-7 px-2 rounded-[6px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6] text-[12px] leading-[16px] inline-flex items-center",children:t.member_function})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Attendance rate"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsxs("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:[v,"%"]}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[N,"/",u," events"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Committee roles"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:h}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[I," accepted"]})]})]}),e.jsxs("div",{className:"bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] p-4 space-y-2",children:[e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] block",children:"Letter requests"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:"adss-mono text-[24px] leading-[28px] font-medium text-[#171717] dark:text-[#ededed]",children:S}),e.jsxs("span",{className:"adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:[$," issued"]})]})]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[t.email?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2 min-w-0 max-w-full",children:[e.jsx(Ae,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("a",{href:`mailto:${t.email}`,className:`text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed] hover:text-[#2557c7] dark:hover:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] truncate max-w-[200px] ${H} rounded-[4px]`,title:`Email ${t.email}`,children:t.email}),e.jsx("button",{type:"button",onClick:()=>y(t.email,"email"),className:`w-6 h-6 rounded-[6px] text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-[#171717]/[0.05] dark:hover:bg-[#ededed]/[0.06] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center flex-shrink-0 ${H}`,"aria-label":"Copy email address",title:"Copy email",children:g==="email"?e.jsx(le,{className:"w-4 h-4 text-[#16a34a] dark:text-[#4cc38a]",strokeWidth:1.5}):e.jsx(be,{className:"w-4 h-4",strokeWidth:1.5})})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No email on file"}),t.mobile_number?e.jsxs("div",{className:"h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] inline-flex items-center gap-2",children:[e.jsx(ht,{className:"w-4 h-4 text-[#6e6e73] dark:text-[#85858b] flex-shrink-0",strokeWidth:1.5}),e.jsx("span",{className:"adss-mono text-[13px] leading-[20px] text-[#171717] dark:text-[#ededed]",children:e.jsx(Ia,{phone:t.mobile_number})}),C&&e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",className:"w-[1px] h-4 bg-[#171717]/[0.12] dark:bg-[#ededed]/[0.12]"}),e.jsxs("a",{href:C,target:"_blank",rel:"noreferrer",className:`text-[12px] leading-[16px] font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#16a34a] dark:hover:text-[#4cc38a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1 rounded-[4px] ${H}`,title:"Message on WhatsApp",children:[e.jsx(Ie,{className:"w-4 h-4",strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp"})]})]})]}):e.jsx("span",{className:"text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No phone on file"}),U&&e.jsxs("a",{href:U,target:"_blank",rel:"noreferrer",className:`h-9 px-3 rounded-[8px] bg-[#fafafa] dark:bg-[#19191b] hover:bg-[#f4f4f5] dark:hover:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[13px] leading-[20px] font-medium text-[#2557c7] dark:text-[#5b8def] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2 sm:ml-auto ${H}`,title:"Open LinkedIn profile",children:[e.jsx("span",{children:"LinkedIn"}),e.jsx(xt,{className:"w-4 h-4",strokeWidth:1.5})]})]}),e.jsxs("div",{children:[e.jsx("div",{role:"tablist","aria-label":"Dossier sections",className:"border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] flex items-center gap-6 overflow-x-auto",children:D.map(m=>{const P=o===m.id;return e.jsxs("button",{type:"button",role:"tab","aria-selected":P,onClick:()=>x(m.id),className:`relative pb-3 text-[14px] leading-[20px] font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${H} ${P?"text-[#171717] dark:text-[#ededed]":"text-[#6e6e73] dark:text-[#85858b] hover:text-[#171717] dark:hover:text-[#ededed]"}`,children:[e.jsx("span",{children:m.label}),m.count!==null&&e.jsx("span",{className:"adss-mono text-[12px] leading-[16px] font-normal text-[#6e6e73] dark:text-[#85858b]",children:m.count}),P&&e.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 bottom-0 h-[2px] bg-[#2557c7] dark:bg-[#5b8def]"})]},m.id)})}),e.jsxs("div",{className:"pt-5",children:[o==="overview"&&e.jsxs("dl",{className:"grid grid-cols-1 sm:grid-cols-2 border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] bg-[#fafafa] dark:bg-[#19191b] divide-y divide-[#171717]/[0.08] dark:divide-[#ededed]/[0.08] sm:divide-y-0",children:[e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Full legal name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.name||"—"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Calling name"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.preferred_name||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"Not provided"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b sm:border-r border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Division"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.member_function||e.jsx("span",{className:"font-normal text-[#6e6e73] dark:text-[#85858b]",children:"General pool"})})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08]",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Society position"}),e.jsx("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed]",children:t.st_position||"Active member"})]}),e.jsxs("div",{className:"p-4 space-y-1 sm:col-span-2",children:[e.jsx("dt",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Academic standing"}),e.jsxs("dd",{className:"text-[14px] leading-[20px] font-medium text-[#171717] dark:text-[#ededed] flex items-center justify-between gap-4",children:[e.jsx("span",{children:t.level?t.level>4?"Alumni":`Undergraduate year ${t.level}`:"Undergraduate"}),e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] font-normal text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:"w-1.5 h-1.5 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]"}),"Verified profile"]})]})]})]}),o==="attendance"&&e.jsx("div",{children:t.attendance.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No attendance records on file"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Date"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.attendance.map((m,P)=>{var V,O;const Q=m.attend==="YES";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsx("td",{className:"py-3 px-4 font-medium text-[#171717] dark:text-[#ededed]",children:((V=m.events)==null?void 0:V.name)||"Society session"}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap",children:b((O=m.events)==null?void 0:O.date)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q?"bg-[#16a34a] dark:bg-[#4cc38a]":"bg-[#dc2626] dark:bg-[#e5484d]"}`}),Q?"Attended":"Absent"]})})]},P)})})]})})})}),o==="oc"&&e.jsx("div",{children:t.oc.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No committee appointments logged"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Event and team"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Role"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.oc.map((m,P)=>{var O,J;const Q=m.apply_status==="Accept"?"bg-[#16a34a] dark:bg-[#4cc38a]":m.apply_status==="Reject"?"bg-[#dc2626] dark:bg-[#e5484d]":m.apply_status==="Interview Scheduled"?"bg-[#2557c7] dark:bg-[#5b8def]":"bg-[#b45309] dark:bg-[#d9a036]",V=m.apply_status==="Accept"?"Accepted":m.apply_status==="Reject"?"Rejected":m.apply_status==="Interview Scheduled"?"Interview":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("span",{className:"font-medium text-[#171717] dark:text-[#ededed] block",children:((O=m.events)==null?void 0:O.name)||"Society event"}),e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:((J=m.functions)==null?void 0:J.function_name)||"General committee"})]}),e.jsx("td",{className:"py-3 px-4",children:e.jsx("div",{className:"flex flex-wrap gap-2",children:m.oc_position?m.oc_position.split(",").map((X,je)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:X.trim()},je)):e.jsx("span",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:"Committee member"})})}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q}`}),V]})})]},P)})})]})})})}),o==="letters"&&e.jsx("div",{children:t.letters.length===0?e.jsx("div",{className:"py-12 px-4 text-center bg-[#fafafa] dark:bg-[#19191b] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] text-[13px] leading-[20px] text-[#6e6e73] dark:text-[#85858b]",children:"No letter requests submitted"}):e.jsx("div",{className:"border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] rounded-[12px] overflow-hidden bg-[#ffffff] dark:bg-[#141415]",children:e.jsx("div",{className:"max-h-[260px] overflow-y-auto",children:e.jsxs("table",{className:"w-full text-left text-[13px] leading-[20px]",children:[e.jsx("thead",{className:"sticky top-0 bg-[#fafafa] dark:bg-[#19191b] border-b border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 font-medium",children:"Document"}),e.jsx("th",{className:"py-3 px-4 font-medium",children:"Submitted"}),e.jsx("th",{className:"py-3 px-4 font-medium text-right",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-[#171717]/[0.06] dark:divide-[#ededed]/[0.06]",children:t.letters.map(m=>{const P=m.status==="done"||m.status==="completed",Q=P?"bg-[#16a34a] dark:bg-[#4cc38a]":m.status==="inprogress"?"bg-[#2557c7] dark:bg-[#5b8def]":m.status==="rejected"?"bg-[#dc2626] dark:bg-[#e5484d]":"bg-[#b45309] dark:bg-[#d9a036]",V=P?"Issued":m.status==="inprogress"?"In progress":m.status==="rejected"?"Rejected":"Pending";return e.jsxs("tr",{className:"hover:bg-[#fafafa] dark:hover:bg-[#19191b] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",children:[e.jsxs("td",{className:"py-3 px-4",children:[e.jsx("div",{className:"font-medium text-[#171717] dark:text-[#ededed]",children:"Appreciation letter"}),m.name_on_letter&&e.jsxs("div",{className:"text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] mt-0.5",children:["Name on letter: ",m.name_on_letter]}),m.selected_events&&Array.isArray(m.selected_events)&&m.selected_events.length>0&&e.jsx("div",{className:"flex flex-wrap gap-2 mt-2",children:m.selected_events.map((O,J)=>e.jsx("span",{className:"text-[12px] leading-[16px] px-2 py-0.5 rounded-[6px] bg-[#f4f4f5] dark:bg-[#232325] border border-[#171717]/[0.08] dark:border-[#ededed]/[0.08] text-[#525252] dark:text-[#a1a1a6]",children:O},J))}),m.additional_details&&e.jsx("p",{className:"text-[12px] leading-[18px] text-[#6e6e73] dark:text-[#85858b] mt-2 line-clamp-2",children:m.additional_details})]}),e.jsx("td",{className:"py-3 px-4 adss-mono text-[12px] leading-[16px] text-[#6e6e73] dark:text-[#85858b] whitespace-nowrap align-top",children:b(m.created_at)}),e.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap align-top",children:e.jsxs("span",{className:"inline-flex items-center gap-2 text-[12px] leading-[16px] text-[#525252] dark:text-[#a1a1a6]",children:[e.jsx("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${Q}`}),V]})})]},m.id)})})]})})})})]})]})]})})]})})}const bt=i.createContext({activeStudentId:null,openStudentProfile:()=>{},closeStudentProfile:()=>{}});function Ra({children:a}){const[n,t]=i.useState(null),c=i.useCallback(s=>{s&&typeof s=="string"?t(s.trim()):s&&t(String(s))},[]),d=i.useCallback(()=>{t(null)},[]);return e.jsxs(bt.Provider,{value:{activeStudentId:n,openStudentProfile:c,closeStudentProfile:d},children:[a,n&&e.jsx($a,{stId:n,onClose:d})]})}function za(){const a=i.useContext(bt);return a||{activeStudentId:null,openStudentProfile:n=>{console.warn("StudentProfileProvider missing, cannot open:",n)},closeStudentProfile:()=>{}}}function Va({stId:a,name:n,subtext:t,showIcon:c=!0,showAvatar:d=!1,showId:s=!1,avatarUrl:o,className:x="",size:g="md",children:l}){const{openStudentProfile:L}=za(),r=n||l||(a?`Student (${a})`:"Unknown Student");if(!a)return e.jsx("span",{className:`text-gray-600 dark:text-[#8a8f98] font-[400] ${x}`,children:r});const y=v=>{v.stopPropagation(),L(a)},u={sm:"text-[12px] gap-1",md:"text-[13px] gap-1.5",lg:"text-[15px] gap-2"},N=v=>{if(!v)return"S";const h=v.trim().split(/\s+/);return h.length===1?h[0].substring(0,2).toUpperCase():(h[0][0]+h[h.length-1][0]).toUpperCase()};return e.jsxs("button",{type:"button",onClick:y,title:`Inspect Student Dossier (${a})`,className:`inline-flex items-center text-left group/student transition-all duration-150 rounded-[4px] focus:outline-none focus:ring-1 focus:ring-indigo-500/50 dark:focus:ring-[#e4f222]/50 ${u[g]||u.md} ${x}`,children:[d&&e.jsx("span",{className:"w-6 h-6 rounded-[4px] bg-gray-100 dark:bg-[#161718] border border-gray-200 dark:border-[#23252a] overflow-hidden flex items-center justify-center font-berkeley-mono text-[10px] text-gray-700 dark:text-[#ffffff] flex-shrink-0 group-hover/student:border-indigo-500/40 dark:group-hover/student:border-[#e4f222]/40 transition-colors",children:o?e.jsx("img",{src:o,alt:"",className:"w-full h-full object-cover"}):N(r)}),e.jsxs("span",{className:"flex flex-col min-w-0",children:[e.jsxs("span",{className:"flex items-center gap-1 leading-snug",children:[e.jsx("span",{className:"font-[510] text-gray-900 dark:text-[#ffffff] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] transition-colors truncate",children:r}),c&&e.jsx("span",{className:"inline-flex items-center text-gray-400 dark:text-[#62666d] group-hover/student:text-indigo-600 dark:group-hover/student:text-[#e4f222] group-hover/student:translate-x-0.5 transition-all flex-shrink-0","aria-hidden":"true",children:e.jsx(xt,{className:"w-2.5 h-2.5 opacity-60 group-hover/student:opacity-100"})})]}),(t||s)&&e.jsx("span",{className:"font-berkeley-mono text-[10.5px] text-gray-500 dark:text-[#8a8f98] group-hover/student:text-gray-700 dark:group-hover/student:text-[#d0d6e0] transition-colors truncate",children:t||a})]})]})}const gt=i.createContext(null),We=[{id:"cycle-2024-2025",name:"2024/2025",startDate:"2024-01-01",endDate:"2025-12-31",isActive:!0,isVisible:!0,description:"ADSS Academic Cycle 2024/2025"},{id:"cycle-2023-2024",name:"2023/2024",startDate:"2023-01-01",endDate:"2023-12-31",isActive:!1,isVisible:!0,description:"ADSS Academic Cycle 2023/2024"}];function La({children:a}){const[n,t]=i.useState(()=>{try{const h=localStorage.getItem("adss_cycles_cache");return h?JSON.parse(h):We}catch{return We}}),[c,d]=i.useState(()=>{try{return localStorage.getItem("adss_active_cycle_id")||"cycle-2024-2025"}catch{return"cycle-2024-2025"}}),[s,o]=i.useState(()=>{try{return localStorage.getItem("adss_selected_cycle_id")||"active"}catch{return"active"}}),[x,g]=i.useState(!0),l=i.useMemo(()=>n.find(h=>h.id===c||h.isActive)||n[0]||We[0],[n,c]),L=i.useMemo(()=>s==="all"?null:s==="active"?l:n.find(h=>h.id===s)||l,[n,s,l]),r=i.useMemo(()=>n.filter(h=>h.isVisible!==!1||h.id===(l==null?void 0:l.id)),[n,l]),y=i.useCallback(async()=>{try{const{data:h,error:I}=await A.from("system_settings").select("key, value").in("key",["academic_cycles","active_cycle_id"]);if(!I&&h&&h.length>0){const S=h.find(C=>C.key==="academic_cycles"),$=h.find(C=>C.key==="active_cycle_id");let R=null;if(S&&S.value)try{const C=JSON.parse(S.value);Array.isArray(C)&&C.length>0&&(R=C)}catch(C){console.error("Failed to parse academic_cycles:",C)}let w=($==null?void 0:$.value)||null;if(R){if(!w){const C=R.find(U=>U.isActive);w=C?C.id:R[0].id}t(R),d(w);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(R)),localStorage.setItem("adss_active_cycle_id",w)}catch{}}}}catch(h){console.warn("Could not load cycles from DB, using fallback:",h)}finally{g(!1)}},[]);i.useEffect(()=>{y();const h=A.channel("system-settings-cycles-channel").on("postgres_changes",{event:"*",schema:"public",table:"system_settings"},I=>{var $;const S=($=I.new)==null?void 0:$.key;(S==="academic_cycles"||S==="active_cycle_id")&&y()}).subscribe();return()=>{A.removeChannel(h)}},[y]);const u=i.useCallback(h=>{o(h);try{localStorage.setItem("adss_selected_cycle_id",h)}catch{}},[]),N=i.useCallback((h,I=L)=>{if(!I)return!0;if(!h)return!1;try{let S="";return typeof h=="string"?S=h.substring(0,10):h instanceof Date?S=h.toISOString().substring(0,10):S=String(h).substring(0,10),!(I.startDate&&S<I.startDate||I.endDate&&S>I.endDate)}catch{return!0}},[L]),v=i.useCallback(async(h,I)=>{var S,$;try{const R=I||((S=h.find(Y=>Y.isActive))==null?void 0:S.id)||(($=h[0])==null?void 0:$.id),w=h.map(Y=>({...Y,isActive:Y.id===R})),[C,U]=await Promise.all([A.from("system_settings").upsert({key:"academic_cycles",value:JSON.stringify(w)},{onConflict:"key"}),A.from("system_settings").upsert({key:"active_cycle_id",value:R},{onConflict:"key"})]);if(C.error)throw C.error;if(U.error)throw U.error;t(w),d(R);try{localStorage.setItem("adss_cycles_cache",JSON.stringify(w)),localStorage.setItem("adss_active_cycle_id",R)}catch{}return{success:!0}}catch(R){return console.error("Error saving cycles to system_settings:",R),{success:!1,error:R.message||"Failed to save cycles"}}},[]);return e.jsx(gt.Provider,{value:{cycles:n,visibleCycles:r,activeCycle:l,activeCycleId:c,selectedCycleId:s,selectedCycle:L,setSelectedCycleId:u,isWithinCycle:N,saveCycles:v,reloadCycles:y,loading:x},children:a})}function Fa(){const a=i.useContext(gt);if(!a)throw new Error("useCycle must be used within a CycleProvider");return a}kt.createRoot(document.getElementById("root")).render(e.jsx(Me.StrictMode,{children:e.jsx(La,{children:e.jsx(Ra,{children:e.jsx(qt,{children:e.jsx(Aa,{})})})})}));export{ge as A,ea as C,na as M,Ia as P,Va as S,$a as a,Yt as b,Fa as c,Ua as d,za as e,Ba as f,Na as g,Zt as r,A as s,Ht as u};
