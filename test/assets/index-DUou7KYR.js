var na=Object.defineProperty;var oa=(e,t,o)=>t in e?na(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var qo=(e,t,o)=>oa(e,typeof t!="symbol"?t+"":t,o);import{r as l,j as s,a as Ms,R as oo,b as sa}from"./vendor-react-CaQjHF3Y.js";import{g as lo,h as _s,G as ra}from"./vendor-n4JLRFd3.js";import{u as k,f as jn}from"./vendor-styled-C6MM2jKt.js";import{I as yn,R as Ts,L as zt,K as Zo,S as aa,a as ia,G as Vo}from"./vendor-konva-Cww-hc5D.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const $n={BASE_URL:"https://krklw5qhvnewm2tgmsimbb3eva0twxkm.lambda-url.eu-north-1.on.aws",EXCHANGE_ENDPOINT:"/oauth/exchange",REFRESH_ENDPOINT:"/oauth/refresh"},Tt={AUTHORIZE_URL:"https://panoptes.zooniverse.org/oauth/authorize",CLIENT_ID:"LrhZwulhoxS3nplhpKg6cJb22Gilyjz3gaRGlubAtEk",REDIRECT_URI:"https://hughdickinson.github.io/test",SCOPES:["public","classification"]},Dt={BUFFER_SECONDS:300,MAX_RETRIES:3,RETRY_DELAY_BASE_MS:1e3},vt={TOKENS_KEY:"zoo_tokens"},Xo={CODE:"code"};function ca(e,t){return!1}const He=e=>function(...o){if(!ca())return;const r=new Date,i=`${r.toLocaleTimeString("en-US",{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}.${String(r.getMilliseconds()).padStart(3,"0")}`;console.log(`%c${e}%c [${i}]`,"color: #0099ff; font-weight: bold;","color: #888;",...o)},I={app:He("app:main"),canvas:He("app:canvas"),sam2:He("app:sam2"),store:He("app:store"),auth:He("app:auth"),debug:He("app:debug"),masks:He("app:masks"),annotationRenderer:He("app:annotationRenderer"),history:He("app:history"),panoptes:He("app:panoptes")};function uo(e){return!(typeof e!="object"||e===null||!("access_token"in e)||typeof e.access_token!="string"||!e.access_token.trim()||"refresh_token"in e&&e.refresh_token!==void 0&&typeof e.refresh_token!="string"||"expires_in"in e&&e.expires_in!==void 0&&(typeof e.expires_in!="number"||!Number.isFinite(e.expires_in)))}let Ht=null,$t=0;function Jo(e){if(Ht=e,e&&e.expires_in?$t=Date.now()+e.expires_in*1e3:$t=0,e){const t={...e,token_expires_at:$t};localStorage.setItem(vt.TOKENS_KEY,JSON.stringify(t))}else localStorage.removeItem(vt.TOKENS_KEY)}function la(){return Ht}function da(){try{const e=localStorage.getItem(vt.TOKENS_KEY);if(!e)return null;const t=JSON.parse(e);if(!uo(t))return console.error("Stored authentication data is invalid. Please log in again."),localStorage.removeItem(vt.TOKENS_KEY),Ht=null,$t=0,null;const o="token_expires_at"in t&&typeof t.token_expires_at=="number"?t.token_expires_at:0;if(o&&Date.now()>o)return localStorage.removeItem(vt.TOKENS_KEY),null;const r={access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in};return Ht=r,$t=o||0,r}catch(e){return I.auth("Failed to load token from storage:",e),null}}function ua(){Ht=null,$t=0,localStorage.removeItem(vt.TOKENS_KEY)}function ha(e,t){const o=l.useRef(null),r=l.useRef(!1),{onTokenRefreshed:a,onRefreshFailed:i}=t,c=l.useCallback(async(f=0)=>{if(r.current)return I.auth("[useTokenRefresh] Refresh already in progress, skipping"),!1;if(!(e!=null&&e.refresh_token))return I.auth("[useTokenRefresh] No refresh token available"),f===0&&(i==null||i()),!1;r.current=!0;try{const m=`${$n.BASE_URL}${$n.REFRESH_ENDPOINT}`,p=await fetch(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refresh_token:e.refresh_token})});if(r.current=!1,!p.ok)throw new Error(`Refresh failed with status ${p.status}`);const h=await p.json();if(!uo(h))throw new Error("Refresh returned invalid authentication data");return a(h),I.auth("[useTokenRefresh] Token refreshed successfully"),!0}catch(m){if(r.current=!1,I.auth(`[useTokenRefresh] Token refresh error (attempt ${f+1}/${Dt.MAX_RETRIES}):`,m),f<Dt.MAX_RETRIES-1){const p=Math.pow(2,f)*Dt.RETRY_DELAY_BASE_MS;return I.auth(`[useTokenRefresh] Retrying refresh in ${p}ms...`),await new Promise(h=>setTimeout(h,p)),c(f+1)}else return I.auth(`[useTokenRefresh] Token refresh failed after ${Dt.MAX_RETRIES} attempts`),i==null||i(),!1}},[e,a,i]),d=l.useCallback(f=>{o.current&&clearTimeout(o.current);const m=Math.max(0,f-Dt.BUFFER_SECONDS);I.auth(`[useTokenRefresh] Scheduling refresh in ${m}s (token expires in ${f}s)`),m<=0?c():o.current=setTimeout(()=>{I.auth("[useTokenRefresh] Refresh deadline reached, refreshing token..."),c()},m*1e3)},[c]),u=l.useCallback(()=>{o.current&&(clearTimeout(o.current),o.current=null)},[]);return l.useEffect(()=>()=>{u()},[u]),{scheduleRefresh:d,refreshToken:c,cancelRefresh:u}}async function Ze(e,t,o={}){const{token:r,method:a="GET",body:i}=o,c={Accept:"application/vnd.api+json; version=1","Content-Type":a==="GET"||a==="HEAD"?"application/vnd.api+json; version=1":"application/json"};r&&(c.Authorization=`Bearer ${r}`);const d=`${e}${t}`;try{const u={method:a,headers:c};i&&(u.body=JSON.stringify(i));const f=await fetch(d,u);if(!f.ok){let m;try{const p=await f.json();m=p.detail??p.error??`HTTP ${f.status}`}catch{m=`HTTP ${f.status}`}throw new Error(`${a} ${t} failed: ${m}`)}return f.json()}catch(u){throw u instanceof Error?u:new Error(`API call failed: ${String(u)}`)}}function ho(e){const t=new URLSearchParams;for(const[r,a]of Object.entries(e))a!==void 0&&t.set(r,a);const o=t.toString();return o?`?${o}`:""}const We="https://www.zooniverse.org/api",Ne="https://panoptes-staging.zooniverse.org/api",go="30908",ut="32554".trim()??"29070",Cn=!1,Qo="138809".trim()||void 0,xn={staging:Cn};Qo&&(xn.subjectSetId=Qo);function ga(e,t="application/vnd.api+json; version=1"){const o={Accept:"application/vnd.api+json; version=1","Content-Type":t};return e&&(o.Authorization=`Bearer ${e}`),o}async function pa(e,t,o){const r=typeof o=="boolean"?{staging:o}:o??{},{staging:a=!1,subjectSetId:i}=r,c=a?Ne:We,d=ho({workflow_id:e,subject_set_id:i});return(await Ze(c,`/subjects/queued${d}`,{token:t})).subjects??[]}const so=100;async function bn(e,t,o,r,a){var c;const i=[];for(let d=1;;d++){const u=ho({...o,page_size:String(so),page:String(d)}),f=await Ze(e,`${t}${u}`,{token:a});i.push(...f[r]??[]);const m=(c=f.meta)==null?void 0:c[r];if(!(m!=null&&m.next_page))return i}}async function fa(e,t,o=!1){const r=o?Ne:We,a=await bn(r,"/subject_sets",{workflow_id:e},"subject_sets",t);if(a.length===0)return[];const i=await bn(r,"/set_member_subjects",{subject_set_id:a.map(u=>u.id).join(",")},"set_member_subjects",t),c=[...new Set(i.map(u=>u.links.subject))],d=new Map;for(let u=0;u<c.length;u+=so){const f=await bn(r,"/subjects",{id:c.slice(u,u+so).join(",")},"subjects",t);for(const m of f)d.set(m.id,m)}return c.map(u=>d.get(u)).filter(u=>!!u)}async function ma(e,t,o=!1){var i;return(i=(await Ze(o?Ne:We,`/subjects/${e}`,{token:t})).subjects)==null?void 0:i[0]}async function ya(e,t,o=!1){var i;return(i=(await Ze(o?Ne:We,`/workflows/${e}`,{token:t})).workflows)==null?void 0:i[0]}async function xa(e,t,o=!1){var i,c;return{id:((c=(i=(await Ze(o?Ne:We,"/classifications",{token:t,method:"POST",body:{classifications:e}})).classifications)==null?void 0:i[0])==null?void 0:c.id)??""}}async function ba(e,t,o,r,a=!1){const c=await bn(a?Ne:We,"/classifications",{subject_id:e,workflow_id:t,user_id:o,sort:"-created_at"},"classifications",r),d=c.filter(u=>{var f,m,p;return String((f=u.links)==null?void 0:f.user)===o&&String((m=u.links)==null?void 0:m.workflow)===t&&(((p=u.links)==null?void 0:p.subjects)??[]).map(String).includes(String(e))});return d.length!==c.length&&console.warn("Skipped classifications with missing or mismatched identity links"),d.sort((u,f)=>(f.created_at??"").localeCompare(u.created_at??"")),d}async function wa(e,t,o=!1){var i;return(i=(await Ze(o?Ne:We,`/users/${e}`,{token:t})).users)==null?void 0:i[0]}async function ka(e,t,o=!1){var i;return(i=(await Ze(o?Ne:We,`/projects/${e}`,{token:t})).projects)==null?void 0:i[0]}async function va(e,t,o=!1){return await Ze(o?Ne:We,e,{token:t})}const tt=lo(e=>({user:null,isLoading:!1,error:null,setUser:t=>e({user:t,error:null}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),clearUser:()=>e({user:null,error:null})}));function In(e){if(!e)return{header:{alg:"",typ:""},payload:{},signature:""};const[t,o,r]=e.split("."),a=i=>JSON.parse(atob(i.replace(/-/g,"+").replace(/_/g,"/")));return{header:a(t),payload:a(o),signature:r}}const $a={primary:"#00979d",primaryLight:"#addde0",secondary:"#0F191E",neutral:{light:"#DEE3E9",medium:"#A8B0B8",dark:"#667788"},success:"#1ED359",error:"#E45950",warning:"#CC9200",info:"#009B9B",text:{primary:"#0F191E",secondary:"#667788",light:"#A8B0B8",inverse:"#FFFFFF"},background:{default:"#F5F7FA",surface:"#FFFFFF",elevated:"#F5F7FA"},border:"#DEE3E9"},Sa={fontFamily:'"Karla", Arial, sans-serif',fontWeight:{regular:400,medium:500,bold:700},size:{xs:"12px",sm:"14px",base:"16px","2xl":"24px"},lineHeight:{tight:1.2,normal:1.5},heading:{h1:{fontSize:"36px",letterSpacing:"0.01em"},h2:{fontSize:"28px"},h3:{fontSize:"24px"},h4:{fontSize:"20px"},h5:{fontSize:"18px"},h6:{fontSize:"16px"}}},ja={xs:"4px",sm:"8px",md:"12px",lg:"16px",xl:"24px"},Ca={radius:{sm:"4px",base:"6px",lg:"8px",full:"9999px"},width:{thin:"1px"}},Ia={sm:"0 1px 2px 0 rgba(0, 0, 0, 0.05)",md:"0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"},Ea={base:"250ms ease-in-out"},n={colors:$a,typography:Sa,spacing:ja,borders:Ca,shadows:Ia,transitions:Ea},es=k.div`
  display: inline-flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,Aa=k.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
  flex-wrap: wrap;
`,Te=k.button`
  padding: ${n.spacing.sm} ${n.spacing.lg};
  background: ${n.colors.secondary};
  border: 1px solid ${n.colors.primary};
  border-radius: ${n.borders.radius.base};
  color: ${n.colors.text.inverse};
  cursor: pointer;
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.primary};
    color: ${n.colors.secondary};
  }

  &:active {
    transform: scale(0.95);
  }
`;k.input`
  display: none;
`;k.input`
  padding: ${n.spacing.sm} ${n.spacing.md};
  background: ${n.colors.secondary};
  border: 1px solid ${n.colors.primary};
  border-radius: ${n.borders.radius.base};
  color: ${n.colors.text.light};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  min-width: 12rem;

  &::placeholder {
    color: ${n.colors.text.secondary};
  }
`;const Wt=k.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.6);
`,Nt=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.md};
  max-width: 420px;
  padding: ${n.spacing.lg};
  background: ${n.colors.secondary};
  border: 1px solid ${n.colors.primary};
  border-radius: ${n.borders.radius.base};
  color: ${n.colors.text.inverse};
  font-size: ${n.typography.size.sm};
`,Gt=k.div`
  display: flex;
  justify-content: flex-end;
  gap: ${n.spacing.sm};
`,Ra=k(Nt)`
  background: ${n.colors.error};
  border-color: ${n.colors.error};
`,Ds=l.createContext({token:null,login:()=>{},logout:()=>{}}),Ma=({children:e})=>{const[t,o]=l.useState(null),[r,a]=l.useState(null),i=l.useRef(null),c=l.useRef(!1);l.useEffect(()=>{var h;if(!r)return;const p=document.activeElement;return(h=i.current)==null||h.focus(),()=>{p instanceof HTMLElement&&p.isConnected&&p.focus()}},[r]),l.useEffect(()=>{(async()=>{var y,v,x;const g=(x=(v=(y=In((t==null?void 0:t.access_token)||"").payload)==null?void 0:y.data)==null?void 0:v.id)==null?void 0:x.toString();if(!t||!g){tt.getState().clearUser();return}try{tt.getState().setLoading(!0);const b=await wa(g,t.access_token);I.auth("User details fetched:",b),tt.getState().setUser(b)}catch(b){I.auth("Failed to fetch user details:",b),tt.getState().setError(b instanceof Error?b.message:"Failed to fetch user details")}finally{tt.getState().setLoading(!1)}})()},[t]),l.useEffect(()=>{const p=da();p&&(o(p),I.auth("[AuthContext] Token loaded from localStorage"))},[]);const{scheduleRefresh:d}=ha(t,{onTokenRefreshed:p=>{o(p),Jo(p)},onRefreshFailed:()=>{f()}});l.useEffect(()=>{t!=null&&t.expires_in&&d(t.expires_in)},[t==null?void 0:t.access_token,d]),l.useEffect(()=>{if(c.current)return;c.current=!0;const p=new URL(window.location.href),h=p.searchParams.get(Xo.CODE);h&&(p.searchParams.delete(Xo.CODE),window.history.replaceState(window.history.state,"",`${p.pathname}${p.search}${p.hash}`),(async()=>{try{const g=`${$n.BASE_URL}${$n.EXCHANGE_ENDPOINT}`,y=await fetch(g,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:h,redirect_uri:Tt.REDIRECT_URI})});if(!y.ok)throw new Error(`Token exchange failed with HTTP ${y.status}`);const v=await y.json();if(!uo(v))throw new Error("Token exchange returned invalid authentication data");o(v),Jo(v)}catch(g){console.error("Token exchange error:",g),a("Could not log in to Zooniverse. Please try again. If the problem continues, contact the project team.")}})())},[]);const u=()=>{const p=new URL(Tt.AUTHORIZE_URL);p.searchParams.set("response_type","code"),p.searchParams.set("client_id",Tt.CLIENT_ID),p.searchParams.set("redirect_uri",Tt.REDIRECT_URI),p.searchParams.set("scope",Tt.SCOPES.join(" ")),window.location.href=p.toString()},f=()=>{o(null),ua(),tt.getState().clearUser()},m=l.useMemo(()=>({token:t,login:u,logout:f}),[t]);return s.jsxs(Ds.Provider,{value:m,children:[e,r&&Ms.createPortal(s.jsx(Wt,{children:s.jsxs(Ra,{role:"alertdialog","aria-modal":"true","aria-label":"Login failed",onKeyDown:p=>{var h;p.key==="Escape"&&a(null),p.key==="Tab"&&(p.preventDefault(),(h=i.current)==null||h.focus())},children:[s.jsx("strong",{children:"Login failed"}),s.jsx("span",{children:r}),s.jsx(Gt,{children:s.jsx(Te,{ref:i,type:"button",onClick:()=>a(null),children:"Dismiss"})})]})}),document.body)]})},Yt=()=>l.useContext(Ds),En=k.button`
  padding: ${n.spacing.sm} ${n.spacing.lg};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  border: ${n.borders.width.thin} solid transparent;
  border-radius: ${n.borders.radius.base};
  cursor: pointer;
  transition: all ${n.transitions.base};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  white-space: nowrap;

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,_a=k(En)`
  background-color: ${n.colors.primary};
  color: ${n.colors.text.inverse};
  border-color: ${n.colors.primary};

  &:hover:not(:disabled) {
    background-color: ${n.colors.primaryLight};
    border-color: ${n.colors.primaryLight};
  }

  &:focus {
    outline: 2px solid ${n.colors.primary};
    outline-offset: 2px;
  }
`;k(En)`
  background-color: transparent;
  color: ${n.colors.primary};
  border-color: ${n.colors.primary};

  &:hover:not(:disabled) {
    background-color: ${n.colors.primaryLight};
    color: ${n.colors.secondary};
  }

  &:focus {
    outline: 2px solid ${n.colors.primary};
    outline-offset: 2px;
  }
`;k(En)`
  background-color: ${n.colors.error};
  color: ${n.colors.text.inverse};
  border-color: ${n.colors.error};

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:focus {
    outline: 2px solid ${n.colors.error};
    outline-offset: 2px;
  }
`;k(En)`
  background-color: transparent;
  color: ${n.colors.primary};
  border: none;

  &:hover:not(:disabled) {
    color: ${n.colors.secondary};
  }

  &:focus {
    outline: 2px solid ${n.colors.primary};
    outline-offset: 2px;
  }
`;const St=k.button`
  padding: ${n.spacing.sm} ${n.spacing.lg};
  border: 1px solid ${e=>e.$active?n.colors.primary:n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${e=>e.$active?n.colors.primary:n.colors.secondary};
  color: ${e=>e.$active?n.colors.secondary:n.colors.text.inverse};
  cursor: pointer;
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  transition: all ${n.transitions.base};
  text-align: left;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${n.colors.primary};
    color: ${n.colors.secondary};
    border-color: ${n.colors.primary};
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: ${n.colors.secondary};
    color: ${n.colors.neutral.dark};
    border-color: ${n.colors.border};
  }
`;k.input`
  padding: ${n.spacing.sm} ${n.spacing.md};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.sm};
  background-color: ${n.colors.background.surface};
  color: ${n.colors.text.primary};
  transition: all ${n.transitions.base};

  &:focus {
    outline: none;
    border-color: ${n.colors.primary};
    box-shadow: 0 0 0 3px ${n.colors.primaryLight}80;
  }

  &:disabled {
    background-color: ${n.colors.neutral.light};
    color: ${n.colors.neutral.dark};
    cursor: not-allowed;
  }
`;k.select`
  padding: ${n.spacing.sm} ${n.spacing.md};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.sm};
  background-color: ${n.colors.background.surface};
  color: ${n.colors.text.primary};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:focus {
    outline: none;
    border-color: ${n.colors.primary};
    box-shadow: 0 0 0 3px ${n.colors.primaryLight}80;
  }

  &:disabled {
    background-color: ${n.colors.neutral.light};
    color: ${n.colors.neutral.dark};
    cursor: not-allowed;
  }
`;k.textarea`
  padding: ${n.spacing.md};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.sm};
  background-color: ${n.colors.background.surface};
  color: ${n.colors.text.primary};
  transition: all ${n.transitions.base};
  resize: vertical;

  &:focus {
    outline: none;
    border-color: ${n.colors.primary};
    box-shadow: 0 0 0 3px ${n.colors.primaryLight}80;
  }

  &:disabled {
    background-color: ${n.colors.neutral.light};
    color: ${n.colors.neutral.dark};
    cursor: not-allowed;
  }
`;const Ta=k.label`
  display: block;
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.primary};
  margin-bottom: ${n.spacing.xs};
`;k.div`
  background-color: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  box-shadow: ${n.shadows.sm};
  transition: all ${n.transitions.base};

  &:hover {
    box-shadow: ${n.shadows.md};
  }
`;k.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${n.spacing.lg};
`;k.div`
  display: flex;
  flex-direction: ${e=>e.direction||"row"};
  align-items: ${e=>e.align||"center"};
  justify-content: ${e=>e.justify||"flex-start"};
  gap: ${e=>e.gap||n.spacing.md};
`;k.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.columns||1}, 1fr);
  gap: ${e=>e.gap||n.spacing.lg};
`;const jt=k.h1`
  font-family: ${n.typography.fontFamily};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.tight};
`;k(jt)`
  font-size: ${n.typography.heading.h1.fontSize};
  letter-spacing: ${n.typography.heading.h1.letterSpacing};
`;k(jt)`
  font-size: ${n.typography.heading.h2.fontSize};
`;const Ps=k(jt)`
  font-size: ${n.typography.heading.h3.fontSize};
`;k(jt)`
  font-size: ${n.typography.heading.h4.fontSize};
`;k(jt)`
  font-size: ${n.typography.heading.h5.fontSize};
`;k(jt)`
  font-size: ${n.typography.heading.h6.fontSize};
`;const Da=k.p`
  font-family: ${n.typography.fontFamily};
  font-size: ${e=>e.size||n.typography.size.base};
  font-weight: ${e=>e.weight||n.typography.fontWeight.regular};
  color: ${e=>e.color||n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.normal};
`;k(Da)`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
`;const Pa=k.div`
  background-color: ${e=>e.bg||n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.md};
`;k(Pa)`
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  min-width: 280px;
`;k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`;k.span`
  display: inline-flex;
  padding: ${n.spacing.xs} ${n.spacing.md};
  border-radius: ${n.borders.radius.full};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.medium};
  background-color: ${e=>{switch(e.variant){case"success":return n.colors.success;case"error":return n.colors.error;case"warning":return n.colors.warning;case"info":return n.colors.info;default:return n.colors.primary}}};
  color: ${n.colors.text.inverse};
`;k.hr`
  border: none;
  border-top: ${n.borders.width.thin} solid ${n.colors.border};
  margin: ${n.spacing.md} 0;
`;k.div`
  height: ${e=>e.size||n.spacing.md};
`;const Ua=k.div`
  min-height: 100vh;
  background-color: ${n.colors.background.default};
  color: ${n.colors.text.primary};
  font-family: ${n.typography.fontFamily};
  display: flex;
  flex-direction: column;
`,La=k.header`
  padding: ${n.spacing.lg};
  border-bottom: ${n.borders.width.thin} solid ${n.colors.border};
  background-color: ${n.colors.secondary};
  color: ${n.colors.text.inverse};
  display: grid;
  grid-template-areas: "avatar title profile" "avatar controls autosave";
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;

  @media (max-width: 700px) {
    grid-template-areas: "avatar title profile" "avatar controls controls" "autosave autosave autosave";
    row-gap: ${n.spacing.sm};
  }
`,Ba=k.div`
  grid-area: title;
`,za=k.h1`
  margin: 0;
  font-size: ${n.typography.heading.h2.fontSize};
  font-weight: ${n.typography.fontWeight.medium};
`,Oa=k.p`
  margin: ${n.spacing.xs} 0 ${n.spacing.md};
  color: ${n.colors.neutral.light};
  font-size: ${n.typography.size.sm};
`,Ha=k.div`
  grid-area: controls;
  display: flex;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
  align-items: center;
`,Fa=k.div`
  grid-area: profile;
  display: flex;
  justify-content: flex-end;
`,Wa=k.div`
  grid-area: autosave;
  justify-self: end;
  display: flex;
  align-items: flex-start;
  gap: ${n.spacing.md};
`;k.div`
  display: flex;
  align-self: center;
  justify-content: center;
  padding: 0 ${n.spacing.lg};
`;const Na=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.sm};
  margin: 0 0 ${n.spacing.sm} 0;
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,Us=k.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  text-align: center;
  line-height: 1;
  padding: ${n.spacing.sm} ${n.spacing.lg};
  border: 0;
  border-radius: ${n.borders.radius.base};
  background-color: ${n.colors.primary};
  color: ${n.colors.text.inverse};
  font-weight: ${n.typography.fontWeight.medium};
  font-family: inherit;
  font-size: inherit;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: ${n.colors.primaryLight};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Ga=k.img`
  grid-area: avatar;
  width: 8em;
  height: 8em;
  margin-right:20px;
  border-radius: 50%;
  object-fit: cover;
  background-color: ${n.colors.secondary};
  opacity: ${e=>e.$loaded?1:0};
  transition: opacity ${n.transitions.base};

  @media (max-width: 700px) {
    width: 4em;
    height: 4em;
  }
`,Pt=k.img`
  // width: 4em;
  height: 4em;
  margin-right:20px;
  vertical-align: middle;
  // border-radius: 50%;
  object-fit: cover;
  background-color: ${n.colors.secondary};
  opacity: ${e=>e.$loaded?1:0};
  transition: opacity ${n.transitions.base};
`,Ya=k.main`
  display: flex;
  gap: ${n.spacing.xl};
  padding: ${n.spacing.xl};
  align-items: flex-start;
  flex: 1;
  min-width: 1400px;
  overflow: hidden;
`,Ka=k.aside`
  flex-shrink: 0;
  width: 15%;
  min-width: 280px;
`,qa=k.section`
  flex: 1;
  min-width: 700px;
  overflow: visible;
  min-height: 70vh;
  background-color: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  box-shadow: ${n.shadows.sm};
`,Za=k.aside`
  flex-shrink: 0;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.lg};
  max-height: calc(100vh - 120px);
  min-height: 0;
  overflow-y: auto;
`,ts=k.header`
  padding: ${n.spacing.lg};
  border-bottom: ${n.borders.width.thin} solid ${n.colors.border};
  background-color: ${n.colors.secondary};
  color: ${n.colors.text.inverse};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.md};
  justify-content: center;
  align-items: center;
  text-align: center;

  p {
    margin: 0;
  }

  // p:first-child {
  //   text-align: center;
  // }

  // p:not(:first-child) {
  //   align-self: flex-start;
  //   text-align: left;
  // }
`,kt=k.a`
  color: ${n.colors.primary};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    color: ${n.colors.primaryLight};
  }
`,Va=k.div`
  display: inline-block;
`,ns=_a,Xa="Login to Zooniverse",Ja="Logout of Zooniverse";function os({logout:e}){return s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M10 17v2a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v2"}),e?s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4",transform:"rotate(180 9.5 12)"}):s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4"})]})}function Ls(){const{token:e,login:t,logout:o}=Yt();return s.jsxs(Va,{children:[!e&&s.jsxs(ns,{onClick:t,children:[s.jsx(os,{logout:!1}),s.jsx("span",{children:Xa})]}),e&&s.jsxs(ns,{onClick:o,children:[s.jsx(os,{logout:!0}),s.jsx("span",{children:Ja})]})]})}const Qa=k.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,ei=k.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${n.colors.text.inverse};
`,ti=k.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid ${n.colors.text.inverse};
  background-color: ${n.colors.neutral.dark};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
    color: ${n.colors.text.inverse};
  }
`,ni=k.span`
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.inverse};
  white-space: nowrap;
`,ss=20;function oi(){const{user:e,isLoading:t}=tt();return!e||t?null:s.jsxs(Qa,{children:[e.avatar_url?s.jsx(ei,{src:e.avatar_url,alt:e.display_name||e.login,title:e.display_name||e.login}):s.jsx(ti,{title:e.display_name||e.login,children:s.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",width:ss,height:ss,children:[s.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),s.jsx(ni,{children:e.display_name||e.login})]})}const le={detected:"#17eb81",userCreated:"#008cff",saved:"#c77dff",previouslyInspected:"#859cf6",previouslyAnnotated:"#ffcd44",repeatedlyAnnotated:"#ff9844"},_e={inProgress:[5,5],previouslyAnnotated:[]},si=[{color:le.saved,label:"Saved box (ready to submit)"},{color:le.previouslyInspected,label:"Previously inspected box"},{color:le.previouslyInspected,label:"Seen this visit, not submitted"},{color:le.previouslyInspected,label:"Previously inspected box with unsaved edits",dash:_e.inProgress},{color:le.userCreated,label:"Volunteer-created box"},{color:le.userCreated,label:"Volunteer-created box with unsaved edits",dash:_e.inProgress},{color:le.previouslyAnnotated,label:"Box has one other classification",dash:_e.previouslyAnnotated},{color:le.previouslyAnnotated,label:"Box has one other classification and unsaved edits",dash:_e.inProgress},{color:le.repeatedlyAnnotated,label:"Box has several other classifications",dash:_e.previouslyAnnotated},{color:le.repeatedlyAnnotated,label:"Box has several other classifications and unsaved edits",dash:_e.inProgress}],ri="https://caesar.zooniverse.org/graphql",Yn={bboxCounts:"bbox_per_rect_counter_launch".trim()||"bbox_per_rect_counter",userBboxes:"user_bbox_anno_reducer_launch".trim()||"user_bbox_anno_reducer",machineLearnt:"machineLearnt"},Kn={staging:Cn,defaultToolSpec:{type:"rectangle",color:le.detected,label:"Unknown artifact"}},ai=_s`
    query FetchSubjectReductions($workflowId: ID!, $subjectId: ID!, $reducerKey: String!) {
        workflow(id: $workflowId) {
            subject_reductions(subjectId: $subjectId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`,ii=_s`
    query FetchUserReductions($workflowId: ID!, $userId: ID!, $reducerKey: String) {
        workflow(id: $workflowId) {
            user_reductions(userId: $userId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`;function ci(e,t){const o=ri;return new ra(o,{headers:ga(e,"application/json")})}async function rs(e,t,o,r,a){var i,c;if(!t){if(I.app("fetchCaesarReductions: reducerKey is required"),a!=null&&a.throwOnError)throw new Error("Caesar reducer key is required");return[]}try{if(!r||!o)throw new Error(`Invalid workflow or subject ID: workflowID=${r}, subjectID=${o}`);console.debug("Fetching Caesar reductions:",{workflowID:r,subjectID:o,reducerKey:t});const d=await e.request(ai,{workflowId:r,subjectId:o,reducerKey:t});if(console.debug("Caesar reductions response:",d),a!=null&&a.throwOnError&&!Array.isArray((i=d.workflow)==null?void 0:i.subject_reductions))throw new Error("Caesar subject reductions were not returned");return((c=d.workflow)==null?void 0:c.subject_reductions)??[]}catch(d){const u=d instanceof Error?d.message:String(d),f=d instanceof Error?d:{error:d};if(I.app(`Failed to fetch Caesar reductions for subject ${o}:`,{message:u,details:f,stack:d instanceof Error?d.stack:void 0}),a!=null&&a.throwOnError)throw d;return[]}}async function li(e,t,o,r,a){var i,c;try{if(!o||!t)throw new Error(`Invalid workflow or user ID: workflowID=${o}, userID=${t}`);const d=await e.request(ii,{workflowId:o,userId:t,reducerKey:r??null});if(a!=null&&a.throwOnError&&!Array.isArray((i=d.workflow)==null?void 0:i.user_reductions))throw new Error("Caesar user reductions were not returned");return((c=d.workflow)==null?void 0:c.user_reductions)??[]}catch(d){const u=d instanceof Error?d.message:String(d);throw I.app(`Failed to fetch Caesar user reductions for user ${t}:`,{message:u,details:d instanceof Error?d:{error:d},stack:d instanceof Error?d.stack:void 0}),d}}function di(e,t){return l.useMemo(()=>ci(e),[e])}const qe=[30,144,255],ln={BRUSH_MODE:"add",BRUSH_RADIUS:20,ENABLE_BRUSH:!1,ADD_COLOR:`rgba(${qe[0]},${qe[1]},${qe[2]},0.6)`},nt={STROKE_ALPHA:.2,SELECTED_ALPHA:.45,LINE_WIDTH_MULTIPLIER:4,STROKE_COVERAGE_THRESHOLD:128,LINE_CAP:"round",LINE_JOIN:"round"},dn={RED:30,GREEN:144,BLUE:255,ALPHA:.6};function ui(e){const{data:t,width:o,height:r}=e,a=o*r,i=new Uint8Array(a);for(let c=0,d=0;c<t.length;c+=4,d++)i[d]=t[c+3]>0?1:0;return i}function hi(e,t,o,r,a,i,c,d=[0,255,200]){const u=new Uint8ClampedArray(t*o*4);var f=0;for(let m=o-c;m<o-c+a;m++)for(let p=i;p<i+r;p++){const h=t*m+p,g=e[f];u[4*h]=d[0],u[4*h+1]=d[1],u[4*h+2]=d[2],u[4*h+3]=g>0?255*1:0,f++}return new ImageData(u,t,o)}function gi(e,t,o,r,a,i,c,d=[0,255,200]){const u=i,f=o-c,m=Math.max(0,u),p=Math.max(0,f),h=Math.min(t,u+r),g=Math.min(o,f+a);if(h<=m||g<=p)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const y=h-m,v=g-p,x=new ImageData(y,v);let b=!1;for(let w=p;w<g;w++){const j=(w-f)*r,C=(w-p)*y;for(let E=m;E<h;E++){const A=e[j+E-u],B=(C+E-m)*4;x.data[B]=d[0],x.data[B+1]=d[1],x.data[B+2]=d[2],x.data[B+3]=A>0?255:0,b||(b=A>0)}}return{imageData:b?x:new ImageData(1,1),bounds:b?{x:m,y:p,width:y,height:v}:null,canvasWidth:t,canvasHeight:o}}function dt(e){const t=document.createElement("canvas");t.width=e.width,t.height=e.height;const o=t.getContext("2d");if(!o)throw new Error("Failed to get canvas context");return o.putImageData(e,0,0),t.toDataURL("image/png")}function as(e){let t="";for(let o=0;o<e.length;o++)t+=String.fromCharCode(e[o]);return btoa(t)}function un(e){const t=atob(e),o=new Uint8Array(t.length);for(let r=0;r<t.length;r++)o[r]=t.charCodeAt(r);return o}async function pi(e){const t=new CompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}async function is(e){const t=new DecompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}class Ft{constructor(t,o,r,a="array",i="composite",c){qo(this,"_preparedJson",null);this.width=t,this.height=o,this.mask=r,this.encoding=a,this.maskType=i,this.placement=c}get header(){const t=this.placement??{imageWidth:this.width,imageHeight:this.height,x0:0,y0:0};return{width:this.width,height:this.height,image_width:t.imageWidth,image_height:t.imageHeight,mask_x0:t.x0,mask_y0:t.y0}}async prepareForJson(){if(this.encoding==="array")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Array.from(this.mask)};else if(this.encoding==="base64")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:as(this.mask)};else if(this.encoding==="gzip-base64"){const t=await pi(this.mask);this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:as(t)}}}toJSON(){if(!this._preparedJson)throw new Error("CompressedMask must be prepared first: await mask.prepareForJson()");return this._preparedJson}static async decodeMaskArray(t){if(!t.mask||!t.mask_width||!t.mask_height||!t.image_width||!t.image_height)throw new Error(`Supplied JSON must contain \`mask\`, \`mask_width\`, \`mask_height\`, \`image_width\` and \`image_height\` attribute: ${JSON.stringify(t)}`);t.encoding||(t.encoding="gzip-base64");let o;if(t.encoding=="array")o=new Uint8Array(JSON.parse(t.mask));else if(t.encoding=="base64")o=un(t.mask);else if(t.encoding=="gzip-base64")o=await is(un(t.mask));else throw new Error(`Usupported encoding ${t.encoding} supplied`);return o}static async imageDatafromJSON(t){const o=await Ft.decodeMaskArray(t);return hi(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...qe])}static async maskSnapshotfromJSON(t){const o=await Ft.decodeMaskArray(t);return gi(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...qe])}static async snapshotFromExportedJSON(t){const{width:o,height:r,encoding:a,mask:i}=t,c=t.image_width===void 0&&t.image_height===void 0&&t.mask_x0===void 0&&t.mask_y0===void 0,d=c?o:t.image_width,u=c?r:t.image_height,f=c?0:t.mask_x0,m=c?0:t.mask_y0,p=v=>typeof v=="number"&&Number.isInteger(v)&&v>=0;if(!p(o)||!p(r)||!p(d)||!p(u)||d===0||u===0)throw new Error("Exported mask has invalid dimensions");if(o===0||r===0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:d,canvasHeight:u};if(!p(f)||!p(m)||f+o>d||m+r>u)throw new Error("Exported mask does not fit inside its image");let h;if(a==="array"&&Array.isArray(i))h=Uint8Array.from(i);else if(a==="base64"&&typeof i=="string")h=un(i);else if(a==="gzip-base64"&&typeof i=="string")h=await is(un(i));else throw new Error(`Unsupported exported mask encoding: ${String(a)}`);if(h.length!==o*r)throw new Error("Exported mask data does not match its dimensions");const g=new ImageData(o,r);let y=!1;for(let v=0;v<h.length;v++){const x=v*4;g.data[x]=qe[0],g.data[x+1]=qe[1],g.data[x+2]=qe[2],g.data[x+3]=h[v]>0?255:0,y||(y=h[v]>0)}return y?{imageData:g,bounds:{x:f,y:m,width:o,height:r},canvasWidth:d,canvasHeight:u}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:d,canvasHeight:u}}}async function cs(e,t="gzip-base64",o="composite"){const{bounds:r,canvasWidth:a,canvasHeight:i}=e,c=r?ui(e.imageData):new Uint8Array(0),d=new Ft(r?r.width:0,r?r.height:0,c,t,o,{imageWidth:a,imageHeight:i,x0:(r==null?void 0:r.x)??0,y0:(r==null?void 0:r.y)??0});return await d.prepareForJson(),d}function ls(e,t,o,r){const a=e.createImageData(t.width,t.height);let i=Math.floor(o.x),c=Math.floor(o.y);const d=Math.floor(r.x),u=Math.floor(r.y),f=Math.abs(d-i),m=Math.abs(u-c),p=i<d?1:-1,h=c<u?1:-1;let g=f-m;for(;;){const y=i-t.x,v=c-t.y;if(y>=0&&y<t.width&&v>=0&&v<t.height&&(a.data[(v*t.width+y)*4+3]=255),i===d&&c===u)break;const x=2*g;x>-m&&(g-=m,i+=p),x<f&&(g+=f,c+=h)}return a}function fi(e,t,o,r,a){e.width!==t.width&&(e.width=t.width),e.height!==t.height&&(e.height=t.height);const i=e.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to create brush coverage context");if(i.clearRect(0,0,t.width,t.height),a<=1)return ls(i,t,o,r);i.strokeStyle="#fff",i.lineWidth=a,i.lineCap=nt.LINE_CAP,i.lineJoin=nt.LINE_JOIN,i.beginPath(),i.moveTo(o.x-t.x,o.y-t.y),i.lineTo(r.x-t.x,r.y-t.y),i.stroke();const c=i.getImageData(0,0,t.width,t.height);for(let d=3;d<c.data.length;d+=4)if(c.data[d]>=nt.STROKE_COVERAGE_THRESHOLD)return c;return ls(i,t,o,r)}function mi(e,t,o,r){if(e.width!==t.width||e.height!==t.height)throw new Error("Brush coverage and mask dimensions do not match");const[a,i,c]=r,d=Math.floor(nt.SELECTED_ALPHA*255);for(let u=0;u<e.data.length;u+=4)t.data[u+3]<nt.STROKE_COVERAGE_THRESHOLD||(e.data[u]=o==="add"?a:0,e.data[u+1]=o==="add"?i:0,e.data[u+2]=o==="add"?c:0,e.data[u+3]=o==="add"?d:0)}function ds(e){const t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*([\d\.]+)?\)/);return t?[Number(t[1]),Number(t[2]),Number(t[3]),Math.floor(Number(t[4]??1)*255)]:[dn.RED,dn.GREEN,dn.BLUE,Math.floor(dn.ALPHA*255)]}function yi(e){if(e instanceof ImageData)return{data:e,width:e.width,height:e.height};const t=e.width||e.naturalWidth,o=e.height||e.naturalHeight,r=document.createElement("canvas");r.width=t,r.height=o;const a=r.getContext("2d");return a.drawImage(e,0,0),{data:a.getImageData(0,0,t,o),width:t,height:o}}function xi(e,t,o){const[r,a,i]=o,c=e.data,d=t.data;for(let u=0;u<c.length;u+=4){const f=d[u+3]||c[u+3];c[u]=r,c[u+1]=a,c[u+2]=i,c[u+3]=f}return e}function bi(e,t,o){const r=e.data,a=Math.floor(o*255);for(let i=0;i<r.length;i+=4)r[i+3]>0&&(r[i]=t[0],r[i+1]=t[1],r[i+2]=t[2],r[i+3]=a)}function wi(e,t){const o=e.data,r=Math.floor(t*255);for(let a=0;a<o.length;a+=4)o[a+3]>0&&(o[a+3]=r)}function ro(e,t){if(!e)return t;if(!t)return e;const o=Math.min(e.x,t.x),r=Math.min(e.y,t.y),a=Math.max(e.x+e.width,t.x+t.width),i=Math.max(e.y+e.height,t.y+t.height);return{x:o,y:r,width:a-o,height:i-r}}function Bs(e,t,o){const r=Math.max(0,Math.min(e.x,t)),a=Math.max(0,Math.min(e.y,o)),i=Math.max(r,Math.min(e.x+e.width,t)),c=Math.max(a,Math.min(e.y+e.height,o));return{x:r,y:a,width:i-r,height:c-a}}function po(e){const{data:t,width:o}=e;let r=1/0,a=-1/0,i=1/0,c=-1/0;for(let d=3;d<t.length;d+=4)if(t[d]>0){const u=(d-3)/4,f=u%o,m=u/o|0;f<r&&(r=f),f>a&&(a=f),m<i&&(i=m),m>c&&(c=m)}return a<0||a===-1/0?null:{x:r,y:i,width:a-r+1,height:c-i+1}}function zs(e,t){const o=new ImageData(t.width,t.height),r=e.data,a=o.data;for(let i=0;i<t.height;i++){const c=((t.y+i)*e.width+t.x)*4,d=i*t.width*4;a.set(r.subarray(c,c+t.width*4),d)}return o}function ki(e,t,o,r){const a=r?Bs(r,t,o):{x:0,y:0,width:t,height:o};if(a.width<=0||a.height<=0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const i=e.getImageData(a.x,a.y,a.width,a.height),c=po(i);if(!c)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const d={x:a.x+c.x,y:a.y+c.y,width:c.width,height:c.height};return{imageData:zs(i,c),bounds:d,canvasWidth:t,canvasHeight:o}}function vi(e){const t=e.width,o=e.height,r=po(e);return r?{imageData:zs(e,r),bounds:r,canvasWidth:t,canvasHeight:o}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o}}function Sn(e){const t=document.createElement("canvas");t.width=e.canvasWidth,t.height=e.canvasHeight;const o=t.getContext("2d");return e.bounds&&o.putImageData(e.imageData,e.bounds.x,e.bounds.y),o.getImageData(0,0,e.canvasWidth,e.canvasHeight)}function wn(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return I.masks(`[getSimpleComposite] modifier_brush at index=${o}, using snapshot directly`),Sn(r);if(o===0)return I.masks("[getSimpleComposite] sam at index=0, single entry - expanding directly"),Sn(e[0]);I.masks(`[getSimpleComposite] sam at index=${o}, OR-compositing ${o+1} entries`);const{canvasWidth:a,canvasHeight:i}=e[0],c=new Uint8ClampedArray(a*i*4);for(let d=0;d<=o&&d<e.length;d++){const u=e[d].bounds;if(!u)continue;const f=e[d].imageData.data;for(let m=0;m<u.height;m++){const p=m*u.width*4,h=((u.y+m)*a+u.x)*4;for(let g=0;g<u.width*4;g++)c[h+g]|=f[p+g]}}return new ImageData(c,a,i)}function kn(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return r;let a=null;for(let u=0;u<=o;u++)a=ro(a,e[u].bounds);const{canvasWidth:i,canvasHeight:c}=e[0];if(!a)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:i,canvasHeight:c};const d=new ImageData(a.width,a.height);for(let u=0;u<=o;u++){const f=e[u],m=f.bounds;if(!m)continue;const p=f.imageData.data,h=m.x-a.x,g=m.y-a.y;for(let y=0;y<m.height;y++){const v=y*m.width*4,x=((g+y)*a.width+h)*4;for(let b=0;b<m.width*4;b++)d.data[x+b]|=p[v+b]}}return{imageData:d,bounds:a,canvasWidth:i,canvasHeight:c}}function $i(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1);return wn(e,o)}function fo(e){return(e==null?void 0:e.status)==="in_progress"}function us(e,t){return(e.lastSavedHistoryIndex>=0||e.savedEmptyHistory)&&t===e.lastSavedHistoryIndex?"committed":"in_progress"}function mo(e,t){const o=e.activePointsPerHistoryIndex;let a=o[t];if(!a){for(let i=Math.min(t-1,o.length-1);i>=0;i-=1)if(o[i]){a=o[i];break}}return a?a.map(i=>e.allSamPoints[i]).filter(i=>!!i):[]}function Si(e,t){return t.findIndex(o=>o.x===e.x&&o.y===e.y&&o.label===e.label)}function hs(e){const t={};for(const a of e.annotations){if(a.type!=="point")continue;const i=String(a.annotationId??"-1");t[i]=(t[i]??0)+1}const o=new Set([...Object.keys(e.perAnnotationMasks),...Object.keys(t)]),r=[];for(const a of[...o].sort()){const i=e.perAnnotationMasks[a],c=(i==null?void 0:i.status)??"untouched",d=t[a]??0;d===0&&c==="untouched"||r.push(`${a}:${c}:${(i==null?void 0:i.historyIndex)??-1}:${d}`)}return r.join("|")}const qn=()=>({subjectId:null,imageUrl:null,imageDimensions:null,annotations:[],taskAnswers:{},debugImageUrl:null,debugMasks:null,maskSelectionInfo:null,debugCrop:null,debugPrompts:null,finishedAt:null,perAnnotationMasks:{},activeAnnotationId:null,globalCompositeMask:null,compositeExcludingActiveMask:null,userRects:{},nextUserRectId:-2,submittedWorkSignature:null,isRestoringWork:!1,startedAt:new Date().toISOString()}),U=lo((e,t)=>({...qn(),setSubject:(o,r,a)=>e({...qn(),subjectId:o,imageUrl:r,imageDimensions:a??null,startedAt:new Date().toISOString()}),addAnnotation:o=>e(r=>({annotations:[...r.annotations,{...o,id:crypto.randomUUID()}]})),removeAnnotation:o=>e(r=>({annotations:r.annotations.filter(a=>(a.id??"")!==o)})),undoLastAnnotation:()=>{const{annotations:o}=t();if(o.length===0)return;const r=o[o.length-1];return e({annotations:o.slice(0,-1)}),r},clearAnnotations:(o,r)=>e(a=>{if(o===void 0&&r===void 0)return{annotations:[],debugImageUrl:null};const i=r?Array.isArray(r)?r:[r]:null;return{annotations:a.annotations.filter(d=>!!(i&&!i.includes(d.type)||o!==void 0&&(d.annotationId??"-1")!==o))}}),clearSamPoints:o=>e(r=>{const a=r.annotations.filter(i=>i.type==="point"&&(i.annotationId||"-1")===o).length;return I.history(`[clearSamPoints] annotationId=${o}, pointsCleared=${a}`),{annotations:r.annotations.filter(i=>!(i.type==="point"&&(i.annotationId||"-1")===o))}}),setTaskAnswer:(o,r)=>e(a=>({taskAnswers:{...a.taskAnswers,[o]:r}})),setDebugImage:o=>e({debugImageUrl:o}),setDebugMasks:(o,r,a,i)=>e({debugMasks:o,maskSelectionInfo:r,debugCrop:a||null,debugPrompts:i||null}),setActiveAnnotation:o=>e({activeAnnotationId:o}),setPerAnnotationMask:(o,r,a=null)=>e(i=>({perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...i.perAnnotationMasks[o]||{history:[],historyIndex:-1,lastSavedHistoryIndex:-1},maskUrl:r,maskBounds:a}}})),setGlobalCompositeMask:o=>e({globalCompositeMask:o}),setCompositeExcludingActiveMask:o=>e({compositeExcludingActiveMask:o}),pushPerAnnotationMaskHistory:(o,r,a)=>e(i=>{var h,g,y;const c=i.perAnnotationMasks[o]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},d=c.history.slice(0,c.historyIndex+1),u=d.length+1,f=d.length;I.store(`[pushPerAnnotationMaskHistory] annotationId=${o}, type=${r.type}, newHistoryLength=${u}, historyIndex=${f}`);const m=a??(r.type==="sam"?i.annotations.filter(v=>v.type==="point"&&String(v.annotationId??"-1")===String(o)).map(v=>({x:v.x,y:v.y,label:v.label})):void 0);let p=c.samPointHistory;if(m){let v=[...((h=c.samPointHistory)==null?void 0:h.allSamPoints)??[]];const x=m.map(C=>{const E=Si(C,v);return E!==-1?E:(v.push(C),v.length-1)}),w=[...((y=(g=c.samPointHistory)==null?void 0:g.activePointsPerHistoryIndex)==null?void 0:y.slice(0,c.historyIndex+1))??[]],j=w.length>0?w[w.length-1]:[];for(;w.length<f;)w.push([...j]);p={allSamPoints:v,activePointsPerHistoryIndex:[...w,x]},I.history(`[pushPerAnnotationMaskHistory] samPointHistory updated, historyIndex=${f}, pointCount=${m.length}, poolSize=${v.length}`)}else if(c.samPointHistory){const x=[...c.samPointHistory.activePointsPerHistoryIndex.slice(0,c.historyIndex+1)],b=x.length>0?x[x.length-1]:[];for(;x.length<f;)x.push([...b]);p={allSamPoints:c.samPointHistory.allSamPoints,activePointsPerHistoryIndex:[...x,[...b]]}}return{perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...c,history:[...d,r],historyIndex:f,samPointHistory:p,status:"in_progress"}}}}),pushPerAnnotationMaskHistoryBatch:o=>e(r=>{const a={...r.perAnnotationMasks};for(const{annotationId:i,entry:c,maskUrl:d,toolIndex:u}of o){const f=a[i]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},m=f.history.slice(0,f.historyIndex+1);a[i]={...f,history:[...m,c],historyIndex:m.length,maskUrl:d!==void 0?d:f.maskUrl,maskBounds:c.bounds,toolIndex:u??f.toolIndex}}return I.store(`[pushPerAnnotationMaskHistoryBatch] Pushed ${o.length} entries in a single update`),{perAnnotationMasks:a}}),undoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex<0)return I.store(`[undoPerAnnotationMask] annotationId=${o}, cannotUndo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"})`),null;const i=a.historyIndex-1;I.store(`[undoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,d=null;if(i>=0){const u=kn(a.history,i);u&&(c=dt(u.imageData),d=u.bounds)}return e(u=>({perAnnotationMasks:{...u.perAnnotationMasks,[o]:{...u.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:d,status:us(u.perAnnotationMasks[o],i)}}})),I.history(`[undoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),i>=0?a.history[i]:null},redoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex>=a.history.length-1)return I.store(`[redoPerAnnotationMask] annotationId=${o}, cannotRedo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"}, historyLength=${(a==null?void 0:a.history.length)??"N/A"})`),null;const i=a.historyIndex+1;I.store(`[redoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,d=null;if(i<a.history.length){const u=kn(a.history,i);u&&(c=dt(u.imageData),d=u.bounds)}return e(u=>({perAnnotationMasks:{...u.perAnnotationMasks,[o]:{...u.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:d,status:us(u.perAnnotationMasks[o],i)}}})),I.history(`[redoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),a.history[i]},syncAnnotationsToHistoryIndex:o=>{e(r=>{I.history("[syncAnnotationsToHistoryIndex] Called");const a=r.perAnnotationMasks[o];if(!(a!=null&&a.samPointHistory))return I.history("[syncAnnotationsToHistoryIndex] No SAM point history"),r;const i=mo(a.samPointHistory,a.historyIndex);I.history(`[syncAnnotationsToHistoryIndex] annotationId=${o}, historyIndex=${a.historyIndex}, activePointsCount=${i.length}`);const c=r.annotations.filter(f=>!(f.type==="point"&&(f.annotationId||"-1")===o)),d=r.annotations.length-c.length,u=i.map((f,m)=>({type:"point",x:f.x,y:f.y,label:f.label,annotationId:o,id:`${o}-point-${m}`}));return I.history(`[syncAnnotationsToHistoryIndex] removed=${d} points, adding=${u.length} points`),{...r,annotations:[...c,...u]}})},saveMask:o=>e({activeAnnotationId:null}),markPerAnnotationMaskSaved:o=>e(r=>{const a=r.perAnnotationMasks[o];return a?{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{...a,lastSavedHistoryIndex:a.historyIndex,savedEmptyHistory:a.historyIndex===-1,status:"committed"}}}:r}),clearPerAnnotationMaskHistory:o=>e(r=>(I.store(`[clearPerAnnotationMaskHistory] Clearing all history for ${o}`),{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1,status:"untouched"}}})),addUserRect:o=>{const r=t(),a=String(r.nextUserRectId);return e(i=>({userRects:{...i.userRects,[a]:{...o,markLabel:"Volunteer-defined object",markColour:le.userCreated,markStroke:"dashed"}},nextUserRectId:i.nextUserRectId-1})),I.store(`[addUserRect] Created rect ${a}: x=${o.x}, y=${o.y}, width=${o.width}, height=${o.height}`),a},updateUserRect:(o,r)=>{e(a=>{const i=a.userRects[o];return{userRects:{...a.userRects,[o]:{...i,...r}}}}),I.store(`[updateUserRect] Updated rect ${o}: x=${r.x}, y=${r.y}, width=${r.width}, height=${r.height}`)},removeUserRect:o=>{e(r=>{const{[o]:a,...i}=r.userRects,{[o]:c,...d}=r.perAnnotationMasks;return{userRects:i,perAnnotationMasks:d,annotations:r.annotations.filter(u=>String(u.annotationId??"-1")!==o),activeAnnotationId:r.activeAnnotationId===o?null:r.activeAnnotationId}}),I.store(`[removeUserRect] Removed rect ${o}`)},clearUserRects:()=>{e({userRects:{},nextUserRectId:-2}),I.store("[clearUserRects] Cleared all user rects")},buildPanoptesAnnotations:async()=>{const{annotations:o,taskAnswers:r,perAnnotationMasks:a,userRects:i}=t(),c=[],d=[],u=new Set(o.filter(p=>p.type==="point").map(p=>String(p.annotationId??"-1"))),f=new Set([...Object.keys(a).map(p=>String(p)),...u]);for(const p of f){const h=a[p],y=o.filter(C=>C.type==="point"&&String(C.annotationId??"-1")===p).map((C,E)=>({x:C.x,y:C.y,label:C.label,pointId:E})),v=h!=null&&h.samPointHistory?{allSamPoints:h.samPointHistory.allSamPoints,activePointsPerHistoryIndex:h.samPointHistory.activePointsPerHistoryIndex}:{allSamPoints:y.map(({x:C,y:E,label:A})=>({x:C,y:E,label:A})),activePointsPerHistoryIndex:y.length>0?[y.map((C,E)=>E)]:[]},x=(h==null?void 0:h.status)??"untouched";if(y.length===0&&x==="untouched")continue;let b="",w="";if(h&&h.history.length>0){const C=h.history.slice(0,h.historyIndex+1);for(let E=C.length-1;E>=0;E--){const A=C[E];if(A.type==="sam"){b=await cs(A,"gzip-base64","sam"),w=A.modelId;break}}}let j="";if(h&&h.history.length>0){const C=h.history.slice(0,h.historyIndex+1),E=h.historyIndex===-1?{imageData:new ImageData(1,1),bounds:null,canvasWidth:h.history[0].canvasWidth,canvasHeight:h.history[0].canvasHeight}:kn(C,h.historyIndex);E&&(j=await cs(E,"gzip-base64","composite"))}d.push({annotationId:p,samPoints:y,samPointHistory:v,latestSamMask:b,compositeMask:j,samModelId:w,status:x==="untouched"?"in_progress":x,...(h==null?void 0:h.toolIndex)!==void 0?{toolIndex:h.toolIndex}:{},...i[p]?{userRect:i[p]}:{}})}d.length>0&&c.push({task:"rect-annotations",value:d});let m=0;return o.forEach(p=>{p.type!=="point"&&c.push({task:`drawing-${m++}`,value:ji(p)})}),Object.entries(r).forEach(([p,h])=>{c.push({task:p,value:h})}),c},buildPanoptesClassification:async(o=go,r=ut)=>{if(!o||!r)throw new Error("Project ID and Workflow ID are required to build classification");const{subjectId:a,startedAt:i}=t();if(!a)throw new Error("No subject is set for classification");return{metadata:{user_agent:navigator.userAgent,started_at:i,finished_at:new Date().toISOString(),user_language:navigator.language,workflow_version:"1.1"},annotations:await t().buildPanoptesAnnotations(),links:{subjects:t().subjectId?[t().subjectId]:[],workflow:r,project:o}}},setRestoringWork:o=>e({isRestoringWork:o}),restoreRect:({annotationId:o,entries:r,maskUrl:a,samPoints:i,status:c,toolIndex:d,userRect:u})=>e(f=>{const m=f.perAnnotationMasks[o],p=m?m.history.slice(0,m.historyIndex+1):[],h=[...p,...r],g=h.length-1,y=h[g],v=i.length>0?{allSamPoints:i,activePointsPerHistoryIndex:h.map((w,j)=>j>=p.length||p.length===0?i.map((C,E)=>E):[])}:m==null?void 0:m.samPointHistory,x=f.annotations.filter(w=>!(w.type==="point"&&String(w.annotationId??"-1")===o)),b=i.map(w=>({type:"point",x:w.x,y:w.y,label:w.label,annotationId:o,id:crypto.randomUUID()}));return{annotations:[...x,...b],perAnnotationMasks:{...f.perAnnotationMasks,[o]:{...m??{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},history:h,historyIndex:g,lastSavedHistoryIndex:g,savedEmptyHistory:c==="committed"&&g===-1,maskUrl:a,maskBounds:(y==null?void 0:y.bounds)??null,toolIndex:d??(m==null?void 0:m.toolIndex),samPointHistory:v,status:c}},...u?{userRects:{...f.userRects,[o]:u},nextUserRectId:Math.min(f.nextUserRectId,Number(o)-1)}:{}}}),markWorkSubmitted:()=>e({submittedWorkSignature:hs(t())}),hasUnsubmittedWork:()=>{const o=t(),r=hs(o);return r!==""&&r!==o.submittedWorkSignature},reset:()=>e(qn())}));function ji(e){switch(e.type){case"point":return{type:"point",x:e.x,y:e.y,label:e.label};case"polyline":return{type:"polyline",points:e.points};case"brush":return{type:"brush",strokes:e.strokes};case"sam2_mask":return{type:"sam2_mask",prompts:e.prompts,maskUrl:e.maskUrl};default:return e}}const Z=lo(e=>({annotations:[],workflowBoxTypes:[],previouslyInspectedBoxIds:[],seenBoxIds:[],selectedAnnotationId:null,isLoading:!1,error:null,guidanceError:null,setAnnotations:t=>e({annotations:t,error:null}),setWorkflowBoxTypes:t=>e({workflowBoxTypes:t}),setGoodBoxColor:t=>e({goodBoxColor:t}),setPreviouslyInspectedBoxIds:t=>e({previouslyInspectedBoxIds:[...new Set(t.filter(o=>o!=="-1"))]}),markBoxesSubmitted:t=>e(o=>({previouslyInspectedBoxIds:[...new Set([...o.previouslyInspectedBoxIds,...t.filter(r=>r!=="-1")])]})),markBoxSeen:t=>e(o=>({seenBoxIds:o.seenBoxIds.includes(t)?o.seenBoxIds:[...o.seenBoxIds,t]})),clearAnnotations:()=>e({annotations:[],workflowBoxTypes:[],goodBoxColor:void 0,previouslyInspectedBoxIds:[],seenBoxIds:[],error:null,guidanceError:null}),setSelectedAnnotationId:t=>e({selectedAnnotationId:t}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),setGuidanceError:t=>e({guidanceError:t})})),Os="rect-annotations",gs="Volunteer-defined object";function ot(e){return typeof e=="object"&&e!==null}function ht(e){return typeof e=="number"&&Number.isFinite(e)}function Hs(e){return Array.isArray(e)?e.flatMap(t=>!ot(t)||!ht(t.x)||!ht(t.y)?[]:t.label!==0&&t.label!==1?[]:[{x:t.x,y:t.y,label:t.label}]):[]}function Ci(e){return e==="committed"?"committed":"in_progress"}async function ao(e){if(!ot(e))return null;try{return await Ft.snapshotFromExportedJSON(e)}catch(t){return console.warn("Could not decode a previously saved mask; skipping it",t),null}}function Ii(e,t){const o=e.userRect;if(ot(o)&&[o.x,o.y,o.width,o.height].every(ht))return{x:o.x,y:o.y,width:o.width,height:o.height,markLabel:typeof o.markLabel=="string"?o.markLabel:gs,markColour:typeof o.markColour=="string"?o.markColour:le.userCreated,markStroke:typeof o.markStroke=="string"?o.markStroke:"solid"};if(t)return{...t,markLabel:gs,markColour:le.userCreated,markStroke:"solid"}}function ps(e,t){if(!(e!=null&&e.bounds))return e;const{imageData:o}=e;let r=!0;for(let f=3;f<o.data.length;f+=4)if(o.data[f]===0){r=!1;break}if(r)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight};if(!t||![t.x,t.y,t.width,t.height].every(Number.isFinite)||t.width<=0||t.height<=0)return e;const a=Math.ceil(t.x-.5),i=Math.ceil(t.y-.5),c=Math.ceil(t.x+t.width-.5),d=Math.ceil(t.y+t.height-.5);if(a<0||i<0||c>e.canvasWidth||d>e.canvasHeight||c<=a||d<=i)return e;const{bounds:u}=e;if(u.x>a||u.y>i||u.x+u.width<c||u.y+u.height<d)return e;for(let f=0;f<u.height;f++)for(let m=0;m<u.width;m++){const p=u.x+m>=a&&u.x+m<c&&u.y+f>=i&&u.y+f<d;if(o.data[(f*u.width+m)*4+3]>0!==p)return e}return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight}}function fs(e){if(!(e!=null&&e.bounds))return!1;for(let t=3;t<e.imageData.data.length;t+=4)if(e.imageData.data[t]===0)return!1;return!0}function ms(e){return e==null?"[]":!Array.isArray(e)||e.some(t=>!ot(t)||!ht(t.x)||!ht(t.y)||t.label!==0&&t.label!==1)?null:JSON.stringify(Hs(e))}async function Ei(e,t,o){if(!fs(t)||!(t!=null&&t.bounds))return null;const r=ms(e.samPoints);if(r===null)return null;for(const a of o){const i=a.find(u=>u.task===Os);if(!Array.isArray(i==null?void 0:i.value))continue;const c=i.value.find(u=>ot(u)&&String(u.annotationId)===String(e.annotationId));if(!ot(c))continue;const d=await ao(c.compositeMask);if(!(d!=null&&d.bounds)||ms(c.samPoints)!==r||d.canvasWidth!==t.canvasWidth||d.canvasHeight!==t.canvasHeight||d.bounds.x!==t.bounds.x||d.bounds.y!==t.bounds.y||d.bounds.width!==t.bounds.width||d.bounds.height!==t.bounds.height)break;if(!fs(d))return d}return null}async function Ai(e,t=new Map,o=[]){var i;const r=e.find(c=>c.task===Os);if(!r||!Array.isArray(r.value))return[];const a=[];for(const c of r.value){if(!ot(c)||typeof c.annotationId!="string"&&typeof c.annotationId!="number")continue;const d=String(c.annotationId),u=await ao(c.latestSamMask),f=await ao(c.compositeMask),m=Hs(c.samPoints),p=Number(d)<-1,h=p?Ii(c,((i=f??u)==null?void 0:i.bounds)??null):void 0;if(p&&!h)continue;const g=p?ot(c.userRect)&&[c.userRect.x,c.userRect.y,c.userRect.width,c.userRect.height].every(ht)?h:void 0:t.get(d),y=ps(u,g),x=await Ei(c,f,o)??ps(f,g),b=x??y,w=[];y&&w.push({type:"sam",modelId:typeof c.samModelId=="string"&&c.samModelId?c.samModelId:"sam2",...y}),x?w.push({type:"modifier_brush",mode:"restored",...x}):y&&y!==u&&w.push({type:"modifier_brush",mode:"restored",...y}),!(w.length===0&&m.length===0&&!p)&&a.push({annotationId:d,entries:w,maskUrl:b!=null&&b.bounds?dt(b.imageData):null,samPoints:m,status:Ci(c.status),toolIndex:ht(c.toolIndex)?c.toolIndex:void 0,userRect:h})}return a}function An(e,t,o,r){const a=o/2,i=r/2;return{x:e-a,y:t-i,width:o,height:r}}function ys(e,t){return{x:e+32+-5,y:t+32+-5}}function Ri(e,t,o){return Promise.resolve().then(()=>{var a;const r=(a=In(o).payload.data)==null?void 0:a.id;if(r==null)throw new Error("Token has no user ID");return ba(e,t,String(r),o,Cn)}).catch(r=>(console.warn("Could not check for previous work",r),null))}async function Mi(e,t){if(t.length===0)return!0;try{const o=new Map(Z.getState().annotations.flatMap(d=>d.toolType==="rectangle"?[[String(d.markId),An(d.x_center,d.y_center,d.width,d.height)]]:[])),r=await Ai(t[0].annotations??[],o,t.slice(1).map(d=>d.annotations??[]));if(U.getState().subjectId!==e)return!1;const{restoreRect:a,markWorkSubmitted:i}=U.getState(),c=[];for(const d of r){const u=Number(d.annotationId)<-1;!u&&d.annotationId!=="-1"&&!o.has(d.annotationId)||(a(d),!u&&d.annotationId!=="-1"&&c.push(d.annotationId))}return c.length>0&&Z.getState().markBoxesSubmitted(c),i(),!0}catch(o){return console.warn("Could not restore previous work",o),!1}}function _i(e){return new Promise((t,o)=>{const r=new FileReader;r.onload=()=>{typeof r.result=="string"?t(r.result):o(new Error("Failed to encode Caesar mask image"))},r.onerror=()=>o(r.error??new Error("Failed to read Caesar mask image")),r.readAsDataURL(e)})}async function Ti(e){if(e.length===0)return[];const t=new Worker(new URL("/test/assets/caesarMask.worker-CIjqmtMu.js",import.meta.url),{type:"module"});try{const o=await new Promise((r,a)=>{t.onmessage=({data:i})=>{if("error"in i){a(new Error(i.error));return}r(i.results)},t.onerror=i=>a(new Error(i.message||"Caesar mask worker failed")),t.postMessage({marks:e})});return await Promise.all(o.map(async({pixels:r,pixelWidth:a,pixelHeight:i,bounds:c,canvasWidth:d,canvasHeight:u,png:f})=>({snapshot:{imageData:new ImageData(r,a,i),bounds:c,canvasWidth:d,canvasHeight:u},maskUrl:await _i(f)})))}finally{t.terminate()}}function Di(e){const t=new Set,o=r=>{if(Array.isArray(r)){r.forEach(o);return}if(typeof r!="object"||r===null)return;const a=r,i=a.bbox_keys,c=a.bbox_num_masks;if(Array.isArray(i)&&Array.isArray(c)){i.forEach((d,u)=>{const f=Number(c[u]);typeof d=="string"&&d!=="-1"&&Number.isFinite(f)&&f>0&&t.add(d)});return}if("data"in a){o(a.data);return}for(const[d,u]of Object.entries(a)){const f=typeof u=="number"?u:Number(u);d!=="-1"&&Number.isFinite(f)&&f>0&&t.add(d)}};return e.forEach(r=>o(r.data)),[...t]}const Pi={maxRetries:3,retryDelayMs:1e3};function Ui(e){return e.reduce((t,o)=>((Array.isArray(o.data)?o.data:[o.data]).forEach(a=>{const i=a,c=typeof i=="object"&&i!==null&&"data"in i?i.data:i,d=typeof c=="object"&&c!==null?c:{},u=Array.isArray(d.bbox_keys)?d.bbox_keys:[],f=Array.isArray(d.bbox_num_masks)?d.bbox_num_masks:[];u.forEach((m,p)=>{if(typeof m!="string")return;const h=f[p],g=typeof h=="number"?h:Number(h);t[m]=Number.isFinite(g)?g:0})}),t),{})}function Li(e,t,o,r=Pi){const a=l.useRef(e),i=l.useRef(o),c=U(f=>f.pushPerAnnotationMaskHistoryBatch);l.useEffect(()=>{a.current=e},[e]),l.useEffect(()=>{i.current=o},[o]);const d=l.useCallback(async(f,m,p)=>{const h=[],g=f.flatMap(y=>(Array.isArray(y.data)?y.data:[y.data]).flatMap(x=>(Array.isArray(x==null?void 0:x.data)?x.data??[]:[]).map(w=>{var O,ne;const j=w.taskIndex??0,C=w.toolIndex??0;if(C<1)return{toolType:"hidden"};const A=(m==null?void 0:m.tasks)&&Object.keys(m.tasks).length>0?{...Kn.defaultToolSpec,...(ne=(O=m.tasks[`T${j}`])==null?void 0:O.tools)==null?void 0:ne[C]}:Kn.defaultToolSpec,D=w.markId?String(w.markId):crypto.randomUUID(),B=w.x_center,N=w.y_center,P=w.mask_width,S=w.mask_height,R=typeof B=="number"&&typeof N=="number"&&typeof P=="number"&&typeof S=="number",G=w.mask??"";return G.length?h.push({annotationId:D,toolIndex:C,mark:w}):I.panoptes(`[Caesar] No mask supplied for annotation ${D}`),(A==null?void 0:A.type)==="rectangle"&&R?{toolType:"rectangle",x_center:B,y_center:N,width:P,height:S,markId:D,toolIndex:C,previousAnnotationCount:p[D]??0,markColour:A.color,markLabel:A.label,mask:G}:{toolType:"custom",data:void 0}}).filter(w=>w.toolType!="hidden")));if(h.length>0){const v=(await Ti(h.map(({mark:x})=>x))).map(({snapshot:x,maskUrl:b},w)=>({annotationId:h[w].annotationId,entry:{type:"sam",modelId:"sam2",...x},maskUrl:b,toolIndex:h[w].toolIndex}));c(v)}return g},[c]);return l.useCallback(async f=>{if(!a.current||!i.current){const p="Cannot process Caesar reductions: missing caesarClient or accessToken";console.debug(p),Z.getState().setError(p),Z.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.");return}Z.getState().setLoading(!0),Z.getState().setWorkflowBoxTypes([]),Z.getState().setPreviouslyInspectedBoxIds([]),Z.getState().setGuidanceError(null);const m=async(p=0)=>{var h,g;try{I.panoptes(`[Caesar] Fetching volunteer bounding box annotation reductions for subject ${f} (attempt ${p+1}/${r.maxRetries})`);let y=[],v=[];try{y=await rs(a.current,Yn.bboxCounts,f,t,{throwOnError:!0});const D=i.current;if(!D)throw new Error("Cannot identify the volunteer without an access token");const B=((h=In(D).payload.data)==null?void 0:h.id)??((g=tt.getState().user)==null?void 0:g.id);if(B==null)throw new Error("Cannot identify the volunteer");v=await li(a.current,String(B),t,Yn.userBboxes,{throwOnError:!0})}catch(D){console.error("Could not load data for guided box selection:",D),Z.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.")}I.panoptes("[Caesar] Raw user bounding box reductions:",JSON.stringify(v,null,2)),I.panoptes("[Caesar] User bounding box reductions:",v);const x=Di(v);Z.getState().setPreviouslyInspectedBoxIds(x);const b=Ui(y);I.panoptes("[Caesar] Raw bbox count reductions:",JSON.stringify(y,null,2)),I.panoptes("[Caesar] Volunteer bounding box counts:",b),I.panoptes(`[Caesar] Fetching ML reductions/predictions for subject ${f} (attempt ${p+1}/${r.maxRetries})`);const w=await rs(a.current,Yn.machineLearnt,f,t,{throwOnError:!0}),j=await ya(t,i.current,Kn.staging),C=Object.values((j==null?void 0:j.tasks)??{}).flatMap(D=>(D.tools??[]).flatMap((B,N)=>N>=1&&B.type==="rectangle"&&typeof B.color=="string"?[{label:B.label||"Workflow box",color:B.color}]:[]));Z.getState().setWorkflowBoxTypes(C);const E=Object.values((j==null?void 0:j.tasks)??{}).map(D=>{var B;return(B=D.tools)==null?void 0:B[2]}).find(D=>(D==null?void 0:D.type)==="rectangle"&&typeof D.color=="string");Z.getState().setGoodBoxColor(E==null?void 0:E.color);const A=await d(w,j,b);Z.getState().setAnnotations(A),Z.getState().setLoading(!1),I.panoptes(`[Caesar] Successfully fetched ${A.length} annotations for subject ${f}`)}catch(y){if(p<r.maxRetries-1){const v=r.retryDelayMs*Math.pow(2,p);return I.app(`[Caesar] Fetch failed (attempt ${p+1}), retrying in ${v}ms...`,y),await new Promise(x=>setTimeout(x,v)),m(p+1)}else{const v=`Caesar annotation fetch failed after ${r.maxRetries} attempts`;I.app(`[Caesar] ${v}:`,y),Z.getState().setError(v),Z.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),Z.getState().setLoading(!1)}}};return m()},[t,d,r])}async function Bi(e,t=3e4){if(e instanceof File)return new Promise((o,r)=>{const a=new FileReader,i=setTimeout(()=>{a.abort(),r(new Error(`File reading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o(a.result)},a.onerror=()=>{var c;clearTimeout(i),r(new Error(`Failed to read file: ${((c=a.error)==null?void 0:c.message)??"unknown error"}`))},a.readAsDataURL(e)});try{const o=new AbortController,r=setTimeout(()=>o.abort(),t),a=await fetch(e,{signal:o.signal});if(clearTimeout(r),!a.ok)throw new Error(`Failed to fetch image from URL: HTTP ${a.status}`);const i=await a.blob();return URL.createObjectURL(i)}catch(o){throw o instanceof Error?o.name==="AbortError"?new Error(`Image fetch timeout after ${t}ms`):o:new Error(`Failed to load image from URL: ${String(o)}`)}}async function zi(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image normalization timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i);try{const c=document.createElement("canvas");c.width=a.naturalWidth,c.height=a.naturalHeight;const d=c.getContext("2d");if(!d)throw new Error("Could not get canvas context for image normalization");d.drawImage(a,0,0),o(c.toDataURL("image/png"))}catch(c){r(c instanceof Error?c:new Error(String(c)))}},a.onerror=()=>{clearTimeout(i),r(new Error("Failed to load image for normalization"))},a.src=e})}function Oi(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image dimension loading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o({width:a.naturalWidth,height:a.naturalHeight})},a.onerror=()=>{clearTimeout(i),r(new Error(`Failed to load image from URL: ${e}`))},a.src=e})}function Hi(e,t,o){const[r,a]=l.useState(0),[i,c]=l.useState(!1),d=l.useRef(!1),u=U(b=>b.setSubject),f=U(b=>b.reset),m=l.useRef(null),p=l.useRef(null),h=l.useRef(0),g=l.useRef(!1),y=l.useRef(t);l.useEffect(()=>{y.current=t},[t]);const v=l.useCallback(async b=>{var w;try{const j=await Bi(b.locations[0]["image/png"]),C=await zi(j),E=await Oi(C);u(b.id,C,E),await((w=y.current)==null?void 0:w.call(y,b.id))}catch(j){I.app("Failed to load and process subject:",j)}},[u]),x=l.useCallback(async b=>{if(!e||d.current)return;const w=b==null?void 0:b.trim();d.current=!0,c(!0),o==null||o(!0);try{if(f(),w)try{const D=await ma(w,e,xn.staging);if(!D){I.app(`Subject ${w} was not found`);return}await v(D);return}catch(D){I.app(`Failed to fetch subject ${w}:`,D);return}if(!g.current)try{const D=await fa(ut,e,xn.staging);p.current=D,h.current=0,g.current=!0}catch(D){I.app("Failed to fetch all workflow subjects, falling back to queue:",D)}const j=p.current;if(j&&j.length>0){const D=j[h.current%j.length];h.current=(h.current+1)%j.length,a(j.length-1),await v(D);return}if(!m.current||m.current.length===0)try{m.current=await pa(ut,e,xn)}catch(D){I.app("Failed to fetch queued subjects:",D);return}const C=m.current;if(!C||C.length===0){I.app("No subjects available in queue");return}const[E,...A]=C;m.current=A,a(A.length),await v(E)}finally{d.current=!1,c(!1),o==null||o(!1)}},[e,o,v,f]);return{queueSize:r,isLoading:i,loadNextSubject:x}}function Fi({onLoadingChange:e,drafts:t}){const{token:o}=Yt(),[r,a]=l.useState(null),i=l.useRef(null),c=o==null?void 0:o.access_token,d=di(c),u=Li(d,ut,c),f=async y=>{const{setRestoringWork:v}=U.getState();v(!0);try{const x=c?Ri(y,ut,c):Promise.resolve([]);await u(y);const b=await x,w=b!==null&&await Mi(y,b);!w&&U.getState().subjectId===y&&Z.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),await t.restore(y,b??[],w)}finally{U.getState().subjectId===y&&v(!1)}},{loadNextSubject:m,isLoading:p}=Hi(c,f,e);l.useEffect(()=>{!t.settings||i.current===t.settings.scope||(i.current=t.settings.scope,t.settings.enabled&&t.settings.lastSubjectId&&!U.getState().subjectId&&m(t.settings.lastSubjectId))},[t.settings,m]);const h=async y=>{var v;if((v=t.settings)!=null&&v.enabled){try{await t.flush()}catch{return}await m(y);return}U.getState().hasUnsubmittedWork()?a({subjectId:y}):m(y)},g=()=>{const y=r==null?void 0:r.subjectId;a(null),m(y)};return{authenticated:!!c,isLoading:p,canLoad:!!c&&!p&&!!(t.settings||t.error),requestLoad:h,pendingLoad:r,confirmDiscard:g,cancelDiscard:()=>a(null)}}function Fs({loader:e}){return s.jsxs(Te,{onClick:()=>void e.requestLoad(),disabled:!e.canLoad,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("rect",{x:"2",y:"4",width:"14",height:"16",rx:"2"}),s.jsx("circle",{cx:"7",cy:"8",r:"1"}),s.jsx("path",{d:"m3 17 4-4 3 3 2-2 4 4M17 12h5m-3-3 3 3-3 3"})]}),s.jsx("span",{children:e.isLoading?"Loading...":"Load next image"})]})}function Wi({loader:e}){const[t,o]=l.useState(""),r=!1;return e.authenticated?s.jsxs(es,{children:[s.jsxs(Aa,{children:[s.jsx(Fs,{loader:e}),r,r]}),e.pendingLoad&&s.jsx(Wt,{children:s.jsxs(Nt,{role:"alertdialog","aria-modal":"true","aria-label":"Unsubmitted work",children:[s.jsx("span",{children:"⚠️ You have work on this image that hasn't been submitted. Changes since the last saved draft or submission will be discarded. Submit your classification first if you want to keep them."}),s.jsxs(Gt,{children:[s.jsx(Te,{type:"button",autoFocus:!0,onClick:e.cancelDiscard,children:"Stay on this image"}),s.jsx(Te,{type:"button",onClick:e.confirmDiscard,children:"Discard & continue"})]})]})})]}):s.jsx(es,{})}const io="https://www.astronaimee.com/Artifact-InSPECtor-CFE/";function xs(){return s.jsxs(Us,{href:io,target:"_blank",rel:"noopener noreferrer",children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M12 6c-2-2-5-2.5-9-1.5v13c4-1 7-.5 9 1.5m0-13c2-2 5-2.5 9-1.5v13c-4-1-7-.5-9 1.5M12 6v13"}),s.jsx("path",{d:"M6 8h3m-3 3h3m6-3h3m-3 3h3"})]}),s.jsx("span",{children:"Tutorial"})]})}function Ws(){return s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"m15.5 8.5-2 5-5 2 2-5z"})]})}function Ni({disabled:e,onClick:t}){return s.jsxs(Us,{as:"button",type:"button",disabled:e,onClick:t,title:"Find a box with guided editing",children:[s.jsx("span",{style:{display:"inline-flex",transform:"scale(1.5)"},children:s.jsx(Ws,{})}),s.jsx("span",{children:"Guided editing"})]})}const Gi=k.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${n.spacing.xs};
  max-width: 16rem;
`,Yi=k(St)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  width: auto;
  text-align: center;

  svg {
    transform: scale(1.5);
  }
`,Ki=k.span`
  font-size: ${n.typography.size.sm};
  text-align: right;
`,qi=k(Nt)`
  background: ${n.colors.error};
  border-color: ${n.colors.error};
`,Zi=k(Te)`
  background: transparent;
  border-color: ${n.colors.text.inverse};

  &:hover {
    background: ${n.colors.text.inverse};
    color: ${n.colors.error};
  }
`;function Vi({message:e,onDismiss:t}){const o=l.useRef(null),r=l.useId(),a=l.useId();return l.useEffect(()=>{var c;const i=document.activeElement;return(c=o.current)==null||c.focus(),()=>{i instanceof HTMLElement&&i.isConnected&&i.focus()}},[]),Ms.createPortal(s.jsx(Wt,{children:s.jsxs(qi,{role:"alertdialog","aria-modal":"true","aria-labelledby":r,"aria-describedby":a,onKeyDown:i=>{var c;i.key==="Escape"&&t(),i.key==="Tab"&&(i.preventDefault(),(c=o.current)==null||c.focus())},children:[s.jsx("strong",{id:r,children:"Auto-save warning"}),s.jsx("span",{id:a,children:e}),s.jsx(Gt,{children:s.jsx(Zi,{ref:o,type:"button",onClick:t,children:"Dismiss"})})]})}),document.body)}function Xi({drafts:e,disabled:t}){var p;const[o,r]=l.useState(!1),[a,i]=l.useState(!1),c=l.useRef(null),d=l.useRef(!1),u=((p=e.settings)==null?void 0:p.enabled)??!1,f=u?"Stop saving new drafts. Choose to keep or delete saved drafts.":"Save edits in this browser after a short pause. This does not submit your work.";l.useEffect(()=>{var h;d.current&&!o&&!a&&((h=c.current)==null||h.focus()),d.current=o},[o,a]);const m=async(h=!1)=>{i(!0);try{await e.changeEnabled(!u,h),r(!1)}finally{i(!1)}};return s.jsxs(Gi,{children:[s.jsxs(Yi,{ref:c,type:"button",$active:u,"aria-pressed":u,title:f,disabled:!e.settings||t||a,onClick:()=>r(!0),children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M12 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l4 4v4"}),s.jsx("path",{d:"M7 3v5h8V3M7 20v-7h5"}),s.jsx("circle",{cx:"17",cy:"17",r:"4"}),s.jsx("path",{d:"M17 15v2.5l1.5 1"})]}),s.jsxs("span",{children:["Auto-save: ",u?"On":"Off"]})]}),e.saving&&s.jsx(Ki,{role:"status",children:"Saving draft..."}),e.warning&&s.jsx(Vi,{message:e.warning,onDismiss:e.dismissWarning}),o&&s.jsx(Wt,{children:s.jsxs(Nt,{role:"dialog","aria-modal":"true","aria-label":u?"Turn off auto-save":"Turn on auto-save",onKeyDown:h=>{if(h.key==="Escape"&&!a&&r(!1),h.key==="Tab"){const g=h.currentTarget.querySelectorAll("button:not(:disabled)"),y=g[0],v=g[g.length-1];h.shiftKey&&document.activeElement===y?(h.preventDefault(),v==null||v.focus()):!h.shiftKey&&document.activeElement===v&&(h.preventDefault(),y==null||y.focus())}},children:[u?s.jsx("span",{children:"Turning off auto-save stops saving new changes on this browser. You can keep existing drafts for recovery or permanently delete them for this workflow. Neither choice submits your work."}):s.jsx("span",{children:"Auto-save stores completed strokes and other edits in this browser after a short pause. You do not need to click Ready to submit for auto-save. Ready to submit marks a box for submission. Browser storage can be cleared or fill up. Changes since the last save may be lost. Auto-save does not submit your work."}),s.jsxs(Gt,{children:[s.jsx(Te,{type:"button",autoFocus:!0,disabled:a,onClick:()=>r(!1),children:"Cancel"}),u?s.jsxs(s.Fragment,{children:[s.jsx(Te,{type:"button",disabled:a,onClick:()=>void m(),children:"Keep drafts"}),s.jsx(Te,{type:"button",disabled:a,onClick:()=>void m(!0),children:"Delete drafts"})]}):s.jsx(Te,{type:"button",disabled:a,onClick:()=>void m(),children:"Turn on auto-save"})]})]})})]})}const Ji=k.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;function Qi({drafts:e,disabled:t}){var h;const[o,r]=l.useState(!1),[a,i]=l.useState(null),[c,d]=l.useState(!1),u=l.useRef(null),f=l.useRef(null),m=l.useRef(!1);l.useEffect(()=>{var g,y;m.current&&!o&&(c?(g=f.current)==null||g.focus():(y=u.current)==null||y.focus()),m.current=o},[o,c]);const p=async()=>{i(null);try{await e.clearSavedDrafts(),d(!0),r(!1)}catch(g){console.error("Could not clear local drafts:",g),i("Could not clear saved drafts. Please try again.")}};return s.jsxs(s.Fragment,{children:[e.hasSavedDrafts&&s.jsx(Te,{ref:u,type:"button",title:"Permanently delete your saved drafts for this workflow from this browser.",disabled:t||e.clearing,onClick:()=>{d(!1),i(null),r(!0)},children:"Clear saved drafts"}),c&&s.jsx(Ji,{ref:f,role:"status",tabIndex:-1,children:"Saved drafts cleared."}),o&&s.jsx(Wt,{children:s.jsxs(Nt,{role:"alertdialog","aria-modal":"true","aria-label":"Clear saved drafts",onKeyDown:g=>{if(g.key==="Escape"&&!e.clearing&&r(!1),g.key==="Tab"){const y=g.currentTarget.querySelectorAll("button:not(:disabled)"),v=y[0],x=y[y.length-1];g.shiftKey&&document.activeElement===v?(g.preventDefault(),x==null||x.focus()):!g.shiftKey&&document.activeElement===x&&(g.preventDefault(),v==null||v.focus())}},children:[s.jsx("strong",{children:"Clear saved drafts?"}),s.jsx("span",{children:"This permanently deletes your saved drafts for this workflow from this browser. This cannot be undone. Submit any work you want to keep first. Other accounts and workflows are not affected."}),s.jsx("span",{children:(h=e.settings)!=null&&h.enabled?"Auto-save stays on. Future edits may be saved again.":"Auto-save stays off."}),a&&s.jsx("span",{role:"alert",children:a}),s.jsxs(Gt,{children:[s.jsx(Te,{type:"button",autoFocus:!0,disabled:e.clearing,onClick:()=>r(!1),children:"Cancel"}),s.jsx(Te,{type:"button",disabled:e.clearing,onClick:()=>void p(),children:e.clearing?"Clearing...":"Clear drafts"})]})]})})]})}const ec="zooife-classification-drafts",tc=1;function nc(e,t,o){return JSON.stringify([o,t,e])}function Ut(e){return{startedAt:e.startedAt,finishedAt:e.finishedAt,annotations:e.annotations,taskAnswers:e.taskAnswers,perAnnotationMasks:e.perAnnotationMasks,userRects:e.userRects,nextUserRectId:e.nextUserRectId,submittedWorkSignature:e.submittedWorkSignature}}function oc(e,t){const o=t?Date.parse(t):NaN;return!Number.isFinite(o)||e.updatedAt>=o}function sc(){return new Promise((e,t)=>{const o=indexedDB.open(ec,tc);o.onupgradeneeded=()=>{o.result.createObjectStore("drafts",{keyPath:["scope","subjectId"]}),o.result.createObjectStore("settings",{keyPath:"scope"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error??new Error("Unable to open draft storage")),o.onblocked=()=>t(new Error("Draft storage upgrade is blocked by another tab"))})}function yo(e){return IDBKeyRange.bound([e,""],[e,"￿"])}async function gt(e,t,o){const r=await sc();return new Promise((a,i)=>{let c;const d=r.transaction(e,t);d.oncomplete=()=>{r.close(),a(c)},d.onabort=()=>{r.close(),i(d.error??new Error("Draft storage transaction failed"))},d.onerror=()=>{};try{o(d,u=>{c=u})}catch(u){d.abort(),r.close(),i(u)}})}async function rc(e){return gt(["settings"],"readonly",(t,o)=>{const r=t.objectStore("settings").get(e);r.onsuccess=()=>o(r.result??{scope:e,enabled:!1})})}async function ac(e,t,o=!1){return gt(o?["settings","drafts"]:["settings"],"readwrite",(r,a)=>{const i=r.objectStore("settings"),c=i.get(e);c.onsuccess=()=>{const u={...c.result??{scope:e,enabled:!1},enabled:t,...o?{lastSubjectId:void 0}:{}};i.put(u),a(u)},o&&r.objectStore("drafts").delete(yo(e))})}async function ic(e){return gt(["drafts"],"readonly",(t,o)=>{const r=t.objectStore("drafts").count(yo(e));r.onsuccess=()=>o(r.result>0)})}async function cc(e){return gt(["drafts","settings"],"readwrite",t=>{t.objectStore("drafts").delete(yo(e));const o=t.objectStore("settings"),r=o.get(e);r.onsuccess=()=>{const a=r.result;a&&o.put({...a,lastSubjectId:void 0})}})}async function lc(e,t){return gt(["settings"],"readwrite",o=>{const r=o.objectStore("settings"),a=r.get(e);a.onsuccess=()=>{const i=a.result;i!=null&&i.enabled&&r.put({...i,lastSubjectId:t})}})}async function dc(e,t){return gt(["drafts"],"readonly",(o,r)=>{const a=o.objectStore("drafts").get([e,t]);a.onsuccess=()=>r(a.result)})}async function bs(e){return gt(["drafts","settings"],"readwrite",t=>{const o=t.objectStore("settings"),r=o.get(e.scope);r.onsuccess=()=>{const a=r.result;if(!(a!=null&&a.enabled)){t.abort();return}const i=t.objectStore("drafts"),c=i.get([e.scope,e.subjectId]);c.onsuccess=()=>{if(c.result&&c.result.updatedAt>e.updatedAt){t.abort();return}i.put(e),o.put({...a,lastSubjectId:e.subjectId})}}})}const ws=1e3;function uc(e){const[t,o]=l.useState(null),[r,a]=l.useState(null),[i,c]=l.useState(null),[d,u]=l.useState(!1),[f,m]=l.useState(!1),[p,h]=l.useState(!1),g=l.useRef(null),y=l.useRef(null),v=l.useRef(null),x=l.useRef(null),b=l.useRef(null),w=l.useRef(null),j=l.useRef(!1),C=l.useRef(null),E=l.useRef(0),A=l.useRef(null),D=l.useMemo(()=>{var T;if(!e)return null;try{const _=(T=In(e).payload.data)==null?void 0:T.id;return _==null?null:nc(String(_),ut,Cn?Ne:We)}catch{return null}},[e]),B=l.useCallback(T=>{console.error("Classification draft storage error:",T);const _="Auto-save failed. Your work may not be recoverable. Submit it before leaving.";a(_),c(_)},[]),N=l.useCallback((T,_)=>{var z,H;((z=x.current)==null?void 0:z.scope)===T&&(E.current+=1,m(_));try{(H=A.current)==null||H.postMessage("drafts-changed")}catch(M){console.warn("Could not notify other tabs about draft storage:",M)}},[]),P=l.useCallback(async T=>{var z,H;const _=++E.current;try{const M=await ic(T);_===E.current&&((z=x.current)==null?void 0:z.scope)===T&&m(M)}catch(M){_===E.current&&((H=x.current)==null?void 0:H.scope)===T&&B(M)}},[B]);l.useEffect(()=>{if(typeof BroadcastChannel>"u")return;let T;try{T=new BroadcastChannel("zooife-classification-drafts")}catch(_){console.warn("Cross-tab draft storage notifications are unavailable:",_);return}return A.current=T,T.onmessage=_=>{_.data==="drafts-changed"&&x.current&&P(x.current.scope)},()=>{A.current=null,T.close()}},[P]);const S=l.useCallback(async()=>{if(j.current)throw new Error("Cannot save drafts while local drafts are being cleared");if(b.current&&b.current===U.getState().subjectId)throw new Error("Cannot save a subject whose draft could not be read");if(y.current&&clearTimeout(y.current),y.current=null,v.current)return v.current;const _=(async()=>{for(;g.current&&!j.current;){const z=g.current;g.current=null,u(!0);try{await bs(z),N(z.scope,!0),a(null)}catch(H){throw j.current?C.current=z:g.current||(g.current=z),B(H),H}finally{u(!1)}}})();v.current=_;try{await _}finally{v.current===_&&(v.current=null)}},[B,N]);l.useEffect(()=>{let T=!1;if(w.current&&w.current!==D&&(U.getState().reset(),Z.getState().clearAnnotations(),b.current=null),w.current=D,x.current=null,o(null),E.current+=1,m(!1),!D){e&&B(new Error("Cannot identify the user for draft storage"));return}return rc(D).then(_=>{T||(x.current=_,o(_),P(_.scope))}).catch(_=>{T||B(_)}),()=>{var _;T=!0,((_=g.current)==null?void 0:_.scope)===D&&S().catch(()=>{})}},[D,B,S,P]),l.useEffect(()=>{if(!t)return;const T=()=>{P(t.scope)};return window.addEventListener("focus",T),()=>window.removeEventListener("focus",T)},[t==null?void 0:t.scope,P]),l.useEffect(()=>{if(!(t!=null&&t.enabled))return;const T=U.subscribe((_,z)=>{var M,V;if(!((M=x.current)!=null&&M.enabled)||!_.subjectId||_.subjectId!==z.subjectId||_.isRestoringWork||z.isRestoringWork||b.current===_.subjectId)return;const H=Object.keys(_.perAnnotationMasks).length!==Object.keys(z.perAnnotationMasks).length||Object.entries(_.perAnnotationMasks).some(([J,F])=>{const W=z.perAnnotationMasks[J];return!W||F.history!==W.history||F.historyIndex!==W.historyIndex||F.lastSavedHistoryIndex!==W.lastSavedHistoryIndex||F.savedEmptyHistory!==W.savedEmptyHistory||F.status!==W.status||F.samPointHistory!==W.samPointHistory});if(_.annotations===z.annotations&&_.taskAnswers===z.taskAnswers&&!H&&_.userRects===z.userRects&&_.submittedWorkSignature===z.submittedWorkSignature){((V=g.current)==null?void 0:V.subjectId)===_.subjectId&&(g.current.state=Ut(_));return}g.current={scope:t.scope,subjectId:_.subjectId,updatedAt:Date.now(),state:Ut(_)},y.current&&clearTimeout(y.current),y.current=j.current?null:setTimeout(()=>{S().catch(()=>{})},ws)});return()=>{T(),y.current&&clearTimeout(y.current),y.current=null}},[t==null?void 0:t.scope,t==null?void 0:t.enabled,S]),l.useEffect(()=>{if(!(t!=null&&t.enabled))return;const T=()=>{document.visibilityState==="hidden"&&g.current&&S().catch(()=>{})},_=z=>{(g.current||v.current)&&(z.preventDefault(),z.returnValue="")};return document.addEventListener("visibilitychange",T),window.addEventListener("beforeunload",_),()=>{document.removeEventListener("visibilitychange",T),window.removeEventListener("beforeunload",_)}},[t==null?void 0:t.enabled,S]);const R=l.useCallback(async(T,_,z=!0)=>{var M;const H=x.current;if(H)try{const V=await dc(H.scope,T);b.current=null;const J=(M=_[0])==null?void 0:M.created_at;V&&U.getState().subjectId===T&&(oc(V,J)||!z?U.setState(V.state):H.enabled&&J&&(await bs({scope:H.scope,subjectId:T,updatedAt:Date.parse(J),state:Ut(U.getState())}),N(H.scope,!0))),H.enabled&&U.getState().subjectId===T&&await lc(H.scope,T)}catch(V){b.current=T,B(V)}},[B,N]),G=l.useCallback(async(T,_=!1)=>{const z=x.current;if(z)try{if(T&&b.current&&b.current===U.getState().subjectId){const M="Could not read the saved draft. Reload this image before enabling auto-save.";a(M),c(M);return}if(!T&&_){x.current={...z,enabled:!1},y.current&&clearTimeout(y.current),y.current=null,g.current=null;try{await v.current}catch(M){B(M)}g.current=null}else!T&&!b.current&&await S();T||(x.current={...z,enabled:!1});let H;try{H=await ac(z.scope,T,_)}catch(M){x.current=z;const V=U.getState();throw _&&z.enabled&&V.subjectId&&!V.isRestoringWork&&(g.current={scope:z.scope,subjectId:V.subjectId,updatedAt:Date.now(),state:Ut(V)}),M}if(x.current=H,o(H),!T&&_&&N(z.scope,!1),T){const M=U.getState();M.subjectId&&!M.isRestoringWork&&b.current!==M.subjectId&&(g.current={scope:z.scope,subjectId:M.subjectId,updatedAt:Date.now(),state:Ut(M)},await S())}a(null)}catch(H){B(H)}},[S,B,N]),O=l.useCallback(async()=>{var z,H;const T=x.current;if(!T)throw new Error("Draft settings are not available");if(j.current)throw new Error("Drafts are already being cleared");j.current=!0,h(!0),y.current&&clearTimeout(y.current),y.current=null;const _=g.current;g.current=null,C.current=null;try{if(v.current)try{await v.current}catch(M){console.warn("A draft save failed before clearing local drafts:",M)}await cc(T.scope),((z=x.current)==null?void 0:z.scope)===T.scope&&(x.current={...x.current,lastSubjectId:void 0},o(M=>(M==null?void 0:M.scope)===T.scope?{...M,lastSubjectId:void 0}:M)),N(T.scope,!1)}catch(M){throw g.current||(g.current=C.current??_),M}finally{C.current=null,j.current=!1,h(!1);const M=((H=x.current)==null?void 0:H.scope)===T.scope?x.current.enabled:T.enabled;g.current&&M&&(y.current=setTimeout(()=>{S().catch(()=>{})},ws))}},[S,N]),ne=l.useCallback(()=>c(null),[]);return{settings:t,error:r,warning:i,dismissWarning:ne,saving:d,hasSavedDrafts:f,clearing:p,clearSavedDrafts:O,restore:R,flush:S,changeEnabled:G}}function hc(){const{activeAnnotationId:e,perAnnotationMasks:t,pushPerAnnotationMaskHistory:o,setPerAnnotationMask:r,undoPerAnnotationMask:a,redoPerAnnotationMask:i}=U(h=>({activeAnnotationId:h.activeAnnotationId,perAnnotationMasks:h.perAnnotationMasks,pushPerAnnotationMaskHistory:h.pushPerAnnotationMaskHistory,setPerAnnotationMask:h.setPerAnnotationMask,undoPerAnnotationMask:h.undoPerAnnotationMask,redoPerAnnotationMask:h.redoPerAnnotationMask})),c=()=>e||"-1";return{handlePushMaskHistory:(h,g)=>{const y=c(),v={type:"modifier_brush",mode:g,...h};o(y,v)},handleUndoMask:()=>{const h=c(),g=a(h);return g?{imageData:Sn(g),bounds:g.bounds}:null},handleRedoMask:()=>{const h=c(),g=i(h);return g?{imageData:Sn(g),bounds:g.bounds}:null},handleUpdateMaskDisplay:(h,g=null)=>{const y=c();r(y,h,g)},getActiveMaskState:()=>{const h=c();return t[h]||{maskUrl:null,history:[],historyIndex:0}},activeAnnotationId:e,perAnnotationMasks:t}}const gc=l.forwardRef(({enableBrush:e=ln.ENABLE_BRUSH,brushRadius:t=ln.BRUSH_RADIUS,brushMode:o=ln.BRUSH_MODE,addColor:r=ln.ADD_COLOR,image:a,externalMask:i,externalMaskBounds:c,contentScale:d,...u},f)=>{const m=l.useRef(null),p=l.useRef(!1),h=l.useRef(null),g=l.useRef(e);g.current=e;const y=l.useRef(null),v=l.useRef(null),x=l.useRef(null),[b]=l.useState(()=>document.createElement("canvas")),[w]=l.useState(()=>document.createElement("canvas")),[j]=l.useState(()=>document.createElement("canvas")),C=S=>{var G,O;(w.width!==b.width||w.height!==b.height)&&(w.width=b.width,w.height=b.height);const R=w.getContext("2d");if(R.imageSmoothingEnabled=!1,S&&S.width>0&&S.height>0)R.clearRect(S.x,S.y,S.width,S.height),R.drawImage(b,S.x,S.y,S.width,S.height,S.x,S.y,S.width,S.height);else if(!S)R.clearRect(0,0,w.width,w.height),R.drawImage(b,0,0);else return;(O=(G=m.current)==null?void 0:G.getLayer())==null||O.batchDraw()},{handlePushMaskHistory:E,handleUndoMask:A,handleRedoMask:D,handleUpdateMaskDisplay:B}=hc(),N=()=>{if(o!=="add")return;const S=U.getState(),R=S.activeAnnotationId||"-1",G=S.perAnnotationMasks[R];if(G&&G.history.length>0)return;b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,b.width,b.height),x.current=null};l.useEffect(()=>{if(!i){const H=b.getContext("2d",{willReadFrequently:!0});H.imageSmoothingEnabled=!1,H.clearRect(0,0,b.width,b.height),x.current=null,C();return}const S=b.getContext("2d",{willReadFrequently:!0});S.imageSmoothingEnabled=!1;const{data:R,width:G,height:O}=yi(i),ne=(a==null?void 0:a.naturalWidth)||u.width||b.width,T=(a==null?void 0:a.naturalHeight)||u.height||b.height;b.width!==ne&&(b.width=ne),b.height!==T&&(b.height=T),S.clearRect(0,0,ne,T);const _=ds(r),z=new ImageData(G,O);xi(z,R,_),wi(z,nt.SELECTED_ALPHA),S.putImageData(z,(c==null?void 0:c.x)??0,(c==null?void 0:c.y)??0),x.current=c??po(R),C()},[i,c,a]),l.useEffect(()=>{if(!a)return;const S=a.width||a.naturalWidth,R=a.height||a.naturalHeight;if(!S||!R)return;b.width=S,b.height=R,b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,S,R),x.current=null,C()},[a]);const P=S=>{const R=b.getContext("2d",{willReadFrequently:!0}),G=m.current;if(!G)return;const O=G.getRelativePointerPosition();if(!O)return;const ne=d??1,T=nt.LINE_WIDTH_MULTIPLIER*t/ne,_=y.current??O,z=T/2+1,H=Math.floor(Math.min(_.x,O.x)-z),M=Math.floor(Math.min(_.y,O.y)-z),V=Math.ceil(Math.max(_.x,O.x)+z),J=Math.ceil(Math.max(_.y,O.y)+z),F=Bs({x:H,y:M,width:V-H,height:J-M},b.width,b.height);if(y.current=O,p.current&&F.width>0&&F.height>0){v.current=ro(v.current,F);const W=R.getImageData(F.x,F.y,F.width,F.height),X=fi(j,F,_,O,T);mi(W,X,o,ds(r)),R.putImageData(W,F.x,F.y)}C(F.width>0&&F.height>0?F:void 0)};return l.useImperativeHandle(f,()=>({pointerDown:S=>{g.current&&S.evt.isPrimary!==!1&&S.evt.button===0&&!p.current&&(N(),p.current=!0,h.current=S.evt.pointerId,v.current=null,P())},pointerMove:S=>{!g.current||!p.current||S.evt.pointerId!==h.current||P()},pointerUp:S=>{if(!(S!==void 0&&S!==h.current)){if(p.current){const R=b.getContext("2d",{willReadFrequently:!0}),G=ro(x.current,v.current),O=ki(R,b.width,b.height,G);E(O,o),x.current=O.bounds;const ne=dt(O.imageData);B(ne,O.bounds)}p.current=!1,h.current=null,y.current=null,v.current=null}},undo:()=>{const S=b.getContext("2d",{willReadFrequently:!0}),R=A();R&&(S.putImageData(R.imageData,0,0),x.current=R.bounds,C())},redo:()=>{const S=b.getContext("2d",{willReadFrequently:!0}),R=D();R&&(S.putImageData(R.imageData,0,0),x.current=R.bounds,C())}})),s.jsx(yn,{ref:m,image:w,...u})}),pc=2,fc=5,mc=2,yc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='10' y1='6' x2='10' y2='14' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E",xc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E";function co(e){return`url("${e?xc:yc}") 0 0, auto`}const Ns="default",bc=1,xo=5;function wc(e,t,o=!1,r,a=!1){if(o)return{color:le.previouslyInspected,label:"Previously inspected box"};if(t)return{color:le.saved,label:"Saved mask"};if(a)return{color:le.previouslyInspected,label:"Seen box"};const i=e.previousAnnotationCount??0;return i>0?i>=xo&&r?{color:r,label:"Retired box"}:i>=bc?{color:le.repeatedlyAnnotated,label:"Previously annotated repeatedly"}:{color:le.previouslyAnnotated,label:"Previously annotated once"}:{color:typeof e.markColour=="string"?e.markColour:le.detected,label:typeof e.markLabel=="string"&&e.markLabel?e.markLabel:"Detected box"}}function Gs(e,t,o,r=!1){const a=l.useCallback(d=>{if(!o)return;const u=d.target.getStage(),f=u==null?void 0:u.container();if(u&&f){const m=u.getPointerPosition();if(m){const{x:p,y:h}=ys(m.x,m.y);e({visible:!0,x:p,y:h,text:r?"Deselect this box":o})}f.style.cursor=co(r)}},[o,r,e]),i=l.useCallback(d=>{if(!o)return;const u=d.target.getStage(),f=u==null?void 0:u.container();if(u&&f){const m=u.getPointerPosition();if(m){const{x:p,y:h}=ys(m.x,m.y),g=r?"Deselect this box":o;e(y=>({...y,x:p,y:h,text:g}))}f.style.cursor=co(r)}},[o,r,e]),c=l.useCallback(d=>{var f;e(m=>({...m,visible:!1}));const u=(f=d.target.getStage())==null?void 0:f.container();u&&(u.style.cursor=t??Ns)},[t,e]);return{handleMouseEnter:a,handleMouseMove:i,handleMouseLeave:c}}const kc=l.memo(function({annotation:t,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:i,toolCursor:c,setToolTip:d,onMouseEnterRect:u,onMouseLeaveRect:f,isUserRectHovered:m}){const p=An(t.x_center,t.y_center,t.width,t.height),h=U(R=>{var G;return((G=R.perAnnotationMasks[t.markId])==null?void 0:G.status)==="committed"}),g=U(R=>fo(R.perAnnotationMasks[t.markId])),y=Z(R=>R.previouslyInspectedBoxIds.includes(t.markId)),v=Z(R=>R.seenBoxIds.includes(t.markId)),x=Z(R=>R.goodBoxColor),b=l.useRef(null),w=l.useRef(null),j=t.previousAnnotationCount,C=typeof j=="number"&&j>0,E=[...h&&!y?["Ready to submit"]:[],...y?["Already seen"]:[],...v&&!y&&!h?["Seen this visit"]:[],...C?[`${j} previous annotation${j===1?"":"s"}`]:[]],A=E.length>0?`${t.markLabel??"Box"} (${E.join(", ")})`:t.markLabel,D=a===t.markId,B=i===t.markId,N=wc(t,h,y,x,v);let P;m||a===void 0&&i!==void 0&&!B?P=.5:a===void 0||D||B?P=1:P=.5,l.useEffect(()=>{if(b.current){const R=w.current,G=b.current;if(R===null)G.opacity(P);else if(P!==R){const ne=P>R?.2:.1;G.to({opacity:P,duration:ne})}}w.current=P},[P,m]);const S=Gs(d,c,A,D);return s.jsx(Ts,{ref:b,x:p.x,y:p.y,width:p.width,height:p.height,stroke:N.color,strokeWidth:D?o*mc:o,strokeScaleEnabled:!1,dash:g?_e.inProgress:C?_e.previouslyAnnotated:void 0,dashEnabled:g||C,listening:!0,hitStrokeWidth:o*fc,fillEnabled:!1,onMouseEnter:R=>{S.handleMouseEnter(R),u==null||u(t.markId)},onMouseMove:S.handleMouseMove,onMouseLeave:R=>{S.handleMouseLeave(R),f==null||f()},onClick:R=>{R.cancelBubble=!0,r==null||r(p,t.markId)},onTap:R=>{R.cancelBubble=!0,r==null||r(p,t.markId)}},t.markId)}),vc=l.memo(function({annotations:t,strokeWidth:o=pc,onAnnotationClick:r,selectedId:a,showTool2Boxes:i=!1,toolCursor:c,setToolTip:d,onMouseEnterRect:u,onMouseLeaveRect:f,isUserRectHovered:m=!1}){const[p,h]=l.useState();return s.jsx(s.Fragment,{children:t.filter(g=>g.toolType==="rectangle"&&(i||g.toolIndex!==2)).map(g=>s.jsx(kc,{annotation:g,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:p,toolCursor:c,setToolTip:d,isUserRectHovered:m,onMouseEnterRect:y=>{h(y),u==null||u()},onMouseLeaveRect:()=>{h(void 0),f==null||f()}},g.markId))})});function $c({rectId:e,rect:t,isSelected:o,opacity:r,baseStrokeWidth:a,onMouseEnter:i,onMouseLeave:c,onMouseMove:d,onClick:u,onTap:f,toolCursor:m,markLabel:p,hasUnsavedChanges:h,setToolTip:g}){const y=l.useRef(null),v=l.useRef(t),x=l.useRef(null),[b,w]=l.useState(t);l.useEffect(()=>{const E=v.current,A=t;E.x!==A.x||E.y!==A.y||E.width!==A.width||E.height!==A.height?(y.current&&y.current.to({x:A.x,y:A.y,width:A.width,height:A.height,duration:.2,onFinish:()=>{w(A)}}),v.current=A):w(A)},[t]),l.useEffect(()=>{if(y.current){const E=x.current,A=y.current;if(E===null)A.opacity(r);else if(r!==E){const B=r>E?.2:.1;A.to({opacity:r,duration:B})}}x.current=r},[r]);const j=o?a*2:a,C=Gs(g,m,p,o);return s.jsx(Ts,{ref:y,x:b.x,y:b.y,width:b.width,height:b.height,stroke:t.markColour,strokeWidth:j,strokeScaleEnabled:!1,dash:h?_e.inProgress:void 0,fillEnabled:!1,listening:!0,hitStrokeWidth:a*4,onMouseEnter:E=>{i(),C.handleMouseEnter(E)},onMouseLeave:E=>{c(),C.handleMouseLeave(E)},onMouseMove:E=>{d(E),C.handleMouseMove(E)},onClick:E=>{E.cancelBubble=!0,u(E)},onTap:E=>{E.cancelBubble=!0,f(E)}},e)}const Sc=l.memo(function({onRectClick:t,selectedRectId:o,toolCursor:r=Ns,onMouseEnter:a,onMouseLeave:i,isHoveringOverCaesarRect:c=!1,setToolTip:d}){const u=U(g=>g.userRects),f=U(g=>g.perAnnotationMasks),[m,p]=l.useState();if(Object.keys(u).length===0)return null;const h=m!==void 0;return s.jsx(s.Fragment,{children:Object.entries(u).map(([g,y])=>{const v=o===g,x=m===g,b=2;let w=1;(h&&!x||c||o!==void 0&&!v)&&(w=.5);const j=f[g],C=fo(j);return s.jsx($c,{rectId:g,rect:y,isSelected:v,isHovered:x,opacity:w,baseStrokeWidth:b,toolCursor:r,markLabel:y.markLabel,hasUnsavedChanges:C,setToolTip:d,onMouseEnter:()=>{p(g),a==null||a()},onMouseLeave:()=>{p(void 0),i==null||i()},onMouseMove:E=>{var D;const A=(D=E.target.getStage())==null?void 0:D.container();A&&(A.style.cursor=co(v))},onClick:()=>{t==null||t(y,g)},onTap:()=>{t==null||t(y,g)}},g)})})});async function Ys(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){I.masks("[computeMaskBounds] Failed to get canvas context"),t(null);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),c=jc(i);c?I.masks(`[computeMaskBounds] Extracted bounds: x=${c.x}, y=${c.y}, width=${c.width}, height=${c.height} from ${o.width}x${o.height}`):I.masks("[computeMaskBounds] No non-transparent pixels found in mask"),t(c)}catch(r){I.masks(`[computeMaskBounds] Error extracting bounds: ${r}`),t(null)}},o.onerror=()=>{I.masks("[computeMaskBounds] Failed to load image from mask URL"),t(null)},o.src=e}):(I.masks("[computeMaskBounds] No mask URL provided"),null)}function jc(e){const{data:t,width:o,height:r}=e;let a=o,i=-1,c=r,d=-1,u=!1;for(let f=0;f<t.length;f+=4)if(t[f+3]>0){const p=f/4,h=p%o,g=Math.floor(p/o);a=Math.min(a,h),i=Math.max(i,h),c=Math.min(c,g),d=Math.max(d,g),u=!0}return u?{x:a,y:c,width:i-a+1,height:d-c+1}:null}async function Cc(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){t(!1);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),{data:c}=i;for(let d=3;d<c.length;d+=4)if(c[d]>0){t(!0);return}t(!1)}catch(r){I.masks(`[hasMaskPixels] Error checking mask pixels: ${r}`),t(!1)}},o.onerror=()=>{t(!1)},o.src=e}):!1}async function bo(e){const t=U.getState(),o=t.perAnnotationMasks[e],r=t.subjectId;if(!e||e==="-1"||!o||o.history.length===0)return I.canvas("[commitRectMask] Nothing to commit for "+e),!1;if(o.historyIndex>=0){const a=$i(o.history,o.historyIndex);if(!a)return I.canvas("[commitRectMask] Failed to create composite"),!1;const i=document.createElement("canvas");i.width=a.width,i.height=a.height,i.getContext("2d").putImageData(a,0,0);const c=await Ys(i.toDataURL()),d=U.getState();if(d.subjectId!==r||d.perAnnotationMasks[e]!==o)return console.warn("Cannot commit a mask that changed while it was being saved:",e),!1;c&&e.startsWith("-")&&t.updateUserRect(e,c)}return t.markPerAnnotationMaskSaved(e),t.clearAnnotations(e,"sam2_mask"),!0}function ks(){const{perAnnotationMasks:e}=U.getState();return Object.keys(e).filter(t=>{var o;return t!=="-1"&&((o=e[t])==null?void 0:o.status)==="in_progress"})}const Ks=l.memo(({annotation:e,index:t,contentScale:o,debugImageUrl:r,showPoints:a})=>{if(e.type==="point"&&!r&&a){const i=12/o,c=e.label===0?"#e94560":"lime",d=2/o;return s.jsxs(oo.Fragment,{children:[s.jsx(zt,{points:[e.x-i,e.y,e.x+i,e.y],stroke:c,strokeWidth:d,listening:!1}),s.jsx(zt,{points:[e.x,e.y-i,e.x,e.y+i],stroke:c,strokeWidth:d,listening:!1})]},e.id??t)}return e.type==="polyline"&&e.points.length>1?s.jsx(zt,{points:e.points.flatMap(i=>[i.x,i.y]),stroke:"lime",strokeWidth:3,lineCap:"round",lineJoin:"round",listening:!1},e.id??t):e.type==="brush"?s.jsx(oo.Fragment,{children:e.strokes.map((i,c)=>s.jsx(zt,{points:i.points.flatMap(d=>[d.x,d.y]),stroke:"lime",strokeWidth:i.radius*2/o,lineCap:"round",lineJoin:"round",listening:!1},c))},e.id??t):null});Ks.displayName="AnnotationRenderer";const qs=`min(calc(55% - ${n.spacing.lg} - ${n.spacing.lg}), max(0px, calc(100% - var(--mask-controls-height, 0px) - ${n.spacing.lg} - ${n.spacing.lg})))`,Kt=jn`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Zs=jn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Ic=jn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ec=jn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Ac=k.div`
  background: ${n.colors.secondary};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 700px;
  min-height: 70vh;
  position: relative;
  overflow: hidden;
`,Rc=k.div`
  width: 100%;
  height: auto;
  min-height: max(400px, calc(70vh - 60px));
  max-height: max(400px, calc(70vh - 60px));
  position: relative;
  overflow: hidden;
  background: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  display: block;
`,Mc=k.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(${n.spacing.xs});
  margin-bottom: ${n.spacing.md};

  & > * {
    flex-shrink: 0;
  }

  & button {
    flex-shrink: 0;
    white-space: nowrap;
  }
`,_c=k.div`
  display: flex;
  align-items: center;
  gap: calc(${n.spacing.xs});
`,Fe=k.button`
  padding: 6px 12px;
  border: 1px solid ${e=>e.$active?n.colors.primary:n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${e=>e.$active?n.colors.primary:n.colors.secondary};
  color: ${e=>e.$active?n.colors.secondary:n.colors.text.inverse};
  cursor: pointer;
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  transition: all ${n.transitions.base};

  &:hover:not(:disabled) {
    background: ${n.colors.primary};
    color: ${n.colors.secondary};
    border-color: ${n.colors.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Tc=k(Fe)`
  padding: 8px 16px;
  background: ${n.colors.primary};
  color: ${n.colors.secondary};
  border: none;
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.border};
    opacity: 0.8;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`,Dc=k(Fe)`
  padding: 8px 16px;
  background: ${n.colors.primary};
  color: ${n.colors.secondary};
  border: none;
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.border};
    opacity: 0.8;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`,Pc=k(Fe)`
  padding: 8px 16px;
  background: ${n.colors.primary};
  color: ${n.colors.secondary};
  border: none;
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.border};
    opacity: 0.8;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`,Uc=k.span`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  min-width: 58px;
  text-align: center;
`,Lc=k.div`
  width: 100%;
  height: calc(70vh - 60px);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.base};
`,Bc=k.div`
  max-width: 520px;
  padding: ${n.spacing.xl};
  text-align: center;
  color: ${n.colors.text.primary};
  line-height: ${n.typography.lineHeight.normal};

  h2 {
    margin: 0 0 ${n.spacing.md};
    font-size: ${n.typography.size["2xl"]};
  }

  p {
    margin: 0 0 ${n.spacing.lg};
  }
`,zc=k.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
`,Oc=k.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${Ec} 220ms ease-out forwards;
`,Hc=k.div`
  display: inline-flex;
  align-items: center;
  gap: ${n.spacing.sm};
  position: relative;
  z-index: 1;
  padding: 8px 12px;
  border-radius: ${n.borders.radius.base};
  background: rgba(255, 255, 255, 0.82);
`,Vs=k.span`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${n.colors.border};
  border-top-color: ${n.colors.primary};
  animation: ${Ic} 0.9s linear infinite;
`,Fc=k.div`
  background: ${n.colors.error};
  color: ${n.colors.text.inverse};
  padding: 6px 12px;
  border-radius: ${n.borders.radius.base};
  margin-bottom: ${n.spacing.md};
  font-size: ${n.typography.size.sm};
`;k.img`
  max-width: 100%;
  max-height: 600px;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: ${n.borders.radius.lg};
  border: 3px solid ${n.colors.error};
  display: block;
`;const Zn=k.div`
  background: ${n.colors.error};
  color: ${n.colors.text.inverse};
  padding: 12px 16px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
  flex-wrap: wrap;
  position: absolute;
  bottom: ${n.spacing.lg};
  right: ${n.spacing.lg};
  max-width: 600px;
  z-index: 20;
  animation: ${e=>e.$isLeaving?Zs:Kt} 0.1s ease-in-out;
`;k.div`
  position: relative;
  width: 100%;
`;const Wc=k.div`
  position: absolute;
  top: ${n.spacing.lg};
  left: ${n.spacing.lg};
  right: ${n.spacing.lg};
  height: calc(100% - ${n.spacing.lg} - ${n.spacing.lg});
  display: flex;
  align-items: flex-start;
  gap: ${n.spacing.lg};
  pointer-events: none;
  z-index: 20;
`,Xs=k.div`
  position: absolute;
  top: ${({$notice:e})=>e?"64px":n.spacing.lg};
  left: ${n.spacing.lg};
  z-index: 25;
  max-width: min(${({$notice:e})=>e?"360px":"440px"}, calc(100% - 32px));
  padding: ${n.spacing.lg};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.secondary};
  color: ${n.colors.text.inverse};
  font-size: ${n.typography.size.sm};
  line-height: ${n.typography.lineHeight.normal};

  strong {
    display: block;
    margin-bottom: ${n.spacing.sm};
  }

  label {
    display: block;
    margin-bottom: ${n.spacing.md};
  }

  p {
    margin: 0 0 ${n.spacing.md};
  }

  div {
    display: flex;
    flex-wrap: wrap;
    gap: ${n.spacing.sm};
  }
`,Nc=k.div`
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  pointer-events: none;
`,Gc=k.div`
  display: flex;
  flex-direction: ${({$vertical:e})=>e?"column":"row"};
  align-items: ${({$vertical:e})=>e?"stretch":"flex-start"};
  max-width: 100%;
  max-height: 100%;
  overflow: auto;
  padding: 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: ${n.borders.radius.base};
  background: rgba(0, 0, 0, 0.9);
  column-gap: ${n.spacing.sm};
  row-gap: calc(${n.spacing.sm} / 2);
  pointer-events: auto;

  & button {
    flex-shrink: 0;
    white-space: nowrap;
  }
`,Yc=k.div`
  display: grid;
  grid-auto-rows: 1fr;
  row-gap: 12px;
  min-width: 0;
  max-width: ${({$hasEditingControls:e})=>e?"min(400px, 50%)":"400px"};
`,Js=k.div`
  background: ${n.colors.secondary};
  color: ${e=>e.$isEditingMinusOne?n.colors.error:n.colors.text.inverse};
  border: 1px solid ${e=>e.$isEditingMinusOne?n.colors.error:n.colors.border};
  padding: 12px 16px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
  min-width: 0;
  overflow-wrap: anywhere;
  pointer-events: auto;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  animation: ${Kt} 0.1s ease-in-out;
`,Kc=k(Js)`
  pointer-events: none;
  animation: ${Kt} 0.2s ease-out, ${Zs} 0.2s ease-in 2.8s forwards;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,qc=k.div`
  position: absolute;
  top: 0;
  bottom: ${n.spacing.lg};
  left: ${n.spacing.lg};
  right: ${n.spacing.lg};
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${n.spacing.lg};
  pointer-events: none;
  z-index: 9;
`,Zc=k.div`
  background: ${e=>e.$expanded?"rgba(0, 0, 0, 0.9)":"rgba(0, 0, 0, 0.66)"};
  color: ${n.colors.text.inverse};
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 10px 12px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.sm};
  line-height: 1.4;
  box-sizing: border-box;
  flex: 0 1 auto;
  min-width: 0;
  width: max-content;
  max-width: 60%;
  pointer-events: auto;
  white-space: pre-line;
  overflow-wrap: anywhere;
  max-height: ${({$hasEditingControls:e})=>e?qs:"75%"};
  overflow-y: auto;
  overflow-x: hidden;
  animation: ${Kt} 0.1s ease-in-out;

  p {
    margin: ${n.spacing.sm} 0;
  }

  ul {
    margin: ${n.spacing.xs} 0 ${n.spacing.sm} 1.1rem;
    padding: 0;
  }

  li {
    margin: 0 0 ${n.spacing.xs} 0;
  }
`,Vc=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
`,Xc=k.div`
  animation: ${Kt} 0.12s ease-in-out;
`,Jc=k.button`
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.12);
  color: ${n.colors.text.inverse};
  border-radius: ${n.borders.radius.base};
  min-width: 48px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: ${n.typography.size.xs};
  line-height: 1;
  cursor: pointer;
  padding: 0 ${n.spacing.xs};

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`,Ot=k.button`
  padding: 8px 16px;
  background: ${n.colors.primary};
  color: ${n.colors.secondary};
  border: none;
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:hover:not(:disabled) {
    background: ${n.colors.border};
    opacity: 0.8;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:active {
    transform: translateY(0);
  }
`,Qc=k(Ot)`
  background: transparent;
  color: ${n.colors.text.inverse};
  border: 1px solid ${n.colors.text.inverse};
`,et=k.button`
  padding: 6px 14px;
  background: transparent;
  color: ${n.colors.text.inverse};
  border: 1px solid ${n.colors.text.inverse};
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};
  flex-shrink: 0;
  white-space: nowrap;

  &:hover {
    background: ${n.colors.text.inverse};
    color: ${n.colors.error};
  }

  &:active {
    opacity: 0.8;
  }
`;k.button`
  padding: 8px 16px;
  background: ${n.colors.primary};
  color: ${n.colors.secondary};
  border: none;
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.border};
    opacity: 0.8;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;const Lt={display:"inline-flex",alignItems:"center",gap:4},hn=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[s.jsx("circle",{cx:"6.5",cy:"6.5",r:"4.5"}),s.jsx("line",{x1:"10",y1:"10",x2:"14.5",y2:"14.5"})]}),el=()=>s.jsx("svg",{style:{margin:"-3px 0"},width:"18",height:"18",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"M5.5 8V3a1 1 0 0 1 2 0v4M7.5 7V2a1 1 0 0 1 2 0v5M9.5 7V3a1 1 0 0 1 2 0v5M11.5 6.5a1 1 0 0 1 2 0V10c0 3-2 5-5 5-2 0-3.2-.9-4.2-2.3L2 10.5a1 1 0 0 1 1.6-1.2L5.5 11V8"})}),tl=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("path",{d:"M8 1.5a6.5 6.5 0 0 1 0 13z",fill:"currentColor"}),s.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})]}),Qs=l.memo(({zoom:e,isPanMode:t,isInverted:o,isDebugMode:r,onZoomIn:a,onZoomOut:i,onZoomFit:c,onZoom100:d,canZoomToSelectedBox:u,onZoomToSelectedBox:f,onTogglePan:m,onToggleInvert:p})=>r?null:s.jsxs(Mc,{children:[s.jsxs(_c,{children:[s.jsx(Fe,{type:"button",onClick:i,title:"Zoom out one step","aria-label":"Zoom out one step",children:"-"}),s.jsxs(Uc,{children:[s.jsx("span",{style:{position:"relative",top:2,display:"inline-flex"},children:s.jsx(hn,{})})," ",Math.round(e*100),"%"]}),s.jsx(Fe,{type:"button",onClick:a,title:"Zoom in one step","aria-label":"Zoom in one step",children:"+"})]}),s.jsxs(Fe,{type:"button",onClick:c,title:"Fit the entire image in the viewer","aria-label":"Fit the entire image in the viewer",style:Lt,children:[s.jsx(hn,{}),"Fit"]}),s.jsxs(Fe,{type:"button",onClick:d,title:"Show image at native pixel size (1 image pixel per screen pixel)","aria-label":"Show image at native pixel size",style:Lt,children:[s.jsx(hn,{}),"100%"]}),s.jsxs(Fe,{type:"button",onClick:f,disabled:!u,title:"Zoom to the selected box","aria-label":"Zoom to the selected box",style:Lt,children:[s.jsx(hn,{}),"Selected box"]}),s.jsxs(Fe,{type:"button",$active:t,onClick:m,title:t?"Exit pan mode and return to the annotation tool":"Enter pan mode, then drag the image to reposition it","aria-label":t?"Exit pan mode":"Enter pan mode",style:Lt,children:[s.jsx(el,{}),"Pan"]}),s.jsxs(Fe,{type:"button",$active:o,onClick:p,title:"Invert canvas colours","aria-label":"Invert canvas colours","aria-pressed":o,style:Lt,children:[s.jsx(tl,{}),"Invert"]})]}));Qs.displayName="CanvasToolbar";function nl({isLoggedIn:e,isLoading:t,previousImageUrl:o,actions:r}){return s.jsx(Lc,{children:t?s.jsxs(s.Fragment,{children:[o&&s.jsx(Oc,{src:o,alt:"","aria-hidden":"true"}),s.jsxs(Hc,{role:"status",children:[s.jsx(Vs,{"aria-hidden":"true"}),s.jsx("span",{children:"Image loading..."})]})]}):s.jsxs(Bc,{children:[s.jsx("h2",{children:"Welcome to the Artifact InSPECTor mask editing workflow"}),e?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Take a look at the short tutorial. Then load your first image to get started."}),s.jsx(zc,{children:r})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Please log in to Zooniverse to get started."}),s.jsx(Ls,{})]})]})})}function ol({tool:e}){return s.jsxs(s.Fragment,{children:[s.jsxs("p",{children:["This is a quick reference. For more detail, click ",s.jsx("em",{children:"Tutorial"})," or open the ",s.jsx(kt,{href:io,target:"_blank",rel:"noopener noreferrer",children:"tutorial"})," in a new tab."]}),s.jsx("p",{children:s.jsx("strong",{children:"Choosing a box to work on"})}),s.jsx("p",{children:"If you are in guided editing mode then you can rely on the interface to take you to boxes where your work is needed. On a completed image, it offers boxes to review, starting with those with the fewest classifications. Boxes marked as good are not included."}),s.jsx("p",{children:" You can also choose a box yourself. Click or tap its border to select it and zoom in. Click or tap it again to deselect it."}),s.jsxs("p",{children:["In guided editing mode, ",s.jsx("em",{children:"Next box"})," marks your edits ready to submit and takes you to another box. If you have not edited the mask in a suggested box, it is marked as seen and we will assume you are happy with the original when you submit your work. Seen boxes may be offered again when there are no new boxes to suggest."]}),s.jsxs("p",{children:[s.jsx("em",{children:"Previous box"})," returns to a box visited through guidance without marking your current edits ready. ",s.jsx("em",{children:"Next box"})," then moves forward through those boxes before suggesting another."]}),s.jsxs("p",{children:["Selecting a box yourself switches to manual selection. To return to guidance, click ",s.jsx("em",{children:"Guided editing"})," below ",s.jsx("em",{children:"Tutorial"}),", or click ",s.jsx("em",{children:"Next box"})," when a box is selected. You can hide the opening choice for this visit. Messages about completed images will still appear."]}),e==="point"?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:s.jsx("strong",{children:"Use the point tool"})}),s.jsx("p",{children:"Select a box, then add points to guide the mask prediction."}),s.jsxs("ul",{children:[s.jsx("li",{children:"Left-click to add a green point where the mask should include an area."}),s.jsx("li",{children:"Right-click to add a red point where the mask should exclude an area."})]}),s.jsxs("p",{children:["When SAM is enabled, each point updates the mask prediction. To mark a missed object, deselect any box, add points, then click ",s.jsx("em",{children:"Identify new object"}),"."]})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:s.jsx("strong",{children:"Edit a mask"})}),s.jsxs("p",{children:["You do not need to mask horizontal stripes or small clusters of bright pixels. We already know where these image artefacts are. See step 3 of the ",s.jsx(kt,{href:io,target:"_blank",rel:"noopener noreferrer",children:"tutorial"})," for details."]}),s.jsxs("ol",{children:[s.jsxs("li",{children:["Select a box. Choose ",s.jsx("em",{children:"Paint"})," to add to its mask or ",s.jsx("em",{children:"Erase"})," to remove from it."]}),s.jsx("li",{children:"Drag over the image with a mouse, finger or stylus. Start your stroke away from the box border."}),s.jsxs("li",{children:["Use ",s.jsx("em",{children:"Modifier size"})," to change the brush size. The grey wedge shows the available sizes."]}),s.jsxs("li",{children:["Use ",s.jsx("em",{children:"Selected mask opacity"})," or ",s.jsx("em",{children:"Other masks opacity"})," to make masks easier to see through. You can still edit a transparent mask."]}),s.jsxs("li",{children:["When you finish, click ",s.jsx("em",{children:"Ready to submit"})," at the top right of the image viewer. A dashed box border shows edits that are not yet ready. Open the box colour key for other box states."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Show good masks"})}),s.jsxs("p",{children:["Some masks were marked as good by Classic Artifact InSPECtor volunteers and are hidden by default. To inspect or edit them, click ",s.jsx("em",{children:"Show good masks"})," under ",s.jsx("em",{children:"Good mask visibility"}),"."]}),s.jsx("p",{children:s.jsx("strong",{children:"Mark a missed object"})}),s.jsxs("ol",{children:[s.jsxs("li",{children:["Check the good masks first to make sure the object is not already masked. Use ",s.jsx("em",{children:"Show good masks"})," if needed."]}),s.jsxs("li",{children:["Deselect any box, choose ",s.jsx("em",{children:"Paint"})," and paint the object's mask."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Identify new object"})," at the top right of the viewer. This creates a box and marks it ready to submit."]}),s.jsxs("li",{children:["To make further changes, select the box if needed and edit its mask. Click ",s.jsx("em",{children:"Ready to submit"})," again when finished. To remove a box you created, select it and click ",s.jsx("em",{children:"Discard"}),"."]})]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Undo and redo"})}),s.jsxs("p",{children:["Each box has its own editing history. Select a box and use ",s.jsx("em",{children:"Undo"})," or ",s.jsx("em",{children:"Redo"})," at the top right of the viewer. At the first history entry, ",s.jsx("em",{children:"Undo"})," becomes ",s.jsx("em",{children:"Clear"}),". Use ",s.jsx("em",{children:"Redo"})," to restore it."]}),s.jsx("p",{children:"With the pointer over the image, you can also use Ctrl+Z / ⌘Z to undo and Ctrl+Y / ⌘⇧Z to redo."}),s.jsx("p",{children:s.jsx("strong",{children:"Zoom and pan"})}),s.jsxs("ul",{children:[s.jsxs("li",{children:["Use ",s.jsx("em",{children:"+"})," and ",s.jsx("em",{children:"-"})," to zoom, or scroll the mouse wheel over the image."]}),s.jsxs("li",{children:["Use ",s.jsx("em",{children:"Fit"})," to see the whole image, ",s.jsx("em",{children:"100%"})," for image-pixel size, or ",s.jsx("em",{children:"Selected box"})," to return to the selected box."]}),s.jsxs("li",{children:["To move the image, click ",s.jsx("em",{children:"Pan"})," and drag. Click ",s.jsx("em",{children:"Pan"})," again to return to editing."]}),s.jsxs("li",{children:["Use ",s.jsx("em",{children:"Invert"})," to reverse the display colours. Click it again to restore them."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Save and submit"})}),s.jsxs("p",{children:[s.jsx("em",{children:"Ready to submit"})," prepares a box but does not send your work. When you finish, click ",s.jsx("em",{children:"Submit Classification"})," in the sidebar. If box edits are not ready, you will be asked whether to mark them ready first. For a missed object, use ",s.jsx("em",{children:"Identify new object"})," before submitting. After submitting, you can keep working or click ",s.jsx("em",{children:"Load next image"}),"."]}),s.jsxs("p",{children:["Optional ",s.jsx("em",{children:"Auto-save"})," at the top of the page saves completed strokes and other edits in this browser after a short pause, even before you mark them ready. It does not submit your work. Browser storage can be cleared or fill up, so submit work you want to keep."]})]})}function vn(e){const t=e.filter(o=>o.toolType==="rectangle");return t.length>0&&t.every(o=>o.toolIndex===2||typeof o.previousAnnotationCount=="number"&&Number.isFinite(o.previousAnnotationCount)&&o.previousAnnotationCount>=xo)}function sl(e,t,o,r,a,i){const c=new Set(o),d=new Set(r),u=new Set(a),f=vn(e),m=e.filter(y=>{var x,b;if(y.toolType!=="rectangle")return!1;const v=y.previousAnnotationCount??0;return y.markId!==i&&y.toolIndex!==2&&Number.isFinite(v)&&v>=0&&(f||v<xo)&&!c.has(y.markId)&&!d.has(y.markId)&&(!((x=t[y.markId])!=null&&x.status)||((b=t[y.markId])==null?void 0:b.status)==="untouched")}),p=m.filter(y=>!u.has(y.markId)),g=(p.length?p:m).reduce((y,v)=>!y||(v.previousAnnotationCount??0)<(y.previousAnnotationCount??0)?v:y,null);return g?{box:g,revisitingSeen:p.length===0}:null}function Vn(e,t,o){for(let r=e.index+t;r>=0&&r<e.ids.length;r+=t){const a=o.find(i=>i.toolType==="rectangle"&&i.markId===e.ids[r]);if(a)return{box:a,index:r}}return null}function vs(e){var a;const t=U.getState(),o=Z.getState(),r=(a=t.perAnnotationMasks[e])==null?void 0:a.status;(!r||r==="untouched")&&!t.annotations.some(i=>String(i.annotationId??"-1")===e)&&o.annotations.some(i=>i.toolType==="rectangle"&&i.markId===e)&&!o.previouslyInspectedBoxIds.includes(e)&&o.markBoxSeen(e)}function rl(e,t,o,r=!0){const[a,i]=l.useState(null),[c,d]=l.useState(!1),[u,f]=l.useState(null),[m,p]=l.useState(null),[h,g]=l.useState(null),[y,v]=l.useState(!1),[x,b]=l.useState({subjectId:e,ids:[],index:-1}),w=l.useRef(!1),j=l.useRef(null),C=U(M=>M.activeAnnotationId),E=Z(M=>M.annotations),A=Z(M=>M.guidanceError),D=!A&&vn(E),B=!!e&&a===e&&(!c||D||!!A);l.useEffect(()=>{j.current=null,i(e),g(null),p(null),b({subjectId:e,ids:[],index:-1})},[e]),l.useEffect(()=>{if(!m)return;const M=setTimeout(()=>p(null),3e3);return()=>clearTimeout(M)},[m]);const N=l.useCallback(()=>i(null),[]),P=l.useCallback(()=>g(null),[]),S=l.useCallback(M=>{t(M.markId,An(M.x_center,M.y_center,M.width,M.height))},[t]),R=l.useCallback(M=>{const V=U.getState(),J=Z.getState();if(!e||V.subjectId!==e)return;if(J.guidanceError){g(J.guidanceError);return}const F=sl(J.annotations,V.perAnnotationMasks,J.previouslyInspectedBoxIds,V.annotations.map(X=>String(X.annotationId??"-1")),J.seenBoxIds,M);if(!F){g(vn(J.annotations)?"No more boxes are available for guided editing. You can choose a box yourself, use Show good masks to see good boxes, or load a new image.":"No new boxes need attention. You can review boxes yourself, submit your classification, or load a new image.");return}g(F.revisitingSeen?vn(J.annotations)?"You have seen all available boxes. You can review them again, submit your classification, or load a new image.":"No new boxes need attention. You can review seen boxes, submit your classification, or load a new image.":null);const{box:W}=F;b(X=>{const q=X.subjectId===e?X:{subjectId:e,ids:[],index:-1};if(q.ids[q.index]===W.markId)return q;const K=[...q.ids.slice(0,q.index+1),W.markId];return{subjectId:e,ids:K,index:K.length-1}}),S(W)},[S,e]),G=l.useCallback((M=!1)=>{M&&d(!0),f("guided"),p(null),N(),R(null)},[N,R]),O=l.useCallback((M=!1)=>{M&&d(!0),f("manual"),p(null),N()},[N]),ne=l.useCallback(()=>{u==="guided"&&p("Switching to manual box selection."),f("manual"),N(),P()},[N,P,u]);l.useEffect(()=>{!r||!e||j.current===e||U.getState().subjectId!==e||(j.current=e,c&&!D&&!A&&u==="guided"&&R(null))},[r,e,c,D,A,u,R]);const _=x.subjectId===e&&x.ids[x.index]===C&&!!Vn(x,-1,E),z=l.useCallback(()=>{const M=U.getState();if(w.current||!e||M.subjectId!==e||x.subjectId!==e||x.ids[x.index]!==M.activeAnnotationId)return;const V=Vn(x,-1,Z.getState().annotations);!V||!M.activeAnnotationId||(f("guided"),p(null),vs(M.activeAnnotationId),g(null),b({...x,index:V.index}),S(V.box))},[x,S,e]),H=l.useCallback(async()=>{if(w.current)return;const M=U.getState(),V=Z.getState(),J=M.activeAnnotationId;if(!(!e||M.subjectId!==e||!J||J==="-1")){if(V.guidanceError){g(V.guidanceError);return}f("guided"),p(null),w.current=!0,v(!0);try{const F=M.perAnnotationMasks[J],W=M.annotations.filter(K=>K.type==="point"&&String(K.annotationId??"-1")===J),X=F!=null&&F.samPointHistory?mo(F.samPointHistory,F.historyIndex):[];if(W.length!==X.length||W.some((K,de)=>{var oe,ge,$e;return K.type==="point"&&(K.x!==((oe=X[de])==null?void 0:oe.x)||K.y!==((ge=X[de])==null?void 0:ge.y)||K.label!==(($e=X[de])==null?void 0:$e.label))})){g("The mask for your points is not ready. Wait for the prediction or undo the points before moving on.");return}if((F==null?void 0:F.status)==="in_progress"){const K=await bo(J),de=U.getState();if(de.subjectId!==e||de.activeAnnotationId!==J)return;if(!K){g("This box could not be marked ready to submit. Your edits are still in progress.");return}o()}else if((!(F!=null&&F.status)||F.status==="untouched")&&M.annotations.some(K=>String(K.annotationId??"-1")===J)){g("This box has unfinished work. Finish the mask before moving on.");return}else vs(J);const q=x.subjectId===e&&x.ids[x.index]===J?Vn(x,1,Z.getState().annotations):null;q?(g(null),b({...x,index:q.index}),S(q.box)):R(J)}catch(F){console.error("Could not move to the next box:",F),U.getState().subjectId===e&&g("Could not move to the next box. Please try again.")}finally{w.current=!1,v(!1)}}},[x,o,S,R,e]);return{showIntro:B,imageComplete:D,notice:h,modeNotice:m,advancing:y,canGoPrevious:_,dismissIntro:N,dismissNotice:P,chooseManual:O,selectManual:ne,start:G,previous:z,next:H}}function al({imageComplete:e,guidanceError:t,onStart:o,onDismiss:r,onHoverChange:a}){const[i,c]=l.useState(!1);return s.jsxs(Xs,{onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),children:[s.jsx("strong",{children:e?"This image is completed":"Explore this image"}),e&&s.jsx("p",{children:"We have collected all the classifications we need for this image, but you may still choose to provide your own classifications if you wish."}),!t&&s.jsxs(s.Fragment,{children:[s.jsxs("p",{children:[e?'If you choose "Guided editing" mode, we will take you through the boxes so you can review and edit their masks. It will prioritise boxes with the fewest classifications for your attention.':"We know that this is a large image and it can be difficult to know where to start. To help with this, we can guide you to the boxes where your work is needed."," ","Alternatively, you can pick a box to work on yourself by clicking on it."]}),s.jsx("p",{children:"Even if you choose to start with guided editing, you can zoom in or out and choose your own box at any time."}),s.jsx("p",{children:'To restart guided editing, click "Guided editing" in the sidebar or click "Next box" in the image viewer when you have a box selected.'})]}),t&&s.jsx("p",{role:"alert",children:t}),s.jsxs("label",{children:[s.jsx("input",{type:"checkbox",checked:i,onChange:d=>c(d.target.checked)})," ","Don't ask me again during this visit."]}),s.jsxs("div",{children:[!t&&s.jsxs(Ot,{type:"button",onClick:()=>o(i),style:{display:"inline-flex",alignItems:"center",gap:4},children:[s.jsx(Ws,{}),"Start guided editing"]}),s.jsx(et,{type:"button",onClick:()=>r(i),children:"Choose my own box"})]})]})}function il({activeAnnotationId:e,disableUndo:t,undoClearsMask:o,disableRedo:r,hasWholeImageMask:a,hasUnsavedUserRectMaskChanges:i,onUndo:c,onRedo:d,onIdentifyNewObject:u,onSaveUserRect:f,onDiscardUserRect:m,onPreviousBox:p,showPreviousBox:h,onNextBox:g,disableNextBox:y,onHeightChange:v,onMouseEnter:x,onMouseLeave:b}){const w=l.useRef(null),j=l.useRef(null),[C,E]=l.useState(!1),A=!!e&&e!=="-1"&&i,D=!!(e!=null&&e.startsWith("-"))&&e!=="-1";return l.useLayoutEffect(()=>{const B=w.current,N=j.current;if(!B||!N)return;const P=Array.from(N.querySelectorAll("button")),S=()=>{const G=N.style.flexDirection;N.style.flexDirection="row";const O=getComputedStyle(N),ne=parseFloat(O.columnGap)||0,T=P.reduce((_,z)=>_+z.getBoundingClientRect().width,0)+ne*Math.max(0,P.length-1)+parseFloat(O.paddingLeft)+parseFloat(O.paddingRight)+parseFloat(O.borderLeftWidth)+parseFloat(O.borderRightWidth);N.style.flexDirection=G,E(T>B.clientWidth),v(N.offsetHeight)};S();const R=new ResizeObserver(S);return R.observe(B),R.observe(N),P.forEach(G=>R.observe(G)),()=>R.disconnect()},[a,A,D,o,e,h,v]),s.jsx(Nc,{ref:w,children:s.jsxs(Gc,{ref:j,$vertical:C,role:"group","aria-label":"Mask editing controls",onMouseEnter:x,onMouseLeave:b,children:[a&&s.jsx(Pc,{type:"button",onClick:u,title:"Create a new bounding box from the mask",children:"Identify new object"}),A&&s.jsx(Ot,{type:"button",onClick:f,title:"Mark this mask as finished and ready to submit (user-created boxes are also resized to the mask)",children:"Ready to submit"}),D&&s.jsx(Qc,{type:"button",onClick:m,title:"Delete this box and its mask",children:"Discard"}),s.jsx(Tc,{type:"button",onClick:c,disabled:t,title:o?"Clear current mask (Ctrl+Z / ⌘Z)":"Undo last mask operation (Ctrl+Z / ⌘Z)",children:o?"Clear":"Undo"}),s.jsx(Dc,{type:"button",onClick:d,disabled:r,title:"Redo last undone mask operation (Ctrl+Y / ⌘Shift+Z)",children:"Redo"}),h&&s.jsx(Ot,{type:"button",onClick:p,disabled:y,title:"Return to the previous guided box. Edits stay in progress.",children:"Previous box"}),e&&e!=="-1"&&s.jsx(Ot,{type:"button",onClick:g,disabled:y,title:"Mark edits ready to submit and move to the next box",children:"Next box"})]})})}const $s={PRIMARY:"#32ff00",MODIFIER:"#00ffff"},Xn={BORDER_WIDTH:1,Z_INDEX:9999,BOX_SHADOW:"none"},cl=({tool:e,size:t,visible:o,x:r,y:a})=>{if(!o)return null;const i=e==="modifier_brush"?$s.MODIFIER:$s.PRIMARY,c=t*2;return s.jsx("div",{style:{position:"fixed",left:`${r-t}px`,top:`${a-t}px`,width:`${c}px`,height:`${c}px`,border:`${Xn.BORDER_WIDTH}px solid ${i}`,borderRadius:"50%",pointerEvents:"none",zIndex:Xn.Z_INDEX,boxShadow:Xn.BOX_SHADOW,transition:"none"}})},ll=k.aside`
  box-sizing: border-box;
  flex: 0 0 auto;
  margin-left: auto;
  width: max-content;
  max-width: min(320px, 50%);
  max-height: ${({$hasEditingControls:e})=>e?qs:"65%"};
  overflow: auto;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: ${n.borders.radius.base};
  background: ${({$expanded:e})=>e?"rgba(0, 0, 0, 0.9)":"rgba(0, 0, 0, 0.66)"};
  color: ${n.colors.text.inverse};
  font-size: ${n.typography.size.sm};
  line-height: 1.4;
  overflow-wrap: anywhere;
  pointer-events: auto;
`,dl=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
  font-weight: ${n.typography.fontWeight.medium};
`,ul=k.button`
  min-width: 48px;
  height: 24px;
  padding: 0 ${n.spacing.xs};
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: ${n.borders.radius.base};
  background: rgba(255, 255, 255, 0.12);
  color: ${n.colors.text.inverse};
  font: inherit;
  font-size: ${n.typography.size.xs};
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`,hl=k.ul`
  display: grid;
  gap: ${n.spacing.xs};
  margin: ${n.spacing.sm} 0 0;
  padding: 0;
  list-style: none;
`,gl=k.li`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,pl=k.svg`
  display: inline-block;
  flex: 0 0 24px;
  width: 24px;
  height: 14px;
`;function fl({annotations:e,userRects:t,workflowBoxTypes:o,isInverted:r,hasEditingControls:a=!1,expanded:i,onToggleExpanded:c,onMouseEnter:d,onMouseLeave:u}){const f=l.useMemo(()=>{const m=new Map,p=h=>{const g=`${h.color}\0${h.label}`;m.has(g)||m.set(g,h)};for(const{color:h,label:g}of o)p({color:h,label:g}),p({color:h,label:`${g} with unsaved edits`,dash:_e.inProgress});for(const h of si)p(h);for(const h of e){if(h.toolType!=="rectangle")continue;const g=typeof h.markColour=="string"?h.markColour:le.detected;if(g===le.detected||o.some(v=>v.color===g))continue;const y=typeof h.markLabel=="string"&&h.markLabel?`${h.markLabel}`:"Workflow box colour";p({color:g,label:y}),p({color:g,label:`${y} with unsaved edits`,dash:_e.inProgress})}for(const h of Object.values(t))!h.markColour||h.markColour===le.userCreated||(p({color:h.markColour,label:`User-created box: ${h.markLabel}`}),p({color:h.markColour,label:`User-created box: ${h.markLabel} with unsaved edits`,dash:_e.inProgress}));return Array.from(m.values())},[e,t,o]);return s.jsxs(ll,{$expanded:i,$hasEditingControls:a,"aria-label":"Bounding box colour key",onMouseEnter:d,onMouseLeave:u,children:[s.jsxs(dl,{children:[s.jsx("span",{children:"Box colour key"}),s.jsx(ul,{type:"button",onClick:c,"aria-expanded":i,"aria-label":i?"Collapse box colour key":"Expand box colour key",title:i?"Collapse box colour key":"Expand box colour key",children:i?"Hide":"Show"})]}),i&&s.jsx(hl,{children:f.map(({color:m,label:p,dash:h})=>s.jsxs(gl,{children:[s.jsx(pl,{viewBox:"0 0 24 14","aria-hidden":"true",style:{filter:r?"invert(1)":void 0},children:s.jsx("rect",{x:"1",y:"1",width:"22",height:"12",rx:"2",fill:"none",stroke:m,strokeWidth:"2",strokeDasharray:h==null?void 0:h.join(" ")})}),s.jsx("span",{children:p})]},`${m}\0${p}`))})]})}function ml(e,t,o){return!e||e==="-1"?{selectedCaesarAnnotation:null,selectedUserRectId:void 0}:Object.prototype.hasOwnProperty.call(o,e)?{selectedCaesarAnnotation:null,selectedUserRectId:e}:{selectedCaesarAnnotation:t.some(a=>a.toolType==="rectangle"&&a.markId===e)?e:null,selectedUserRectId:void 0}}function yl(e,t,o,r,a){if(!e||e==="-1")return null;if(e===o&&a[e]){const{x:c,y:d,width:u,height:f}=a[e];return{x:c,y:d,width:u,height:f}}if(e!==t)return null;const i=r.find(c=>c.toolType==="rectangle"&&c.markId===e);return!i||i.toolType!=="rectangle"?null:An(i.x_center,i.y_center,i.width,i.height)}const xl=k.div`
  background: ${n.colors.background};
  border: 2px solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.md};
  margin-top: ${n.spacing.md};
`,bl=k.h3`
  margin: 0 0 ${n.spacing.md} 0;
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.bold};
  color: ${n.colors.text.primary};
`,wl=k.div`
  display: flex;
  gap: ${n.spacing.md};
  margin-bottom: ${n.spacing.md};
  align-items: center;
  flex-wrap: wrap;
`,Ss=k.label`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  font-weight: ${n.typography.fontWeight.medium};
`,kl=k.select`
  padding: ${n.spacing.xs} ${n.spacing.sm};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.secondary};
  color: ${n.colors.text.light};
  font-size: ${n.typography.size.sm};
  cursor: pointer;

  &:hover {
    border-color: ${n.colors.primary};
  }

  &:focus {
    outline: none;
    border-color: ${n.colors.primary};
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.1);
  }
`,vl=k.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,$l=k.input`
  width: 150px;
`,Sl=k.span`
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  min-width: 40px;
`,jl=k.div`
  position: relative;
  display: block;
  margin-bottom: ${n.spacing.md};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.secondary};
  overflow: auto;
  width: 100%;
  max-height: 700px;
`,Cl=k.canvas`
  display: block;
  width: 100%;
  height: auto;
  image-rendering: crisp-edges;
`,Il=k.svg`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
`,El=k.div`
  background: ${n.colors.secondary};
  border-radius: ${n.borders.radius.base};
  padding: ${n.spacing.sm};
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  line-height: 1.6;
`,Bt=k.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${n.spacing.xs};

  &:last-child {
    margin-bottom: 0;
  }
`,gn=k.span`
  display: inline-block;
  background: ${e=>e.$color};
  color: white;
  padding: 2px 6px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.bold};
  margin: 0 ${n.spacing.xs};
`,Al=({debugImageUrl:e,debugMasks:t,maskSelectionInfo:o,debugCrop:r,debugPrompts:a})=>{var x;const i=l.useRef(null),c=l.useRef(null),d=l.useRef(null),[u,f]=l.useState(null),[m,p]=l.useState(.5),[h,g]=l.useState({width:0,height:0});if(l.useEffect(()=>{t&&t.length>0&&o&&f(o.selected_idx)},[t,o]),l.useEffect(()=>{if(!i.current||!e)return;const b=i.current,w=b.getContext("2d");if(!w)return;const j=new Image;j.onload=()=>{if(b.width=j.width,b.height=j.height,g({width:j.width,height:j.height}),w.drawImage(j,0,0),u!==null&&typeof u=="number"&&t){const E=t.find(A=>A.idx===u);if(E){const A=new Image;A.onload=()=>{w.globalAlpha=m,w.drawImage(A,0,0),w.globalAlpha=1},A.onerror=()=>{I.debug("[DebugMasksPanel] Failed to load mask image")},A.src=E.url}}},j.src=e},[e,u,m,t]),!e||!t||!o||!a)return null;const y=a.filter(b=>b.label===1).length,v=a.filter(b=>b.label===0).length;return s.jsxs(xl,{children:[s.jsx(bl,{children:"Debug: SAM Mask Analysis"}),s.jsxs(wl,{children:[s.jsxs("div",{children:[s.jsx(Ss,{htmlFor:"mask-selector",children:"Overlay mask:"})," ",s.jsxs(kl,{id:"mask-selector",value:u!==null?u:"",onChange:b=>f(b.target.value===""?null:parseInt(b.target.value)),children:[s.jsx("option",{value:"",children:"None (image only)"}),t.map(b=>s.jsxs("option",{value:b.idx,children:["Mask ",b.idx," (IoU: ",b.iou.toFixed(3),")",b.is_selected?" [SAM Selected]":""]},b.idx))]})]}),u!==null&&s.jsxs(vl,{children:[s.jsx(Ss,{htmlFor:"opacity-slider",children:"Opacity:"}),s.jsx($l,{id:"opacity-slider",type:"range",min:"0",max:"1",step:"0.1",value:m,onChange:b=>p(parseFloat(b.target.value))}),s.jsxs(Sl,{children:[Math.round(m*100),"%"]})]})]}),s.jsxs(jl,{ref:d,children:[s.jsx(Cl,{ref:i}),s.jsx(Il,{ref:c,viewBox:`0 0 ${h.width} ${h.height}`,style:{width:"100%",height:"auto",display:"block"},children:a&&r&&a.map((b,w)=>{const j=b.x-r.crop_x0,C=b.y-r.crop_y0,A=b.label===1?"#22c55e":"#ef4444",D=Math.max(3,Math.min(h.width,h.height)/40),B=D+5;return j<0||C<0||j>h.width||C>h.height?null:s.jsxs("g",{children:[s.jsx("circle",{cx:j,cy:C,r:D,fill:A,fillOpacity:.75}),s.jsx("circle",{cx:j,cy:C,r:D,fill:"none",stroke:"white",strokeWidth:"0.5"}),s.jsx("circle",{cx:j,cy:C,r:D-1,fill:"none",stroke:A,strokeWidth:"1"}),s.jsx("line",{x1:j-B,y1:C,x2:j+B,y2:C,stroke:"white",strokeWidth:"0.5"}),s.jsx("line",{x1:j,y1:C-B,x2:j,y2:C+B,stroke:"white",strokeWidth:"0.5"})]},w)})})]}),s.jsxs(El,{children:[s.jsx(Bt,{children:s.jsxs("span",{children:["Prompts:",s.jsxs(gn,{$color:"#22c55e",children:[y," positive"]}),s.jsxs(gn,{$color:"#ef4444",children:[v," negative"]})]})}),s.jsx(Bt,{children:s.jsxs("span",{children:["Crop region: ",r==null?void 0:r.crop_w,"×",r==null?void 0:r.crop_h,"px"]})}),u!==null&&s.jsxs(Bt,{children:[s.jsxs("span",{children:["Selected mask:",u===o.selected_idx&&s.jsxs(gn,{$color:"#4285f4",children:["Alternative ",u," (SAM Selected)"]}),u!==o.selected_idx&&s.jsxs(gn,{$color:"#42f4c2",children:["Alternative ",u]})]}),s.jsxs("span",{children:["IoU: ",(x=t.find(b=>b.idx===u))==null?void 0:x.iou.toFixed(3)]})]}),o.has_background_prompts&&s.jsx(Bt,{children:s.jsx("span",{style:{color:"#ef9800",fontStyle:"italic"},children:"⚠ Background prompts detected. Check if mask respects them."})}),s.jsx(Bt,{children:s.jsxs("span",{children:["All IoU scores: ",o.all_iou_scores.map(b=>b.toFixed(3)).join(", ")]})})]})]})};function Rl(e,t,o){const[r,a]=l.useState(null),[i,c]=l.useState(null),[d,u]=l.useState(null),[f,m]=l.useState({width:1200,height:800}),[p,h]=l.useState({zoom:1,pan:{x:0,y:0}}),g=l.useRef(null),y=l.useRef(null),v=l.useRef(!1),x=l.useRef(null),{zoom:b,pan:w}=p,j=l.useCallback((P,S)=>{m(R=>R.width===P&&R.height===S?R:{width:P,height:S})},[]),C=l.useCallback(P=>{if(x.current=P,!P)return;const{width:S,height:R}=P.getBoundingClientRect();S>0&&R>0&&j(S,R)},[j]);l.useLayoutEffect(()=>{if(!x.current)return;const{clientWidth:P,clientHeight:S}=x.current;P>0&&S>0&&j(P,S)},[j]),l.useEffect(()=>{if(!x.current)return;const P=new ResizeObserver(([S])=>{const{width:R,height:G}=S.contentRect;R>0&&G>0&&!v.current&&j(R,G)});return P.observe(x.current),()=>P.disconnect()},[j]),l.useEffect(()=>{r&&(f.width===0||f.height===0||h({zoom:1,pan:{x:0,y:0}}))},[r,f.width,f.height]);const E=l.useMemo(()=>!r||f.width===0||f.height===0?1:Math.min(f.width/r.naturalWidth,f.height/r.naturalHeight),[r,f.width,f.height]),A=l.useMemo(()=>E*b,[E,b]),{groupX:D,groupY:B}=l.useMemo(()=>{if(!r||f.width===0||f.height===0)return{groupX:0,groupY:0};const P=A,S=(f.width-r.naturalWidth*P)/2,R=(f.height-r.naturalHeight*P)/2;return{groupX:S+w.x,groupY:R+w.y}},[r,A,w,f.width,f.height]),N=l.useCallback((P,S)=>{const G=b,O=w,ne=performance.now();v.current=!0;function T(_){const z=Math.min((_-ne)/250,1),H=z<.5?2*z*z:-1+(4-2*z)*z;h({zoom:G+(P-G)*H,pan:{x:O.x+(S.x-O.x)*H,y:O.y+(S.y-O.y)*H}}),z<1?requestAnimationFrame(T):v.current=!1}requestAnimationFrame(T)},[b,w]);return l.useEffect(()=>{if(!e){a(null);return}const P=new window.Image;P.crossOrigin="anonymous",P.onload=()=>{a(P),U.setState({imageDimensions:{width:P.naturalWidth,height:P.naturalHeight}})},P.src=e},[e]),l.useEffect(()=>{if(!t){c(null);return}const P=new window.Image;P.onload=()=>c(P),P.src=t},[t]),l.useEffect(()=>{if(!o){u(null);return}const P=new window.Image;P.onload=()=>u(P),P.src=o},[o]),{viewportState:p,setViewportState:h,stageSize:f,image:r,maskImage:i,debugImage:d,stageRef:g,contentRef:y,canvasWrapperRef:x,isInteractingRef:v,setCanvasWrapper:C,updateStageSize:j,animateTo:N,zoom:b,pan:w,baseScale:E,contentScale:A,groupX:D,groupY:B}}function Ml(e){const{tool:t,brushProps:o,image:r,isPanMode:a,suppressNextClick:i,setSuppressNextClick:c,selectedCaesarAnnotation:d,activeAnnotationId:u,setNoRectangleWarning:f,drawingPoints:m,setDrawingPoints:p,zoom:h,baseScale:g,contentScale:y,groupX:v,groupY:x,stageSize:b,stageRef:w,isInteractingRef:j,addAnnotation:C,onPointClick:E,setViewportState:A,animateTo:D}=e,B=.25,N=50,P=1.25,S=l.useCallback(W=>({x:(W.x-v)/y,y:(W.y-x)/y}),[v,x,y]),R=l.useCallback(W=>{var $e;if(a)return;if(i){c(!1);return}if("button"in W.evt&&W.evt.button!==0)return;const X=W.target;if(X!=null&&X.getClassName&&["Circle","Line"].includes(X.getClassName())||!w.current||!r)return;const q=w.current.getPointerPosition();if(!q)return;const K=w.current.getIntersection(q),de=(($e=K==null?void 0:K.getClassName)==null?void 0:$e.call(K))==="Rect";t==="point"&&!u&&!d&&!de&&f(!0);const{x:oe,y:ge}=S(q);if(t==="point"){const be=u||(d?String(d):"-1");C({type:"point",x:oe,y:ge,label:1,annotationId:be});const me={x:oe,y:ge,label:1};I.canvas("[handleStageClick] Adding positive point (left-click):",me),E==null||E(oe,ge,1)}else(t==="freehand"||t==="brush")&&p([...m,{x:oe,y:ge}])},[t,r,C,E,S,a,i,d,u,f,m,p,w]),G=l.useCallback(W=>{if(W.evt.preventDefault(),a||t!=="point"||!w.current||!r)return;c(!0);const X=w.current.getPointerPosition();if(!X)return;const{x:q,y:K}=S(X),de=u||(d?String(d):"-1");C({type:"point",x:q,y:K,label:0,annotationId:de});const oe={x:q,y:K,label:0};I.canvas("[handleContextMenu] Adding negative point (right-click):",oe),E==null||E(q,K,0)},[t,r,C,E,S,a,w,c,u,d]),O=l.useCallback(W=>{if(a||t!=="freehand"&&t!=="brush"||!(W.evt.buttons===1)||!w.current||!r)return;const q=w.current.getPointerPosition();if(!q)return;const{x:K,y:de}=S(q);p([...m,{x:K,y:de}])},[t,r,S,a,m,p,w]),ne=l.useCallback(()=>{if(a)return;const W=u||(d?String(d):"-1");t==="freehand"&&m.length>1?(C({type:"polyline",points:[...m],annotationId:W}),p([])):t==="brush"&&m.length>1?(C({type:"brush",strokes:[{points:[...m],radius:2*o.brushSize}],annotationId:W}),p([])):(t==="freehand"||t==="brush")&&m.length<=1&&p([])},[t,m,C,a,o.brushSize,p,d,u]),T=l.useCallback(W=>{if(!r)return;const X=Math.max(B,Math.min(N,W)),q=b.width/2,K=b.height/2,de=(q-v)/y,oe=(K-x)/y,ge=g*X,$e=(b.width-r.naturalWidth*ge)/2,be=(b.height-r.naturalHeight*ge)/2;A({zoom:X,pan:{x:q-$e-de*ge,y:K-be-oe*ge}})},[r,b,v,x,y,g,A]),_=l.useCallback(()=>T(h*P),[h,T]),z=l.useCallback(()=>T(h/P),[h,T]),H=l.useCallback(()=>{A({zoom:1,pan:{x:0,y:0}})},[A]),M=l.useCallback(()=>{if(!r)return;const W=Math.min(b.width/r.naturalWidth,b.height/r.naturalHeight);T(1/W)},[r,b,T]),V=l.useCallback(()=>{r&&D(1,{x:0,y:0})},[r,D]),J=l.useCallback(W=>{var se;j.current=!0,W.evt.preventDefault();const X=1.08,q=(se=w.current)==null?void 0:se.getPointerPosition();if(!q||!r)return;const K=W.evt.deltaY<0?h*X:h/X,de=Math.max(B,Math.min(N,K)),oe=g*de,ge=(q.x-v)/y,$e=(q.y-x)/y,be=(b.width-r.naturalWidth*oe)/2,me=(b.height-r.naturalHeight*oe)/2;A({zoom:de,pan:{x:q.x-be-ge*oe,y:q.y-me-$e*oe}}),requestAnimationFrame(()=>{j.current=!1})},[h,g,y,v,x,r,b,A,w,j]),F=l.useCallback(W=>{const X=W.target,q=(b.width-((r==null?void 0:r.naturalWidth)??0)*y)/2,K=(b.height-((r==null?void 0:r.naturalHeight)??0)*y)/2;A({zoom:h,pan:{x:X.x()-q,y:X.y()-K}})},[y,r,b,h,A]);return{pointerToImage:S,handleStageClick:R,handleContextMenu:G,handleStageMouseMove:O,handleStageMouseUp:ne,handleWheel:J,handleContentDragMove:F,zoomIn:_,zoomOut:z,zoomFit:H,zoom100:M,zoomFitAnimated:V}}function _l(e){const{tool:t,toolCursor:o,isBrushCursorVisible:r,debugImageUrl:a,selectedCaesarAnnotation:i,onUndo:c,onRedo:d,stageRef:u,setIsPanMode:f,setNoRectangleWarning:m}=e,p=h=>{if(!(h instanceof HTMLElement))return!1;if(h.isContentEditable)return!0;const g=h.tagName.toLowerCase();if(g==="textarea"||g==="select")return!0;if(g==="input"){const y=h;return y.type!=="button"&&y.type!=="checkbox"&&y.type!=="radio"&&y.type!=="range"}return!1};l.useEffect(()=>{const h=u.current;h&&(h.container().style.cursor=r?"none":a?"default":o)},[o,r,a,u]),l.useEffect(()=>{f(!1)},[t,f]),l.useEffect(()=>{const h=g=>{if(p(g.target))return;const y=u.current;if(!y||!y.container().matches(":hover"))return;const x=g.key.toLowerCase();if(!(g.metaKey||g.ctrlKey))return;const w=x==="z"&&!g.shiftKey,j=x==="z"&&g.shiftKey&&g.metaKey||x==="y"&&g.ctrlKey&&!g.metaKey;if(w){g.preventDefault(),c==null||c();return}j&&(g.preventDefault(),d==null||d())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[c,d,u]),l.useEffect(()=>{i&&m(!1)},[i,m])}function Jn(e){const t=window.requestIdleCallback;typeof t=="function"?t(e):setTimeout(e,0)}const er=oo.forwardRef(({tool:e,brushProps:t,onPointClick:o,showPoints:r=!0,showTool2Boxes:a,isSubjectLoading:i=!1,welcomeActions:c,onGuidanceAvailabilityChange:d},u)=>{var Ho,Fo,Wo,No,Go,Yo;const{token:f}=Yt(),m=U($=>$.imageUrl),p=U($=>$.subjectId),h=U($=>$.debugImageUrl),g=U($=>$.debugMasks),y=U($=>$.maskSelectionInfo),v=U($=>$.debugCrop),x=U($=>$.debugPrompts),b=U($=>$.annotations),w=U($=>$.activeAnnotationId),j=U($=>$.undoPerAnnotationMask),C=U($=>$.setActiveAnnotation),E=U($=>$.addAnnotation),A=U($=>$.perAnnotationMasks),D=U($=>$.compositeExcludingActiveMask),B=U($=>$.userRects),N=U($=>$.setDebugImage),P=U($=>{if(!(!w||w==="-1"))return $.perAnnotationMasks[w]}),S=Z($=>$.annotations),R=Z($=>$.workflowBoxTypes),G=Z($=>$.setSelectedAnnotationId),O=Z($=>$.isLoading),ne=Z($=>$.guidanceError),T=U($=>$.isRestoringWork),_=i||O||T,z=fo(P),[H,M]=l.useState(!1),[V,J]=l.useState(!1),[F,W]=l.useState(!0),[X,q]=l.useState(!1),[K,de]=l.useState(!1),[oe,ge]=l.useState(null),$e=l.useRef(new Set),be=l.useRef(new Set),me=l.useCallback($=>{be.current.has($)||$e.current.has($)||($e.current.add($),ge($))},[]),[se,Ve]=l.useState(!1),[Xe,pt]=l.useState(!1),[Rn,Mn]=l.useState(!1),[ft,_n]=l.useState([]),[st,qt]=l.useState({visible:!1,text:"",x:0,y:0}),[Ct,Tn]=l.useState({x:0,y:0}),[Dn,It]=l.useState(!1),[Zt,Pn]=l.useState(!1),[Ge,ae]=l.useState(!1),[Se,ke]=l.useState(null),[re,je]=l.useState(!1),[te,Ce]=l.useState(!0),[Ie,ee]=l.useState(!1),[we,pe]=l.useState(!1),[Ee,Ae]=l.useState(!1),[De,ce]=l.useState(!1),[Et,rt]=l.useState(!1),[at,or]=l.useState(0),mt=we||Ee||De||Et,[sr,rr]=l.useState(null),[ar,ko]=l.useState(1),[ir,Un]=l.useState(null),[cr,vo]=l.useState(0),Ln=l.useRef(null),$o=l.useRef(null),lr=e==="point"||e==="modifier_brush",Je=l.useRef(null),So=l.useRef(null),Vt=l.useRef(null),Xt=l.useMemo(()=>a?new Set:new Set(Object.entries(A).filter(([,$])=>$.toolIndex===2).map(([$])=>$)),[A,a]);l.useLayoutEffect(()=>{var Y;const $=So.current;if(!$)return;(Y=Vt.current)==null||Y.destroy();const L=new Zo.Tween({node:$,opacity:_?0:1,duration:.12,easing:Zo.Easings.EaseOut});return Vt.current=L,L.play(),()=>{L.destroy(),Vt.current===L&&(Vt.current=null)}},[_]);const jo=l.useRef(t.nonSelectedMaskOpacity);jo.current=t.nonSelectedMaskOpacity;const Bn=ir===(w||"-1");l.useEffect(()=>{const $=$o.current;!$||!Bn||($.opacity(0),$.to({opacity:jo.current,duration:.25}))},[Bn,Se]);const At=w||"-1",{selectedCaesarAnnotation:Pe,selectedUserRectId:zn}=l.useMemo(()=>ml(w,S,B),[w,S,B]);l.useEffect(()=>{G(Pe)},[Pe,G]);const Jt=A[At]||{history:[],historyIndex:-1},Qt=Jt.historyIndex<0,en=Jt.historyIndex>=Jt.history.length-1,yt=!!w||!Qt||!en||Zt,dr={"--mask-controls-height":`${at}px`};l.useEffect(()=>{(!yt||!m||h)&&rt(!1)},[yt,m,h]),l.useEffect(()=>{H&&!K&&(W(!0),J(!1))},[H,K]),l.useEffect(()=>{const $=Ln.current;if(!D){ke(null),Un($);return}let L=!1;const Y=document.createElement("img");return Y.onload=()=>{L||(ke(Y),Un($))},Y.onerror=()=>{L||(I.canvas("[useEffect] Failed to load composite excluding active mask image"),ke(null),Un($))},Y.src=D,()=>{L=!0}},[D,cr]),l.useEffect(()=>{m&&rr(m)},[m]);const tn=w||"-1",Co=!Xt.has(tn),ur=Co&&A[tn]?A[tn].maskUrl:null,hr=((Ho=A[tn])==null?void 0:Ho.maskBounds)??null,Re=Rl(m,ur,h),{setViewportState:gr,stageRef:Rt,contentRef:pr,isInteractingRef:Io,setCanvasWrapper:fr,animateTo:On,zoom:Eo,baseScale:Hn,contentScale:xt,groupX:Ao,groupY:Ro,image:Q,maskImage:mr,debugImage:nn}=Re;l.useEffect(()=>{if(!Q)return;Je.current!==null&&cancelAnimationFrame(Je.current);const $=220,L=performance.now();ko(0);const Y=ue=>{const fe=ue-L,he=Math.min(fe/$,1);ko(he),he<1?Je.current=requestAnimationFrame(Y):Je.current=null};return Je.current=requestAnimationFrame(Y),()=>{Je.current!==null&&(cancelAnimationFrame(Je.current),Je.current=null)}},[Q]);const yr=Ml({tool:e,brushProps:t,image:Q,isPanMode:se,suppressNextClick:Rn,setSuppressNextClick:Mn,selectedCaesarAnnotation:Pe,activeAnnotationId:w,setNoRectangleWarning:M,drawingPoints:ft,setDrawingPoints:_n,zoom:Eo,baseScale:Hn,contentScale:xt,groupX:Ao,groupY:Ro,stageSize:{width:Re.stageSize.width,height:Re.stageSize.height},stageRef:Rt,isInteractingRef:Io,addAnnotation:E,onPointClick:o,setViewportState:gr,animateTo:On}),{handleStageClick:Mo,handleContextMenu:xr,handleStageMouseMove:br,handleStageMouseUp:_o,handleWheel:wr,handleContentDragMove:kr,zoomIn:vr,zoomOut:$r,zoomFit:Sr,zoom100:jr,zoomFitAnimated:bt}=yr,Fn=mt?"default":(Ge||re)&&!se?"auto":se?"grab":"crosshair",To=!se&&!h&&Dn&&!Ge&&!re&&!mt,Cr=l.useRef(new Map),Do=l.useRef(null),Wn=l.useRef(0),Po=l.useCallback(()=>{const $=U.getState(),L=$.activeAnnotationId||"-1";let Y=`active:${L}`;for(const[ze,lt]of Object.entries($.perAnnotationMasks))ze===L||Xt.has(ze)||(Y+=`|${ze}:${lt.historyIndex}:${lt.history.length}`);if(Y===Do.current){I.canvas("[displayCompositeExcludingActive] No other annotation changed - skipping recompute");return}Do.current=Y,I.canvas("[displayCompositeExcludingActive] Computing composite excluding "+L);const ue=++Wn.current,fe=Cr.current,he=Object.entries($.perAnnotationMasks).filter(([ze])=>ze!==L&&!Xt.has(ze));let ye=null,ie=null,xe=null,Ue=null,ve=0,Be=0;const ct=15,_t=()=>{if(ue!==Wn.current)return;if(Io.current){Jn(_t);return}const ze=Math.min(Be+ct,he.length);for(;Be<ze;Be++){const[Ye,Oe]=he[Be];if(Oe.history.length===0||Oe.historyIndex<0){fe.delete(Ye);continue}const cn=fe.get(Ye);let Me;if(cn&&cn.historyLength===Oe.history.length&&cn.historyIndex===Oe.historyIndex?Me=cn.snapshot:(Me=kn(Oe.history,Oe.historyIndex),Me?fe.set(Ye,{historyLength:Oe.history.length,historyIndex:Oe.historyIndex,snapshot:Me}):fe.delete(Ye)),!(Me!=null&&Me.bounds))continue;ye||(ye=document.createElement("canvas"),ye.width=Me.canvasWidth,ye.height=Me.canvasHeight,ie=ye.getContext("2d",{willReadFrequently:!0}),ie.globalCompositeOperation="lighter",xe=document.createElement("canvas"),xe.width=Me.imageData.width,xe.height=Me.imageData.height,Ue=xe.getContext("2d"));const{imageData:Ke,bounds:Ko}=Me;xe.width<Ke.width&&(xe.width=Ke.width),xe.height<Ke.height&&(xe.height=Ke.height),Ue.putImageData(Ke,0,0),ie.drawImage(xe,0,0,Ke.width,Ke.height,Ko.x,Ko.y,Ke.width,Ke.height),ve++,I.canvas(`  - Including composite from ${Ye}, historyIndex=${Oe.historyIndex} (${Oe.history.length} total entries)`)}if(Be<he.length){Jn(_t);return}if(ue!==Wn.current)return;if(I.canvas(`[displayCompositeExcludingActive] Found ${ve} visible masks (excluding active)`),!ye||!ie||ve===0){I.canvas("[displayCompositeExcludingActive] No masks - clearing display"),Ln.current=L,U.setState({compositeExcludingActiveMask:null}),vo(Ye=>Ye+1);return}const lt=ie.getImageData(0,0,ye.width,ye.height);bi(lt,qe,nt.STROKE_ALPHA),ie.putImageData(lt,0,0);const ta=ye.toDataURL();I.canvas(`[displayCompositeExcludingActive] Setting composite with ${ve} masks`),Ln.current=L,U.setState({compositeExcludingActiveMask:ta}),vo(Ye=>Ye+1)};Jn(_t)},[Xt]),Uo=l.useCallback(()=>{const $=w||"-1";I.canvas(`[handleUndoMask] Undoing for annotationId=${$}`),j($)},[w,j]),Lo=l.useCallback(()=>{const $=w||"-1";I.canvas(`[handleRedoMask] Redoing for annotationId=${$}`);const{redoPerAnnotationMask:L}=U.getState();L($)},[w]),Ir=l.useCallback(async()=>{const $=w;if(!$||$==="-1"){I.canvas("[handleSaveUserRect] Invalid rect ID: "+$);return}try{await bo($)&&me("save")}catch(L){I.canvas(`[handleSaveUserRect] Error: ${L}`)}},[w,me]),Er=l.useCallback(()=>q(!0),[]),Ar=l.useCallback(()=>{q(!1);const $=w;!$||!$.startsWith("-")||$==="-1"||(U.getState().removeUserRect($),bt(),I.canvas(`[handleDiscardUserRect] Discarded rect ${$}`))},[w,bt]);l.useEffect(()=>{I.canvas("[useEffect] activeAnnotationId or masks changed - recomputing excluding-active composite"),Po()},[w,A,Po]),l.useEffect(()=>{(async()=>{var ue;const L=(ue=A[-1])==null?void 0:ue.maskUrl,Y=await Cc(L??null);Pn(Y)})()},[(Fo=A[-1])==null?void 0:Fo.maskUrl]),_l({tool:e,toolCursor:Fn,isBrushCursorVisible:To,debugImageUrl:h,selectedCaesarAnnotation:Pe,onUndo:Uo,onRedo:Lo,stageRef:Rt,setIsPanMode:Ve,setNoRectangleWarning:M});const Le=l.useCallback(({x:$,y:L,width:Y,height:ue})=>{if(!Q)return;const fe=40,he=(Re.stageSize.width-2*fe)/Y,ye=(Re.stageSize.height-2*fe)/ue,ie=Math.min(he,ye),xe=ie/Hn,Ue=$+Y/2,ve=L+ue/2,Be=Re.stageSize.width/2-Ue*ie,ct=Re.stageSize.height/2-ve*ie,_t=(Re.stageSize.width-Q.naturalWidth*ie)/2,ze=(Re.stageSize.height-Q.naturalHeight*ie)/2,lt={x:Be-_t,y:ct-ze};On(xe,lt)},[Q,Hn,On,Re.stageSize.width,Re.stageSize.height]),Rr=l.useCallback(($,L)=>{M(!1),C($),Le(L)},[C,Le]),Mr=l.useCallback(()=>me("save"),[me]),{showIntro:it,imageComplete:_r,notice:on,modeNotice:Mt,advancing:Bo,canGoPrevious:Tr,dismissNotice:Dr,start:Nn,chooseManual:Pr,selectManual:sn,previous:Ur,next:Lr}=rl(p,Rr,Mr,!!Q&&!_),rn=!!Q&&!_&&!it&&!ne&&!Bo&&!h;l.useImperativeHandle(u,()=>({startGuidance:()=>{rn&&Nn()}}),[rn,Nn]),l.useEffect(()=>{d(rn)},[rn,d]);const an=l.useMemo(()=>yl(w,Pe,zn,S,B),[w,Pe,zn,S,B]),Br=l.useCallback(()=>{an&&Le(an)},[an,Le]),zr=l.useCallback($=>{var he,ye,ie,xe,Ue;if(se||$.evt.isPrimary===!1||$.evt.button!==0||$.evt.pointerType==="mouse"&&(Ge||re||mt))return;const L=Rt.current;if(!L){(ye=(he=t.predModBrushRef)==null?void 0:he.current)==null||ye.pointerDown($);return}const Y=L.getPointerPosition(),ue=Y?L.getIntersection(Y):null,fe=((ie=ue==null?void 0:ue.getClassName)==null?void 0:ie.call(ue))==="Rect";!w&&!Pe&&!fe&&M(!0),!fe&&((Ue=(xe=t.predModBrushRef)==null?void 0:xe.current)==null||Ue.pointerDown($))},[se,Ge,re,mt,w,Pe,t.predModBrushRef,Rt]),Or=l.useCallback($=>{var L,Y;$.evt.pointerType==="mouse"&&(Ge||re||mt)||(Y=(L=t.predModBrushRef)==null?void 0:L.current)==null||Y.pointerMove($)},[t.predModBrushRef,Ge,re,mt]),Hr=l.useCallback($=>{var L,Y;(Y=(L=t.predModBrushRef)==null?void 0:L.current)==null||Y.pointerUp($.evt.pointerId)},[t.predModBrushRef]),Fr=l.useCallback(($,L)=>{if(M(!1),sn(),w===L){bt(),C(null);return}C(L),Le($)},[w,bt,C,Le,M,sn]),Wr=l.useCallback(($,L)=>{if(M(!1),sn(),w===L){bt(),C(null);return}C(L),Le($)},[w,bt,C,Le,M,sn]),Nr=l.useCallback(()=>ae(!0),[]),Gr=l.useCallback(()=>ae(!1),[]),Yr=l.useCallback(()=>je(!0),[]),Kr=l.useCallback(()=>je(!1),[]),qr=l.useCallback(async()=>{const $=U.getState(),L=$.perAnnotationMasks[-1];if(!L||L.historyIndex<0){I.canvas("[handleIdentifyNewObject] No mask available for -1");return}try{const Y=L.history[L.historyIndex],ue=L.maskUrl;if(!ue||!Y){I.canvas("[handleIdentifyNewObject] No valid mask for -1");return}I.canvas("[handleIdentifyNewObject] Computing bounds from -1 mask");const fe=await Ys(ue);if(!fe){I.canvas("[handleIdentifyNewObject] Could not extract bounds from mask");return}const he=L.maskBounds??Y.bounds,ye={...fe,x:fe.x+((he==null?void 0:he.x)??0),y:fe.y+((he==null?void 0:he.y)??0)},ie=$.addUserRect(ye);I.canvas(`[handleIdentifyNewObject] Created user rect ${ie}: ${JSON.stringify(ye)}`);const xe=L.history.slice(0,L.historyIndex+1);$.setPerAnnotationMask(ie,ue,he);for(let ve=0;ve<xe.length;ve+=1){const Be=xe[ve],ct=L.samPointHistory?mo(L.samPointHistory,ve):void 0;$.pushPerAnnotationMaskHistory(ie,Be,ct)}$.markPerAnnotationMaskSaved(ie),I.canvas(`[handleIdentifyNewObject] Initialized mask history for ${ie} with ${xe.length} entries`),$.clearAnnotations("-1","sam2_mask"),$.clearPerAnnotationMaskHistory("-1"),I.canvas("[handleIdentifyNewObject] Cleared -1 mask history and mask URL");const Ue=$.annotations.filter(ve=>ve.type==="point"&&(ve.annotationId??"-1")==="-1");if(Ue.length>0){$.clearAnnotations("-1","point");for(const ve of Ue){const{id:Be,...ct}=ve;$.addAnnotation({...ct,annotationId:ie})}I.canvas(`[handleIdentifyNewObject] Transferred ${Ue.length} SAM points from -1 to ${ie}`)}C(ie),I.canvas(`[handleIdentifyNewObject] Set new user rect ${ie} as active annotation`),Le(ye),I.canvas(`[handleIdentifyNewObject] Zoomed to new rect at bounds: ${JSON.stringify(ye)}`),me("identify")}catch(Y){I.canvas(`[handleIdentifyNewObject] Error: ${Y}`)}},[C,Le,me]),Zr=l.useCallback(()=>{It(!0)},[]),Vr=l.useCallback(()=>{It(!1)},[]),Gn=l.useCallback($=>{var L,Y;e==="modifier_brush"&&((Y=(L=t.predModBrushRef)==null?void 0:L.current)==null||Y.pointerUp($.pointerId))},[e,t.predModBrushRef]),Xr=l.useCallback(()=>{var $,L;se||(L=($=t.predModBrushRef)==null?void 0:$.current)==null||L.pointerUp(),Ve(!se)},[se,t.predModBrushRef]);l.useEffect(()=>{if(h)return;let $=0,L=0,Y=null;const ue=()=>{Tn({x:$,y:L}),Y=null},fe=he=>{$=he.clientX,L=he.clientY,Y===null&&(Y=requestAnimationFrame(ue))};return document.addEventListener("mousemove",fe),()=>{document.removeEventListener("mousemove",fe),Y!==null&&cancelAnimationFrame(Y)}},[h]);const Jr=t.predModBrushSize*2,zo=!!(X||oe||(H||V)&&F&&!K||w||(((Wo=A[At])==null?void 0:Wo.historyIndex)??-1)>=0||(((No=A[At])==null?void 0:No.historyIndex)??-1)<(((Go=A[At])==null?void 0:Go.history.length)??0)-1||O||T||it||on||Mt);if(l.useEffect(()=>{zo||ce(!1)},[zo]),l.useEffect(()=>{ce(!1)},[oe,X,H,V,it,on,Mt]),l.useEffect(()=>{it&&(pe(!1),Ae(!1))},[it]),!m)return s.jsx(nl,{isLoggedIn:!!f,isLoading:!!f&&i,previousImageUrl:sr,actions:c});const Oo=w&&B[w]?B[w].markLabel:Pe&&S?(Yo=S.filter($=>$.toolType==="rectangle").find($=>$.markId===Pe))==null?void 0:Yo.markLabel:void 0,Qr=()=>{J(!0),setTimeout(()=>{W(!1)},100)},ea=()=>{de(!0),J(!0),setTimeout(()=>{W(!1)},100)};return s.jsxs(Ac,{children:[s.jsx(Qs,{zoom:Eo,isPanMode:se,isInverted:Xe,isDebugMode:!!h,onZoomIn:vr,onZoomOut:$r,onZoomFit:Sr,onZoom100:jr,canZoomToSelectedBox:!!an&&!_,onZoomToSelectedBox:Br,onTogglePan:Xr,onToggleInvert:()=>pt($=>!$)}),h&&s.jsxs(s.Fragment,{children:[s.jsxs(Fc,{children:["Debug: Green = foreground (positive), Red = background (negative) ",s.jsx("button",{style:{marginLeft:"auto",padding:"4px 8px",cursor:"pointer",background:"rgba(255,255,255,0.3)",border:"1px solid white",color:"white",borderRadius:"4px"},onClick:()=>N(null),children:"Close ✕"})]}),s.jsx(Al,{debugImageUrl:h,debugMasks:g,maskSelectionInfo:y,debugCrop:v,debugPrompts:x})]}),!h&&s.jsx("div",{style:{width:"100%"},children:s.jsxs(Rc,{ref:fr,onMouseEnter:Zr,onMouseLeave:Vr,onPointerUp:Gn,onPointerCancel:Gn,onPointerLeave:Gn,children:[it&&Q&&!_&&s.jsx(al,{imageComplete:_r,guidanceError:ne,onStart:Nn,onDismiss:Pr,onHoverChange:ce}),on&&s.jsxs(Xs,{$notice:!0,role:"status",onMouseEnter:()=>ce(!0),onMouseLeave:()=>ce(!1),children:[s.jsx("p",{children:on}),s.jsx(et,{type:"button",onClick:Dr,children:"Dismiss"})]}),s.jsx(aa,{ref:Rt,style:{filter:Xe?"invert(1)":void 0,touchAction:"none"},width:Re.stageSize.width,height:Re.stageSize.height,onClick:Mo,onTap:Mo,onContextMenu:xr,onMouseMove:br,onMouseUp:_o,onMouseLeave:_o,onWheel:wr,onPointerDown:e==="modifier_brush"?zr:void 0,onPointerMove:e==="modifier_brush"?Or:void 0,onPointerUp:e==="modifier_brush"?Hr:void 0,children:s.jsx(ia,{imageSmoothingEnabled:!1,children:s.jsxs(Vo,{ref:pr,x:Ao,y:Ro,scaleX:xt,scaleY:xt,draggable:se,onDragMove:kr,imageSmoothingEnabled:!1,children:[Q&&s.jsx(yn,{image:Q,width:(Q==null?void 0:Q.naturalWidth)??0,height:(Q==null?void 0:Q.naturalHeight)??0,opacity:ar,listening:se,scaleY:-1,offsetY:Q==null?void 0:Q.naturalWidth}),s.jsxs(Vo,{ref:So,listening:!_,children:[Se&&s.jsx(yn,{ref:$o,image:Se,visible:Bn,width:(Q==null?void 0:Q.naturalWidth)??0,height:(Q==null?void 0:Q.naturalHeight)??0,opacity:t.nonSelectedMaskOpacity,listening:!1}),s.jsx(gc,{image:Q,externalMask:mr,externalMaskBounds:hr,opacity:t.selectedMaskOpacity,enableBrush:!se&&Co&&e==="modifier_brush",brushRadius:t.predModBrushSize,brushMode:t.predModBrushMode,width:(Q==null?void 0:Q.naturalWidth)??0,height:(Q==null?void 0:Q.naturalHeight)??0,ref:t.predModBrushRef,contentScale:xt}),S&&s.jsx(vc,{annotations:S,showTool2Boxes:a,selectedId:Pe||void 0,toolCursor:Fn,setToolTip:qt,onAnnotationClick:Fr,onMouseEnterRect:Nr,onMouseLeaveRect:Gr,isUserRectHovered:re}),s.jsx(Sc,{onRectClick:Wr,selectedRectId:zn,toolCursor:Fn,onMouseEnter:Yr,onMouseLeave:Kr,isHoveringOverCaesarRect:Ge,setToolTip:qt})]}),nn&&s.jsx(yn,{image:nn,width:nn.naturalWidth??0,height:nn.naturalHeight??0,listening:!1,opacity:1}),b.map(($,L)=>s.jsx(Ks,{annotation:$,index:L,contentScale:xt,debugImageUrl:h,showPoints:r},$.id??L)),ft.length>1&&s.jsx(zt,{points:ft.flatMap($=>[$.x,$.y]),stroke:e==="brush"?"lime":"cyan",strokeWidth:e==="brush"?t.brushSize*4/xt:3,lineCap:"round",lineJoin:"round"})]})})}),s.jsxs(Wc,{children:[(w||!Qt||!en||O||T||Mt)&&s.jsxs(Yc,{$hasEditingControls:yt,children:[(w||!Qt||!en||O||T)&&s.jsxs(Js,{$isEditingMinusOne:At==="-1",onMouseEnter:()=>ce(!0),onMouseLeave:()=>ce(!1),children:[(O||T)&&s.jsx(Vs,{"aria-hidden":"true"}),O?"AI-generated masks loading...":T?"Checking for previous work...":Oo?`Marking a ${Oo.toLowerCase()}`:"Marking a new object"]}),Mt&&s.jsx(Kc,{role:"status",children:Mt})]}),yt&&s.jsx(il,{activeAnnotationId:w,disableUndo:Qt,undoClearsMask:Jt.historyIndex===0,disableRedo:en,hasWholeImageMask:Zt,hasUnsavedUserRectMaskChanges:z,onUndo:Uo,onRedo:Lo,onIdentifyNewObject:qr,onSaveUserRect:Ir,onDiscardUserRect:Er,onPreviousBox:Ur,showPreviousBox:Tr,onNextBox:()=>void Lr(),disableNextBox:Bo||_,onHeightChange:or,onMouseEnter:()=>rt(!0),onMouseLeave:()=>rt(!1)})]}),X&&(w==null?void 0:w.startsWith("-"))&&w!=="-1"&&s.jsxs(Zn,{role:"alertdialog","aria-label":"Confirm discard",onMouseEnter:()=>ce(!0),onMouseLeave:()=>ce(!1),children:["⚠️ Are you sure you want to delete the mask for this object?",s.jsx(et,{type:"button",onClick:Ar,title:"Delete this box and its mask",children:"Delete"}),s.jsx(et,{type:"button",onClick:()=>q(!1),title:"Keep this box and its mask",children:"Cancel"})]}),oe&&s.jsxs(Zn,{role:"alertdialog","aria-label":"Submit reminder",onMouseEnter:()=>ce(!0),onMouseLeave:()=>ce(!1),children:["⚠️ Remember that you must submit your classification to send your changes to Zooniverse.",s.jsx(et,{type:"button",onClick:()=>ge(null),title:"Dismiss reminder",children:"Okay"}),s.jsx(et,{type:"button",onClick:()=>{be.current.add(oe),ge(null)},title:"Hide this reminder for the rest of this session",children:"Do not remind me again"})]}),(H||V)&&F&&!K&&s.jsxs(Zn,{$isLeaving:V,onMouseEnter:()=>ce(!0),onMouseLeave:()=>ce(!1),children:['⚠️ No box is selected. Are you marking an object that was missed? Check the good masks first to make sure it has not already been masked. Use "Show good masks" if needed.',s.jsx(et,{type:"button",onClick:Qr,title:"Dismiss warning",children:"Okay"}),s.jsx(et,{type:"button",onClick:ea,title:"Hide this warning for the rest of this session",children:"Do not remind me again"})]}),!it&&s.jsxs(qc,{style:dr,children:[lr&&s.jsxs(Zc,{$expanded:!te,$hasEditingControls:yt,onMouseEnter:()=>pe(!0),onMouseLeave:()=>pe(!1),children:[s.jsxs(Vc,{children:[s.jsx("strong",{children:te?"Instructions":e==="point"?"Instructions for the SAM Point Tool":"Instructions for the Mask Modifier Tool"}),s.jsx(Jc,{type:"button",onClick:()=>Ce($=>!$),"aria-label":te?"Show instructions":"Hide instructions",title:te?"Show instructions":"Hide instructions",children:te?"Show":"Hide"})]}),!te&&s.jsx(Xc,{children:s.jsx(ol,{tool:e})},e)]}),s.jsx(fl,{annotations:S,userRects:B,workflowBoxTypes:R,isInverted:Xe,hasEditingControls:yt,expanded:Ie,onToggleExpanded:()=>ee($=>!$),onMouseEnter:()=>Ae(!0),onMouseLeave:()=>Ae(!1)})]})]})}),s.jsx(cl,{tool:"modifier_brush",size:Jr,visible:To,x:Ct.x,y:Ct.y}),st.visible&&s.jsx("div",{style:{position:"absolute",top:st.y,left:st.x,background:"rgba(0,0,0,0.75)",color:"white",padding:"4px 8px",borderRadius:"4px",pointerEvents:"none",whiteSpace:"nowrap",zIndex:1e3},children:st.text})]})});er.displayName="ImageCanvas";const Tl=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.sm};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,wt=Ta,Qn=St,js=Ps;k(St)`
  color: ${n.colors.error};
  border-color: ${n.colors.error};
  background: ${n.colors.secondary};
  margin-top: ${n.spacing.xs};

  &:hover:not(:disabled) {
    background: ${n.colors.error};
    color: ${n.colors.text.inverse};
  }
`;const Dl=k(St)`
  display: none;
`,Pl=k(St)`
  display: none;
`;k(St)`
  display: none;
`;const Ul=k.div`
  display: none;
`;k.label`
  display: flex;
  align-items: center;
  gap: ${n.spacing.md};
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.primary};
  cursor: pointer;

  input {
    cursor: pointer;
  }
`;const pn=k.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,fn=k.input`
  cursor: pointer;
  max-width: 120px;
  flex: 1;
`,Ll=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
  align-items: flex-start;
  margin-top: ${n.spacing.xs};
`;k.input`
  width: 40px;
  cursor: ${e=>e.$inactive?"not-allowed":"pointer"};
  background: ${e=>{if(e.$inactive)return`${n.colors.neutral.dark}`;const t=e.$mode==="subtract"?"5%":"95%";return`linear-gradient(
      to right,
      ${n.colors.success} 0%,
      ${n.colors.success} ${t},
      ${n.colors.error} ${t},
      ${n.colors.error} 100%
    )`}};
  border-radius: ${n.borders.radius.base};
  border: 1px solid ${n.colors.text.inverse};
  height: 11px;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  &:disabled {
    opacity: 0.7;
  }
    
`;k.span`
  font-size: 11px;
  line-height: 1.5;
  color: ${n.colors.text.secondary};
  margin-top: ${n.spacing.md};
  display: block;
  white-space: pre-line;
`;const eo=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  width: 100%;
`;function Bl({tool:e,brushProps:t,showTool2Boxes:o,onToggleTool2Boxes:r,onBrushSizeChange:a,onPredModBrushModeChange:i,onPredModBrushSizeChange:c,onSelectedMaskOpacityChange:d,onNonSelectedMaskOpacityChange:u,coordinateFix:f,onCoordinateFixChange:m,debugCoords:p,onDebugCoordsChange:h}){const g=e==="modifier_brush",y={margin:0,minWidth:"110px"},v=x=>{const b=x.currentTarget.getBoundingClientRect(),w=Math.max(b.width-20,1),j=Math.min(Math.max((x.clientX-b.left)/w,0),1);c(Math.round((1+9*j)*10)/10)};return s.jsxs(Tl,{children:[s.jsx(js,{children:"Mask Modifier Tools"}),s.jsxs(Ll,{children:[s.jsxs(eo,{children:[s.jsx(Dl,{disabled:!0,onClick:()=>{var x,b;return(b=(x=t.predModBrushRef)==null?void 0:x.current)==null?void 0:b.undo()},children:"Undo"}),s.jsx(Pl,{disabled:!0,onClick:()=>{var x,b;return(b=(x=t.predModBrushRef)==null?void 0:x.current)==null?void 0:b.redo()},children:"Redo"})]}),s.jsxs(pn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(wt,{style:y,children:"Modifier mode:"}),s.jsxs(eo,{style:{flexDirection:"row"},children:[s.jsxs(Qn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="add","aria-pressed":t.predModBrushMode==="add","aria-label":"Paint brush: add to the mask",title:"Paint brush: add to the mask",disabled:!g,onClick:()=>i("add"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"translateY(2px) scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M18.4 2.6a2 2 0 0 1 2.8 2.8L12 14.6l-3.2-3.2z"}),s.jsx("path",{d:"M8.8 11.4C6.4 11.4 5 13 5 15c0 1.6-.8 2.6-2 3.4 3.6 1.6 8 .4 8-3.4"})]}),s.jsx("span",{style:{marginLeft:6},children:"Paint"})]}),s.jsxs(Qn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="subtract","aria-pressed":t.predModBrushMode==="subtract","aria-label":"Eraser: remove from the mask",title:"Eraser: remove from the mask",disabled:!g,onClick:()=>i("subtract"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M20 20H9l-5.3-5.3a1 1 0 0 1 0-1.4l9-9a1 1 0 0 1 1.4 0l6.6 6.6a1 1 0 0 1 0 1.4L12 20"}),s.jsx("path",{d:"M7 11l6 6"})]}),s.jsx("span",{style:{marginLeft:6},children:"Erase"})]})]})]}),s.jsxs(pn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(wt,{style:y,children:"Modifier size:"}),s.jsx(fn,{type:"range",min:"1",max:"10",step:"0.1",value:t.predModBrushSize,id:"predmod_brush_size_slider",style:{maxWidth:"none",width:"100%",margin:0},disabled:!g,onChange:x=>c(parseFloat(x.target.value))}),s.jsxs("div",{"aria-hidden":"true",onPointerDown:x=>{g&&(x.currentTarget.setPointerCapture(x.pointerId),v(x))},onPointerMove:x=>{x.currentTarget.hasPointerCapture(x.pointerId)&&v(x)},style:{position:"relative",width:"100%",height:40,marginTop:2,opacity:g?1:.4,cursor:g?"ew-resize":"default",touchAction:"none"},children:[s.jsx("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none",shapeRendering:"crispEdges",style:{position:"absolute",left:0,top:0,width:"calc(100% - 20px)",height:40},children:s.jsx("polygon",{points:"0,18 100,0 100,40 0,22",fill:"#888"})}),s.jsx("div",{style:{position:"absolute",right:0,top:0,width:40,height:40,borderRadius:"50%",background:"#888"}}),s.jsx("div",{style:{position:"absolute",top:0,width:2,height:40,left:`calc((100% - 20px) * ${(t.predModBrushSize-1)/9})`,background:"#1e90ff"}})]})]}),s.jsx(js,{style:{marginTop:n.spacing.sm,marginBottom:n.spacing.xs},children:"Mask Visibility Tools"}),s.jsxs(pn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(wt,{style:y,children:"Selected mask opacity:"}),s.jsx(fn,{type:"range",min:"0",max:"1",step:"0.05",value:t.selectedMaskOpacity,id:"selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:x=>d(parseFloat(x.target.value))}),s.jsx(wt,{style:y,children:"Other masks opacity:"}),s.jsx(fn,{type:"range",min:"0",max:"1",step:"0.05",value:t.nonSelectedMaskOpacity,id:"non_selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:x=>u(parseFloat(x.target.value))}),s.jsx(wt,{style:y,children:"Good mask visibility:"}),s.jsx(eo,{children:s.jsxs(Qn,{type:"button",$active:o,"aria-pressed":o,onClick:r,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"}),o&&s.jsx("path",{d:"M4 4l16 16"})]}),s.jsx("span",{children:o?"Hide good masks":"Show good masks"})]})})]})]}),s.jsx(Ul,{children:s.jsxs(pn,{children:[s.jsx(wt,{style:{margin:0},children:"Brush size"}),s.jsx(fn,{type:"range",min:"1",max:"10",defaultValue:"5",id:"brush_size_slider",onChange:x=>{a(parseFloat(x.target.value))}})]})}),!1]})}const zl=k.div`
  width: 320px;
  padding: ${n.spacing.lg};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.lg};
`;k.h3`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.heading.h4.fontSize};
  font-weight: ${n.typography.fontWeight.medium};
`;k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`;k.label`
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: default;
`;k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
`;k.label`
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.sm};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};

  input {
    cursor: pointer;
  }

  &:hover {
    color: ${n.colors.text.primary};
  }
`;k.textarea`
  padding: ${n.spacing.md};
  border-radius: ${n.borders.radius.base};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  background: ${n.colors.secondary};
  color: ${n.colors.text.inverse};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  resize: vertical;
  transition: all ${n.transitions.base};

  &:focus {
    outline: none;
    border-color: ${n.colors.primary};
    box-shadow: 0 0 0 3px ${n.colors.primaryLight}40;
  }

  &::placeholder {
    color: ${n.colors.neutral.dark};
  }
`;const Ol=k.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.md} ${n.spacing.lg};
  background: ${n.colors.primary};
  border: none;
  border-radius: ${n.borders.radius.base};
  color: ${n.colors.secondary};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  margin-top: auto;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
  transition: all ${n.transitions.base};

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.95);
  }
`;k.button`
  padding: ${n.spacing.sm} ${n.spacing.md};
  background: ${n.colors.neutral.light};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  color: ${n.colors.text.secondary};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.regular};
  cursor: pointer;
  margin-left: auto;
  margin-right: auto;
  width: fit-content;
  transition: all ${n.transitions.base};

  &:hover {
    background: ${n.colors.neutral.medium};
    color: ${n.colors.text.primary};
  }

  &:active {
    transform: scale(0.95);
  }
`;const Hl=k.section`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  min-width: 0;
  padding: ${n.spacing.lg};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
`,Fl=k(Ps).attrs({as:"h3"})``,Wl=k.h4`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.medium};
  overflow-wrap: anywhere;
`,Nl=k.a`
  color: ${n.colors.primary};
  text-decoration: underline;
  text-decoration-color: ${n.colors.primary};
  text-underline-offset: 2px;

  &:hover {
    color: ${n.colors.primary};
  }
`,Cs=k.button`
  align-self: stretch;
  margin-top: ${n.spacing.sm};
  padding: ${n.spacing.md} ${n.spacing.lg};
  border: none;
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.background.surface};
  color: ${n.colors.primary};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;
  box-shadow: inset 0 0 0 1px ${n.colors.primary};

  &:hover {
    background: ${n.colors.primaryLight};
    color: ${n.colors.secondary};
  }
`,Qe=k.p`
  margin: 0;
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.sm};
  overflow-wrap: anywhere;
`,Gl=k.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,Yl=k.article`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
  padding: ${n.spacing.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.background.elevated};
  min-width: 0;
`,Kl=k.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.xs};

  strong {
    color: ${n.colors.text.primary};
    overflow-wrap: anywhere;
  }
`,ql=k.p`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.sm};
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`,Is=k.button`
  align-self: flex-start;
  padding: ${n.spacing.xs} ${n.spacing.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.background.surface};
  color: ${n.colors.text.primary};
  font: inherit;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`,tr=k.div`
  margin-top: auto;
  background: ${n.colors.error};
  color: ${n.colors.text.inverse};
  padding: ${n.spacing.md};
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};

  & + button {
    margin-top: ${n.spacing.sm};
  }
`,Zl=k(tr)`
  background: #2e9e57;
`,mn=k.button`
  padding: 6px 14px;
  background: transparent;
  color: ${n.colors.text.inverse};
  border: 1px solid ${n.colors.text.inverse};
  border-radius: ${n.borders.radius.base};
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: pointer;

  &:hover {
    background: ${n.colors.text.inverse};
    color: ${n.colors.error};
  }
`,Vl=k.pre`
  margin-top: auto;
  max-height: 300px;
  overflow: auto;
  padding: ${n.spacing.sm};
  border: 1px dashed ${n.colors.primary};
  border-radius: ${n.borders.radius.base};
  font-size: 11px;
  white-space: pre-wrap;
  word-break: break-all;

  & + button {
    margin-top: ${n.spacing.sm};
  }
`,Xl="https://talk.zooniverse.org";function Jl(e){const t=Object.fromEntries(Object.entries(e).map(([o,r])=>[o,r===void 0?void 0:String(r)]));return ho(t)}async function wo(e,t,o){return Ze(Xl,`/${e}${Jl(t)}`,{token:o})}function Ql(e={},t){const o=`project-${go}`;return wo("boards",{section:o,subject_default:!0,...e},t)}function ed(e={},t){return wo("discussions",e,t)}async function td(e,t){const{boards:o}=await Ql({},t),r=o.find(i=>i.subject_default);if(!r)return{};const{discussions:a}=await ed({board_id:r.id,focus_id:e,focus_type:"Subject",page:1,page_size:10},t);return{board:r,discussion:a.find(i=>i.focus_id===e&&i.focus_type==="Subject")}}function Es(e,t={},o){return wo("comments",{...t,discussion_id:e},o)}const As=20,nd="https://www.zooniverse.org/projects";function nr(e){const t=e.split("/").map(o=>encodeURIComponent(o)).join("/");return`${nd}/${t}/talk`}function od(e,t){return`${nr(e)}/${encodeURIComponent(t.board_id)}/${encodeURIComponent(t.id)}`}function sd(e,t){return`${nr(e)}/subjects/${encodeURIComponent(t)}`}function rd({projectSlug:e}){const t=U(x=>x.activeAnnotationId),{token:o}=Yt(),r=o==null?void 0:o.access_token,a=!!(t&&t!=="-1"&&t.startsWith("-")),i=t&&!t.startsWith("-")?t:null,[c,d]=l.useState({kind:"idle"}),[u,f]=l.useState(0),[m,p]=l.useState(!1),[h,g]=l.useState(null);l.useEffect(()=>{if(a){d({kind:"user-object"});return}if(!i){d({kind:"idle"});return}let x=!1;return d({kind:"loading"}),p(!1),g(null),(async()=>{try{const{board:w,discussion:j}=await td(i,r);if(x)return;if(!j){d({kind:"not-found",board:w,subjectId:i});return}const C=await Es(j.id,{page:1,page_size:As},r);if(x)return;d({kind:"loaded",discussion:j,comments:C.comments,nextPage:C.meta.comments.next_page})}catch(w){if(x)return;d({kind:"error",error:w instanceof Error?w.message:"Talk request failed"})}})(),()=>{x=!0}},[r,a,u,i]);const y=l.useCallback(async()=>{if(!(c.kind!=="loaded"||c.nextPage===null||m)){p(!0),g(null);try{const x=await Es(c.discussion.id,{page:c.nextPage,page_size:As},r);d(b=>b.kind!=="loaded"||b.discussion.id!==c.discussion.id?b:{...b,comments:[...b.comments,...x.comments],nextPage:x.meta.comments.next_page})}catch(x){g(x instanceof Error?x.message:"Could not load more comments")}finally{p(!1)}}},[r,m,c]),v=c.kind==="not-found"&&c.board?sd(e||c.board.project_slug,c.subjectId):void 0;return s.jsxs(Hl,{"aria-live":"polite",children:[s.jsx(Fl,{children:"Mini Talk"}),c.kind==="idle"&&s.jsx(Qe,{children:"Select a box to view its Talk discussion."}),c.kind==="user-object"&&s.jsx(Qe,{children:"Talk is not available for user-identified objects."}),c.kind==="loading"&&s.jsx(Qe,{children:"Loading discussion…"}),c.kind==="not-found"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{children:"No Talk posts exist for this box yet."}),v&&s.jsx(Cs,{type:"button",onClick:()=>window.open(v,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk about this box"})]}),c.kind==="error"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{role:"alert",children:"Could not load the Talk discussion."}),s.jsx(Qe,{children:c.error}),s.jsx(Is,{type:"button",onClick:()=>f(x=>x+1),children:"Retry"})]}),c.kind==="loaded"&&s.jsxs(s.Fragment,{children:[s.jsx(Wl,{children:s.jsx(Nl,{href:od(e||c.discussion.project_slug,c.discussion),target:"_blank",rel:"noreferrer",title:"Click to open in a separate window",children:c.discussion.title})}),c.comments.length===0?s.jsx(Qe,{children:"This discussion has no comments yet."}):s.jsx(Gl,{children:c.comments.map(x=>s.jsxs(Yl,{children:[s.jsxs(Kl,{children:[s.jsx("strong",{children:x.user_display_name||x.user_login}),s.jsx("time",{dateTime:x.created_at,children:new Date(x.created_at).toLocaleString()})]}),s.jsx(ql,{children:x.is_deleted?"This comment has been deleted.":x.body})]},x.id))}),c.nextPage!==null&&s.jsxs(s.Fragment,{children:[s.jsx(Is,{type:"button",onClick:y,disabled:m,children:m?"Loading…":"Load older comments"}),h&&s.jsx(Qe,{role:"alert",children:h})]}),s.jsx(Cs,{type:"button",onClick:()=>window.open(v,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk more about this box"})]})]})}function ad({projectSlug:e}){const{buildPanoptesClassification:t,subjectId:o}=U(y=>({buildPanoptesClassification:y.buildPanoptesClassification,subjectId:y.subjectId})),r="false"===!0,[a,i]=l.useState(!1),[c,d]=l.useState(!1),[u,f]=l.useState(null),m=async()=>{var x;const y=await t(go,ut);I.app("Classifications (Panoptes format):",y);const v=la();if(v){I.panoptes(JSON.stringify(y),v.access_token);const b=await xa(y,v.access_token);I.panoptes("Submission response:",b);const w=(x=y.annotations.find(j=>j.task==="rect-annotations"))==null?void 0:x.value;if(Array.isArray(w)){const j=w.flatMap(C=>typeof C=="object"&&C!==null&&"annotationId"in C&&typeof C.annotationId=="string"?[C.annotationId]:[]);Z.getState().markBoxesSubmitted(j)}U.getState().markWorkSubmitted(),d(!0)}},p=()=>{ks().length>0?i(!0):m()},h=async()=>{i(!1);for(const y of ks())await bo(y);await m()},g=()=>{i(!1),m()};return s.jsxs(s.Fragment,{children:[s.jsxs(zl,{children:[a&&s.jsxs(tr,{role:"alertdialog","aria-label":"Unsaved changes",children:["⚠️ You have edited one or more masks without marking them as ready to submit. Do you want to mark all of them as ready before submitting?",s.jsx(mn,{type:"button",onClick:h,children:"Mark all ready & submit"}),s.jsx(mn,{type:"button",onClick:g,children:"Submit anyway"}),s.jsx(mn,{type:"button",onClick:()=>i(!1),children:"Cancel"})]}),c&&s.jsxs(Zl,{role:"alertdialog","aria-label":"Classification submitted",children:[s.jsx("b",{children:"Thank you for your classification!"}),s.jsx("br",{}),'You can keep working on this image or click "Load next image" to load a new one.',s.jsx(mn,{type:"button",onClick:()=>d(!1),children:"Okay"})]}),u&&s.jsx(Vl,{"aria-label":"Dry-run classification preview",children:`DRY RUN - not submitted
${u}`}),s.jsxs(Ol,{onClick:p,children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"}),s.jsx("path",{d:"M14 3v5h4M8 14l2.5 2.5L16 11"})]}),s.jsx("span",{children:"Submit Classification"})]}),r]}),s.jsx(rd,{projectSlug:e})]})}async function Rs(e,t,o="",r={}){throw new Error("SAM2 segmentation is disabled")}function to(e){return new Promise((t,o)=>{const r=new Image;r.onload=()=>{const a=document.createElement("canvas");a.width=r.naturalWidth,a.height=r.naturalHeight;const i=a.getContext("2d");if(!i){o(new Error("Failed to get canvas context"));return}i.drawImage(r,0,0);const c=i.getImageData(0,0,a.width,a.height);t(c)},r.onerror=()=>o(new Error("Failed to load image from data URI")),r.src=e})}function no(e,t){return{type:"sam",modelId:t,...vi(e)}}function id(){const{token:e}=Yt(),t=l.useRef(null),[o,r]=l.useState(!1),a=uc(e==null?void 0:e.access_token),[i,c]=l.useState("modifier_brush"),[d,u]=l.useState(5),[f,m]=l.useState(5),[p,h]=l.useState("sam1-vit_b"),[g,y]=l.useState("none"),[v,x]=l.useState(!1),[b,w]=l.useState(!0),[j,C]=l.useState(!1),[E,A]=l.useState(!1),[D,B]=l.useState(void 0),[N,P]=l.useState(!1),[S,R]=l.useState(!1),[G,O]=l.useState(!1),[ne,T]=l.useState(!1),[_,z]=l.useState(!1),[H,M]=l.useState(!1),[V,J]=l.useState(void 0),[F,W]=l.useState(void 0),[X,q]=l.useState(void 0),K=l.useCallback(ae=>{if(A(ae),ae){const Se=Z.getState();Se.clearAnnotations(),Se.setSelectedAnnotationId(null)}},[]),de=Fi({onLoadingChange:K,drafts:a}),{imageUrl:oe,annotations:ge,undoLastAnnotation:$e,setDebugImage:be,setDebugMasks:me,setPerAnnotationMask:se,pushPerAnnotationMaskHistory:Ve,imageDimensions:Xe,activeAnnotationId:pt}=U();l.useEffect(()=>{ka("30908").then(ae=>{var ke,re;if(!ae)return;q(ae.slug),J(ae.display_name||"Defies definition"),W(ae.description||"Indescribable");const Se=((re=(ke=ae.links)==null?void 0:ke.avatar)==null?void 0:re.href)||null;Se&&va(Se).then(je=>{var te;B(((te=je.media)==null?void 0:te[0].src)||"https://zooniverse.github.io/panoptes/images/logo.png")})})},[]);const Rn=l.useCallback(async()=>{var je;if(!$e())return;const Se=U.getState().annotations,ke=pt||"-1",re=Se.filter(te=>te.type==="point"&&(te.annotationId||"-1")===ke).map(te=>{const Ce=te;return{x:Ce.x,y:Ce.y,label:Ce.label}});if(re.length===0){se(ke,null),be(null),me(null,null);return}if(oe)try{const te=await Rs(oe,re,"",{debug:v,imageSize:Xe??void 0,coordinateFix:g,modelId:p});if(v&&te.debug_url){if(be(te.debug_url),te.debug_masks&&te.mask_selection){const Ce=re.map(Ie=>({x:Ie.x,y:Ie.y,label:Ie.label}));me(te.debug_masks,te.mask_selection,te.debug_crop||void 0,Ce)}se(ke,null)}else if(be(null),me(null,null),(je=te.image)!=null&&je.url){const Ce=te.image.url;to(Ce).then(Ie=>{const ee=no(Ie,p),we=U.getState().perAnnotationMasks[ke];let pe=[],Ee=0;if(we){const ce=we.history.slice(0,we.historyIndex+1);pe=[...ce,ee],Ee=ce.length}else pe=[ee],Ee=0;const Ae=wn(pe,Ee)||Ie,De=dt(Ae);Ve(ke,ee,re),se(ke,De)}).catch(Ie=>{I.app("Failed to convert SAM mask to ImageData:",Ie),se(ke,Ce)})}}catch(te){I.app("SAM2 not available:",te)}},[oe,$e,se,be,me,Xe,g,v,p,pt,Ve]),Mn=l.useCallback(async(ae,Se,ke)=>{var te,Ce,Ie;if(!oe)return;const re=pt||"-1",je=[...ge.filter(ee=>ee.type==="point"&&(ee.annotationId||"-1")===re).map(ee=>{const we=ee;return{x:we.x,y:we.y,label:we.label}}),{x:ae,y:Se,label:ke}];if(je.length!==0)try{const ee=await Rs(oe,je,"",{debug:v,imageSize:Xe??void 0,coordinateFix:g,modelId:p});if(I.sam2("[handlePointClick] SAM response: %O",{debugMode:v,hasDebugUrl:!!ee.debug_url,hasDebugMasks:!!ee.debug_masks,maskSelection:ee.mask_selection,debugMasksLength:(te=ee.debug_masks)==null?void 0:te.length}),v){if(ee.debug_url){if(be(ee.debug_url),ee.debug_masks&&ee.mask_selection){I.debug("[handlePointClick] Setting debug masks: %d masks",ee.debug_masks.length);const we=je.map(pe=>({x:pe.x,y:pe.y,label:pe.label}));me(ee.debug_masks,ee.mask_selection,ee.debug_crop||void 0,we)}else I.debug("[handlePointClick] Debug masks missing: %O",{hasDebugMasks:!!ee.debug_masks,hasMaskSelection:!!ee.mask_selection});se(re,null)}else if(be(null),me(null,null),I.debug("Debug requested but no debug_url in response: %O",ee),(Ce=ee.image)!=null&&Ce.url){const we=ee.image.url;to(we).then(pe=>{const Ee=no(pe,p),Ae=U.getState().perAnnotationMasks[re];let De=[],ce=0;if(Ae){const at=Ae.history.slice(0,Ae.historyIndex+1);De=[...at,Ee],ce=at.length}else De=[Ee],ce=0;const Et=wn(De,ce)||pe,rt=dt(Et);Ve(re,Ee,je),se(re,rt)}).catch(pe=>{I.app("Failed to convert SAM mask to ImageData: %O",pe),se(re,we)})}}else if(be(null),me(null,null),(Ie=ee.image)!=null&&Ie.url){const we=ee.image.url;to(we).then(pe=>{const Ee=no(pe,p),Ae=U.getState().perAnnotationMasks[re];let De=[],ce=0;if(Ae){const at=Ae.history.slice(0,Ae.historyIndex+1);De=[...at,Ee],ce=at.length}else De=[Ee],ce=0;const Et=wn(De,ce)||pe,rt=dt(Et);Ve(re,Ee,je),se(re,rt)}).catch(pe=>{I.app("Failed to convert SAM mask to ImageData:",pe),se(re,we)})}}catch(ee){I.app("SAM2 not available:",ee)}},[oe,ge,se,be,me,Xe,g,v,p,pt,Ve]),[ft,_n]=l.useState("add"),[st,qt]=l.useState(1),[Ct,Tn]=l.useState(1),Dn=l.useRef(null),It=l.useMemo(()=>({brushSize:d,predModBrushSize:f,predModBrushMode:ft,selectedMaskOpacity:st,nonSelectedMaskOpacity:Ct,predModBrushRef:Dn}),[d,f,ft,st,Ct]),Zt=l.useCallback(ae=>{u(ae)},[]),Pn=l.useCallback(ae=>{_n(ae)},[]),Ge=l.useCallback(ae=>{m(ae)},[]);return s.jsxs(Ua,{children:[s.jsxs(La,{children:[s.jsx(Ga,{src:D,$loaded:N,onLoad:()=>P(!0)}),s.jsxs(Ba,{children:[s.jsx(za,{children:V}),s.jsx(Oa,{children:F})]}),s.jsx(Fa,{children:s.jsx(oi,{})}),s.jsxs(Ha,{children:[s.jsx(Ls,{}),s.jsx(Wi,{loader:de})]}),e&&s.jsxs(Wa,{children:[s.jsx(Qi,{drafts:a,disabled:E}),s.jsx(Xi,{drafts:a,disabled:E||a.clearing})]})]}),s.jsxs(Ya,{children:[s.jsxs(Ka,{children:[s.jsxs(Na,{children:[s.jsx(xs,{}),s.jsx(Ni,{disabled:!o,onClick:()=>{var ae;return(ae=t.current)==null?void 0:ae.startGuidance()}})]}),s.jsx(Bl,{tool:i,onToolChange:c,brushProps:It,showTool2Boxes:j,onToggleTool2Boxes:()=>C(ae=>!ae),onBrushSizeChange:Zt,onPredModBrushModeChange:Pn,modelId:p,onModelChange:h,showPoints:b,onShowPointsChange:w,onPredModBrushSizeChange:Ge,onSelectedMaskOpacityChange:qt,onNonSelectedMaskOpacityChange:Tn,coordinateFix:g,onCoordinateFixChange:y,debugCoords:v,onDebugCoordsChange:x})]}),s.jsx(qa,{children:s.jsx(er,{ref:t,onGuidanceAvailabilityChange:r,tool:i,brushProps:It,onPointClick:Mn,onUndo:Rn,showPoints:b,showTool2Boxes:j,isSubjectLoading:E,welcomeActions:s.jsxs(s.Fragment,{children:[s.jsx(xs,{}),s.jsx(Fs,{loader:de})]})})}),s.jsx(Za,{children:s.jsx(ad,{projectSlug:X})})]}),s.jsx(ts,{children:s.jsxs("p",{children:["This project's data is stored within the Zooniverse database and is governed by the Zooniverse Terms & Conditions (",s.jsx(kt,{href:"https://www.zooniverse.org/privacy",children:"User Agreement and Privacy Policy"})," and ",s.jsx(kt,{href:"https://www.zooniverse.org/security",children:"Security Policy"}),")."]})}),s.jsxs(ts,{children:[s.jsxs("p",{children:[s.jsx(Pt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/c9885821-ab6c-4d7b-9bf1-99c03a057743.png",style:{backgroundColor:"#fff"},$loaded:S,onLoad:()=>R(!0)}),s.jsx("br",{}),"This work is funded by NASA. Learn more about NASA Citizen Science Projects by following ",s.jsx(kt,{href:"https://science.nasa.gov/citizen-science/",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(Pt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/e0b1e0ef-d0f8-4ae8-846e-31cf47dc3556.png",$loaded:_,onLoad:()=>z(!0)}),s.jsx("br",{}),"This project makes use of Q1 data from European Space Agency's Euclid mission; learn more by following ",s.jsx(kt,{href:"https://www.cosmos.esa.int/web/euclid/euclid-q1-data-release",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(Pt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/46278779-bb06-4747-91f9-1e8ea5dd749b.png",$loaded:G,onLoad:()=>O(!0)}),s.jsx(Pt,{src:"https://thumbnails.zooniverse.org/200x/panoptes-uploads.zooniverse.org/project_attached_image/1817f12b-3dca-4d2b-bb7d-ccc18f882751.png",$loaded:ne,onLoad:()=>T(!0)}),s.jsx("br",{}),"ELSA: Euclid Legacy Science Advanced analysis tools (Grant Agreement no. 101135203) is funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or Innovate UK. Neither the European Union nor the granting authority can be held responsible for them. UK participation is funded through the UK Horizon guarantee scheme under Innovate UK grant 10093177."]}),s.jsxs("p",{children:[s.jsx(Pt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/6ccd5c0e-1edf-40c0-aac4-db826b04bbcb.png",$loaded:H,onLoad:()=>M(!0)}),s.jsx("br",{}),"We acknowledge partial support from NSF award OAC 2513443."]})]})]})}sa(document.getElementById("root")).render(s.jsx(l.StrictMode,{children:s.jsx(Ma,{children:s.jsx(id,{})})}));
