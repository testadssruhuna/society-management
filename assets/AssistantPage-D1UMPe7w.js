import{r as l,j as a}from"./vendor-react-DFHPY69B.js";import{f as B,b as $,r as O,d as U,u as J,A as F,C as P}from"./index-Cg20_lSg.js";import{ag as V,aJ as G,aS as T,D,as as Y,F as H,ap as z,az as W,aH as K,aB as Z,u as X,j as aa,x as ea,aF as E,o as ta,l as sa,a as ra,ae as na}from"./vendor-icons-DstrPY1j.js";import"./vendor-supabase-DqvqN50L.js";import"./vendor-6pgEYSA5.js";const ia=[{id:"students",label:"Students"},{id:"all",label:"All Logs"},{id:"member",label:"Members"},{id:"guest",label:"Guests"},{id:"staff",label:"Staff"}];function oa(f){if(!f)return"";const o=new Date(f),s=Math.floor((Date.now()-o.getTime())/1e3);return s<60?"Just now":s<3600?`${Math.floor(s/60)}m ago`:s<86400?`${Math.floor(s/3600)}h ago`:s<604800?`${Math.floor(s/86400)}d ago`:o.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function la({theme:f}){const[o,s]=l.useState([]),[d,c]=l.useState(!0),[p,v]=l.useState(null),[q,N]=l.useState("students"),[h,C]=l.useState(""),[S,u]=l.useState(()=>new Set),[A,w]=l.useState(null),[_,j]=l.useState(null),g=l.useCallback(async()=>{c(!0),v(null);const e=await B({roleFilter:q,limit:150});e.success?(s(e.logs),u(new Set(e.logs.slice(0,3).map(t=>t.id)))):(v(e.error||"Unable to load Q&A logs."),s([])),c(!1)},[q]);l.useEffect(()=>{g()},[g]);const b=l.useMemo(()=>{const e=h.trim().toLowerCase();return e?o.filter(t=>(t.question||"").toLowerCase().includes(e)||(t.answer||"").toLowerCase().includes(e)||(t.user_name||"").toLowerCase().includes(e)||(t.st_id||"").toLowerCase().includes(e)||(t.user_email||"").toLowerCase().includes(e)):o},[o,h]),k=l.useMemo(()=>{const e=o.length,t=o.filter(r=>r.user_role==="member"||r.user_role==="guest").length,n=o.filter(r=>typeof r.total_tokens=="number"&&r.total_tokens>0),m=n.length?Math.round(n.reduce((r,i)=>r+i.total_tokens,0)/n.length):0,x=o.filter(r=>Array.isArray(r.tools_used)&&r.tools_used.length>0).length,y=e?Math.round(x/e*100):0;return{total:e,studentCount:t,avgTokens:m,groundedPct:y}},[o]),L=e=>{u(t=>{const n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},I=async e=>{try{const t=`Student: ${e.user_name||"Guest"} (${e.st_id||e.user_role})
Date: ${new Date(e.created_at).toLocaleString()}

Q: ${e.question}

A: ${e.answer}`;await navigator.clipboard.writeText(t),w(e.id),setTimeout(()=>w(null),2e3)}catch{}},R=async e=>{if(!window.confirm("Delete this Q&A log permanently?"))return;j(e);const t=await U(e);t.success?s(n=>n.filter(m=>m.id!==e)):alert(t.error||"Failed to delete log."),j(null)},Q=()=>{if(b.length===0)return;const e=i=>`"${String(i??"").replace(/"/g,'""')}"`,t="Date,Role,Student ID,Name,Email,Question,Answer,Tools Used,Total Tokens,Model",n=b.map(i=>[new Date(i.created_at).toISOString(),i.user_role,i.st_id||"",i.user_name||"",i.user_email||"",i.question,i.answer,(i.tools_used||[]).join("; "),i.total_tokens??"",i.model_used||""].map(e).join(",")),m=[t,...n].join(`
`),x=new Blob([m],{type:"text/csv;charset=utf-8;"}),y=URL.createObjectURL(x),r=document.createElement("a");r.href=y,r.download=`adss_student_qa_logs_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(y)},M=p&&(p.toLowerCase().includes("ai_chat_logs")||p.toLowerCase().includes("relation"));return a.jsxs("div",{className:"qa-logs-root","data-theme":f,children:[a.jsxs("div",{className:"qa-kpi-grid",children:[a.jsxs("div",{className:"qa-kpi-card",children:[a.jsx("div",{className:"qa-kpi-icon qa-kpi-icon--lime",children:a.jsx(V,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsx("div",{className:"qa-kpi-value",children:k.total}),a.jsx("div",{className:"qa-kpi-label",children:"Logged Q&As"})]})]}),a.jsxs("div",{className:"qa-kpi-card",children:[a.jsx("div",{className:"qa-kpi-icon qa-kpi-icon--teal",children:a.jsx(G,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsx("div",{className:"qa-kpi-value",children:k.studentCount}),a.jsx("div",{className:"qa-kpi-label",children:"Student Queries"})]})]}),a.jsxs("div",{className:"qa-kpi-card",children:[a.jsx("div",{className:"qa-kpi-icon qa-kpi-icon--violet",children:a.jsx(T,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsx("div",{className:"qa-kpi-value",children:k.avgTokens?`${k.avgTokens}`:"—"}),a.jsx("div",{className:"qa-kpi-label",children:"Avg Tokens / Query"})]})]}),a.jsxs("div",{className:"qa-kpi-card",children:[a.jsx("div",{className:"qa-kpi-icon qa-kpi-icon--green",children:a.jsx(D,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"qa-kpi-value",children:[k.groundedPct,"%"]}),a.jsx("div",{className:"qa-kpi-label",children:"Live DB Grounded"})]})]})]}),a.jsxs("div",{className:"qa-toolbar",children:[a.jsxs("div",{className:"qa-search-wrap",children:[a.jsx(Y,{className:"w-3.5 h-3.5 qa-search-icon"}),a.jsx("input",{type:"text",className:"qa-search-input",placeholder:"Search by student name, ID, question, or answer…",value:h,onChange:e=>C(e.target.value)})]}),a.jsx("div",{className:"qa-filter-pills",children:ia.map(e=>a.jsx("button",{type:"button",onClick:()=>N(e.id),className:`qa-filter-pill ${q===e.id?"qa-filter-pill--active":""}`,children:e.label},e.id))}),a.jsxs("div",{className:"qa-toolbar-actions",children:[a.jsxs("button",{type:"button",className:"qa-icon-btn",onClick:Q,disabled:b.length===0,title:"Export filtered Q&As to CSV",children:[a.jsx(H,{className:"w-3.5 h-3.5"}),a.jsx("span",{children:"CSV"})]}),a.jsx("button",{type:"button",className:"qa-icon-btn",onClick:g,disabled:d,title:"Refresh logs",children:a.jsx(z,{className:`w-3.5 h-3.5 ${d?"animate-spin":""}`})})]})]}),a.jsxs("div",{className:"qa-privacy-banner",children:[a.jsx(W,{className:"w-3.5 h-3.5 text-[#e4f222] shrink-0"}),a.jsxs("span",{children:[a.jsx("strong",{children:"Admin-Only Vault:"})," Protected by Supabase Row-Level Security (",a.jsx("code",{children:"is_admin()"}),"). Students and editors cannot view these logs."]})]}),a.jsxs("div",{className:"qa-feed",children:[d&&a.jsxs("div",{className:"qa-state-box",children:[a.jsx(z,{className:"w-5 h-5 animate-spin text-[#e4f222]"}),a.jsx("span",{children:"Loading student Q&A logs…"})]}),!d&&p&&a.jsxs("div",{className:"qa-error-box",children:[a.jsx(K,{className:"w-5 h-5 text-[#eb5757] shrink-0"}),a.jsxs("div",{children:[a.jsx("div",{className:"qa-error-title",children:M?"Database Table Not Initialized Yet":"Could not load Q&A logs"}),a.jsx("p",{className:"qa-error-desc",children:M?"Run supabase/sql/ai-chat-logs-setup.sql in your Supabase SQL Editor and redeploy the chat-assistant Edge Function to start recording student Q&As.":p})]})]}),!d&&!p&&b.length===0&&a.jsxs("div",{className:"qa-state-box",children:[a.jsx(Z,{className:"w-6 h-6 text-[#8a8f98]"}),a.jsx("div",{className:"qa-empty-title",children:"No Q&A records found"}),a.jsx("p",{className:"qa-empty-sub",children:h?"Try clearing your search filter or switching the role tab.":"Student questions and AI answers will automatically appear here as soon as users ask ADSS Portal Intelligence."})]}),!d&&!p&&b.map(e=>{const t=S.has(e.id),n=e.user_name||(e.user_role==="guest"?"Guest Visitor":"Unknown User"),m=n.charAt(0).toUpperCase();return a.jsxs("div",{className:"qa-card",children:[a.jsxs("div",{className:"qa-card-header",onClick:()=>L(e.id),children:[a.jsxs("div",{className:"qa-card-user",children:[a.jsx("div",{className:`qa-avatar qa-avatar--${e.user_role}`,children:m}),a.jsxs("div",{className:"min-w-0",children:[a.jsxs("div",{className:"qa-user-line",children:[a.jsx("span",{className:"qa-user-name",children:n}),e.st_id&&a.jsx("span",{className:"qa-stid-badge",children:e.st_id}),a.jsx("span",{className:`qa-role-badge qa-role-badge--${e.user_role}`,children:e.user_role.toUpperCase()})]}),a.jsxs("div",{className:"qa-meta-line",children:[a.jsxs("span",{className:"inline-flex items-center gap-1",children:[a.jsx(X,{className:"w-3 h-3"}),oa(e.created_at)]}),a.jsx("span",{children:"·"}),a.jsx("span",{children:new Date(e.created_at).toLocaleString()}),e.total_tokens?a.jsxs(a.Fragment,{children:[a.jsx("span",{children:"·"}),a.jsxs("span",{className:"qa-token-chip",children:[e.total_tokens," tok"]})]}):null]})]})]}),a.jsxs("div",{className:"qa-card-controls",onClick:x=>x.stopPropagation(),children:[a.jsx("button",{type:"button",className:"qa-mini-btn",onClick:()=>I(e),title:"Copy Q&A",children:A===e.id?a.jsx(aa,{className:"w-3.5 h-3.5 text-[#27a644]"}):a.jsx(ea,{className:"w-3.5 h-3.5"})}),a.jsx("button",{type:"button",className:"qa-mini-btn qa-mini-btn--danger",onClick:()=>R(e.id),disabled:_===e.id,title:"Delete log",children:a.jsx(E,{className:"w-3.5 h-3.5"})}),a.jsx("button",{type:"button",className:"qa-mini-btn",onClick:()=>L(e.id),"aria-label":t?"Collapse":"Expand",children:t?a.jsx(ta,{className:"w-4 h-4"}):a.jsx(sa,{className:"w-4 h-4"})})]})]}),a.jsxs("div",{className:"qa-question-block",onClick:()=>L(e.id),children:[a.jsx("span",{className:"qa-q-tag",children:"Q"}),a.jsx("span",{className:"qa-q-text",children:e.question})]}),t&&a.jsxs("div",{className:"qa-answer-block",children:[a.jsxs("div",{className:"qa-answer-top",children:[a.jsx("span",{className:"qa-a-tag",children:"AI ANSWER"}),Array.isArray(e.tools_used)&&e.tools_used.length>0&&a.jsx("div",{className:"qa-tools-row",children:e.tools_used.map(x=>a.jsx("span",{className:"qa-tool-pill",children:$(x)},x))})]}),a.jsx("div",{className:"qa-answer-body",children:O(e.answer)})]})]},e.id)})]}),a.jsx("style",{children:`
        .qa-logs-root {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 0;
          padding: 18px 20px;
          gap: 14px;
          background: #08090a;
          color: #d0d6e0;
          overflow: hidden;
        }

        .qa-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          flex-shrink: 0;
        }

        .qa-kpi-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 10px;
          background: linear-gradient(145deg, #111316 0%, #0d0e11 100%);
          border: 1px solid #23252a;
        }

        .qa-kpi-icon {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .qa-kpi-icon--lime { background: rgba(228, 242, 34, 0.12); color: #e4f222; }
        .qa-kpi-icon--teal { background: rgba(2, 184, 204, 0.12); color: #02b8cc; }
        .qa-kpi-icon--violet { background: rgba(99, 102, 241, 0.14); color: #818cf8; }
        .qa-kpi-icon--green { background: rgba(39, 166, 68, 0.14); color: #27a644; }

        .qa-kpi-value {
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
        }

        .qa-kpi-label {
          font-size: 11px;
          color: #8a8f98;
          margin-top: 2px;
        }

        .qa-toolbar {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          flex-shrink: 0;
        }

        .qa-search-wrap {
          position: relative;
          flex: 1;
          min-width: 220px;
        }

        .qa-search-icon {
          position: absolute;
          left: 11px;
          top: 50%;
          transform: translateY(-50%);
          color: #62666d;
        }

        .qa-search-input {
          width: 100%;
          background: #121417;
          border: 1px solid #23252a;
          border-radius: 8px;
          padding: 8px 12px 8px 34px;
          color: #ffffff;
          font-size: 13px;
          outline: none;
          transition: border-color 0.15s;
        }

        .qa-search-input:focus {
          border-color: rgba(228, 242, 34, 0.5);
        }

        .qa-filter-pills {
          display: flex;
          align-items: center;
          gap: 4px;
          background: #121417;
          border: 1px solid #23252a;
          border-radius: 8px;
          padding: 3px;
        }

        .qa-filter-pill {
          background: transparent;
          border: none;
          color: #8a8f98;
          font-size: 12px;
          font-weight: 500;
          padding: 5px 10px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .qa-filter-pill:hover {
          color: #ffffff;
        }

        .qa-filter-pill--active {
          background: #e4f222;
          color: #08090a !important;
          font-weight: 600;
        }

        .qa-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .qa-icon-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #121417;
          border: 1px solid #23252a;
          color: #d0d6e0;
          border-radius: 8px;
          padding: 7px 10px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
        }

        .qa-icon-btn:hover:not(:disabled) {
          background: #1a1c20;
          border-color: #383b3f;
          color: #ffffff;
        }

        .qa-icon-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .qa-privacy-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #9ca3af;
          background: rgba(228, 242, 34, 0.05);
          border: 1px solid rgba(228, 242, 34, 0.16);
          border-radius: 8px;
          padding: 7px 12px;
          flex-shrink: 0;
        }

        .qa-privacy-banner strong { color: #ffffff; }
        .qa-privacy-banner code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          background: rgba(255, 255, 255, 0.06);
          padding: 1px 4px;
          border-radius: 4px;
        }

        .qa-feed {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-right: 4px;
          min-height: 0;
        }

        .qa-state-box {
          margin: auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 40px 16px;
          color: #8a8f98;
        }

        .qa-empty-title {
          font-size: 15px;
          font-weight: 550;
          color: #ffffff;
        }

        .qa-empty-sub {
          font-size: 13px;
          max-width: 400px;
          margin: 0;
        }

        .qa-error-box {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 10px;
          background: rgba(235, 87, 87, 0.08);
          border: 1px solid rgba(235, 87, 87, 0.28);
        }

        .qa-error-title {
          font-size: 14px;
          font-weight: 600;
          color: #fca5a5;
        }

        .qa-error-desc {
          font-size: 12.5px;
          color: #d0d6e0;
          margin: 4px 0 0;
          line-height: 1.5;
        }

        .qa-card {
          background: #101215;
          border: 1px solid #23252a;
          border-radius: 10px;
          overflow: hidden;
          transition: border-color 0.15s;
        }

        .qa-card:hover {
          border-color: #343840;
        }

        .qa-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 14px;
          cursor: pointer;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .qa-card-user {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .qa-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 13px;
          flex-shrink: 0;
        }

        .qa-avatar--member { background: rgba(2, 184, 204, 0.15); color: #02b8cc; border: 1px solid rgba(2, 184, 204, 0.3); }
        .qa-avatar--guest { background: rgba(138, 143, 152, 0.15); color: #d0d6e0; border: 1px solid rgba(138, 143, 152, 0.3); }
        .qa-avatar--editor { background: rgba(139, 92, 246, 0.15); color: #a78bfa; border: 1px solid rgba(139, 92, 246, 0.3); }
        .qa-avatar--admin { background: rgba(228, 242, 34, 0.15); color: #e4f222; border: 1px solid rgba(228, 242, 34, 0.3); }

        .qa-user-line {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .qa-user-name {
          font-size: 13.5px;
          font-weight: 600;
          color: #ffffff;
        }

        .qa-stid-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          color: #d0d6e0;
          background: #181a1f;
          border: 1px solid #2a2d35;
          border-radius: 4px;
          padding: 1px 6px;
        }

        .qa-role-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          font-weight: 600;
          padding: 1px 5px;
          border-radius: 4px;
          letter-spacing: 0.03em;
        }

        .qa-role-badge--member { background: rgba(2, 184, 204, 0.12); color: #22d3ee; }
        .qa-role-badge--guest { background: rgba(148, 163, 184, 0.14); color: #94a3b8; }
        .qa-role-badge--editor { background: rgba(139, 92, 246, 0.14); color: #c4b5fd; }
        .qa-role-badge--admin { background: rgba(228, 242, 34, 0.14); color: #e4f222; }

        .qa-meta-line {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #6b7280;
          margin-top: 2px;
          flex-wrap: wrap;
        }

        .qa-token-chip {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #a5b4fc;
          background: rgba(99, 102, 241, 0.12);
          padding: 0 5px;
          border-radius: 4px;
        }

        .qa-card-controls {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }

        .qa-mini-btn {
          background: transparent;
          border: none;
          color: #8a8f98;
          padding: 5px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s;
        }

        .qa-mini-btn:hover {
          background: #1b1d22;
          color: #ffffff;
        }

        .qa-mini-btn--danger:hover {
          background: rgba(235, 87, 87, 0.15);
          color: #eb5757;
        }

        .qa-question-block {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 11px 14px;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.015);
        }

        .qa-q-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          color: #08090a;
          background: #e4f222;
          width: 20px;
          height: 20px;
          border-radius: 5px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .qa-q-text {
          font-size: 13.5px;
          font-weight: 500;
          color: #ffffff;
          line-height: 1.45;
        }

        .qa-answer-block {
          padding: 12px 14px 14px;
          border-top: 1px solid #1e2026;
          background: #0b0c0e;
        }

        .qa-answer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 8px;
        }

        .qa-a-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          color: #8a8f98;
          letter-spacing: 0.05em;
        }

        .qa-tools-row {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-wrap: wrap;
        }

        .qa-tool-pill {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #02b8cc;
          background: rgba(2, 184, 204, 0.1);
          border: 1px solid rgba(2, 184, 204, 0.25);
          border-radius: 4px;
          padding: 1px 6px;
        }

        .qa-answer-body {
          font-size: 13.5px;
          line-height: 1.6;
          color: #d0d6e0;
        }

        /* Light Mode Support */
        [data-theme='light'] .qa-logs-root,
        .qa-logs-root[data-theme='light'] {
          background: #f8fafc;
          color: #18181b;
        }

        [data-theme='light'] .qa-kpi-card,
        .qa-logs-root[data-theme='light'] .qa-kpi-card {
          background: #ffffff;
          border-color: #e2e8f0;
        }

        [data-theme='light'] .qa-kpi-value,
        .qa-logs-root[data-theme='light'] .qa-kpi-value,
        [data-theme='light'] .qa-user-name,
        .qa-logs-root[data-theme='light'] .qa-user-name,
        [data-theme='light'] .qa-q-text,
        .qa-logs-root[data-theme='light'] .qa-q-text,
        [data-theme='light'] .qa-empty-title,
        .qa-logs-root[data-theme='light'] .qa-empty-title {
          color: #09090b;
        }

        [data-theme='light'] .qa-search-input,
        .qa-logs-root[data-theme='light'] .qa-search-input,
        [data-theme='light'] .qa-filter-pills,
        .qa-logs-root[data-theme='light'] .qa-filter-pills,
        [data-theme='light'] .qa-icon-btn,
        .qa-logs-root[data-theme='light'] .qa-icon-btn,
        [data-theme='light'] .qa-card,
        .qa-logs-root[data-theme='light'] .qa-card {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #18181b;
        }

        [data-theme='light'] .qa-filter-pill--active,
        .qa-logs-root[data-theme='light'] .qa-filter-pill--active {
          background: #09090b;
          color: #ffffff !important;
        }

        [data-theme='light'] .qa-privacy-banner,
        .qa-logs-root[data-theme='light'] .qa-privacy-banner {
          background: #fefce8;
          border-color: #fde047;
          color: #713f12;
        }

        [data-theme='light'] .qa-privacy-banner strong,
        .qa-logs-root[data-theme='light'] .qa-privacy-banner strong {
          color: #422006;
        }

        [data-theme='light'] .qa-stid-badge,
        .qa-logs-root[data-theme='light'] .qa-stid-badge {
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #334155;
        }

        [data-theme='light'] .qa-question-block,
        .qa-logs-root[data-theme='light'] .qa-question-block {
          background: #fafafa;
        }

        [data-theme='light'] .qa-answer-block,
        .qa-logs-root[data-theme='light'] .qa-answer-block {
          background: #ffffff;
          border-top-color: #e2e8f0;
        }

        [data-theme='light'] .qa-answer-body,
        .qa-logs-root[data-theme='light'] .qa-answer-body {
          color: #1e293b;
        }

        [data-theme='light'] .qa-q-tag,
        .qa-logs-root[data-theme='light'] .qa-q-tag {
          background: #09090b;
          color: #ffffff;
        }

        @media (max-width: 768px) {
          .qa-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .qa-logs-root {
            padding: 12px;
          }
        }
      `})]})}function xa({onBackToLanding:f,role:o="guest",session:s={},theme:d}){const c=o||(s==null?void 0:s.role)||"guest",p=c==="admin"&&(s==null?void 0:s.role)==="admin",v=c==="admin"||c==="editor",[q,N]=l.useState("chat"),{messages:h,input:C,setInput:S,loading:u,sendMessage:A,clearChat:w}=J(),_=()=>{h.length!==0&&window.confirm("Clear active ADSS Intelligence conversation history?")&&w()},j=c==="admin"?"ADMIN COMMAND":c==="editor"?"EDITOR ACCESS":c==="member"?"MEMBER PORTAL":"GUEST ACCESS",g=p&&q==="logs";return a.jsxs("div",{className:"assistant-page-container","data-theme":d,children:[a.jsxs("div",{className:"assistant-page-header",children:[a.jsxs("div",{className:"assistant-page-title-group",children:[f&&a.jsxs("button",{className:"assistant-back-btn",onClick:f,"aria-label":"Back to landing page",children:[a.jsx(ra,{className:"w-4 h-4"}),a.jsx("span",{children:"Back"})]}),a.jsxs("div",{className:"assistant-header-emblem",children:[a.jsx(F,{size:24,variant:"glow",animate:u}),a.jsx("span",{className:"assistant-live-dot"})]}),a.jsxs("div",{className:"min-w-0",children:[a.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[a.jsx("h1",{className:"assistant-main-title",children:"ADSS Portal Intelligence"}),a.jsx("span",{className:"assistant-telemetry-tag",children:j}),a.jsxs("span",{className:"assistant-grounded-tag",children:[a.jsx(T,{className:"w-2.5 h-2.5"}),"TOKEN-OPT V3"]})]}),a.jsx("p",{className:"assistant-main-sub",children:g?"Admin-only audit vault of student questions, grounded AI responses, and token efficiency.":v?"Live-grounded intelligence engine for member lookup, event attendance, OC recruitment, documents, and CSV exports.":"Instant, accurate answers for your attendance, upcoming events, OC applications, official letters, and society info."})]})]}),a.jsxs("div",{className:"assistant-header-actions",children:[p&&a.jsx("button",{type:"button",className:`assistant-admin-logs-btn ${g?"assistant-admin-logs-btn--active":""}`,onClick:()=>N(b=>b==="logs"?"chat":"logs"),title:g?"Return to Intelligence Chat":"View Student Q&A Logs (Admin Only)",children:g?a.jsxs(a.Fragment,{children:[a.jsx(na,{className:"w-3.5 h-3.5"}),a.jsx("span",{children:"Back to Chat"})]}):a.jsxs(a.Fragment,{children:[a.jsx(D,{className:"w-3.5 h-3.5"}),a.jsx("span",{children:"Student Q&A Logs"})]})}),!g&&h.length>0&&a.jsxs("button",{type:"button",className:"assistant-clear-btn",onClick:_,disabled:u,title:"Clear conversation history",children:[a.jsx(E,{className:"w-3.5 h-3.5 assistant-clear-icon"}),a.jsx("span",{className:"font-berkeley-mono text-[11px] assistant-clear-text",children:"NEW CHAT"})]})]})]}),a.jsx("div",{className:"assistant-chat-card",children:g?a.jsx(la,{theme:d}):a.jsx(P,{messages:h,loading:u,input:C,onInputChange:S,onSendMessage:A,compact:!1,role:c,userName:(s==null?void 0:s.name)||"",theme:d})}),a.jsx("style",{children:`
        .assistant-page-container {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 48px);
          max-width: 1220px;
          margin: 0 auto;
          gap: 14px;
          color: #d0d6e0;
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
        }

        .assistant-page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(22, 24, 29, 0.92) 0%, rgba(13, 14, 17, 0.96) 100%);
          border: 1px solid #23252a;
          box-shadow: 0 8px 30px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.04);
          flex-shrink: 0;
          gap: 16px;
          position: relative;
          overflow: hidden;
        }

        .assistant-page-header::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #e4f222 35%, #02b8cc 70%, transparent 100%);
          opacity: 0.65;
        }

        .assistant-page-title-group {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        .assistant-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #14161a;
          border: 1px solid #262930;
          border-radius: 8px;
          padding: 7px 12px;
          color: #d0d6e0;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .assistant-back-btn:hover {
          background: #1d2026;
          border-color: #383b3f;
          color: #ffffff;
        }

        .assistant-header-emblem {
          position: relative;
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: radial-gradient(circle at 30% 30%, #1c1f26 0%, #0d0e11 100%);
          border: 1px solid rgba(228, 242, 34, 0.25);
          box-shadow: 0 0 20px rgba(228, 242, 34, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .assistant-live-dot {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #27a644;
          border: 2px solid #0f1011;
          box-shadow: 0 0 8px rgba(39, 166, 68, 0.7);
        }

        .assistant-main-title {
          font-size: 19px;
          font-weight: 600;
          color: #ffffff;
          letter-spacing: -0.02em;
          margin: 0;
          line-height: 1.2;
        }

        .assistant-telemetry-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          color: #a5b4fc;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
          border-radius: 5px;
          padding: 2px 7px;
          letter-spacing: 0.03em;
        }

        .assistant-grounded-tag {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          color: #e4f222;
          background: rgba(228, 242, 34, 0.1);
          border: 1px solid rgba(228, 242, 34, 0.24);
          border-radius: 5px;
          padding: 2px 7px;
          letter-spacing: 0.03em;
        }

        .assistant-main-sub {
          font-size: 12.5px;
          color: #8a8f98;
          margin: 4px 0 0;
          line-height: 1.4;
          max-width: 660px;
        }

        .assistant-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        /* Admin-Only Student Q&A Logs Button */
        .assistant-admin-logs-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          color: #e4f222;
          background: linear-gradient(135deg, rgba(228, 242, 34, 0.14) 0%, rgba(2, 184, 204, 0.1) 100%);
          border: 1px solid rgba(228, 242, 34, 0.35);
          box-shadow: 0 2px 12px rgba(228, 242, 34, 0.08);
          transition: all 0.18s ease;
        }

        .assistant-admin-logs-btn:hover {
          background: linear-gradient(135deg, rgba(228, 242, 34, 0.22) 0%, rgba(2, 184, 204, 0.16) 100%);
          border-color: rgba(228, 242, 34, 0.65);
          transform: translateY(-1px);
        }

        .assistant-admin-logs-btn--active {
          background: #e4f222;
          color: #08090a;
          border-color: #e4f222;
          box-shadow: 0 4px 16px rgba(228, 242, 34, 0.25);
        }

        .assistant-admin-logs-btn--active:hover {
          background: #d8e61e;
          color: #08090a;
        }

        .assistant-clear-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #14161a;
          border: 1px solid #262930;
          border-radius: 8px;
          padding: 8px 12px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .assistant-clear-icon,
        .assistant-clear-text {
          color: #8a8f98;
          transition: color 0.15s;
        }

        .assistant-clear-btn:hover {
          background: rgba(235, 87, 87, 0.1);
          border-color: rgba(235, 87, 87, 0.35);
        }

        .assistant-clear-btn:hover .assistant-clear-text,
        .assistant-clear-btn:hover .assistant-clear-icon {
          color: #fca5a5;
        }

        .assistant-chat-card {
          flex: 1;
          background: #0b0c0e;
          border: 1px solid #23252a;
          border-radius: 14px;
          box-shadow: 0 12px 40px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.03);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        /* ─── Light Mode Theme Support ─── */
        [data-theme='light'] .assistant-page-container,
        .assistant-page-container[data-theme='light'] {
          color: #18181b;
        }

        [data-theme='light'] .assistant-page-header,
        .assistant-page-container[data-theme='light'] .assistant-page-header {
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-color: #e2e8f0;
          box-shadow: 0 4px 20px -6px rgba(15, 23, 42, 0.08);
        }

        [data-theme='light'] .assistant-page-header::before,
        .assistant-page-container[data-theme='light'] .assistant-page-header::before {
          background: linear-gradient(90deg, transparent 0%, #6366f1 35%, #0284c7 70%, transparent 100%);
          opacity: 0.7;
        }

        [data-theme='light'] .assistant-back-btn,
        .assistant-page-container[data-theme='light'] .assistant-back-btn {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #18181b;
        }

        [data-theme='light'] .assistant-header-emblem,
        .assistant-page-container[data-theme='light'] .assistant-header-emblem {
          background: #0f172a;
          border-color: #1e293b;
        }

        [data-theme='light'] .assistant-live-dot,
        .assistant-page-container[data-theme='light'] .assistant-live-dot {
          border-color: #ffffff;
        }

        [data-theme='light'] .assistant-main-title,
        .assistant-page-container[data-theme='light'] .assistant-main-title {
          color: #09090b;
        }

        [data-theme='light'] .assistant-telemetry-tag,
        .assistant-page-container[data-theme='light'] .assistant-telemetry-tag {
          color: #4f46e5;
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        [data-theme='light'] .assistant-grounded-tag,
        .assistant-page-container[data-theme='light'] .assistant-grounded-tag {
          color: #854d0e;
          background: #fef9c3;
          border-color: #fde047;
        }

        [data-theme='light'] .assistant-main-sub,
        .assistant-page-container[data-theme='light'] .assistant-main-sub {
          color: #52525b;
        }

        [data-theme='light'] .assistant-admin-logs-btn,
        .assistant-page-container[data-theme='light'] .assistant-admin-logs-btn {
          background: #09090b;
          color: #e4f222;
          border-color: #09090b;
        }

        [data-theme='light'] .assistant-admin-logs-btn:hover,
        .assistant-page-container[data-theme='light'] .assistant-admin-logs-btn:hover {
          background: #18181b;
        }

        [data-theme='light'] .assistant-admin-logs-btn--active,
        .assistant-page-container[data-theme='light'] .assistant-admin-logs-btn--active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        [data-theme='light'] .assistant-clear-btn,
        .assistant-page-container[data-theme='light'] .assistant-clear-btn {
          background: #ffffff;
          border-color: #e2e8f0;
        }

        [data-theme='light'] .assistant-clear-btn:hover,
        .assistant-page-container[data-theme='light'] .assistant-clear-btn:hover {
          background: #fef2f2;
          border-color: #fecaca;
        }

        [data-theme='light'] .assistant-clear-btn:hover .assistant-clear-icon,
        [data-theme='light'] .assistant-clear-btn:hover .assistant-clear-text,
        .assistant-page-container[data-theme='light'] .assistant-clear-btn:hover .assistant-clear-icon,
        .assistant-page-container[data-theme='light'] .assistant-clear-btn:hover .assistant-clear-text {
          color: #dc2626;
        }

        [data-theme='light'] .assistant-chat-card,
        .assistant-page-container[data-theme='light'] .assistant-chat-card {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 8px 30px -8px rgba(15, 23, 42, 0.08);
        }

        @media (max-width: 768px) {
          .assistant-page-container {
            height: calc(100vh - 32px);
            gap: 10px;
          }
          .assistant-page-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 12px 14px;
            gap: 10px;
          }
          .assistant-header-actions {
            width: 100%;
            justify-content: flex-end;
          }
        }
      `})]})}export{xa as default};
