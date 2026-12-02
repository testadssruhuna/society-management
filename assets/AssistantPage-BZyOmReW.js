import{b as l,j as e}from"./vendor-react-BvYas3LW.js";import{f as R,b as I,r as W,d as F,u as $,A as B,C as J}from"./index-CWK8dfNP.js";import{as as U,E as O,ap as M,az as P,aH as G,ae as V,k as H,x as Y,aF as E,p as K,m as X,A as Z,ad as ee,D as ae}from"./vendor-icons-BsYwYeId.js";import"./vendor-supabase-DqvqN50L.js";import"./vendor-6pgEYSA5.js";const te=[{id:"students",label:"Students"},{id:"all",label:"All logs"},{id:"member",label:"Members"},{id:"guest",label:"Guests"},{id:"staff",label:"Staff"}],se={admin:"Admin",editor:"Editor",member:"Member",guest:"Guest"};function re(b){if(!b)return"";const i=new Date(b),s=Math.floor((Date.now()-i.getTime())/1e3);return s<60?"Just now":s<3600?`${Math.floor(s/60)}m ago`:s<86400?`${Math.floor(s/3600)}h ago`:s<604800?`${Math.floor(s/86400)}d ago`:i.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function oe({theme:b}){const[i,s]=l.useState([]),[c,d]=l.useState(!0),[p,y]=l.useState(null),[f,N]=l.useState("students"),[u,C]=l.useState(""),[S,q]=l.useState(()=>new Set),[z,k]=l.useState(null),[_,j]=l.useState(null),x=l.useCallback(async()=>{d(!0),y(null);const a=await R({roleFilter:f,limit:150});a.success?(s(a.logs),q(new Set(a.logs.slice(0,3).map(t=>t.id)))):(y(a.error||"Unable to load Q&A logs"),s([])),d(!1)},[f]);l.useEffect(()=>{x()},[x]);const h=l.useMemo(()=>{const a=u.trim().toLowerCase();return a?i.filter(t=>(t.question||"").toLowerCase().includes(a)||(t.answer||"").toLowerCase().includes(a)||(t.user_name||"").toLowerCase().includes(a)||(t.st_id||"").toLowerCase().includes(a)||(t.user_email||"").toLowerCase().includes(a)):i},[i,u]),v=l.useMemo(()=>{const a=i.length,t=i.filter(r=>r.user_role==="member"||r.user_role==="guest").length,o=i.filter(r=>typeof r.total_tokens=="number"&&r.total_tokens>0),g=o.length?Math.round(o.reduce((r,n)=>r+n.total_tokens,0)/o.length):0,w=i.filter(r=>Array.isArray(r.tools_used)&&r.tools_used.length>0).length,m=a?Math.round(w/a*100):0;return{total:a,studentCount:t,avgTokens:g,groundedPct:m}},[i]),A=a=>{q(t=>{const o=new Set(t);return o.has(a)?o.delete(a):o.add(a),o})},D=async a=>{try{const t=`Student: ${a.user_name||"Guest"} (${a.st_id||a.user_role})
Date: ${new Date(a.created_at).toLocaleString()}

Q: ${a.question}

A: ${a.answer}`;await navigator.clipboard.writeText(t),k(a.id),setTimeout(()=>k(null),2e3)}catch{}},T=async a=>{if(!window.confirm("Delete this Q&A log permanently?"))return;j(a);const t=await F(a);t.success?s(o=>o.filter(g=>g.id!==a)):alert(t.error||"Failed to delete log"),j(null)},Q=()=>{if(h.length===0)return;const a=n=>`"${String(n??"").replace(/"/g,'""')}"`,t="Date,Role,Student ID,Name,Email,Question,Answer,Tools Used,Total Tokens,Model",o=h.map(n=>[new Date(n.created_at).toISOString(),n.user_role,n.st_id||"",n.user_name||"",n.user_email||"",n.question,n.answer,(n.tools_used||[]).join("; "),n.total_tokens??"",n.model_used||""].map(a).join(",")),g=[t,...o].join(`
`),w=new Blob([g],{type:"text/csv;charset=utf-8;"}),m=URL.createObjectURL(w),r=document.createElement("a");r.href=m,r.download=`adss_student_qa_logs_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(m)},L=p&&(p.toLowerCase().includes("ai_chat_logs")||p.toLowerCase().includes("relation"));return e.jsxs("div",{className:"qa-logs-root","data-theme":b,children:[e.jsxs("div",{className:"qa-kpi-grid",children:[e.jsxs("div",{className:"qa-kpi-card",children:[e.jsx("div",{className:"qa-kpi-label",children:"Logged Q&As"}),e.jsx("div",{className:"qa-kpi-value",children:v.total.toLocaleString()})]}),e.jsxs("div",{className:"qa-kpi-card",children:[e.jsx("div",{className:"qa-kpi-label",children:"Student queries"}),e.jsx("div",{className:"qa-kpi-value",children:v.studentCount.toLocaleString()})]}),e.jsxs("div",{className:"qa-kpi-card",children:[e.jsx("div",{className:"qa-kpi-label",children:"Avg tokens per query"}),e.jsx("div",{className:"qa-kpi-value",children:v.avgTokens?v.avgTokens.toLocaleString():"—"})]}),e.jsxs("div",{className:"qa-kpi-card",children:[e.jsx("div",{className:"qa-kpi-label",children:"Database grounded"}),e.jsxs("div",{className:"qa-kpi-value qa-kpi-value--accent",children:[v.groundedPct,"%"]})]})]}),e.jsxs("div",{className:"qa-toolbar",children:[e.jsxs("div",{className:"qa-search-wrap",children:[e.jsx(U,{size:16,strokeWidth:1.5,className:"qa-search-icon"}),e.jsx("input",{type:"text",className:"qa-search-input",placeholder:"Search logs",value:u,onChange:a=>C(a.target.value),"aria-label":"Search Q&A logs"})]}),e.jsx("div",{className:"qa-filter-group",role:"tablist","aria-label":"Filter logs by role",children:te.map(a=>e.jsx("button",{type:"button",role:"tab","aria-selected":f===a.id,onClick:()=>N(a.id),className:`qa-filter-tab ${f===a.id?"qa-filter-tab--active":""}`,children:a.label},a.id))}),e.jsxs("div",{className:"qa-toolbar-actions",children:[e.jsxs("button",{type:"button",className:"qa-icon-btn",onClick:Q,disabled:h.length===0,title:"Export filtered Q&As to CSV",children:[e.jsx(O,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"Export CSV"})]}),e.jsx("button",{type:"button",className:"qa-icon-btn qa-icon-btn--square",onClick:x,disabled:c,title:"Refresh logs","aria-label":"Refresh logs",children:e.jsx(M,{size:16,strokeWidth:1.5,className:c?"animate-spin":""})})]})]}),e.jsxs("div",{className:"qa-privacy-banner",children:[e.jsx(P,{size:16,strokeWidth:1.5,className:"qa-privacy-icon"}),e.jsxs("span",{children:["Admin-only log protected by Supabase RLS (",e.jsx("code",{children:"is_admin()"}),")"]})]}),e.jsxs("div",{className:"qa-feed",children:[c&&e.jsxs("div",{className:"qa-state-box",children:[e.jsx(M,{size:18,strokeWidth:1.5,className:"animate-spin qa-state-icon"}),e.jsx("span",{children:"Loading Q&A logs"})]}),!c&&p&&e.jsxs("div",{className:"qa-error-box",children:[e.jsx(G,{size:16,strokeWidth:1.5,className:"qa-error-icon"}),e.jsxs("div",{children:[e.jsx("div",{className:"qa-error-title",children:L?"Database table not initialized":"Could not load Q&A logs"}),e.jsx("p",{className:"qa-error-desc",children:L?"Run supabase/sql/ai-chat-logs-setup.sql in your Supabase SQL Editor and redeploy the chat-assistant Edge Function to start recording student Q&As.":p})]})]}),!c&&!p&&h.length===0&&e.jsxs("div",{className:"qa-state-box",children:[e.jsx(V,{size:20,strokeWidth:1.5,className:"qa-state-icon"}),e.jsx("div",{className:"qa-empty-title",children:"No Q&A records found"}),e.jsx("p",{className:"qa-empty-sub",children:u?"Try clearing your search filter or switching the role tab":"Questions and grounded answers will appear here once members use the assistant"})]}),!c&&!p&&h.map(a=>{const t=S.has(a.id),o=a.user_name||(a.user_role==="guest"?"Guest visitor":"Unknown user"),g=o.charAt(0).toUpperCase(),w=se[a.user_role]||a.user_role;return e.jsxs("article",{className:"qa-card",children:[e.jsxs("div",{className:"qa-card-header",onClick:()=>A(a.id),children:[e.jsxs("div",{className:"qa-card-user",children:[e.jsx("div",{className:"qa-avatar","aria-hidden":"true",children:g}),e.jsxs("div",{className:"qa-user-meta-stack",children:[e.jsxs("div",{className:"qa-user-line",children:[e.jsx("span",{className:"qa-user-name",children:o}),a.st_id&&e.jsx("span",{className:"qa-stid-meta",children:a.st_id}),e.jsx("span",{className:"qa-role-meta",children:w})]}),e.jsxs("div",{className:"qa-meta-line",children:[e.jsx("span",{children:re(a.created_at)}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:new Date(a.created_at).toLocaleString()}),a.total_tokens?e.jsxs(e.Fragment,{children:[e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsxs("span",{className:"qa-token-meta",children:[a.total_tokens.toLocaleString()," tok"]})]}):null]})]})]}),e.jsxs("div",{className:"qa-card-controls",onClick:m=>m.stopPropagation(),children:[e.jsx("button",{type:"button",className:"qa-mini-btn",onClick:()=>D(a),title:"Copy Q&A","aria-label":"Copy Q&A",children:z===a.id?e.jsx(H,{size:16,strokeWidth:1.5,className:"qa-positive-icon"}):e.jsx(Y,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"qa-mini-btn qa-mini-btn--danger",onClick:()=>T(a.id),disabled:_===a.id,title:"Delete log","aria-label":"Delete log",children:e.jsx(E,{size:16,strokeWidth:1.5})}),e.jsx("button",{type:"button",className:"qa-mini-btn",onClick:()=>A(a.id),"aria-label":t?"Collapse":"Expand",children:t?e.jsx(K,{size:16,strokeWidth:1.5}):e.jsx(X,{size:16,strokeWidth:1.5})})]})]}),e.jsxs("div",{className:"qa-question-block",onClick:()=>A(a.id),children:[e.jsx("span",{className:"qa-q-label",children:"Q"}),e.jsx("span",{className:"qa-q-text",children:a.question})]}),t&&e.jsxs("div",{className:"qa-answer-block",children:[e.jsxs("div",{className:"qa-answer-top",children:[e.jsx("span",{className:"qa-a-label",children:"Answer"}),Array.isArray(a.tools_used)&&a.tools_used.length>0&&e.jsx("div",{className:"qa-tools-row",children:a.tools_used.map(m=>e.jsx("span",{className:"qa-tool-tag",children:I(m)},m))})]}),e.jsx("div",{className:"qa-answer-body",children:W(a.answer)})]})]},a.id)})]}),e.jsx("style",{children:`
        .qa-logs-root {
          --ql-bg: #141415;
          --ql-surface: #19191b;
          --ql-raised: #232325;
          --ql-border: rgba(237, 237, 237, 0.1);
          --ql-border-strong: rgba(237, 237, 237, 0.16);
          --ql-text: #f2f2f4;
          --ql-text-secondary: #b8b8be;
          --ql-text-muted: #94949c;
          --ql-accent: #5b8def;
          --ql-accent-soft: rgba(91, 141, 239, 0.14);
          --ql-positive: #4cc38a;
          --ql-negative: #e5484d;
          --ql-negative-soft: rgba(229, 72, 77, 0.1);
          --ql-ease: cubic-bezier(0.22, 1, 0.36, 1);

          /* Ensure shared renderMdText() classes inherit readable tokens */
          --cc-bg: #141415;
          --cc-surface: #19191b;
          --cc-raised: #232325;
          --cc-deep: #0f0f10;
          --cc-border: rgba(237, 237, 237, 0.1);
          --cc-border-strong: rgba(237, 237, 237, 0.16);
          --cc-text: #f2f2f4;
          --cc-text-secondary: #c4c4ca;
          --cc-text-muted: #94949c;
          --cc-accent: #5b8def;
          --cc-positive: #4cc38a;

          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 0;
          padding: 20px 24px;
          gap: 16px;
          background: var(--ql-bg);
          color: var(--ql-text);
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
          overflow: hidden;
        }

        /* ─── Number-First Metric Strip ─── */
        .qa-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          flex-shrink: 0;
        }

        .qa-kpi-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 8px;
          padding: 16px 20px;
          border-radius: 12px;
          background: var(--ql-surface);
          border: 1px solid var(--ql-border);
        }

        .qa-kpi-label {
          font-size: 12px;
          font-weight: 400;
          color: var(--ql-text-secondary);
          line-height: 1.3;
        }

        .qa-kpi-value {
          font-size: 28px;
          font-weight: 500;
          color: var(--ql-text);
          line-height: 1;
          font-variant-numeric: tabular-nums;
          letter-spacing: 0;
        }

        .qa-kpi-value--accent {
          color: var(--ql-accent);
        }

        /* ─── Toolbar ─── */
        .qa-toolbar {
          display: flex;
          align-items: center;
          gap: 12px;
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
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--ql-text-muted);
          pointer-events: none;
        }

        .app-shell .qa-logs-root input.qa-search-input,
        .qa-logs-root input.qa-search-input {
          width: 100%;
          height: 36px !important;
          min-height: 36px !important;
          background-color: var(--ql-surface) !important;
          border: 1px solid var(--ql-border) !important;
          border-radius: 8px !important;
          padding: 0 12px 0 36px !important;
          color: var(--ql-text) !important;
          font-size: 13px !important;
          outline: none;
          box-shadow: none !important;
          transition: border-color 150ms var(--ql-ease);
        }

        .app-shell .qa-logs-root input.qa-search-input::placeholder,
        .qa-logs-root input.qa-search-input::placeholder {
          color: var(--ql-text-muted) !important;
        }

        .app-shell .qa-logs-root input.qa-search-input:focus,
        .qa-logs-root input.qa-search-input:focus {
          border-color: var(--ql-accent) !important;
          box-shadow: none !important;
        }

        .qa-filter-group {
          display: flex;
          align-items: center;
          gap: 4px;
          height: 36px;
          background: var(--ql-surface);
          border: 1px solid var(--ql-border);
          border-radius: 8px;
          padding: 4px;
        }

        .qa-filter-tab {
          background: transparent;
          border: none;
          color: var(--ql-text-secondary);
          font-size: 13px;
          font-weight: 400;
          height: 28px;
          padding: 0 10px;
          border-radius: 4px;
          cursor: pointer;
          transition: color 150ms var(--ql-ease), background-color 150ms var(--ql-ease);
        }

        .qa-filter-tab:hover {
          color: var(--ql-text);
        }

        .qa-filter-tab--active {
          background: var(--ql-raised);
          color: var(--ql-text);
          font-weight: 500;
        }

        .qa-filter-tab:focus-visible,
        .qa-icon-btn:focus-visible,
        .qa-mini-btn:focus-visible {
          outline: 2px solid var(--ql-accent);
          outline-offset: 2px;
        }

        .qa-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .qa-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 36px;
          padding: 0 12px;
          background: var(--ql-surface);
          border: 1px solid var(--ql-border);
          color: var(--ql-text-secondary);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: color 150ms var(--ql-ease), background-color 150ms var(--ql-ease), border-color 150ms var(--ql-ease), transform 120ms var(--ql-ease);
        }

        .qa-icon-btn--square {
          width: 36px;
          padding: 0;
        }

        .qa-icon-btn:hover:not(:disabled) {
          background: var(--ql-raised);
          border-color: var(--ql-border-strong);
          color: var(--ql-text);
        }

        .qa-icon-btn:active:not(:disabled) {
          transform: scale(0.98);
        }

        .qa-icon-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        /* ─── Quiet Access Note ─── */
        .qa-privacy-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--ql-text-muted);
          padding: 0 2px;
          flex-shrink: 0;
        }

        .qa-privacy-icon {
          color: var(--ql-text-muted);
          flex-shrink: 0;
        }

        .qa-privacy-banner code {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
          color: var(--ql-text-secondary);
          background: var(--ql-surface);
          border: 1px solid var(--ql-border);
          padding: 1px 4px;
          border-radius: 4px;
        }

        /* ─── Feed & States ─── */
        .qa-feed {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 0 4px 16px 0;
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
          color: var(--ql-text-secondary);
          font-size: 13px;
        }

        .qa-state-icon {
          color: var(--ql-text-muted);
        }

        .qa-empty-title {
          font-size: 15px;
          font-weight: 500;
          color: var(--ql-text);
        }

        .qa-empty-sub {
          font-size: 13px;
          color: var(--ql-text-secondary);
          max-width: 400px;
          margin: 0;
          line-height: 1.5;
        }

        .qa-error-box {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 16px;
          border-radius: 12px;
          background: var(--ql-negative-soft);
          border: 1px solid var(--ql-negative);
        }

        .qa-error-icon {
          color: var(--ql-negative);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .qa-error-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--ql-text);
        }

        .qa-error-desc {
          font-size: 13px;
          color: var(--ql-text-secondary);
          margin: 4px 0 0;
          line-height: 1.5;
        }

        /* ─── Ledger Cards ─── */
        .qa-card {
          flex-shrink: 0;
          background: var(--ql-surface);
          border: 1px solid var(--ql-border);
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 150ms var(--ql-ease);
        }

        .qa-card:hover {
          border-color: var(--ql-border-strong);
        }

        .qa-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 16px;
          cursor: pointer;
          border-bottom: 1px solid var(--ql-border);
        }

        .qa-card-user {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .qa-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--ql-raised);
          border: 1px solid var(--ql-border);
          color: var(--ql-text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 500;
          font-size: 13px;
          flex-shrink: 0;
        }

        .qa-user-meta-stack {
          min-width: 0;
        }

        .qa-user-line {
          display: flex;
          align-items: baseline;
          gap: 8px;
          flex-wrap: wrap;
        }

        .qa-user-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--ql-text);
        }

        .qa-stid-meta {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          color: var(--ql-text-secondary);
          font-variant-numeric: tabular-nums;
        }

        .qa-role-meta {
          font-size: 12px;
          color: var(--ql-text-muted);
        }

        .qa-meta-line {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-variant-numeric: tabular-nums;
          color: var(--ql-text-muted);
          margin-top: 2px;
          flex-wrap: wrap;
        }

        .qa-token-meta {
          color: var(--ql-text-secondary);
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
          color: var(--ql-text-muted);
          width: 32px;
          height: 32px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 150ms var(--ql-ease), background-color 150ms var(--ql-ease);
        }

        .qa-mini-btn:hover {
          background: var(--ql-raised);
          color: var(--ql-text);
        }

        .qa-mini-btn--danger:hover {
          background: var(--ql-negative-soft);
          color: var(--ql-negative);
        }

        .qa-positive-icon {
          color: var(--ql-positive);
        }

        .qa-question-block {
          display: flex;
          align-items: baseline;
          gap: 12px;
          padding: 12px 16px;
          cursor: pointer;
        }

        .qa-q-label {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-weight: 500;
          color: var(--ql-text-muted);
          width: 16px;
          flex-shrink: 0;
        }

        .qa-q-text {
          font-size: 14px;
          font-weight: 500;
          color: var(--ql-text);
          line-height: 1.5;
        }

        .qa-answer-block {
          padding: 16px;
          border-top: 1px solid var(--ql-border);
          border-left: 2px solid var(--ql-accent);
          background: var(--ql-bg);
        }

        .qa-answer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }

        .qa-a-label {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-weight: 400;
          color: var(--ql-text-muted);
        }

        .qa-tools-row {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .qa-tool-tag {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 11px;
          color: var(--ql-accent);
          background: var(--ql-accent-soft);
          border-radius: 4px;
          padding: 2px 6px;
        }

        .qa-answer-body {
          font-size: 14px;
          line-height: 1.65;
          color: var(--ql-text);
          word-break: break-word;
        }

        .qa-answer-body .chat-md-root {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .qa-answer-body .chat-md-p {
          margin: 0;
          color: var(--ql-text);
        }

        .qa-answer-body .chat-md-heading {
          font-size: 15px;
          font-weight: 500;
          color: var(--ql-text);
          margin-top: 4px;
        }

        .qa-answer-body .chat-md-ul,
        .qa-answer-body .chat-md-ol {
          margin: 4px 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: var(--ql-text);
        }

        .qa-answer-body .chat-md-ul { list-style-type: disc; }
        .qa-answer-body .chat-md-ol { list-style-type: decimal; }

        .qa-answer-body .chat-md-strong,
        .qa-answer-body .chat-md-em {
          font-weight: 500;
          color: var(--ql-text);
        }

        .qa-answer-body .chat-md-link {
          color: var(--ql-accent);
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .qa-answer-body .chat-inline-code {
          background: var(--ql-raised);
          border: 1px solid var(--ql-border);
          color: var(--ql-text);
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .qa-answer-body .chat-md-table-wrap {
          overflow-x: auto;
          margin: 4px 0;
          border: 1px solid var(--ql-border);
          border-radius: 8px;
        }

        .qa-answer-body .chat-md-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
          font-variant-numeric: tabular-nums;
        }

        .qa-answer-body .chat-md-table th {
          text-align: left;
          padding: 8px 12px;
          background: var(--ql-raised);
          color: var(--ql-text);
          font-weight: 500;
          border-bottom: 1px solid var(--ql-border);
        }

        .qa-answer-body .chat-md-table td {
          padding: 8px 12px;
          border-bottom: 1px solid var(--ql-border);
          color: var(--ql-text-secondary);
        }

        /* ─── Light Mode ─── */
        [data-theme='light'] .qa-logs-root,
        .qa-logs-root[data-theme='light'] {
          --ql-bg: #fafafa;
          --ql-surface: #ffffff;
          --ql-raised: #f4f4f5;
          --ql-border: rgba(23, 23, 23, 0.08);
          --ql-border-strong: rgba(23, 23, 23, 0.16);
          --ql-text: #171717;
          --ql-text-secondary: #525252;
          --ql-text-muted: #737373;
          --ql-accent: #2557c7;
          --ql-accent-soft: rgba(37, 87, 199, 0.1);
          --ql-positive: #16a34a;
          --ql-negative: #dc2626;
          --ql-negative-soft: rgba(220, 38, 38, 0.06);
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
          --cc-positive: #16a34a;
        }

        @media (max-width: 768px) {
          .qa-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .qa-logs-root {
            padding: 16px;
          }
        }
      `})]})}function pe({onBackToLanding:b,role:i="guest",session:s={},theme:c}){const d=i||(s==null?void 0:s.role)||"guest",p=d==="admin"&&(s==null?void 0:s.role)==="admin",y=d==="admin"||d==="editor",[f,N]=l.useState("chat"),{messages:u,input:C,setInput:S,loading:q,sendMessage:z,clearChat:k}=$(),_=()=>{u.length!==0&&window.confirm("Clear the current conversation?")&&k()},j=d==="admin"?"Admin":d==="editor"?"Editor":d==="member"?"Member":"Guest",x=p&&f==="logs";return e.jsxs("div",{className:"assistant-page-container","data-theme":c,children:[e.jsxs("div",{className:"assistant-workspace-shell",children:[e.jsxs("header",{className:"assistant-page-header",children:[e.jsxs("div",{className:"assistant-page-title-group",children:[b&&e.jsxs("button",{type:"button",className:"assistant-back-btn",onClick:b,"aria-label":"Back to landing page",children:[e.jsx(Z,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"Back"})]}),e.jsx("div",{className:"assistant-header-mark","aria-hidden":"true",children:e.jsx(B,{size:18,variant:"brand"})}),e.jsxs("div",{className:"assistant-title-stack",children:[e.jsxs("div",{className:"assistant-title-row",children:[e.jsx("h1",{className:"assistant-main-title",children:"ADSS Portal Intelligence"}),e.jsx("span",{className:"assistant-role-meta",children:j})]}),e.jsx("p",{className:"assistant-main-sub",children:x?"Saved student and member questions with source attributions":y?"Query society members, attendance, committee applications, and documents":"Check upcoming events, attendance history, committee applications, and letters"})]})]}),e.jsxs("div",{className:"assistant-header-actions",children:[p&&e.jsx("button",{type:"button",className:`assistant-action-btn ${x?"assistant-action-btn--active":""}`,onClick:()=>N(h=>h==="logs"?"chat":"logs"),title:x?"Return to chat":"View student Q&A logs",children:x?e.jsxs(e.Fragment,{children:[e.jsx(ee,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"Chat"})]}):e.jsxs(e.Fragment,{children:[e.jsx(ae,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"Q&A logs"})]})}),!x&&u.length>0&&e.jsxs("button",{type:"button",className:"assistant-action-btn assistant-action-btn--danger",onClick:_,disabled:q,title:"Start a new chat",children:[e.jsx(E,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"New chat"})]})]})]}),e.jsx("div",{className:"assistant-workspace-body",children:x?e.jsx(oe,{theme:c}):e.jsx(J,{messages:u,loading:q,input:C,onInputChange:S,onSendMessage:z,compact:!1,role:d,userName:(s==null?void 0:s.name)||"",theme:c})})]}),e.jsx("style",{children:`
        .assistant-page-container {
          --as-bg: #141415;
          --as-surface: #19191b;
          --as-raised: #232325;
          --as-border: rgba(237, 237, 237, 0.08);
          --as-border-strong: rgba(237, 237, 237, 0.14);
          --as-text: #ededed;
          --as-text-secondary: #a1a1a6;
          --as-text-muted: #85858b;
          --as-accent: #5b8def;
          --as-accent-soft: rgba(91, 141, 239, 0.14);
          --as-negative: #e5484d;
          --as-negative-soft: rgba(229, 72, 77, 0.12);
          --as-ease: cubic-bezier(0.22, 1, 0.36, 1);

          display: flex;
          flex-direction: column;
          height: calc(100vh - 48px);
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
          color: var(--as-text);
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
        }

        .assistant-workspace-shell {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
          background: var(--as-bg);
          border: 1px solid var(--as-border);
          border-radius: 16px;
          overflow: hidden;
        }

        .assistant-page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 64px;
          padding: 12px 24px;
          background: var(--as-surface);
          border-bottom: 1px solid var(--as-border);
          gap: 16px;
          flex-shrink: 0;
        }

        .assistant-page-title-group {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .assistant-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 36px;
          padding: 0 12px;
          background: var(--as-raised);
          border: 1px solid var(--as-border);
          border-radius: 8px;
          color: var(--as-text-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: color 150ms var(--as-ease), background-color 150ms var(--as-ease), border-color 150ms var(--as-ease), transform 120ms var(--as-ease);
        }

        .assistant-back-btn:hover {
          color: var(--as-text);
          border-color: var(--as-border-strong);
        }

        .assistant-back-btn:active {
          transform: scale(0.98);
        }

        .assistant-back-btn:focus-visible,
        .assistant-action-btn:focus-visible {
          outline: 2px solid var(--as-accent);
          outline-offset: 2px;
        }

        .assistant-header-mark {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--as-raised);
          border: 1px solid var(--as-border);
          color: var(--as-text);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .assistant-title-stack {
          min-width: 0;
        }

        .assistant-title-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          flex-wrap: wrap;
        }

        .assistant-main-title {
          font-size: 16px;
          font-weight: 500;
          color: var(--as-text);
          margin: 0;
          line-height: 1.25;
          letter-spacing: 0;
        }

        .assistant-role-meta {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          font-weight: 400;
          color: var(--as-text-muted);
          letter-spacing: 0;
        }

        .assistant-main-sub {
          font-size: 13px;
          font-weight: 400;
          color: var(--as-text-secondary);
          margin: 2px 0 0;
          line-height: 1.4;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .assistant-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .assistant-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          background: var(--as-raised);
          border: 1px solid var(--as-border);
          color: var(--as-text-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: color 150ms var(--as-ease), background-color 150ms var(--as-ease), border-color 150ms var(--as-ease), transform 120ms var(--as-ease);
        }

        .assistant-action-btn:hover:not(:disabled) {
          color: var(--as-text);
          border-color: var(--as-border-strong);
        }

        .assistant-action-btn:active:not(:disabled) {
          transform: scale(0.98);
        }

        .assistant-action-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .assistant-action-btn--active {
          background: var(--as-accent-soft);
          border-color: var(--as-accent);
          color: var(--as-text);
        }

        .assistant-action-btn--danger:hover:not(:disabled) {
          background: var(--as-negative-soft);
          border-color: var(--as-negative);
          color: var(--as-negative);
        }

        .assistant-workspace-body {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
        }

        /* ─── Light Mode ─── */
        [data-theme='light'] .assistant-page-container,
        .assistant-page-container[data-theme='light'] {
          --as-bg: #fafafa;
          --as-surface: #ffffff;
          --as-raised: #f4f4f5;
          --as-border: rgba(23, 23, 23, 0.08);
          --as-border-strong: rgba(23, 23, 23, 0.16);
          --as-text: #171717;
          --as-text-secondary: #525252;
          --as-text-muted: #737373;
          --as-accent: #2557c7;
          --as-accent-soft: rgba(37, 87, 199, 0.1);
          --as-negative: #dc2626;
          --as-negative-soft: rgba(220, 38, 38, 0.08);
        }

        [data-theme='light'] .assistant-workspace-shell,
        .assistant-page-container[data-theme='light'] .assistant-workspace-shell {
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        @media (max-width: 768px) {
          .assistant-page-container {
            height: calc(100vh - 32px);
          }

          .assistant-page-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 12px 16px;
            gap: 12px;
          }

          .assistant-main-sub {
            white-space: normal;
          }

          .assistant-header-actions {
            width: 100%;
            justify-content: flex-end;
          }
        }
      `})]})}export{pe as default};
