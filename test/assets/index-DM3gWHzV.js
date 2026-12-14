var Nr=Object.defineProperty;var Yr=(e,t,o)=>t in e?Nr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Bo=(e,t,o)=>Yr(e,typeof t!="symbol"?t+"":t,o);import{r as l,j as s,a as Ss,R as Oo,b as Gr}from"./vendor-react-CaQjHF3Y.js";import{g as no,h as js,G as Kr}from"./vendor-n4JLRFd3.js";import{u as w,f as bn}from"./vendor-styled-C6MM2jKt.js";import{I as hn,R as Cs,L as Pt,K as Ho,S as qr,a as Zr,G as Fo}from"./vendor-konva-Cww-hc5D.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const yn={BASE_URL:"https://krklw5qhvnewm2tgmsimbb3eva0twxkm.lambda-url.eu-north-1.on.aws",EXCHANGE_ENDPOINT:"/oauth/exchange",REFRESH_ENDPOINT:"/oauth/refresh"},At={AUTHORIZE_URL:"https://panoptes.zooniverse.org/oauth/authorize",CLIENT_ID:"LrhZwulhoxS3nplhpKg6cJb22Gilyjz3gaRGlubAtEk",REDIRECT_URI:"https://hughdickinson.github.io/test",SCOPES:["public","classification"]},Mt={BUFFER_SECONDS:300,MAX_RETRIES:3,RETRY_DELAY_BASE_MS:1e3},yt={TOKENS_KEY:"zoo_tokens"},Wo={CODE:"code"};function Vr(e,t){return!1}const Fe=e=>function(...o){if(!Vr())return;const r=new Date,i=`${r.toLocaleTimeString("en-US",{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}.${String(r.getMilliseconds()).padStart(3,"0")}`;console.log(`%c${e}%c [${i}]`,"color: #0099ff; font-weight: bold;","color: #888;",...o)},j={app:Fe("app:main"),canvas:Fe("app:canvas"),sam2:Fe("app:sam2"),store:Fe("app:store"),auth:Fe("app:auth"),debug:Fe("app:debug"),masks:Fe("app:masks"),annotationRenderer:Fe("app:annotationRenderer"),history:Fe("app:history"),panoptes:Fe("app:panoptes")};function oo(e){return!(typeof e!="object"||e===null||!("access_token"in e)||typeof e.access_token!="string"||!e.access_token.trim()||"refresh_token"in e&&e.refresh_token!==void 0&&typeof e.refresh_token!="string"||"expires_in"in e&&e.expires_in!==void 0&&(typeof e.expires_in!="number"||!Number.isFinite(e.expires_in)))}let Ut=null,xt=0;function No(e){if(Ut=e,e&&e.expires_in?xt=Date.now()+e.expires_in*1e3:xt=0,e){const t={...e,token_expires_at:xt};localStorage.setItem(yt.TOKENS_KEY,JSON.stringify(t))}else localStorage.removeItem(yt.TOKENS_KEY)}function Xr(){return Ut}function Jr(){try{const e=localStorage.getItem(yt.TOKENS_KEY);if(!e)return null;const t=JSON.parse(e);if(!oo(t))return console.error("Stored authentication data is invalid. Please log in again."),localStorage.removeItem(yt.TOKENS_KEY),Ut=null,xt=0,null;const o="token_expires_at"in t&&typeof t.token_expires_at=="number"?t.token_expires_at:0;if(o&&Date.now()>o)return localStorage.removeItem(yt.TOKENS_KEY),null;const r={access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in};return Ut=r,xt=o||0,r}catch(e){return j.auth("Failed to load token from storage:",e),null}}function Qr(){Ut=null,xt=0,localStorage.removeItem(yt.TOKENS_KEY)}function ea(e,t){const o=l.useRef(null),r=l.useRef(!1),{onTokenRefreshed:a,onRefreshFailed:i}=t,c=l.useCallback(async(p=0)=>{if(r.current)return j.auth("[useTokenRefresh] Refresh already in progress, skipping"),!1;if(!(e!=null&&e.refresh_token))return j.auth("[useTokenRefresh] No refresh token available"),p===0&&(i==null||i()),!1;r.current=!0;try{const f=`${yn.BASE_URL}${yn.REFRESH_ENDPOINT}`,y=await fetch(f,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refresh_token:e.refresh_token})});if(r.current=!1,!y.ok)throw new Error(`Refresh failed with status ${y.status}`);const h=await y.json();if(!oo(h))throw new Error("Refresh returned invalid authentication data");return a(h),j.auth("[useTokenRefresh] Token refreshed successfully"),!0}catch(f){if(r.current=!1,j.auth(`[useTokenRefresh] Token refresh error (attempt ${p+1}/${Mt.MAX_RETRIES}):`,f),p<Mt.MAX_RETRIES-1){const y=Math.pow(2,p)*Mt.RETRY_DELAY_BASE_MS;return j.auth(`[useTokenRefresh] Retrying refresh in ${y}ms...`),await new Promise(h=>setTimeout(h,y)),c(p+1)}else return j.auth(`[useTokenRefresh] Token refresh failed after ${Mt.MAX_RETRIES} attempts`),i==null||i(),!1}},[e,a,i]),u=l.useCallback(p=>{o.current&&clearTimeout(o.current);const f=Math.max(0,p-Mt.BUFFER_SECONDS);j.auth(`[useTokenRefresh] Scheduling refresh in ${f}s (token expires in ${p}s)`),f<=0?c():o.current=setTimeout(()=>{j.auth("[useTokenRefresh] Refresh deadline reached, refreshing token..."),c()},f*1e3)},[c]),d=l.useCallback(()=>{o.current&&(clearTimeout(o.current),o.current=null)},[]);return l.useEffect(()=>()=>{d()},[d]),{scheduleRefresh:u,refreshToken:c,cancelRefresh:d}}async function Ve(e,t,o={}){const{token:r,method:a="GET",body:i}=o,c={Accept:"application/vnd.api+json; version=1","Content-Type":a==="GET"||a==="HEAD"?"application/vnd.api+json; version=1":"application/json"};r&&(c.Authorization=`Bearer ${r}`);const u=`${e}${t}`;try{const d={method:a,headers:c};i&&(d.body=JSON.stringify(i));const p=await fetch(u,d);if(!p.ok){let f;try{const y=await p.json();f=y.detail??y.error??`HTTP ${p.status}`}catch{f=`HTTP ${p.status}`}throw new Error(`${a} ${t} failed: ${f}`)}return p.json()}catch(d){throw d instanceof Error?d:new Error(`API call failed: ${String(d)}`)}}function so(e){const t=new URLSearchParams;for(const[r,a]of Object.entries(e))a!==void 0&&t.set(r,a);const o=t.toString();return o?`?${o}`:""}const Ne="https://www.zooniverse.org/api",Ye="https://panoptes-staging.zooniverse.org/api",ro="30908",at="32554".trim()??"29070",wn=!1,Yo="138809".trim()||void 0,gn={staging:wn};Yo&&(gn.subjectSetId=Yo);function ta(e,t="application/vnd.api+json; version=1"){const o={Accept:"application/vnd.api+json; version=1","Content-Type":t};return e&&(o.Authorization=`Bearer ${e}`),o}async function na(e,t,o){const r=typeof o=="boolean"?{staging:o}:o??{},{staging:a=!1,subjectSetId:i}=r,c=a?Ye:Ne,u=so({workflow_id:e,subject_set_id:i});return(await Ve(c,`/subjects/queued${u}`,{token:t})).subjects??[]}const Xn=100;async function pn(e,t,o,r,a){var c;const i=[];for(let u=1;;u++){const d=so({...o,page_size:String(Xn),page:String(u)}),p=await Ve(e,`${t}${d}`,{token:a});i.push(...p[r]??[]);const f=(c=p.meta)==null?void 0:c[r];if(!(f!=null&&f.next_page))return i}}async function oa(e,t,o=!1){const r=o?Ye:Ne,a=await pn(r,"/subject_sets",{workflow_id:e},"subject_sets",t);if(a.length===0)return[];const i=await pn(r,"/set_member_subjects",{subject_set_id:a.map(d=>d.id).join(",")},"set_member_subjects",t),c=[...new Set(i.map(d=>d.links.subject))],u=new Map;for(let d=0;d<c.length;d+=Xn){const p=await pn(r,"/subjects",{id:c.slice(d,d+Xn).join(",")},"subjects",t);for(const f of p)u.set(f.id,f)}return c.map(d=>u.get(d)).filter(d=>!!d)}async function sa(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/subjects/${e}`,{token:t})).subjects)==null?void 0:i[0]}async function ra(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/workflows/${e}`,{token:t})).workflows)==null?void 0:i[0]}async function aa(e,t,o=!1){var i,c;return{id:((c=(i=(await Ve(o?Ye:Ne,"/classifications",{token:t,method:"POST",body:{classifications:e}})).classifications)==null?void 0:i[0])==null?void 0:c.id)??""}}async function ia(e,t,o,r,a=!1){const c=await pn(a?Ye:Ne,"/classifications",{subject_id:e,workflow_id:t,user_id:o,sort:"-created_at"},"classifications",r),u=c.filter(d=>{var p,f,y;return String((p=d.links)==null?void 0:p.user)===o&&String((f=d.links)==null?void 0:f.workflow)===t&&(((y=d.links)==null?void 0:y.subjects)??[]).map(String).includes(String(e))});return u.length!==c.length&&console.warn("Skipped classifications with missing or mismatched identity links"),u.sort((d,p)=>(p.created_at??"").localeCompare(d.created_at??"")),u}async function ca(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/users/${e}`,{token:t})).users)==null?void 0:i[0]}async function la(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/projects/${e}`,{token:t})).projects)==null?void 0:i[0]}async function da(e,t,o=!1){return await Ve(o?Ye:Ne,e,{token:t})}const et=no(e=>({user:null,isLoading:!1,error:null,setUser:t=>e({user:t,error:null}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),clearUser:()=>e({user:null,error:null})}));function kn(e){if(!e)return{header:{alg:"",typ:""},payload:{},signature:""};const[t,o,r]=e.split("."),a=i=>JSON.parse(atob(i.replace(/-/g,"+").replace(/_/g,"/")));return{header:a(t),payload:a(o),signature:r}}const ua={primary:"#00979d",primaryLight:"#addde0",secondary:"#0F191E",neutral:{light:"#DEE3E9",medium:"#A8B0B8",dark:"#667788"},success:"#1ED359",error:"#E45950",warning:"#CC9200",info:"#009B9B",text:{primary:"#0F191E",secondary:"#667788",light:"#A8B0B8",inverse:"#FFFFFF"},background:{default:"#F5F7FA",surface:"#FFFFFF",elevated:"#F5F7FA"},border:"#DEE3E9"},ha={fontFamily:'"Karla", Arial, sans-serif',fontWeight:{regular:400,medium:500,bold:700},size:{xs:"12px",sm:"14px",base:"16px","2xl":"24px"},lineHeight:{tight:1.2,normal:1.5},heading:{h1:{fontSize:"36px",letterSpacing:"0.01em"},h2:{fontSize:"28px"},h3:{fontSize:"24px"},h4:{fontSize:"20px"},h5:{fontSize:"18px"},h6:{fontSize:"16px"}}},ga={xs:"4px",sm:"8px",md:"12px",lg:"16px",xl:"24px"},pa={radius:{sm:"4px",base:"6px",lg:"8px",full:"9999px"},width:{thin:"1px"}},fa={sm:"0 1px 2px 0 rgba(0, 0, 0, 0.05)",md:"0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"},ma={base:"250ms ease-in-out"},n={colors:ua,typography:ha,spacing:ga,borders:pa,shadows:fa,transitions:ma},Go=w.div`
  display: inline-flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,ya=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
  flex-wrap: wrap;
`,_e=w.button`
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
`;w.input`
  display: none;
`;w.input`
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
`;const Bt=w.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.6);
`,Ot=w.div`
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
`,Ht=w.div`
  display: flex;
  justify-content: flex-end;
  gap: ${n.spacing.sm};
`,xa=w(Ot)`
  background: ${n.colors.error};
  border-color: ${n.colors.error};
`,Is=l.createContext({token:null,login:()=>{},logout:()=>{}}),ba=({children:e})=>{const[t,o]=l.useState(null),[r,a]=l.useState(null),i=l.useRef(null),c=l.useRef(!1);l.useEffect(()=>{var h;if(!r)return;const y=document.activeElement;return(h=i.current)==null||h.focus(),()=>{y instanceof HTMLElement&&y.isConnected&&y.focus()}},[r]),l.useEffect(()=>{(async()=>{var x,k,g;const m=(g=(k=(x=kn((t==null?void 0:t.access_token)||"").payload)==null?void 0:x.data)==null?void 0:k.id)==null?void 0:g.toString();if(!t||!m){et.getState().clearUser();return}try{et.getState().setLoading(!0);const b=await ca(m,t.access_token);j.auth("User details fetched:",b),et.getState().setUser(b)}catch(b){j.auth("Failed to fetch user details:",b),et.getState().setError(b instanceof Error?b.message:"Failed to fetch user details")}finally{et.getState().setLoading(!1)}})()},[t]),l.useEffect(()=>{const y=Jr();y&&(o(y),j.auth("[AuthContext] Token loaded from localStorage"))},[]);const{scheduleRefresh:u}=ea(t,{onTokenRefreshed:y=>{o(y),No(y)},onRefreshFailed:()=>{p()}});l.useEffect(()=>{t!=null&&t.expires_in&&u(t.expires_in)},[t==null?void 0:t.access_token,u]),l.useEffect(()=>{if(c.current)return;c.current=!0;const y=new URL(window.location.href),h=y.searchParams.get(Wo.CODE);h&&(y.searchParams.delete(Wo.CODE),window.history.replaceState(window.history.state,"",`${y.pathname}${y.search}${y.hash}`),(async()=>{try{const m=`${yn.BASE_URL}${yn.EXCHANGE_ENDPOINT}`,x=await fetch(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:h,redirect_uri:At.REDIRECT_URI})});if(!x.ok)throw new Error(`Token exchange failed with HTTP ${x.status}`);const k=await x.json();if(!oo(k))throw new Error("Token exchange returned invalid authentication data");o(k),No(k)}catch(m){console.error("Token exchange error:",m),a("Could not log in to Zooniverse. Please try again. If the problem continues, contact the project team.")}})())},[]);const d=()=>{const y=new URL(At.AUTHORIZE_URL);y.searchParams.set("response_type","code"),y.searchParams.set("client_id",At.CLIENT_ID),y.searchParams.set("redirect_uri",At.REDIRECT_URI),y.searchParams.set("scope",At.SCOPES.join(" ")),window.location.href=y.toString()},p=()=>{o(null),Qr(),et.getState().clearUser()},f=l.useMemo(()=>({token:t,login:d,logout:p}),[t]);return s.jsxs(Is.Provider,{value:f,children:[e,r&&Ss.createPortal(s.jsx(Bt,{children:s.jsxs(xa,{role:"alertdialog","aria-modal":"true","aria-label":"Login failed",onKeyDown:y=>{var h;y.key==="Escape"&&a(null),y.key==="Tab"&&(y.preventDefault(),(h=i.current)==null||h.focus())},children:[s.jsx("strong",{children:"Login failed"}),s.jsx("span",{children:r}),s.jsx(Ht,{children:s.jsx(_e,{ref:i,type:"button",onClick:()=>a(null),children:"Dismiss"})})]})}),document.body)]})},Ft=()=>l.useContext(Is),vn=w.button`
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
`,wa=w(vn)`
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
`;w(vn)`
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
`;w(vn)`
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
`;w(vn)`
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
`;const bt=w.button`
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
`;w.input`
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
`;w.select`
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
`;w.textarea`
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
`;const ka=w.label`
  display: block;
  font-family: ${n.typography.fontFamily};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.primary};
  margin-bottom: ${n.spacing.xs};
`;w.div`
  background-color: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  box-shadow: ${n.shadows.sm};
  transition: all ${n.transitions.base};

  &:hover {
    box-shadow: ${n.shadows.md};
  }
`;w.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${n.spacing.lg};
`;w.div`
  display: flex;
  flex-direction: ${e=>e.direction||"row"};
  align-items: ${e=>e.align||"center"};
  justify-content: ${e=>e.justify||"flex-start"};
  gap: ${e=>e.gap||n.spacing.md};
`;w.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.columns||1}, 1fr);
  gap: ${e=>e.gap||n.spacing.lg};
`;const wt=w.h1`
  font-family: ${n.typography.fontFamily};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.tight};
`;w(wt)`
  font-size: ${n.typography.heading.h1.fontSize};
  letter-spacing: ${n.typography.heading.h1.letterSpacing};
`;w(wt)`
  font-size: ${n.typography.heading.h2.fontSize};
`;const Es=w(wt)`
  font-size: ${n.typography.heading.h3.fontSize};
`;w(wt)`
  font-size: ${n.typography.heading.h4.fontSize};
`;w(wt)`
  font-size: ${n.typography.heading.h5.fontSize};
`;w(wt)`
  font-size: ${n.typography.heading.h6.fontSize};
`;const va=w.p`
  font-family: ${n.typography.fontFamily};
  font-size: ${e=>e.size||n.typography.size.base};
  font-weight: ${e=>e.weight||n.typography.fontWeight.regular};
  color: ${e=>e.color||n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.normal};
`;w(va)`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
`;const $a=w.div`
  background-color: ${e=>e.bg||n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.md};
`;w($a)`
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  min-width: 280px;
`;w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`;w.span`
  display: inline-flex;
  padding: ${n.spacing.xs} ${n.spacing.md};
  border-radius: ${n.borders.radius.full};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.medium};
  background-color: ${e=>{switch(e.variant){case"success":return n.colors.success;case"error":return n.colors.error;case"warning":return n.colors.warning;case"info":return n.colors.info;default:return n.colors.primary}}};
  color: ${n.colors.text.inverse};
`;w.hr`
  border: none;
  border-top: ${n.borders.width.thin} solid ${n.colors.border};
  margin: ${n.spacing.md} 0;
`;w.div`
  height: ${e=>e.size||n.spacing.md};
`;const Sa=w.div`
  min-height: 100vh;
  background-color: ${n.colors.background.default};
  color: ${n.colors.text.primary};
  font-family: ${n.typography.fontFamily};
  display: flex;
  flex-direction: column;
`,ja=w.header`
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
`,Ca=w.div`
  grid-area: title;
`,Ia=w.h1`
  margin: 0;
  font-size: ${n.typography.heading.h2.fontSize};
  font-weight: ${n.typography.fontWeight.medium};
`,Ea=w.p`
  margin: ${n.spacing.xs} 0 ${n.spacing.md};
  color: ${n.colors.neutral.light};
  font-size: ${n.typography.size.sm};
`,Aa=w.div`
  grid-area: controls;
  display: flex;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
  align-items: center;
`,Ma=w.div`
  grid-area: profile;
  display: flex;
  justify-content: flex-end;
`,Ra=w.div`
  grid-area: autosave;
  justify-self: end;
  display: flex;
  align-items: flex-start;
  gap: ${n.spacing.md};
`;w.div`
  display: flex;
  align-self: center;
  justify-content: center;
  padding: 0 ${n.spacing.lg};
`;const _a=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.md};
  margin: 0 0 ${n.spacing.sm} 0;
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,Ta=w.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  text-align: center;
  line-height: 1;
  padding: ${n.spacing.sm} ${n.spacing.lg};
  border-radius: ${n.borders.radius.base};
  background-color: ${n.colors.primary};
  color: ${n.colors.text.inverse};
  font-weight: ${n.typography.fontWeight.medium};
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    background-color: ${n.colors.primaryLight};
  }
`,Da=w.img`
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
`,Rt=w.img`
  // width: 4em;
  height: 4em;
  margin-right:20px;
  vertical-align: middle;
  // border-radius: 50%;
  object-fit: cover;
  background-color: ${n.colors.secondary};
  opacity: ${e=>e.$loaded?1:0};
  transition: opacity ${n.transitions.base};
`,Pa=w.main`
  display: flex;
  gap: ${n.spacing.xl};
  padding: ${n.spacing.xl};
  align-items: flex-start;
  flex: 1;
  min-width: 1400px;
  overflow: hidden;
`,La=w.aside`
  flex-shrink: 0;
  width: 15%;
  min-width: 280px;
`,Ua=w.section`
  flex: 1;
  min-width: 700px;
  overflow: visible;
  min-height: 70vh;
  background-color: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  box-shadow: ${n.shadows.sm};
`,za=w.aside`
  flex-shrink: 0;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.lg};
  max-height: calc(100vh - 120px);
  min-height: 0;
  overflow-y: auto;
`,Ko=w.header`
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
`,mt=w.a`
  color: ${n.colors.primary};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    color: ${n.colors.primaryLight};
  }
`,Ba=w.div`
  display: inline-block;
`,qo=wa,Oa="Login to Zooniverse",Ha="Logout of Zooniverse";function Zo({logout:e}){return s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M10 17v2a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v2"}),e?s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4",transform:"rotate(180 9.5 12)"}):s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4"})]})}function As(){const{token:e,login:t,logout:o}=Ft();return s.jsxs(Ba,{children:[!e&&s.jsxs(qo,{onClick:t,children:[s.jsx(Zo,{logout:!1}),s.jsx("span",{children:Oa})]}),e&&s.jsxs(qo,{onClick:o,children:[s.jsx(Zo,{logout:!0}),s.jsx("span",{children:Ha})]})]})}const Fa=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,Wa=w.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${n.colors.text.inverse};
`,Na=w.div`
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
`,Ya=w.span`
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.inverse};
  white-space: nowrap;
`,Vo=20;function Ga(){const{user:e,isLoading:t}=et();return!e||t?null:s.jsxs(Fa,{children:[e.avatar_url?s.jsx(Wa,{src:e.avatar_url,alt:e.display_name||e.login,title:e.display_name||e.login}):s.jsx(Na,{title:e.display_name||e.login,children:s.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",width:Vo,height:Vo,children:[s.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),s.jsx(Ya,{children:e.display_name||e.login})]})}const ie={detected:"#17eb81",userCreated:"#008cff",saved:"#c77dff",previouslyInspected:"#859cf6",previouslyAnnotated:"#ffcd44",repeatedlyAnnotated:"#ff9844"},Re={inProgress:[5,5],previouslyAnnotated:[]},Ka=[{color:ie.saved,label:"Saved box (ready to submit)"},{color:ie.previouslyInspected,label:"Previously inspected box"},{color:ie.previouslyInspected,label:"Seen this visit, not submitted"},{color:ie.previouslyInspected,label:"Previously inspected box with unsaved edits",dash:Re.inProgress},{color:ie.userCreated,label:"Volunteer-created box"},{color:ie.userCreated,label:"Volunteer-created box with unsaved edits",dash:Re.inProgress},{color:ie.previouslyAnnotated,label:"Box has one other classification",dash:Re.previouslyAnnotated},{color:ie.previouslyAnnotated,label:"Box has one other classification and unsaved edits",dash:Re.inProgress},{color:ie.repeatedlyAnnotated,label:"Box has several other classifications",dash:Re.previouslyAnnotated},{color:ie.repeatedlyAnnotated,label:"Box has several other classifications and unsaved edits",dash:Re.inProgress}],qa="https://caesar.zooniverse.org/graphql",On={bboxCounts:"bbox_per_rect_counter_launch".trim()||"bbox_per_rect_counter",userBboxes:"user_bbox_anno_reducer_launch".trim()||"user_bbox_anno_reducer",machineLearnt:"machineLearnt"},Hn={staging:wn,defaultToolSpec:{type:"rectangle",color:ie.detected,label:"Unknown artifact"}},Za=js`
    query FetchSubjectReductions($workflowId: ID!, $subjectId: ID!, $reducerKey: String!) {
        workflow(id: $workflowId) {
            subject_reductions(subjectId: $subjectId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`,Va=js`
    query FetchUserReductions($workflowId: ID!, $userId: ID!, $reducerKey: String) {
        workflow(id: $workflowId) {
            user_reductions(userId: $userId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`;function Xa(e,t){const o=qa;return new Kr(o,{headers:ta(e,"application/json")})}async function Xo(e,t,o,r,a){var i,c;if(!t){if(j.app("fetchCaesarReductions: reducerKey is required"),a!=null&&a.throwOnError)throw new Error("Caesar reducer key is required");return[]}try{if(!r||!o)throw new Error(`Invalid workflow or subject ID: workflowID=${r}, subjectID=${o}`);console.debug("Fetching Caesar reductions:",{workflowID:r,subjectID:o,reducerKey:t});const u=await e.request(Za,{workflowId:r,subjectId:o,reducerKey:t});if(console.debug("Caesar reductions response:",u),a!=null&&a.throwOnError&&!Array.isArray((i=u.workflow)==null?void 0:i.subject_reductions))throw new Error("Caesar subject reductions were not returned");return((c=u.workflow)==null?void 0:c.subject_reductions)??[]}catch(u){const d=u instanceof Error?u.message:String(u),p=u instanceof Error?u:{error:u};if(j.app(`Failed to fetch Caesar reductions for subject ${o}:`,{message:d,details:p,stack:u instanceof Error?u.stack:void 0}),a!=null&&a.throwOnError)throw u;return[]}}async function Ja(e,t,o,r,a){var i,c;try{if(!o||!t)throw new Error(`Invalid workflow or user ID: workflowID=${o}, userID=${t}`);const u=await e.request(Va,{workflowId:o,userId:t,reducerKey:r??null});if(a!=null&&a.throwOnError&&!Array.isArray((i=u.workflow)==null?void 0:i.user_reductions))throw new Error("Caesar user reductions were not returned");return((c=u.workflow)==null?void 0:c.user_reductions)??[]}catch(u){const d=u instanceof Error?u.message:String(u);throw j.app(`Failed to fetch Caesar user reductions for user ${t}:`,{message:d,details:u instanceof Error?u:{error:u},stack:u instanceof Error?u.stack:void 0}),u}}function Qa(e,t){return l.useMemo(()=>Xa(e),[e])}const Ze=[30,144,255],on={BRUSH_MODE:"add",BRUSH_RADIUS:20,ENABLE_BRUSH:!1,ADD_COLOR:`rgba(${Ze[0]},${Ze[1]},${Ze[2]},0.6)`},tt={STROKE_ALPHA:.2,SELECTED_ALPHA:.45,LINE_WIDTH_MULTIPLIER:4,STROKE_COVERAGE_THRESHOLD:128,LINE_CAP:"round",LINE_JOIN:"round"},sn={RED:30,GREEN:144,BLUE:255,ALPHA:.6};function ei(e){const{data:t,width:o,height:r}=e,a=o*r,i=new Uint8Array(a);for(let c=0,u=0;c<t.length;c+=4,u++)i[u]=t[c+3]>0?1:0;return i}function ti(e,t,o,r,a,i,c,u=[0,255,200]){const d=new Uint8ClampedArray(t*o*4);var p=0;for(let f=o-c;f<o-c+a;f++)for(let y=i;y<i+r;y++){const h=t*f+y,m=e[p];d[4*h]=u[0],d[4*h+1]=u[1],d[4*h+2]=u[2],d[4*h+3]=m>0?255*1:0,p++}return new ImageData(d,t,o)}function ni(e,t,o,r,a,i,c,u=[0,255,200]){const d=i,p=o-c,f=Math.max(0,d),y=Math.max(0,p),h=Math.min(t,d+r),m=Math.min(o,p+a);if(h<=f||m<=y)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const x=h-f,k=m-y,g=new ImageData(x,k);let b=!1;for(let $=y;$<m;$++){const I=($-p)*r,S=($-y)*x;for(let E=f;E<h;E++){const _=e[I+E-d],U=(S+E-f)*4;g.data[U]=u[0],g.data[U+1]=u[1],g.data[U+2]=u[2],g.data[U+3]=_>0?255:0,b||(b=_>0)}}return{imageData:b?g:new ImageData(1,1),bounds:b?{x:f,y,width:x,height:k}:null,canvasWidth:t,canvasHeight:o}}function rt(e){const t=document.createElement("canvas");t.width=e.width,t.height=e.height;const o=t.getContext("2d");if(!o)throw new Error("Failed to get canvas context");return o.putImageData(e,0,0),t.toDataURL("image/png")}function Jo(e){let t="";for(let o=0;o<e.length;o++)t+=String.fromCharCode(e[o]);return btoa(t)}function rn(e){const t=atob(e),o=new Uint8Array(t.length);for(let r=0;r<t.length;r++)o[r]=t.charCodeAt(r);return o}async function oi(e){const t=new CompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}async function Qo(e){const t=new DecompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}class zt{constructor(t,o,r,a="array",i="composite",c){Bo(this,"_preparedJson",null);this.width=t,this.height=o,this.mask=r,this.encoding=a,this.maskType=i,this.placement=c}get header(){const t=this.placement??{imageWidth:this.width,imageHeight:this.height,x0:0,y0:0};return{width:this.width,height:this.height,image_width:t.imageWidth,image_height:t.imageHeight,mask_x0:t.x0,mask_y0:t.y0}}async prepareForJson(){if(this.encoding==="array")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Array.from(this.mask)};else if(this.encoding==="base64")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Jo(this.mask)};else if(this.encoding==="gzip-base64"){const t=await oi(this.mask);this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Jo(t)}}}toJSON(){if(!this._preparedJson)throw new Error("CompressedMask must be prepared first: await mask.prepareForJson()");return this._preparedJson}static async decodeMaskArray(t){if(!t.mask||!t.mask_width||!t.mask_height||!t.image_width||!t.image_height)throw new Error(`Supplied JSON must contain \`mask\`, \`mask_width\`, \`mask_height\`, \`image_width\` and \`image_height\` attribute: ${JSON.stringify(t)}`);t.encoding||(t.encoding="gzip-base64");let o;if(t.encoding=="array")o=new Uint8Array(JSON.parse(t.mask));else if(t.encoding=="base64")o=rn(t.mask);else if(t.encoding=="gzip-base64")o=await Qo(rn(t.mask));else throw new Error(`Usupported encoding ${t.encoding} supplied`);return o}static async imageDatafromJSON(t){const o=await zt.decodeMaskArray(t);return ti(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...Ze])}static async maskSnapshotfromJSON(t){const o=await zt.decodeMaskArray(t);return ni(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...Ze])}static async snapshotFromExportedJSON(t){const{width:o,height:r,encoding:a,mask:i}=t,c=t.image_width===void 0&&t.image_height===void 0&&t.mask_x0===void 0&&t.mask_y0===void 0,u=c?o:t.image_width,d=c?r:t.image_height,p=c?0:t.mask_x0,f=c?0:t.mask_y0,y=k=>typeof k=="number"&&Number.isInteger(k)&&k>=0;if(!y(o)||!y(r)||!y(u)||!y(d)||u===0||d===0)throw new Error("Exported mask has invalid dimensions");if(o===0||r===0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:u,canvasHeight:d};if(!y(p)||!y(f)||p+o>u||f+r>d)throw new Error("Exported mask does not fit inside its image");let h;if(a==="array"&&Array.isArray(i))h=Uint8Array.from(i);else if(a==="base64"&&typeof i=="string")h=rn(i);else if(a==="gzip-base64"&&typeof i=="string")h=await Qo(rn(i));else throw new Error(`Unsupported exported mask encoding: ${String(a)}`);if(h.length!==o*r)throw new Error("Exported mask data does not match its dimensions");const m=new ImageData(o,r);let x=!1;for(let k=0;k<h.length;k++){const g=k*4;m.data[g]=Ze[0],m.data[g+1]=Ze[1],m.data[g+2]=Ze[2],m.data[g+3]=h[k]>0?255:0,x||(x=h[k]>0)}return x?{imageData:m,bounds:{x:p,y:f,width:o,height:r},canvasWidth:u,canvasHeight:d}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:u,canvasHeight:d}}}async function es(e,t="gzip-base64",o="composite"){const{bounds:r,canvasWidth:a,canvasHeight:i}=e,c=r?ei(e.imageData):new Uint8Array(0),u=new zt(r?r.width:0,r?r.height:0,c,t,o,{imageWidth:a,imageHeight:i,x0:(r==null?void 0:r.x)??0,y0:(r==null?void 0:r.y)??0});return await u.prepareForJson(),u}function ts(e,t,o,r){const a=e.createImageData(t.width,t.height);let i=Math.floor(o.x),c=Math.floor(o.y);const u=Math.floor(r.x),d=Math.floor(r.y),p=Math.abs(u-i),f=Math.abs(d-c),y=i<u?1:-1,h=c<d?1:-1;let m=p-f;for(;;){const x=i-t.x,k=c-t.y;if(x>=0&&x<t.width&&k>=0&&k<t.height&&(a.data[(k*t.width+x)*4+3]=255),i===u&&c===d)break;const g=2*m;g>-f&&(m-=f,i+=y),g<p&&(m+=p,c+=h)}return a}function si(e,t,o,r,a){e.width!==t.width&&(e.width=t.width),e.height!==t.height&&(e.height=t.height);const i=e.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to create brush coverage context");if(i.clearRect(0,0,t.width,t.height),a<=1)return ts(i,t,o,r);i.strokeStyle="#fff",i.lineWidth=a,i.lineCap=tt.LINE_CAP,i.lineJoin=tt.LINE_JOIN,i.beginPath(),i.moveTo(o.x-t.x,o.y-t.y),i.lineTo(r.x-t.x,r.y-t.y),i.stroke();const c=i.getImageData(0,0,t.width,t.height);for(let u=3;u<c.data.length;u+=4)if(c.data[u]>=tt.STROKE_COVERAGE_THRESHOLD)return c;return ts(i,t,o,r)}function ri(e,t,o,r){if(e.width!==t.width||e.height!==t.height)throw new Error("Brush coverage and mask dimensions do not match");const[a,i,c]=r,u=Math.floor(tt.SELECTED_ALPHA*255);for(let d=0;d<e.data.length;d+=4)t.data[d+3]<tt.STROKE_COVERAGE_THRESHOLD||(e.data[d]=o==="add"?a:0,e.data[d+1]=o==="add"?i:0,e.data[d+2]=o==="add"?c:0,e.data[d+3]=o==="add"?u:0)}function ns(e){const t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*([\d\.]+)?\)/);return t?[Number(t[1]),Number(t[2]),Number(t[3]),Math.floor(Number(t[4]??1)*255)]:[sn.RED,sn.GREEN,sn.BLUE,Math.floor(sn.ALPHA*255)]}function ai(e){if(e instanceof ImageData)return{data:e,width:e.width,height:e.height};const t=e.width||e.naturalWidth,o=e.height||e.naturalHeight,r=document.createElement("canvas");r.width=t,r.height=o;const a=r.getContext("2d");return a.drawImage(e,0,0),{data:a.getImageData(0,0,t,o),width:t,height:o}}function ii(e,t,o){const[r,a,i]=o,c=e.data,u=t.data;for(let d=0;d<c.length;d+=4){const p=u[d+3]||c[d+3];c[d]=r,c[d+1]=a,c[d+2]=i,c[d+3]=p}return e}function ci(e,t,o){const r=e.data,a=Math.floor(o*255);for(let i=0;i<r.length;i+=4)r[i+3]>0&&(r[i]=t[0],r[i+1]=t[1],r[i+2]=t[2],r[i+3]=a)}function li(e,t){const o=e.data,r=Math.floor(t*255);for(let a=0;a<o.length;a+=4)o[a+3]>0&&(o[a+3]=r)}function Jn(e,t){if(!e)return t;if(!t)return e;const o=Math.min(e.x,t.x),r=Math.min(e.y,t.y),a=Math.max(e.x+e.width,t.x+t.width),i=Math.max(e.y+e.height,t.y+t.height);return{x:o,y:r,width:a-o,height:i-r}}function Ms(e,t,o){const r=Math.max(0,Math.min(e.x,t)),a=Math.max(0,Math.min(e.y,o)),i=Math.max(r,Math.min(e.x+e.width,t)),c=Math.max(a,Math.min(e.y+e.height,o));return{x:r,y:a,width:i-r,height:c-a}}function ao(e){const{data:t,width:o}=e;let r=1/0,a=-1/0,i=1/0,c=-1/0;for(let u=3;u<t.length;u+=4)if(t[u]>0){const d=(u-3)/4,p=d%o,f=d/o|0;p<r&&(r=p),p>a&&(a=p),f<i&&(i=f),f>c&&(c=f)}return a<0||a===-1/0?null:{x:r,y:i,width:a-r+1,height:c-i+1}}function Rs(e,t){const o=new ImageData(t.width,t.height),r=e.data,a=o.data;for(let i=0;i<t.height;i++){const c=((t.y+i)*e.width+t.x)*4,u=i*t.width*4;a.set(r.subarray(c,c+t.width*4),u)}return o}function di(e,t,o,r){const a=r?Ms(r,t,o):{x:0,y:0,width:t,height:o};if(a.width<=0||a.height<=0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const i=e.getImageData(a.x,a.y,a.width,a.height),c=ao(i);if(!c)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const u={x:a.x+c.x,y:a.y+c.y,width:c.width,height:c.height};return{imageData:Rs(i,c),bounds:u,canvasWidth:t,canvasHeight:o}}function ui(e){const t=e.width,o=e.height,r=ao(e);return r?{imageData:Rs(e,r),bounds:r,canvasWidth:t,canvasHeight:o}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o}}function xn(e){const t=document.createElement("canvas");t.width=e.canvasWidth,t.height=e.canvasHeight;const o=t.getContext("2d");return e.bounds&&o.putImageData(e.imageData,e.bounds.x,e.bounds.y),o.getImageData(0,0,e.canvasWidth,e.canvasHeight)}function fn(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return j.masks(`[getSimpleComposite] modifier_brush at index=${o}, using snapshot directly`),xn(r);if(o===0)return j.masks("[getSimpleComposite] sam at index=0, single entry - expanding directly"),xn(e[0]);j.masks(`[getSimpleComposite] sam at index=${o}, OR-compositing ${o+1} entries`);const{canvasWidth:a,canvasHeight:i}=e[0],c=new Uint8ClampedArray(a*i*4);for(let u=0;u<=o&&u<e.length;u++){const d=e[u].bounds;if(!d)continue;const p=e[u].imageData.data;for(let f=0;f<d.height;f++){const y=f*d.width*4,h=((d.y+f)*a+d.x)*4;for(let m=0;m<d.width*4;m++)c[h+m]|=p[y+m]}}return new ImageData(c,a,i)}function mn(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return r;let a=null;for(let d=0;d<=o;d++)a=Jn(a,e[d].bounds);const{canvasWidth:i,canvasHeight:c}=e[0];if(!a)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:i,canvasHeight:c};const u=new ImageData(a.width,a.height);for(let d=0;d<=o;d++){const p=e[d],f=p.bounds;if(!f)continue;const y=p.imageData.data,h=f.x-a.x,m=f.y-a.y;for(let x=0;x<f.height;x++){const k=x*f.width*4,g=((m+x)*a.width+h)*4;for(let b=0;b<f.width*4;b++)u.data[g+b]|=y[k+b]}}return{imageData:u,bounds:a,canvasWidth:i,canvasHeight:c}}function hi(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1);return fn(e,o)}function io(e){return(e==null?void 0:e.status)==="in_progress"}function os(e,t){return(e.lastSavedHistoryIndex>=0||e.savedEmptyHistory)&&t===e.lastSavedHistoryIndex?"committed":"in_progress"}function co(e,t){const o=e.activePointsPerHistoryIndex;let a=o[t];if(!a){for(let i=Math.min(t-1,o.length-1);i>=0;i-=1)if(o[i]){a=o[i];break}}return a?a.map(i=>e.allSamPoints[i]).filter(i=>!!i):[]}function gi(e,t){return t.findIndex(o=>o.x===e.x&&o.y===e.y&&o.label===e.label)}function ss(e){const t={};for(const a of e.annotations){if(a.type!=="point")continue;const i=String(a.annotationId??"-1");t[i]=(t[i]??0)+1}const o=new Set([...Object.keys(e.perAnnotationMasks),...Object.keys(t)]),r=[];for(const a of[...o].sort()){const i=e.perAnnotationMasks[a],c=(i==null?void 0:i.status)??"untouched",u=t[a]??0;u===0&&c==="untouched"||r.push(`${a}:${c}:${(i==null?void 0:i.historyIndex)??-1}:${u}`)}return r.join("|")}const Fn=()=>({subjectId:null,imageUrl:null,imageDimensions:null,annotations:[],taskAnswers:{},debugImageUrl:null,debugMasks:null,maskSelectionInfo:null,debugCrop:null,debugPrompts:null,finishedAt:null,perAnnotationMasks:{},activeAnnotationId:null,globalCompositeMask:null,compositeExcludingActiveMask:null,userRects:{},nextUserRectId:-2,submittedWorkSignature:null,isRestoringWork:!1,startedAt:new Date().toISOString()}),L=no((e,t)=>({...Fn(),setSubject:(o,r,a)=>e({...Fn(),subjectId:o,imageUrl:r,imageDimensions:a??null,startedAt:new Date().toISOString()}),addAnnotation:o=>e(r=>({annotations:[...r.annotations,{...o,id:crypto.randomUUID()}]})),removeAnnotation:o=>e(r=>({annotations:r.annotations.filter(a=>(a.id??"")!==o)})),undoLastAnnotation:()=>{const{annotations:o}=t();if(o.length===0)return;const r=o[o.length-1];return e({annotations:o.slice(0,-1)}),r},clearAnnotations:(o,r)=>e(a=>{if(o===void 0&&r===void 0)return{annotations:[],debugImageUrl:null};const i=r?Array.isArray(r)?r:[r]:null;return{annotations:a.annotations.filter(u=>!!(i&&!i.includes(u.type)||o!==void 0&&(u.annotationId??"-1")!==o))}}),clearSamPoints:o=>e(r=>{const a=r.annotations.filter(i=>i.type==="point"&&(i.annotationId||"-1")===o).length;return j.history(`[clearSamPoints] annotationId=${o}, pointsCleared=${a}`),{annotations:r.annotations.filter(i=>!(i.type==="point"&&(i.annotationId||"-1")===o))}}),setTaskAnswer:(o,r)=>e(a=>({taskAnswers:{...a.taskAnswers,[o]:r}})),setDebugImage:o=>e({debugImageUrl:o}),setDebugMasks:(o,r,a,i)=>e({debugMasks:o,maskSelectionInfo:r,debugCrop:a||null,debugPrompts:i||null}),setActiveAnnotation:o=>e({activeAnnotationId:o}),setPerAnnotationMask:(o,r,a=null)=>e(i=>({perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...i.perAnnotationMasks[o]||{history:[],historyIndex:-1,lastSavedHistoryIndex:-1},maskUrl:r,maskBounds:a}}})),setGlobalCompositeMask:o=>e({globalCompositeMask:o}),setCompositeExcludingActiveMask:o=>e({compositeExcludingActiveMask:o}),pushPerAnnotationMaskHistory:(o,r,a)=>e(i=>{var h,m,x;const c=i.perAnnotationMasks[o]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},u=c.history.slice(0,c.historyIndex+1),d=u.length+1,p=u.length;j.store(`[pushPerAnnotationMaskHistory] annotationId=${o}, type=${r.type}, newHistoryLength=${d}, historyIndex=${p}`);const f=a??(r.type==="sam"?i.annotations.filter(k=>k.type==="point"&&String(k.annotationId??"-1")===String(o)).map(k=>({x:k.x,y:k.y,label:k.label})):void 0);let y=c.samPointHistory;if(f){let k=[...((h=c.samPointHistory)==null?void 0:h.allSamPoints)??[]];const g=f.map(S=>{const E=gi(S,k);return E!==-1?E:(k.push(S),k.length-1)}),$=[...((x=(m=c.samPointHistory)==null?void 0:m.activePointsPerHistoryIndex)==null?void 0:x.slice(0,c.historyIndex+1))??[]],I=$.length>0?$[$.length-1]:[];for(;$.length<p;)$.push([...I]);y={allSamPoints:k,activePointsPerHistoryIndex:[...$,g]},j.history(`[pushPerAnnotationMaskHistory] samPointHistory updated, historyIndex=${p}, pointCount=${f.length}, poolSize=${k.length}`)}else if(c.samPointHistory){const g=[...c.samPointHistory.activePointsPerHistoryIndex.slice(0,c.historyIndex+1)],b=g.length>0?g[g.length-1]:[];for(;g.length<p;)g.push([...b]);y={allSamPoints:c.samPointHistory.allSamPoints,activePointsPerHistoryIndex:[...g,[...b]]}}return{perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...c,history:[...u,r],historyIndex:p,samPointHistory:y,status:"in_progress"}}}}),pushPerAnnotationMaskHistoryBatch:o=>e(r=>{const a={...r.perAnnotationMasks};for(const{annotationId:i,entry:c,maskUrl:u,toolIndex:d}of o){const p=a[i]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},f=p.history.slice(0,p.historyIndex+1);a[i]={...p,history:[...f,c],historyIndex:f.length,maskUrl:u!==void 0?u:p.maskUrl,maskBounds:c.bounds,toolIndex:d??p.toolIndex}}return j.store(`[pushPerAnnotationMaskHistoryBatch] Pushed ${o.length} entries in a single update`),{perAnnotationMasks:a}}),undoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex<0)return j.store(`[undoPerAnnotationMask] annotationId=${o}, cannotUndo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"})`),null;const i=a.historyIndex-1;j.store(`[undoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,u=null;if(i>=0){const d=mn(a.history,i);d&&(c=rt(d.imageData),u=d.bounds)}return e(d=>({perAnnotationMasks:{...d.perAnnotationMasks,[o]:{...d.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:u,status:os(d.perAnnotationMasks[o],i)}}})),j.history(`[undoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),i>=0?a.history[i]:null},redoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex>=a.history.length-1)return j.store(`[redoPerAnnotationMask] annotationId=${o}, cannotRedo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"}, historyLength=${(a==null?void 0:a.history.length)??"N/A"})`),null;const i=a.historyIndex+1;j.store(`[redoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,u=null;if(i<a.history.length){const d=mn(a.history,i);d&&(c=rt(d.imageData),u=d.bounds)}return e(d=>({perAnnotationMasks:{...d.perAnnotationMasks,[o]:{...d.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:u,status:os(d.perAnnotationMasks[o],i)}}})),j.history(`[redoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),a.history[i]},syncAnnotationsToHistoryIndex:o=>{e(r=>{j.history("[syncAnnotationsToHistoryIndex] Called");const a=r.perAnnotationMasks[o];if(!(a!=null&&a.samPointHistory))return j.history("[syncAnnotationsToHistoryIndex] No SAM point history"),r;const i=co(a.samPointHistory,a.historyIndex);j.history(`[syncAnnotationsToHistoryIndex] annotationId=${o}, historyIndex=${a.historyIndex}, activePointsCount=${i.length}`);const c=r.annotations.filter(p=>!(p.type==="point"&&(p.annotationId||"-1")===o)),u=r.annotations.length-c.length,d=i.map((p,f)=>({type:"point",x:p.x,y:p.y,label:p.label,annotationId:o,id:`${o}-point-${f}`}));return j.history(`[syncAnnotationsToHistoryIndex] removed=${u} points, adding=${d.length} points`),{...r,annotations:[...c,...d]}})},saveMask:o=>e({activeAnnotationId:null}),markPerAnnotationMaskSaved:o=>e(r=>{const a=r.perAnnotationMasks[o];return a?{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{...a,lastSavedHistoryIndex:a.historyIndex,savedEmptyHistory:a.historyIndex===-1,status:"committed"}}}:r}),clearPerAnnotationMaskHistory:o=>e(r=>(j.store(`[clearPerAnnotationMaskHistory] Clearing all history for ${o}`),{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1,status:"untouched"}}})),addUserRect:o=>{const r=t(),a=String(r.nextUserRectId);return e(i=>({userRects:{...i.userRects,[a]:{...o,markLabel:"Volunteer-defined object",markColour:ie.userCreated,markStroke:"dashed"}},nextUserRectId:i.nextUserRectId-1})),j.store(`[addUserRect] Created rect ${a}: x=${o.x}, y=${o.y}, width=${o.width}, height=${o.height}`),a},updateUserRect:(o,r)=>{e(a=>{const i=a.userRects[o];return{userRects:{...a.userRects,[o]:{...i,...r}}}}),j.store(`[updateUserRect] Updated rect ${o}: x=${r.x}, y=${r.y}, width=${r.width}, height=${r.height}`)},removeUserRect:o=>{e(r=>{const{[o]:a,...i}=r.userRects,{[o]:c,...u}=r.perAnnotationMasks;return{userRects:i,perAnnotationMasks:u,annotations:r.annotations.filter(d=>String(d.annotationId??"-1")!==o),activeAnnotationId:r.activeAnnotationId===o?null:r.activeAnnotationId}}),j.store(`[removeUserRect] Removed rect ${o}`)},clearUserRects:()=>{e({userRects:{},nextUserRectId:-2}),j.store("[clearUserRects] Cleared all user rects")},buildPanoptesAnnotations:async()=>{const{annotations:o,taskAnswers:r,perAnnotationMasks:a,userRects:i}=t(),c=[],u=[],d=new Set(o.filter(y=>y.type==="point").map(y=>String(y.annotationId??"-1"))),p=new Set([...Object.keys(a).map(y=>String(y)),...d]);for(const y of p){const h=a[y],x=o.filter(S=>S.type==="point"&&String(S.annotationId??"-1")===y).map((S,E)=>({x:S.x,y:S.y,label:S.label,pointId:E})),k=h!=null&&h.samPointHistory?{allSamPoints:h.samPointHistory.allSamPoints,activePointsPerHistoryIndex:h.samPointHistory.activePointsPerHistoryIndex}:{allSamPoints:x.map(({x:S,y:E,label:_})=>({x:S,y:E,label:_})),activePointsPerHistoryIndex:x.length>0?[x.map((S,E)=>E)]:[]},g=(h==null?void 0:h.status)??"untouched";if(x.length===0&&g==="untouched")continue;let b="",$="";if(h&&h.history.length>0){const S=h.history.slice(0,h.historyIndex+1);for(let E=S.length-1;E>=0;E--){const _=S[E];if(_.type==="sam"){b=await es(_,"gzip-base64","sam"),$=_.modelId;break}}}let I="";if(h&&h.history.length>0){const S=h.history.slice(0,h.historyIndex+1),E=h.historyIndex===-1?{imageData:new ImageData(1,1),bounds:null,canvasWidth:h.history[0].canvasWidth,canvasHeight:h.history[0].canvasHeight}:mn(S,h.historyIndex);E&&(I=await es(E,"gzip-base64","composite"))}u.push({annotationId:y,samPoints:x,samPointHistory:k,latestSamMask:b,compositeMask:I,samModelId:$,status:g==="untouched"?"in_progress":g,...(h==null?void 0:h.toolIndex)!==void 0?{toolIndex:h.toolIndex}:{},...i[y]?{userRect:i[y]}:{}})}u.length>0&&c.push({task:"rect-annotations",value:u});let f=0;return o.forEach(y=>{y.type!=="point"&&c.push({task:`drawing-${f++}`,value:pi(y)})}),Object.entries(r).forEach(([y,h])=>{c.push({task:y,value:h})}),c},buildPanoptesClassification:async(o=ro,r=at)=>{if(!o||!r)throw new Error("Project ID and Workflow ID are required to build classification");const{subjectId:a,startedAt:i}=t();if(!a)throw new Error("No subject is set for classification");return{metadata:{user_agent:navigator.userAgent,started_at:i,finished_at:new Date().toISOString(),user_language:navigator.language,workflow_version:"1.1"},annotations:await t().buildPanoptesAnnotations(),links:{subjects:t().subjectId?[t().subjectId]:[],workflow:r,project:o}}},setRestoringWork:o=>e({isRestoringWork:o}),restoreRect:({annotationId:o,entries:r,maskUrl:a,samPoints:i,status:c,toolIndex:u,userRect:d})=>e(p=>{const f=p.perAnnotationMasks[o],y=f?f.history.slice(0,f.historyIndex+1):[],h=[...y,...r],m=h.length-1,x=h[m],k=i.length>0?{allSamPoints:i,activePointsPerHistoryIndex:h.map(($,I)=>I>=y.length||y.length===0?i.map((S,E)=>E):[])}:f==null?void 0:f.samPointHistory,g=p.annotations.filter($=>!($.type==="point"&&String($.annotationId??"-1")===o)),b=i.map($=>({type:"point",x:$.x,y:$.y,label:$.label,annotationId:o,id:crypto.randomUUID()}));return{annotations:[...g,...b],perAnnotationMasks:{...p.perAnnotationMasks,[o]:{...f??{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},history:h,historyIndex:m,lastSavedHistoryIndex:m,savedEmptyHistory:c==="committed"&&m===-1,maskUrl:a,maskBounds:(x==null?void 0:x.bounds)??null,toolIndex:u??(f==null?void 0:f.toolIndex),samPointHistory:k,status:c}},...d?{userRects:{...p.userRects,[o]:d},nextUserRectId:Math.min(p.nextUserRectId,Number(o)-1)}:{}}}),markWorkSubmitted:()=>e({submittedWorkSignature:ss(t())}),hasUnsubmittedWork:()=>{const o=t(),r=ss(o);return r!==""&&r!==o.submittedWorkSignature},reset:()=>e(Fn())}));function pi(e){switch(e.type){case"point":return{type:"point",x:e.x,y:e.y,label:e.label};case"polyline":return{type:"polyline",points:e.points};case"brush":return{type:"brush",strokes:e.strokes};case"sam2_mask":return{type:"sam2_mask",prompts:e.prompts,maskUrl:e.maskUrl};default:return e}}const K=no(e=>({annotations:[],workflowBoxTypes:[],previouslyInspectedBoxIds:[],seenBoxIds:[],selectedAnnotationId:null,isLoading:!1,error:null,guidanceError:null,setAnnotations:t=>e({annotations:t,error:null}),setWorkflowBoxTypes:t=>e({workflowBoxTypes:t}),setGoodBoxColor:t=>e({goodBoxColor:t}),setPreviouslyInspectedBoxIds:t=>e({previouslyInspectedBoxIds:[...new Set(t.filter(o=>o!=="-1"))]}),markBoxesSubmitted:t=>e(o=>({previouslyInspectedBoxIds:[...new Set([...o.previouslyInspectedBoxIds,...t.filter(r=>r!=="-1")])]})),markBoxSeen:t=>e(o=>({seenBoxIds:o.seenBoxIds.includes(t)?o.seenBoxIds:[...o.seenBoxIds,t]})),clearAnnotations:()=>e({annotations:[],workflowBoxTypes:[],goodBoxColor:void 0,previouslyInspectedBoxIds:[],seenBoxIds:[],error:null,guidanceError:null}),setSelectedAnnotationId:t=>e({selectedAnnotationId:t}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),setGuidanceError:t=>e({guidanceError:t})})),_s="rect-annotations",rs="Volunteer-defined object";function nt(e){return typeof e=="object"&&e!==null}function it(e){return typeof e=="number"&&Number.isFinite(e)}function Ts(e){return Array.isArray(e)?e.flatMap(t=>!nt(t)||!it(t.x)||!it(t.y)?[]:t.label!==0&&t.label!==1?[]:[{x:t.x,y:t.y,label:t.label}]):[]}function fi(e){return e==="committed"?"committed":"in_progress"}async function Qn(e){if(!nt(e))return null;try{return await zt.snapshotFromExportedJSON(e)}catch(t){return console.warn("Could not decode a previously saved mask; skipping it",t),null}}function mi(e,t){const o=e.userRect;if(nt(o)&&[o.x,o.y,o.width,o.height].every(it))return{x:o.x,y:o.y,width:o.width,height:o.height,markLabel:typeof o.markLabel=="string"?o.markLabel:rs,markColour:typeof o.markColour=="string"?o.markColour:ie.userCreated,markStroke:typeof o.markStroke=="string"?o.markStroke:"solid"};if(t)return{...t,markLabel:rs,markColour:ie.userCreated,markStroke:"solid"}}function as(e,t){if(!(e!=null&&e.bounds))return e;const{imageData:o}=e;let r=!0;for(let p=3;p<o.data.length;p+=4)if(o.data[p]===0){r=!1;break}if(r)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight};if(!t||![t.x,t.y,t.width,t.height].every(Number.isFinite)||t.width<=0||t.height<=0)return e;const a=Math.ceil(t.x-.5),i=Math.ceil(t.y-.5),c=Math.ceil(t.x+t.width-.5),u=Math.ceil(t.y+t.height-.5);if(a<0||i<0||c>e.canvasWidth||u>e.canvasHeight||c<=a||u<=i)return e;const{bounds:d}=e;if(d.x>a||d.y>i||d.x+d.width<c||d.y+d.height<u)return e;for(let p=0;p<d.height;p++)for(let f=0;f<d.width;f++){const y=d.x+f>=a&&d.x+f<c&&d.y+p>=i&&d.y+p<u;if(o.data[(p*d.width+f)*4+3]>0!==y)return e}return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight}}function is(e){if(!(e!=null&&e.bounds))return!1;for(let t=3;t<e.imageData.data.length;t+=4)if(e.imageData.data[t]===0)return!1;return!0}function cs(e){return e==null?"[]":!Array.isArray(e)||e.some(t=>!nt(t)||!it(t.x)||!it(t.y)||t.label!==0&&t.label!==1)?null:JSON.stringify(Ts(e))}async function yi(e,t,o){if(!is(t)||!(t!=null&&t.bounds))return null;const r=cs(e.samPoints);if(r===null)return null;for(const a of o){const i=a.find(d=>d.task===_s);if(!Array.isArray(i==null?void 0:i.value))continue;const c=i.value.find(d=>nt(d)&&String(d.annotationId)===String(e.annotationId));if(!nt(c))continue;const u=await Qn(c.compositeMask);if(!(u!=null&&u.bounds)||cs(c.samPoints)!==r||u.canvasWidth!==t.canvasWidth||u.canvasHeight!==t.canvasHeight||u.bounds.x!==t.bounds.x||u.bounds.y!==t.bounds.y||u.bounds.width!==t.bounds.width||u.bounds.height!==t.bounds.height)break;if(!is(u))return u}return null}async function xi(e,t=new Map,o=[]){var i;const r=e.find(c=>c.task===_s);if(!r||!Array.isArray(r.value))return[];const a=[];for(const c of r.value){if(!nt(c)||typeof c.annotationId!="string"&&typeof c.annotationId!="number")continue;const u=String(c.annotationId),d=await Qn(c.latestSamMask),p=await Qn(c.compositeMask),f=Ts(c.samPoints),y=Number(u)<-1,h=y?mi(c,((i=p??d)==null?void 0:i.bounds)??null):void 0;if(y&&!h)continue;const m=y?nt(c.userRect)&&[c.userRect.x,c.userRect.y,c.userRect.width,c.userRect.height].every(it)?h:void 0:t.get(u),x=as(d,m),g=await yi(c,p,o)??as(p,m),b=g??x,$=[];x&&$.push({type:"sam",modelId:typeof c.samModelId=="string"&&c.samModelId?c.samModelId:"sam2",...x}),g?$.push({type:"modifier_brush",mode:"restored",...g}):x&&x!==d&&$.push({type:"modifier_brush",mode:"restored",...x}),!($.length===0&&f.length===0&&!y)&&a.push({annotationId:u,entries:$,maskUrl:b!=null&&b.bounds?rt(b.imageData):null,samPoints:f,status:fi(c.status),toolIndex:it(c.toolIndex)?c.toolIndex:void 0,userRect:h})}return a}function $n(e,t,o,r){const a=o/2,i=r/2;return{x:e-a,y:t-i,width:o,height:r}}function ls(e,t){return{x:e+32+-5,y:t+32+-5}}function bi(e,t,o){return Promise.resolve().then(()=>{var a;const r=(a=kn(o).payload.data)==null?void 0:a.id;if(r==null)throw new Error("Token has no user ID");return ia(e,t,String(r),o,wn)}).catch(r=>(console.warn("Could not check for previous work",r),null))}async function wi(e,t){if(t.length===0)return!0;try{const o=new Map(K.getState().annotations.flatMap(u=>u.toolType==="rectangle"?[[String(u.markId),$n(u.x_center,u.y_center,u.width,u.height)]]:[])),r=await xi(t[0].annotations??[],o,t.slice(1).map(u=>u.annotations??[]));if(L.getState().subjectId!==e)return!1;const{restoreRect:a,markWorkSubmitted:i}=L.getState(),c=[];for(const u of r){const d=Number(u.annotationId)<-1;!d&&u.annotationId!=="-1"&&!o.has(u.annotationId)||(a(u),!d&&u.annotationId!=="-1"&&c.push(u.annotationId))}return c.length>0&&K.getState().markBoxesSubmitted(c),i(),!0}catch(o){return console.warn("Could not restore previous work",o),!1}}function ki(e){return new Promise((t,o)=>{const r=new FileReader;r.onload=()=>{typeof r.result=="string"?t(r.result):o(new Error("Failed to encode Caesar mask image"))},r.onerror=()=>o(r.error??new Error("Failed to read Caesar mask image")),r.readAsDataURL(e)})}async function vi(e){if(e.length===0)return[];const t=new Worker(new URL("/test/assets/caesarMask.worker-CIjqmtMu.js",import.meta.url),{type:"module"});try{const o=await new Promise((r,a)=>{t.onmessage=({data:i})=>{if("error"in i){a(new Error(i.error));return}r(i.results)},t.onerror=i=>a(new Error(i.message||"Caesar mask worker failed")),t.postMessage({marks:e})});return await Promise.all(o.map(async({pixels:r,pixelWidth:a,pixelHeight:i,bounds:c,canvasWidth:u,canvasHeight:d,png:p})=>({snapshot:{imageData:new ImageData(r,a,i),bounds:c,canvasWidth:u,canvasHeight:d},maskUrl:await ki(p)})))}finally{t.terminate()}}function $i(e){const t=new Set,o=r=>{if(Array.isArray(r)){r.forEach(o);return}if(typeof r!="object"||r===null)return;const a=r,i=a.bbox_keys,c=a.bbox_num_masks;if(Array.isArray(i)&&Array.isArray(c)){i.forEach((u,d)=>{const p=Number(c[d]);typeof u=="string"&&u!=="-1"&&Number.isFinite(p)&&p>0&&t.add(u)});return}if("data"in a){o(a.data);return}for(const[u,d]of Object.entries(a)){const p=typeof d=="number"?d:Number(d);u!=="-1"&&Number.isFinite(p)&&p>0&&t.add(u)}};return e.forEach(r=>o(r.data)),[...t]}const Si={maxRetries:3,retryDelayMs:1e3};function ji(e){return e.reduce((t,o)=>((Array.isArray(o.data)?o.data:[o.data]).forEach(a=>{const i=a,c=typeof i=="object"&&i!==null&&"data"in i?i.data:i,u=typeof c=="object"&&c!==null?c:{},d=Array.isArray(u.bbox_keys)?u.bbox_keys:[],p=Array.isArray(u.bbox_num_masks)?u.bbox_num_masks:[];d.forEach((f,y)=>{if(typeof f!="string")return;const h=p[y],m=typeof h=="number"?h:Number(h);t[f]=Number.isFinite(m)?m:0})}),t),{})}function Ci(e,t,o,r=Si){const a=l.useRef(e),i=l.useRef(o),c=L(p=>p.pushPerAnnotationMaskHistoryBatch);l.useEffect(()=>{a.current=e},[e]),l.useEffect(()=>{i.current=o},[o]);const u=l.useCallback(async(p,f,y)=>{const h=[],m=p.flatMap(x=>(Array.isArray(x.data)?x.data:[x.data]).flatMap(g=>(Array.isArray(g==null?void 0:g.data)?g.data??[]:[]).map($=>{var B,G;const I=$.taskIndex??0,S=$.toolIndex??0;if(S<1)return{toolType:"hidden"};const _=(f==null?void 0:f.tasks)&&Object.keys(f.tasks).length>0?{...Hn.defaultToolSpec,...(G=(B=f.tasks[`T${I}`])==null?void 0:B.tools)==null?void 0:G[S]}:Hn.defaultToolSpec,M=$.markId?String($.markId):crypto.randomUUID(),U=$.x_center,O=$.y_center,R=$.mask_width,C=$.mask_height,A=typeof U=="number"&&typeof O=="number"&&typeof R=="number"&&typeof C=="number",H=$.mask??"";return H.length?h.push({annotationId:M,toolIndex:S,mark:$}):j.panoptes(`[Caesar] No mask supplied for annotation ${M}`),(_==null?void 0:_.type)==="rectangle"&&A?{toolType:"rectangle",x_center:U,y_center:O,width:R,height:C,markId:M,toolIndex:S,previousAnnotationCount:y[M]??0,markColour:_.color,markLabel:_.label,mask:H}:{toolType:"custom",data:void 0}}).filter($=>$.toolType!="hidden")));if(h.length>0){const k=(await vi(h.map(({mark:g})=>g))).map(({snapshot:g,maskUrl:b},$)=>({annotationId:h[$].annotationId,entry:{type:"sam",modelId:"sam2",...g},maskUrl:b,toolIndex:h[$].toolIndex}));c(k)}return m},[c]);return l.useCallback(async p=>{if(!a.current||!i.current){const y="Cannot process Caesar reductions: missing caesarClient or accessToken";console.debug(y),K.getState().setError(y),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.");return}K.getState().setLoading(!0),K.getState().setWorkflowBoxTypes([]),K.getState().setPreviouslyInspectedBoxIds([]),K.getState().setGuidanceError(null);const f=async(y=0)=>{var h,m;try{j.panoptes(`[Caesar] Fetching volunteer bounding box annotation reductions for subject ${p} (attempt ${y+1}/${r.maxRetries})`);let x=[],k=[];try{x=await Xo(a.current,On.bboxCounts,p,t,{throwOnError:!0});const M=i.current;if(!M)throw new Error("Cannot identify the volunteer without an access token");const U=((h=kn(M).payload.data)==null?void 0:h.id)??((m=et.getState().user)==null?void 0:m.id);if(U==null)throw new Error("Cannot identify the volunteer");k=await Ja(a.current,String(U),t,On.userBboxes,{throwOnError:!0})}catch(M){console.error("Could not load data for guided box selection:",M),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.")}j.panoptes("[Caesar] Raw user bounding box reductions:",JSON.stringify(k,null,2)),j.panoptes("[Caesar] User bounding box reductions:",k);const g=$i(k);K.getState().setPreviouslyInspectedBoxIds(g);const b=ji(x);j.panoptes("[Caesar] Raw bbox count reductions:",JSON.stringify(x,null,2)),j.panoptes("[Caesar] Volunteer bounding box counts:",b),j.panoptes(`[Caesar] Fetching ML reductions/predictions for subject ${p} (attempt ${y+1}/${r.maxRetries})`);const $=await Xo(a.current,On.machineLearnt,p,t,{throwOnError:!0}),I=await ra(t,i.current,Hn.staging),S=Object.values((I==null?void 0:I.tasks)??{}).flatMap(M=>(M.tools??[]).flatMap((U,O)=>O>=1&&U.type==="rectangle"&&typeof U.color=="string"?[{label:U.label||"Workflow box",color:U.color}]:[]));K.getState().setWorkflowBoxTypes(S);const E=Object.values((I==null?void 0:I.tasks)??{}).map(M=>{var U;return(U=M.tools)==null?void 0:U[2]}).find(M=>(M==null?void 0:M.type)==="rectangle"&&typeof M.color=="string");K.getState().setGoodBoxColor(E==null?void 0:E.color);const _=await u($,I,b);K.getState().setAnnotations(_),K.getState().setLoading(!1),j.panoptes(`[Caesar] Successfully fetched ${_.length} annotations for subject ${p}`)}catch(x){if(y<r.maxRetries-1){const k=r.retryDelayMs*Math.pow(2,y);return j.app(`[Caesar] Fetch failed (attempt ${y+1}), retrying in ${k}ms...`,x),await new Promise(g=>setTimeout(g,k)),f(y+1)}else{const k=`Caesar annotation fetch failed after ${r.maxRetries} attempts`;j.app(`[Caesar] ${k}:`,x),K.getState().setError(k),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),K.getState().setLoading(!1)}}};return f()},[t,u,r])}async function Ii(e,t=3e4){if(e instanceof File)return new Promise((o,r)=>{const a=new FileReader,i=setTimeout(()=>{a.abort(),r(new Error(`File reading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o(a.result)},a.onerror=()=>{var c;clearTimeout(i),r(new Error(`Failed to read file: ${((c=a.error)==null?void 0:c.message)??"unknown error"}`))},a.readAsDataURL(e)});try{const o=new AbortController,r=setTimeout(()=>o.abort(),t),a=await fetch(e,{signal:o.signal});if(clearTimeout(r),!a.ok)throw new Error(`Failed to fetch image from URL: HTTP ${a.status}`);const i=await a.blob();return URL.createObjectURL(i)}catch(o){throw o instanceof Error?o.name==="AbortError"?new Error(`Image fetch timeout after ${t}ms`):o:new Error(`Failed to load image from URL: ${String(o)}`)}}async function Ei(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image normalization timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i);try{const c=document.createElement("canvas");c.width=a.naturalWidth,c.height=a.naturalHeight;const u=c.getContext("2d");if(!u)throw new Error("Could not get canvas context for image normalization");u.drawImage(a,0,0),o(c.toDataURL("image/png"))}catch(c){r(c instanceof Error?c:new Error(String(c)))}},a.onerror=()=>{clearTimeout(i),r(new Error("Failed to load image for normalization"))},a.src=e})}function Ai(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image dimension loading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o({width:a.naturalWidth,height:a.naturalHeight})},a.onerror=()=>{clearTimeout(i),r(new Error(`Failed to load image from URL: ${e}`))},a.src=e})}function Mi(e,t,o){const[r,a]=l.useState(0),[i,c]=l.useState(!1),u=l.useRef(!1),d=L(b=>b.setSubject),p=L(b=>b.reset),f=l.useRef(null),y=l.useRef(null),h=l.useRef(0),m=l.useRef(!1),x=l.useRef(t);l.useEffect(()=>{x.current=t},[t]);const k=l.useCallback(async b=>{var $;try{const I=await Ii(b.locations[0]["image/png"]),S=await Ei(I),E=await Ai(S);d(b.id,S,E),await(($=x.current)==null?void 0:$.call(x,b.id))}catch(I){j.app("Failed to load and process subject:",I)}},[d]),g=l.useCallback(async b=>{if(!e||u.current)return;const $=b==null?void 0:b.trim();u.current=!0,c(!0),o==null||o(!0);try{if(p(),$)try{const M=await sa($,e,gn.staging);if(!M){j.app(`Subject ${$} was not found`);return}await k(M);return}catch(M){j.app(`Failed to fetch subject ${$}:`,M);return}if(!m.current)try{const M=await oa(at,e,gn.staging);y.current=M,h.current=0,m.current=!0}catch(M){j.app("Failed to fetch all workflow subjects, falling back to queue:",M)}const I=y.current;if(I&&I.length>0){const M=I[h.current%I.length];h.current=(h.current+1)%I.length,a(I.length-1),await k(M);return}if(!f.current||f.current.length===0)try{f.current=await na(at,e,gn)}catch(M){j.app("Failed to fetch queued subjects:",M);return}const S=f.current;if(!S||S.length===0){j.app("No subjects available in queue");return}const[E,..._]=S;f.current=_,a(_.length),await k(E)}finally{u.current=!1,c(!1),o==null||o(!1)}},[e,o,k,p]);return{queueSize:r,isLoading:i,loadNextSubject:g}}function Ri({onLoadingChange:e,drafts:t}){const{token:o}=Ft(),[r,a]=l.useState(null),i=l.useRef(null),c=o==null?void 0:o.access_token,u=Qa(c),d=Ci(u,at,c),p=async x=>{const{setRestoringWork:k}=L.getState();k(!0);try{const g=c?bi(x,at,c):Promise.resolve([]);await d(x);const b=await g,$=b!==null&&await wi(x,b);!$&&L.getState().subjectId===x&&K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),await t.restore(x,b??[],$)}finally{L.getState().subjectId===x&&k(!1)}},{loadNextSubject:f,isLoading:y}=Mi(c,p,e);l.useEffect(()=>{!t.settings||i.current===t.settings.scope||(i.current=t.settings.scope,t.settings.enabled&&t.settings.lastSubjectId&&!L.getState().subjectId&&f(t.settings.lastSubjectId))},[t.settings,f]);const h=async x=>{var k;if((k=t.settings)!=null&&k.enabled){try{await t.flush()}catch{return}await f(x);return}L.getState().hasUnsubmittedWork()?a({subjectId:x}):f(x)},m=()=>{const x=r==null?void 0:r.subjectId;a(null),f(x)};return{authenticated:!!c,isLoading:y,canLoad:!!c&&!y&&!!(t.settings||t.error),requestLoad:h,pendingLoad:r,confirmDiscard:m,cancelDiscard:()=>a(null)}}function Ds({loader:e}){return s.jsxs(_e,{onClick:()=>void e.requestLoad(),disabled:!e.canLoad,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("rect",{x:"2",y:"4",width:"14",height:"16",rx:"2"}),s.jsx("circle",{cx:"7",cy:"8",r:"1"}),s.jsx("path",{d:"m3 17 4-4 3 3 2-2 4 4M17 12h5m-3-3 3 3-3 3"})]}),s.jsx("span",{children:e.isLoading?"Loading...":"Load next image"})]})}function _i({loader:e}){const[t,o]=l.useState(""),r=!1;return e.authenticated?s.jsxs(Go,{children:[s.jsxs(ya,{children:[s.jsx(Ds,{loader:e}),r,r]}),e.pendingLoad&&s.jsx(Bt,{children:s.jsxs(Ot,{role:"alertdialog","aria-modal":"true","aria-label":"Unsubmitted work",children:[s.jsx("span",{children:"⚠️ You have work on this image that hasn't been submitted. Changes since the last saved draft or submission will be discarded. Submit your classification first if you want to keep them."}),s.jsxs(Ht,{children:[s.jsx(_e,{type:"button",autoFocus:!0,onClick:e.cancelDiscard,children:"Stay on this image"}),s.jsx(_e,{type:"button",onClick:e.confirmDiscard,children:"Discard & continue"})]})]})})]}):s.jsx(Go,{})}const eo="https://www.astronaimee.com/Artifact-InSPECtor-CFE/";function ds(){return s.jsxs(Ta,{href:eo,target:"_blank",rel:"noopener noreferrer",children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M12 6c-2-2-5-2.5-9-1.5v13c4-1 7-.5 9 1.5m0-13c2-2 5-2.5 9-1.5v13c-4-1-7-.5-9 1.5M12 6v13"}),s.jsx("path",{d:"M6 8h3m-3 3h3m6-3h3m-3 3h3"})]}),s.jsx("span",{children:"Tutorial"})]})}const Ti=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${n.spacing.xs};
  max-width: 16rem;
`,Di=w(bt)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  width: auto;
  text-align: center;

  svg {
    transform: scale(1.5);
  }
`,Pi=w.span`
  font-size: ${n.typography.size.sm};
  text-align: right;
`,Li=w(Ot)`
  background: ${n.colors.error};
  border-color: ${n.colors.error};
`,Ui=w(_e)`
  background: transparent;
  border-color: ${n.colors.text.inverse};

  &:hover {
    background: ${n.colors.text.inverse};
    color: ${n.colors.error};
  }
`;function zi({message:e,onDismiss:t}){const o=l.useRef(null),r=l.useId(),a=l.useId();return l.useEffect(()=>{var c;const i=document.activeElement;return(c=o.current)==null||c.focus(),()=>{i instanceof HTMLElement&&i.isConnected&&i.focus()}},[]),Ss.createPortal(s.jsx(Bt,{children:s.jsxs(Li,{role:"alertdialog","aria-modal":"true","aria-labelledby":r,"aria-describedby":a,onKeyDown:i=>{var c;i.key==="Escape"&&t(),i.key==="Tab"&&(i.preventDefault(),(c=o.current)==null||c.focus())},children:[s.jsx("strong",{id:r,children:"Auto-save warning"}),s.jsx("span",{id:a,children:e}),s.jsx(Ht,{children:s.jsx(Ui,{ref:o,type:"button",onClick:t,children:"Dismiss"})})]})}),document.body)}function Bi({drafts:e,disabled:t}){var y;const[o,r]=l.useState(!1),[a,i]=l.useState(!1),c=l.useRef(null),u=l.useRef(!1),d=((y=e.settings)==null?void 0:y.enabled)??!1,p=d?"Stop saving new drafts. Choose to keep or delete saved drafts.":"Save edits in this browser after a short pause. This does not submit your work.";l.useEffect(()=>{var h;u.current&&!o&&!a&&((h=c.current)==null||h.focus()),u.current=o},[o,a]);const f=async(h=!1)=>{i(!0);try{await e.changeEnabled(!d,h),r(!1)}finally{i(!1)}};return s.jsxs(Ti,{children:[s.jsxs(Di,{ref:c,type:"button",$active:d,"aria-pressed":d,title:p,disabled:!e.settings||t||a,onClick:()=>r(!0),children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M12 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l4 4v4"}),s.jsx("path",{d:"M7 3v5h8V3M7 20v-7h5"}),s.jsx("circle",{cx:"17",cy:"17",r:"4"}),s.jsx("path",{d:"M17 15v2.5l1.5 1"})]}),s.jsxs("span",{children:["Auto-save: ",d?"On":"Off"]})]}),e.saving&&s.jsx(Pi,{role:"status",children:"Saving draft..."}),e.warning&&s.jsx(zi,{message:e.warning,onDismiss:e.dismissWarning}),o&&s.jsx(Bt,{children:s.jsxs(Ot,{role:"dialog","aria-modal":"true","aria-label":d?"Turn off auto-save":"Turn on auto-save",onKeyDown:h=>{if(h.key==="Escape"&&!a&&r(!1),h.key==="Tab"){const m=h.currentTarget.querySelectorAll("button:not(:disabled)"),x=m[0],k=m[m.length-1];h.shiftKey&&document.activeElement===x?(h.preventDefault(),k==null||k.focus()):!h.shiftKey&&document.activeElement===k&&(h.preventDefault(),x==null||x.focus())}},children:[d?s.jsx("span",{children:"Turning off auto-save stops saving new changes on this browser. You can keep existing drafts for recovery or permanently delete them for this workflow. Neither choice submits your work."}):s.jsx("span",{children:"Auto-save stores completed strokes and other edits in this browser after a short pause. You do not need to click Ready to submit for auto-save. Ready to submit marks a box for submission. Browser storage can be cleared or fill up. Changes since the last save may be lost. Auto-save does not submit your work."}),s.jsxs(Ht,{children:[s.jsx(_e,{type:"button",autoFocus:!0,disabled:a,onClick:()=>r(!1),children:"Cancel"}),d?s.jsxs(s.Fragment,{children:[s.jsx(_e,{type:"button",disabled:a,onClick:()=>void f(),children:"Keep drafts"}),s.jsx(_e,{type:"button",disabled:a,onClick:()=>void f(!0),children:"Delete drafts"})]}):s.jsx(_e,{type:"button",disabled:a,onClick:()=>void f(),children:"Turn on auto-save"})]})]})})]})}const Oi=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;function Hi({drafts:e,disabled:t}){var h;const[o,r]=l.useState(!1),[a,i]=l.useState(null),[c,u]=l.useState(!1),d=l.useRef(null),p=l.useRef(null),f=l.useRef(!1);l.useEffect(()=>{var m,x;f.current&&!o&&(c?(m=p.current)==null||m.focus():(x=d.current)==null||x.focus()),f.current=o},[o,c]);const y=async()=>{i(null);try{await e.clearSavedDrafts(),u(!0),r(!1)}catch(m){console.error("Could not clear local drafts:",m),i("Could not clear saved drafts. Please try again.")}};return s.jsxs(s.Fragment,{children:[e.hasSavedDrafts&&s.jsx(_e,{ref:d,type:"button",title:"Permanently delete your saved drafts for this workflow from this browser.",disabled:t||e.clearing,onClick:()=>{u(!1),i(null),r(!0)},children:"Clear saved drafts"}),c&&s.jsx(Oi,{ref:p,role:"status",tabIndex:-1,children:"Saved drafts cleared."}),o&&s.jsx(Bt,{children:s.jsxs(Ot,{role:"alertdialog","aria-modal":"true","aria-label":"Clear saved drafts",onKeyDown:m=>{if(m.key==="Escape"&&!e.clearing&&r(!1),m.key==="Tab"){const x=m.currentTarget.querySelectorAll("button:not(:disabled)"),k=x[0],g=x[x.length-1];m.shiftKey&&document.activeElement===k?(m.preventDefault(),g==null||g.focus()):!m.shiftKey&&document.activeElement===g&&(m.preventDefault(),k==null||k.focus())}},children:[s.jsx("strong",{children:"Clear saved drafts?"}),s.jsx("span",{children:"This permanently deletes your saved drafts for this workflow from this browser. This cannot be undone. Submit any work you want to keep first. Other accounts and workflows are not affected."}),s.jsx("span",{children:(h=e.settings)!=null&&h.enabled?"Auto-save stays on. Future edits may be saved again.":"Auto-save stays off."}),a&&s.jsx("span",{role:"alert",children:a}),s.jsxs(Ht,{children:[s.jsx(_e,{type:"button",autoFocus:!0,disabled:e.clearing,onClick:()=>r(!1),children:"Cancel"}),s.jsx(_e,{type:"button",disabled:e.clearing,onClick:()=>void y(),children:e.clearing?"Clearing...":"Clear drafts"})]})]})})]})}const Fi="zooife-classification-drafts",Wi=1;function Ni(e,t,o){return JSON.stringify([o,t,e])}function _t(e){return{startedAt:e.startedAt,finishedAt:e.finishedAt,annotations:e.annotations,taskAnswers:e.taskAnswers,perAnnotationMasks:e.perAnnotationMasks,userRects:e.userRects,nextUserRectId:e.nextUserRectId,submittedWorkSignature:e.submittedWorkSignature}}function Yi(e,t){const o=t?Date.parse(t):NaN;return!Number.isFinite(o)||e.updatedAt>=o}function Gi(){return new Promise((e,t)=>{const o=indexedDB.open(Fi,Wi);o.onupgradeneeded=()=>{o.result.createObjectStore("drafts",{keyPath:["scope","subjectId"]}),o.result.createObjectStore("settings",{keyPath:"scope"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error??new Error("Unable to open draft storage")),o.onblocked=()=>t(new Error("Draft storage upgrade is blocked by another tab"))})}function lo(e){return IDBKeyRange.bound([e,""],[e,"￿"])}async function ct(e,t,o){const r=await Gi();return new Promise((a,i)=>{let c;const u=r.transaction(e,t);u.oncomplete=()=>{r.close(),a(c)},u.onabort=()=>{r.close(),i(u.error??new Error("Draft storage transaction failed"))},u.onerror=()=>{};try{o(u,d=>{c=d})}catch(d){u.abort(),r.close(),i(d)}})}async function Ki(e){return ct(["settings"],"readonly",(t,o)=>{const r=t.objectStore("settings").get(e);r.onsuccess=()=>o(r.result??{scope:e,enabled:!1})})}async function qi(e,t,o=!1){return ct(o?["settings","drafts"]:["settings"],"readwrite",(r,a)=>{const i=r.objectStore("settings"),c=i.get(e);c.onsuccess=()=>{const d={...c.result??{scope:e,enabled:!1},enabled:t,...o?{lastSubjectId:void 0}:{}};i.put(d),a(d)},o&&r.objectStore("drafts").delete(lo(e))})}async function Zi(e){return ct(["drafts"],"readonly",(t,o)=>{const r=t.objectStore("drafts").count(lo(e));r.onsuccess=()=>o(r.result>0)})}async function Vi(e){return ct(["drafts","settings"],"readwrite",t=>{t.objectStore("drafts").delete(lo(e));const o=t.objectStore("settings"),r=o.get(e);r.onsuccess=()=>{const a=r.result;a&&o.put({...a,lastSubjectId:void 0})}})}async function Xi(e,t){return ct(["settings"],"readwrite",o=>{const r=o.objectStore("settings"),a=r.get(e);a.onsuccess=()=>{const i=a.result;i!=null&&i.enabled&&r.put({...i,lastSubjectId:t})}})}async function Ji(e,t){return ct(["drafts"],"readonly",(o,r)=>{const a=o.objectStore("drafts").get([e,t]);a.onsuccess=()=>r(a.result)})}async function us(e){return ct(["drafts","settings"],"readwrite",t=>{const o=t.objectStore("settings"),r=o.get(e.scope);r.onsuccess=()=>{const a=r.result;if(!(a!=null&&a.enabled)){t.abort();return}const i=t.objectStore("drafts"),c=i.get([e.scope,e.subjectId]);c.onsuccess=()=>{if(c.result&&c.result.updatedAt>e.updatedAt){t.abort();return}i.put(e),o.put({...a,lastSubjectId:e.subjectId})}}})}const hs=1e3;function Qi(e){const[t,o]=l.useState(null),[r,a]=l.useState(null),[i,c]=l.useState(null),[u,d]=l.useState(!1),[p,f]=l.useState(!1),[y,h]=l.useState(!1),m=l.useRef(null),x=l.useRef(null),k=l.useRef(null),g=l.useRef(null),b=l.useRef(null),$=l.useRef(null),I=l.useRef(!1),S=l.useRef(null),E=l.useRef(0),_=l.useRef(null),M=l.useMemo(()=>{var D;if(!e)return null;try{const T=(D=kn(e).payload.data)==null?void 0:D.id;return T==null?null:Ni(String(T),at,wn?Ye:Ne)}catch{return null}},[e]),U=l.useCallback(D=>{console.error("Classification draft storage error:",D);const T="Auto-save failed. Your work may not be recoverable. Submit it before leaving.";a(T),c(T)},[]),O=l.useCallback((D,T)=>{var P,W;((P=g.current)==null?void 0:P.scope)===D&&(E.current+=1,f(T));try{(W=_.current)==null||W.postMessage("drafts-changed")}catch(F){console.warn("Could not notify other tabs about draft storage:",F)}},[]),R=l.useCallback(async D=>{var P,W;const T=++E.current;try{const F=await Zi(D);T===E.current&&((P=g.current)==null?void 0:P.scope)===D&&f(F)}catch(F){T===E.current&&((W=g.current)==null?void 0:W.scope)===D&&U(F)}},[U]);l.useEffect(()=>{if(typeof BroadcastChannel>"u")return;let D;try{D=new BroadcastChannel("zooife-classification-drafts")}catch(T){console.warn("Cross-tab draft storage notifications are unavailable:",T);return}return _.current=D,D.onmessage=T=>{T.data==="drafts-changed"&&g.current&&R(g.current.scope)},()=>{_.current=null,D.close()}},[R]);const C=l.useCallback(async()=>{if(I.current)throw new Error("Cannot save drafts while local drafts are being cleared");if(b.current&&b.current===L.getState().subjectId)throw new Error("Cannot save a subject whose draft could not be read");if(x.current&&clearTimeout(x.current),x.current=null,k.current)return k.current;const T=(async()=>{for(;m.current&&!I.current;){const P=m.current;m.current=null,d(!0);try{await us(P),O(P.scope,!0),a(null)}catch(W){throw I.current?S.current=P:m.current||(m.current=P),U(W),W}finally{d(!1)}}})();k.current=T;try{await T}finally{k.current===T&&(k.current=null)}},[U,O]);l.useEffect(()=>{let D=!1;if($.current&&$.current!==M&&(L.getState().reset(),K.getState().clearAnnotations(),b.current=null),$.current=M,g.current=null,o(null),E.current+=1,f(!1),!M){e&&U(new Error("Cannot identify the user for draft storage"));return}return Ki(M).then(T=>{D||(g.current=T,o(T),R(T.scope))}).catch(T=>{D||U(T)}),()=>{var T;D=!0,((T=m.current)==null?void 0:T.scope)===M&&C().catch(()=>{})}},[M,U,C,R]),l.useEffect(()=>{if(!t)return;const D=()=>{R(t.scope)};return window.addEventListener("focus",D),()=>window.removeEventListener("focus",D)},[t==null?void 0:t.scope,R]),l.useEffect(()=>{if(!(t!=null&&t.enabled))return;const D=L.subscribe((T,P)=>{var F,ce;if(!((F=g.current)!=null&&F.enabled)||!T.subjectId||T.subjectId!==P.subjectId||T.isRestoringWork||P.isRestoringWork||b.current===T.subjectId)return;const W=Object.keys(T.perAnnotationMasks).length!==Object.keys(P.perAnnotationMasks).length||Object.entries(T.perAnnotationMasks).some(([$e,X])=>{const Y=P.perAnnotationMasks[$e];return!Y||X.history!==Y.history||X.historyIndex!==Y.historyIndex||X.lastSavedHistoryIndex!==Y.lastSavedHistoryIndex||X.savedEmptyHistory!==Y.savedEmptyHistory||X.status!==Y.status||X.samPointHistory!==Y.samPointHistory});if(T.annotations===P.annotations&&T.taskAnswers===P.taskAnswers&&!W&&T.userRects===P.userRects&&T.submittedWorkSignature===P.submittedWorkSignature){((ce=m.current)==null?void 0:ce.subjectId)===T.subjectId&&(m.current.state=_t(T));return}m.current={scope:t.scope,subjectId:T.subjectId,updatedAt:Date.now(),state:_t(T)},x.current&&clearTimeout(x.current),x.current=I.current?null:setTimeout(()=>{C().catch(()=>{})},hs)});return()=>{D(),x.current&&clearTimeout(x.current),x.current=null}},[t==null?void 0:t.scope,t==null?void 0:t.enabled,C]),l.useEffect(()=>{if(!(t!=null&&t.enabled))return;const D=()=>{document.visibilityState==="hidden"&&m.current&&C().catch(()=>{})},T=P=>{(m.current||k.current)&&(P.preventDefault(),P.returnValue="")};return document.addEventListener("visibilitychange",D),window.addEventListener("beforeunload",T),()=>{document.removeEventListener("visibilitychange",D),window.removeEventListener("beforeunload",T)}},[t==null?void 0:t.enabled,C]);const A=l.useCallback(async(D,T,P=!0)=>{var F;const W=g.current;if(W)try{const ce=await Ji(W.scope,D);b.current=null;const $e=(F=T[0])==null?void 0:F.created_at;ce&&L.getState().subjectId===D&&(Yi(ce,$e)||!P?L.setState(ce.state):W.enabled&&$e&&(await us({scope:W.scope,subjectId:D,updatedAt:Date.parse($e),state:_t(L.getState())}),O(W.scope,!0))),W.enabled&&L.getState().subjectId===D&&await Xi(W.scope,D)}catch(ce){b.current=D,U(ce)}},[U,O]),H=l.useCallback(async(D,T=!1)=>{const P=g.current;if(P)try{if(D&&b.current&&b.current===L.getState().subjectId){const F="Could not read the saved draft. Reload this image before enabling auto-save.";a(F),c(F);return}if(!D&&T){g.current={...P,enabled:!1},x.current&&clearTimeout(x.current),x.current=null,m.current=null;try{await k.current}catch(F){U(F)}m.current=null}else!D&&!b.current&&await C();D||(g.current={...P,enabled:!1});let W;try{W=await qi(P.scope,D,T)}catch(F){g.current=P;const ce=L.getState();throw T&&P.enabled&&ce.subjectId&&!ce.isRestoringWork&&(m.current={scope:P.scope,subjectId:ce.subjectId,updatedAt:Date.now(),state:_t(ce)}),F}if(g.current=W,o(W),!D&&T&&O(P.scope,!1),D){const F=L.getState();F.subjectId&&!F.isRestoringWork&&b.current!==F.subjectId&&(m.current={scope:P.scope,subjectId:F.subjectId,updatedAt:Date.now(),state:_t(F)},await C())}a(null)}catch(W){U(W)}},[C,U,O]),B=l.useCallback(async()=>{var P,W;const D=g.current;if(!D)throw new Error("Draft settings are not available");if(I.current)throw new Error("Drafts are already being cleared");I.current=!0,h(!0),x.current&&clearTimeout(x.current),x.current=null;const T=m.current;m.current=null,S.current=null;try{if(k.current)try{await k.current}catch(F){console.warn("A draft save failed before clearing local drafts:",F)}await Vi(D.scope),((P=g.current)==null?void 0:P.scope)===D.scope&&(g.current={...g.current,lastSubjectId:void 0},o(F=>(F==null?void 0:F.scope)===D.scope?{...F,lastSubjectId:void 0}:F)),O(D.scope,!1)}catch(F){throw m.current||(m.current=S.current??T),F}finally{S.current=null,I.current=!1,h(!1);const F=((W=g.current)==null?void 0:W.scope)===D.scope?g.current.enabled:D.enabled;m.current&&F&&(x.current=setTimeout(()=>{C().catch(()=>{})},hs))}},[C,O]),G=l.useCallback(()=>c(null),[]);return{settings:t,error:r,warning:i,dismissWarning:G,saving:u,hasSavedDrafts:p,clearing:y,clearSavedDrafts:B,restore:A,flush:C,changeEnabled:H}}function ec(){const{activeAnnotationId:e,perAnnotationMasks:t,pushPerAnnotationMaskHistory:o,setPerAnnotationMask:r,undoPerAnnotationMask:a,redoPerAnnotationMask:i}=L(h=>({activeAnnotationId:h.activeAnnotationId,perAnnotationMasks:h.perAnnotationMasks,pushPerAnnotationMaskHistory:h.pushPerAnnotationMaskHistory,setPerAnnotationMask:h.setPerAnnotationMask,undoPerAnnotationMask:h.undoPerAnnotationMask,redoPerAnnotationMask:h.redoPerAnnotationMask})),c=()=>e||"-1";return{handlePushMaskHistory:(h,m)=>{const x=c(),k={type:"modifier_brush",mode:m,...h};o(x,k)},handleUndoMask:()=>{const h=c(),m=a(h);return m?{imageData:xn(m),bounds:m.bounds}:null},handleRedoMask:()=>{const h=c(),m=i(h);return m?{imageData:xn(m),bounds:m.bounds}:null},handleUpdateMaskDisplay:(h,m=null)=>{const x=c();r(x,h,m)},getActiveMaskState:()=>{const h=c();return t[h]||{maskUrl:null,history:[],historyIndex:0}},activeAnnotationId:e,perAnnotationMasks:t}}const tc=l.forwardRef(({enableBrush:e=on.ENABLE_BRUSH,brushRadius:t=on.BRUSH_RADIUS,brushMode:o=on.BRUSH_MODE,addColor:r=on.ADD_COLOR,image:a,externalMask:i,externalMaskBounds:c,contentScale:u,...d},p)=>{const f=l.useRef(null),y=l.useRef(!1),h=l.useRef(null),m=l.useRef(e);m.current=e;const x=l.useRef(null),k=l.useRef(null),g=l.useRef(null),[b]=l.useState(()=>document.createElement("canvas")),[$]=l.useState(()=>document.createElement("canvas")),[I]=l.useState(()=>document.createElement("canvas")),S=C=>{var H,B;($.width!==b.width||$.height!==b.height)&&($.width=b.width,$.height=b.height);const A=$.getContext("2d");if(A.imageSmoothingEnabled=!1,C&&C.width>0&&C.height>0)A.clearRect(C.x,C.y,C.width,C.height),A.drawImage(b,C.x,C.y,C.width,C.height,C.x,C.y,C.width,C.height);else if(!C)A.clearRect(0,0,$.width,$.height),A.drawImage(b,0,0);else return;(B=(H=f.current)==null?void 0:H.getLayer())==null||B.batchDraw()},{handlePushMaskHistory:E,handleUndoMask:_,handleRedoMask:M,handleUpdateMaskDisplay:U}=ec(),O=()=>{if(o!=="add")return;const C=L.getState(),A=C.activeAnnotationId||"-1",H=C.perAnnotationMasks[A];if(H&&H.history.length>0)return;b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,b.width,b.height),g.current=null};l.useEffect(()=>{if(!i){const W=b.getContext("2d",{willReadFrequently:!0});W.imageSmoothingEnabled=!1,W.clearRect(0,0,b.width,b.height),g.current=null,S();return}const C=b.getContext("2d",{willReadFrequently:!0});C.imageSmoothingEnabled=!1;const{data:A,width:H,height:B}=ai(i),G=(a==null?void 0:a.naturalWidth)||d.width||b.width,D=(a==null?void 0:a.naturalHeight)||d.height||b.height;b.width!==G&&(b.width=G),b.height!==D&&(b.height=D),C.clearRect(0,0,G,D);const T=ns(r),P=new ImageData(H,B);ii(P,A,T),li(P,tt.SELECTED_ALPHA),C.putImageData(P,(c==null?void 0:c.x)??0,(c==null?void 0:c.y)??0),g.current=c??ao(A),S()},[i,c,a]),l.useEffect(()=>{if(!a)return;const C=a.width||a.naturalWidth,A=a.height||a.naturalHeight;if(!C||!A)return;b.width=C,b.height=A,b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,C,A),g.current=null,S()},[a]);const R=C=>{const A=b.getContext("2d",{willReadFrequently:!0}),H=f.current;if(!H)return;const B=H.getRelativePointerPosition();if(!B)return;const G=u??1,D=tt.LINE_WIDTH_MULTIPLIER*t/G,T=x.current??B,P=D/2+1,W=Math.floor(Math.min(T.x,B.x)-P),F=Math.floor(Math.min(T.y,B.y)-P),ce=Math.ceil(Math.max(T.x,B.x)+P),$e=Math.ceil(Math.max(T.y,B.y)+P),X=Ms({x:W,y:F,width:ce-W,height:$e-F},b.width,b.height);if(x.current=B,y.current&&X.width>0&&X.height>0){k.current=Jn(k.current,X);const Y=A.getImageData(X.x,X.y,X.width,X.height),J=si(I,X,T,B,D);ri(Y,J,o,ns(r)),A.putImageData(Y,X.x,X.y)}S(X.width>0&&X.height>0?X:void 0)};return l.useImperativeHandle(p,()=>({pointerDown:C=>{m.current&&C.evt.isPrimary!==!1&&C.evt.button===0&&!y.current&&(O(),y.current=!0,h.current=C.evt.pointerId,k.current=null,R())},pointerMove:C=>{!m.current||!y.current||C.evt.pointerId!==h.current||R()},pointerUp:C=>{if(!(C!==void 0&&C!==h.current)){if(y.current){const A=b.getContext("2d",{willReadFrequently:!0}),H=Jn(g.current,k.current),B=di(A,b.width,b.height,H);E(B,o),g.current=B.bounds;const G=rt(B.imageData);U(G,B.bounds)}y.current=!1,h.current=null,x.current=null,k.current=null}},undo:()=>{const C=b.getContext("2d",{willReadFrequently:!0}),A=_();A&&(C.putImageData(A.imageData,0,0),g.current=A.bounds,S())},redo:()=>{const C=b.getContext("2d",{willReadFrequently:!0}),A=M();A&&(C.putImageData(A.imageData,0,0),g.current=A.bounds,S())}})),s.jsx(hn,{ref:f,image:$,...d})}),nc=2,oc=5,sc=2,rc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='10' y1='6' x2='10' y2='14' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E",ac="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E";function to(e){return`url("${e?ac:rc}") 0 0, auto`}const Ps="default",ic=1,Ls=5;function cc(e,t,o=!1,r,a=!1){if(o)return{color:ie.previouslyInspected,label:"Previously inspected box"};if(t)return{color:ie.saved,label:"Saved mask"};if(a)return{color:ie.previouslyInspected,label:"Seen box"};const i=e.previousAnnotationCount??0;return i>0?i>=Ls&&r?{color:r,label:"Retired box"}:i>=ic?{color:ie.repeatedlyAnnotated,label:"Previously annotated repeatedly"}:{color:ie.previouslyAnnotated,label:"Previously annotated once"}:{color:typeof e.markColour=="string"?e.markColour:ie.detected,label:typeof e.markLabel=="string"&&e.markLabel?e.markLabel:"Detected box"}}function Us(e,t,o,r=!1){const a=l.useCallback(u=>{if(!o)return;const d=u.target.getStage(),p=d==null?void 0:d.container();if(d&&p){const f=d.getPointerPosition();if(f){const{x:y,y:h}=ls(f.x,f.y);e({visible:!0,x:y,y:h,text:r?"Deselect this box":o})}p.style.cursor=to(r)}},[o,r,e]),i=l.useCallback(u=>{if(!o)return;const d=u.target.getStage(),p=d==null?void 0:d.container();if(d&&p){const f=d.getPointerPosition();if(f){const{x:y,y:h}=ls(f.x,f.y),m=r?"Deselect this box":o;e(x=>({...x,x:y,y:h,text:m}))}p.style.cursor=to(r)}},[o,r,e]),c=l.useCallback(u=>{var p;e(f=>({...f,visible:!1}));const d=(p=u.target.getStage())==null?void 0:p.container();d&&(d.style.cursor=t??Ps)},[t,e]);return{handleMouseEnter:a,handleMouseMove:i,handleMouseLeave:c}}const lc=l.memo(function({annotation:t,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:i,toolCursor:c,setToolTip:u,onMouseEnterRect:d,onMouseLeaveRect:p,isUserRectHovered:f}){const y=$n(t.x_center,t.y_center,t.width,t.height),h=L(A=>{var H;return((H=A.perAnnotationMasks[t.markId])==null?void 0:H.status)==="committed"}),m=L(A=>io(A.perAnnotationMasks[t.markId])),x=K(A=>A.previouslyInspectedBoxIds.includes(t.markId)),k=K(A=>A.seenBoxIds.includes(t.markId)),g=K(A=>A.goodBoxColor),b=l.useRef(null),$=l.useRef(null),I=t.previousAnnotationCount,S=typeof I=="number"&&I>0,E=[...h&&!x?["Ready to submit"]:[],...x?["Already seen"]:[],...k&&!x&&!h?["Seen this visit"]:[],...S?[`${I} previous annotation${I===1?"":"s"}`]:[]],_=E.length>0?`${t.markLabel??"Box"} (${E.join(", ")})`:t.markLabel,M=a===t.markId,U=i===t.markId,O=cc(t,h,x,g,k);let R;f||a===void 0&&i!==void 0&&!U?R=.5:a===void 0||M||U?R=1:R=.5,l.useEffect(()=>{if(b.current){const A=$.current,H=b.current;if(A===null)H.opacity(R);else if(R!==A){const G=R>A?.2:.1;H.to({opacity:R,duration:G})}}$.current=R},[R,f]);const C=Us(u,c,_,M);return s.jsx(Cs,{ref:b,x:y.x,y:y.y,width:y.width,height:y.height,stroke:O.color,strokeWidth:M?o*sc:o,strokeScaleEnabled:!1,dash:m?Re.inProgress:S?Re.previouslyAnnotated:void 0,dashEnabled:m||S,listening:!0,hitStrokeWidth:o*oc,fillEnabled:!1,onMouseEnter:A=>{C.handleMouseEnter(A),d==null||d(t.markId)},onMouseMove:C.handleMouseMove,onMouseLeave:A=>{C.handleMouseLeave(A),p==null||p()},onClick:A=>{A.cancelBubble=!0,r==null||r(y,t.markId)},onTap:A=>{A.cancelBubble=!0,r==null||r(y,t.markId)}},t.markId)}),dc=l.memo(function({annotations:t,strokeWidth:o=nc,onAnnotationClick:r,selectedId:a,showTool2Boxes:i=!1,toolCursor:c,setToolTip:u,onMouseEnterRect:d,onMouseLeaveRect:p,isUserRectHovered:f=!1}){const[y,h]=l.useState();return s.jsx(s.Fragment,{children:t.filter(m=>m.toolType==="rectangle"&&(i||m.toolIndex!==2)).map(m=>s.jsx(lc,{annotation:m,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:y,toolCursor:c,setToolTip:u,isUserRectHovered:f,onMouseEnterRect:x=>{h(x),d==null||d()},onMouseLeaveRect:()=>{h(void 0),p==null||p()}},m.markId))})});function uc({rectId:e,rect:t,isSelected:o,opacity:r,baseStrokeWidth:a,onMouseEnter:i,onMouseLeave:c,onMouseMove:u,onClick:d,onTap:p,toolCursor:f,markLabel:y,hasUnsavedChanges:h,setToolTip:m}){const x=l.useRef(null),k=l.useRef(t),g=l.useRef(null),[b,$]=l.useState(t);l.useEffect(()=>{const E=k.current,_=t;E.x!==_.x||E.y!==_.y||E.width!==_.width||E.height!==_.height?(x.current&&x.current.to({x:_.x,y:_.y,width:_.width,height:_.height,duration:.2,onFinish:()=>{$(_)}}),k.current=_):$(_)},[t]),l.useEffect(()=>{if(x.current){const E=g.current,_=x.current;if(E===null)_.opacity(r);else if(r!==E){const U=r>E?.2:.1;_.to({opacity:r,duration:U})}}g.current=r},[r]);const I=o?a*2:a,S=Us(m,f,y,o);return s.jsx(Cs,{ref:x,x:b.x,y:b.y,width:b.width,height:b.height,stroke:t.markColour,strokeWidth:I,strokeScaleEnabled:!1,dash:h?Re.inProgress:void 0,fillEnabled:!1,listening:!0,hitStrokeWidth:a*4,onMouseEnter:E=>{i(),S.handleMouseEnter(E)},onMouseLeave:E=>{c(),S.handleMouseLeave(E)},onMouseMove:E=>{u(E),S.handleMouseMove(E)},onClick:E=>{E.cancelBubble=!0,d(E)},onTap:E=>{E.cancelBubble=!0,p(E)}},e)}const hc=l.memo(function({onRectClick:t,selectedRectId:o,toolCursor:r=Ps,onMouseEnter:a,onMouseLeave:i,isHoveringOverCaesarRect:c=!1,setToolTip:u}){const d=L(m=>m.userRects),p=L(m=>m.perAnnotationMasks),[f,y]=l.useState();if(Object.keys(d).length===0)return null;const h=f!==void 0;return s.jsx(s.Fragment,{children:Object.entries(d).map(([m,x])=>{const k=o===m,g=f===m,b=2;let $=1;(h&&!g||c||o!==void 0&&!k)&&($=.5);const I=p[m],S=io(I);return s.jsx(uc,{rectId:m,rect:x,isSelected:k,isHovered:g,opacity:$,baseStrokeWidth:b,toolCursor:r,markLabel:x.markLabel,hasUnsavedChanges:S,setToolTip:u,onMouseEnter:()=>{y(m),a==null||a()},onMouseLeave:()=>{y(void 0),i==null||i()},onMouseMove:E=>{var M;const _=(M=E.target.getStage())==null?void 0:M.container();_&&(_.style.cursor=to(k))},onClick:()=>{t==null||t(x,m)},onTap:()=>{t==null||t(x,m)}},m)})})});async function zs(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){j.masks("[computeMaskBounds] Failed to get canvas context"),t(null);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),c=gc(i);c?j.masks(`[computeMaskBounds] Extracted bounds: x=${c.x}, y=${c.y}, width=${c.width}, height=${c.height} from ${o.width}x${o.height}`):j.masks("[computeMaskBounds] No non-transparent pixels found in mask"),t(c)}catch(r){j.masks(`[computeMaskBounds] Error extracting bounds: ${r}`),t(null)}},o.onerror=()=>{j.masks("[computeMaskBounds] Failed to load image from mask URL"),t(null)},o.src=e}):(j.masks("[computeMaskBounds] No mask URL provided"),null)}function gc(e){const{data:t,width:o,height:r}=e;let a=o,i=-1,c=r,u=-1,d=!1;for(let p=0;p<t.length;p+=4)if(t[p+3]>0){const y=p/4,h=y%o,m=Math.floor(y/o);a=Math.min(a,h),i=Math.max(i,h),c=Math.min(c,m),u=Math.max(u,m),d=!0}return d?{x:a,y:c,width:i-a+1,height:u-c+1}:null}async function pc(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){t(!1);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),{data:c}=i;for(let u=3;u<c.length;u+=4)if(c[u]>0){t(!0);return}t(!1)}catch(r){j.masks(`[hasMaskPixels] Error checking mask pixels: ${r}`),t(!1)}},o.onerror=()=>{t(!1)},o.src=e}):!1}async function uo(e){const t=L.getState(),o=t.perAnnotationMasks[e],r=t.subjectId;if(!e||e==="-1"||!o||o.history.length===0)return j.canvas("[commitRectMask] Nothing to commit for "+e),!1;if(o.historyIndex>=0){const a=hi(o.history,o.historyIndex);if(!a)return j.canvas("[commitRectMask] Failed to create composite"),!1;const i=document.createElement("canvas");i.width=a.width,i.height=a.height,i.getContext("2d").putImageData(a,0,0);const c=await zs(i.toDataURL()),u=L.getState();if(u.subjectId!==r||u.perAnnotationMasks[e]!==o)return console.warn("Cannot commit a mask that changed while it was being saved:",e),!1;c&&e.startsWith("-")&&t.updateUserRect(e,c)}return t.markPerAnnotationMaskSaved(e),t.clearAnnotations(e,"sam2_mask"),!0}function gs(){const{perAnnotationMasks:e}=L.getState();return Object.keys(e).filter(t=>{var o;return t!=="-1"&&((o=e[t])==null?void 0:o.status)==="in_progress"})}const Bs=l.memo(({annotation:e,index:t,contentScale:o,debugImageUrl:r,showPoints:a})=>{if(e.type==="point"&&!r&&a){const i=12/o,c=e.label===0?"#e94560":"lime",u=2/o;return s.jsxs(Oo.Fragment,{children:[s.jsx(Pt,{points:[e.x-i,e.y,e.x+i,e.y],stroke:c,strokeWidth:u,listening:!1}),s.jsx(Pt,{points:[e.x,e.y-i,e.x,e.y+i],stroke:c,strokeWidth:u,listening:!1})]},e.id??t)}return e.type==="polyline"&&e.points.length>1?s.jsx(Pt,{points:e.points.flatMap(i=>[i.x,i.y]),stroke:"lime",strokeWidth:3,lineCap:"round",lineJoin:"round",listening:!1},e.id??t):e.type==="brush"?s.jsx(Oo.Fragment,{children:e.strokes.map((i,c)=>s.jsx(Pt,{points:i.points.flatMap(u=>[u.x,u.y]),stroke:"lime",strokeWidth:i.radius*2/o,lineCap:"round",lineJoin:"round",listening:!1},c))},e.id??t):null});Bs.displayName="AnnotationRenderer";const Os=`min(calc(55% - ${n.spacing.lg} - ${n.spacing.lg}), max(0px, calc(100% - var(--mask-controls-height, 0px) - ${n.spacing.lg} - ${n.spacing.lg})))`,Sn=bn`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,fc=bn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,mc=bn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,yc=bn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,xc=w.div`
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
`,bc=w.div`
  width: 100%;
  height: auto;
  min-height: max(400px, calc(70vh - 60px));
  max-height: max(400px, calc(70vh - 60px));
  position: relative;
  overflow: hidden;
  background: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  display: block;
`,wc=w.div`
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
`,kc=w.div`
  display: flex;
  align-items: center;
  gap: calc(${n.spacing.xs});
`,We=w.button`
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
`,vc=w(We)`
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
`,$c=w(We)`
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
`,Sc=w(We)`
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
`,jc=w.span`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  min-width: 58px;
  text-align: center;
`,Cc=w.div`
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
`,Ic=w.div`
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
`,Ec=w.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
`,Ac=w.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${yc} 220ms ease-out forwards;
`,Mc=w.div`
  display: inline-flex;
  align-items: center;
  gap: ${n.spacing.sm};
  position: relative;
  z-index: 1;
  padding: 8px 12px;
  border-radius: ${n.borders.radius.base};
  background: rgba(255, 255, 255, 0.82);
`,Hs=w.span`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${n.colors.border};
  border-top-color: ${n.colors.primary};
  animation: ${mc} 0.9s linear infinite;
`,Rc=w.div`
  background: ${n.colors.error};
  color: ${n.colors.text.inverse};
  padding: 6px 12px;
  border-radius: ${n.borders.radius.base};
  margin-bottom: ${n.spacing.md};
  font-size: ${n.typography.size.sm};
`;w.img`
  max-width: 100%;
  max-height: 600px;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: ${n.borders.radius.lg};
  border: 3px solid ${n.colors.error};
  display: block;
`;const Wn=w.div`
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
  animation: ${e=>e.$isLeaving?fc:Sn} 0.1s ease-in-out;
`;w.div`
  position: relative;
  width: 100%;
`;const _c=w.div`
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
`,ps=w.div`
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

  p {
    margin: 0 0 ${n.spacing.md};
  }

  div {
    display: flex;
    flex-wrap: wrap;
    gap: ${n.spacing.sm};
  }
`,Tc=w.div`
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  pointer-events: none;
`,Dc=w.div`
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
`,Pc=w.div`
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
  max-width: ${({$hasEditingControls:e})=>e?"min(400px, 50%)":"400px"};
  pointer-events: auto;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  animation: ${Sn} 0.1s ease-in-out;
`,Lc=w.div`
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
`,Uc=w.div`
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
  max-height: ${({$hasEditingControls:e})=>e?Os:"75%"};
  overflow-y: auto;
  overflow-x: hidden;
  animation: ${Sn} 0.1s ease-in-out;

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
`,zc=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
`,Bc=w.div`
  animation: ${Sn} 0.12s ease-in-out;
`,Oc=w.button`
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
`,Lt=w.button`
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
`,Hc=w(Lt)`
  background: transparent;
  color: ${n.colors.text.inverse};
  border: 1px solid ${n.colors.text.inverse};
`,Je=w.button`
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
`;w.button`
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
`;const Tt={display:"inline-flex",alignItems:"center",gap:4},an=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[s.jsx("circle",{cx:"6.5",cy:"6.5",r:"4.5"}),s.jsx("line",{x1:"10",y1:"10",x2:"14.5",y2:"14.5"})]}),Fc=()=>s.jsx("svg",{style:{margin:"-3px 0"},width:"18",height:"18",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"M5.5 8V3a1 1 0 0 1 2 0v4M7.5 7V2a1 1 0 0 1 2 0v5M9.5 7V3a1 1 0 0 1 2 0v5M11.5 6.5a1 1 0 0 1 2 0V10c0 3-2 5-5 5-2 0-3.2-.9-4.2-2.3L2 10.5a1 1 0 0 1 1.6-1.2L5.5 11V8"})}),Wc=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("path",{d:"M8 1.5a6.5 6.5 0 0 1 0 13z",fill:"currentColor"}),s.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})]}),Fs=l.memo(({zoom:e,isPanMode:t,isInverted:o,isDebugMode:r,onZoomIn:a,onZoomOut:i,onZoomFit:c,onZoom100:u,canZoomToSelectedBox:d,onZoomToSelectedBox:p,onTogglePan:f,onToggleInvert:y})=>r?null:s.jsxs(wc,{children:[s.jsxs(kc,{children:[s.jsx(We,{type:"button",onClick:i,title:"Zoom out one step","aria-label":"Zoom out one step",children:"-"}),s.jsxs(jc,{children:[s.jsx("span",{style:{position:"relative",top:2,display:"inline-flex"},children:s.jsx(an,{})})," ",Math.round(e*100),"%"]}),s.jsx(We,{type:"button",onClick:a,title:"Zoom in one step","aria-label":"Zoom in one step",children:"+"})]}),s.jsxs(We,{type:"button",onClick:c,title:"Fit the entire image in the viewer","aria-label":"Fit the entire image in the viewer",style:Tt,children:[s.jsx(an,{}),"Fit"]}),s.jsxs(We,{type:"button",onClick:u,title:"Show image at native pixel size (1 image pixel per screen pixel)","aria-label":"Show image at native pixel size",style:Tt,children:[s.jsx(an,{}),"100%"]}),s.jsxs(We,{type:"button",onClick:p,disabled:!d,title:"Zoom to the selected box","aria-label":"Zoom to the selected box",style:Tt,children:[s.jsx(an,{}),"Selected box"]}),s.jsxs(We,{type:"button",$active:t,onClick:f,title:t?"Exit pan mode and return to the annotation tool":"Enter pan mode, then drag the image to reposition it","aria-label":t?"Exit pan mode":"Enter pan mode",style:Tt,children:[s.jsx(Fc,{}),"Pan"]}),s.jsxs(We,{type:"button",$active:o,onClick:y,title:"Invert canvas colours","aria-label":"Invert canvas colours","aria-pressed":o,style:Tt,children:[s.jsx(Wc,{}),"Invert"]})]}));Fs.displayName="CanvasToolbar";function Nc({isLoggedIn:e,isLoading:t,previousImageUrl:o,actions:r}){return s.jsx(Cc,{children:t?s.jsxs(s.Fragment,{children:[o&&s.jsx(Ac,{src:o,alt:"","aria-hidden":"true"}),s.jsxs(Mc,{role:"status",children:[s.jsx(Hs,{"aria-hidden":"true"}),s.jsx("span",{children:"Image loading..."})]})]}):s.jsxs(Ic,{children:[s.jsx("h2",{children:"Welcome to the Artifact InSPECTor mask editing workflow"}),e?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Take a look at the short tutorial. Then load your first image to get started."}),s.jsx(Ec,{children:r})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Please log in to Zooniverse to get started."}),s.jsx(As,{})]})]})})}function Yc(e,t,o,r,a,i){const c=new Set(o),u=new Set(r),d=new Set(a),p=e.filter(m=>{var k,g;if(m.toolType!=="rectangle")return!1;const x=m.previousAnnotationCount??0;return m.markId!==i&&m.toolIndex!==2&&Number.isFinite(x)&&x>=0&&x<Ls&&!c.has(m.markId)&&!u.has(m.markId)&&(!((k=t[m.markId])!=null&&k.status)||((g=t[m.markId])==null?void 0:g.status)==="untouched")}),f=p.filter(m=>!d.has(m.markId)),h=(f.length?f:p).reduce((m,x)=>!m||(x.previousAnnotationCount??0)<(m.previousAnnotationCount??0)?x:m,null);return h?{box:h,revisitingSeen:f.length===0}:null}function Nn(e,t,o){for(let r=e.index+t;r>=0&&r<e.ids.length;r+=t){const a=o.find(i=>i.toolType==="rectangle"&&i.markId===e.ids[r]);if(a)return{box:a,index:r}}return null}function fs(e){var a;const t=L.getState(),o=K.getState(),r=(a=t.perAnnotationMasks[e])==null?void 0:a.status;(!r||r==="untouched")&&!t.annotations.some(i=>String(i.annotationId??"-1")===e)&&o.annotations.some(i=>i.toolType==="rectangle"&&i.markId===e)&&!o.previouslyInspectedBoxIds.includes(e)&&o.markBoxSeen(e)}function Gc(e,t,o){const[r,a]=l.useState(null),[i,c]=l.useState(null),[u,d]=l.useState(!1),[p,f]=l.useState({subjectId:e,ids:[],index:-1}),y=l.useRef(!1),h=L(M=>M.activeAnnotationId),m=K(M=>M.annotations);l.useEffect(()=>{a(e),c(null),f({subjectId:e,ids:[],index:-1})},[e]);const x=l.useCallback(()=>a(null),[]),k=l.useCallback(()=>c(null),[]),g=l.useCallback(M=>{t(M.markId,$n(M.x_center,M.y_center,M.width,M.height))},[t]),b=l.useCallback(M=>{const U=L.getState(),O=K.getState();if(!e||U.subjectId!==e)return;if(O.guidanceError){c(O.guidanceError);return}const R=Yc(O.annotations,U.perAnnotationMasks,O.previouslyInspectedBoxIds,U.annotations.map(A=>String(A.annotationId??"-1")),O.seenBoxIds,M);if(!R){c("No new boxes need attention. You can review boxes yourself, submit your classification, or load a new image.");return}c(R.revisitingSeen?"No new boxes need attention. You can review seen boxes, submit your classification, or load a new image.":null);const{box:C}=R;f(A=>{const H=A.subjectId===e?A:{subjectId:e,ids:[],index:-1};if(H.ids[H.index]===C.markId)return H;const B=[...H.ids.slice(0,H.index+1),C.markId];return{subjectId:e,ids:B,index:B.length-1}}),g(C)},[g,e]),$=l.useCallback(()=>{x(),b(null)},[x,b]),S=p.subjectId===e&&p.ids[p.index]===h&&!!Nn(p,-1,m),E=l.useCallback(()=>{const M=L.getState();if(y.current||!e||M.subjectId!==e||p.subjectId!==e||p.ids[p.index]!==M.activeAnnotationId)return;const U=Nn(p,-1,K.getState().annotations);!U||!M.activeAnnotationId||(fs(M.activeAnnotationId),c(null),f({...p,index:U.index}),g(U.box))},[p,g,e]),_=l.useCallback(async()=>{if(y.current)return;const M=L.getState(),U=K.getState(),O=M.activeAnnotationId;if(!(!e||M.subjectId!==e||!O||O==="-1")){if(U.guidanceError){c(U.guidanceError);return}y.current=!0,d(!0);try{const R=M.perAnnotationMasks[O],C=M.annotations.filter(B=>B.type==="point"&&String(B.annotationId??"-1")===O),A=R!=null&&R.samPointHistory?co(R.samPointHistory,R.historyIndex):[];if(C.length!==A.length||C.some((B,G)=>{var D,T,P;return B.type==="point"&&(B.x!==((D=A[G])==null?void 0:D.x)||B.y!==((T=A[G])==null?void 0:T.y)||B.label!==((P=A[G])==null?void 0:P.label))})){c("The mask for your points is not ready. Wait for the prediction or undo the points before moving on.");return}if((R==null?void 0:R.status)==="in_progress"){const B=await uo(O),G=L.getState();if(G.subjectId!==e||G.activeAnnotationId!==O)return;if(!B){c("This box could not be marked ready to submit. Your edits are still in progress.");return}o()}else if((!(R!=null&&R.status)||R.status==="untouched")&&M.annotations.some(B=>String(B.annotationId??"-1")===O)){c("This box has unfinished work. Finish the mask before moving on.");return}else fs(O);const H=p.subjectId===e&&p.ids[p.index]===O?Nn(p,1,K.getState().annotations):null;H?(c(null),f({...p,index:H.index}),g(H.box)):b(O)}catch(R){console.error("Could not move to the next box:",R),L.getState().subjectId===e&&c("Could not move to the next box. Please try again.")}finally{y.current=!1,d(!1)}}},[p,o,g,b,e]);return{showIntro:!!e&&r===e,notice:i,advancing:u,canGoPrevious:S,dismissIntro:x,dismissNotice:k,start:$,previous:E,next:_}}function Kc({activeAnnotationId:e,disableUndo:t,undoClearsMask:o,disableRedo:r,hasWholeImageMask:a,hasUnsavedUserRectMaskChanges:i,onUndo:c,onRedo:u,onIdentifyNewObject:d,onSaveUserRect:p,onDiscardUserRect:f,onPreviousBox:y,showPreviousBox:h,onNextBox:m,disableNextBox:x,onHeightChange:k,onMouseEnter:g,onMouseLeave:b}){const $=l.useRef(null),I=l.useRef(null),[S,E]=l.useState(!1),_=!!e&&e!=="-1"&&i,M=!!(e!=null&&e.startsWith("-"))&&e!=="-1";return l.useLayoutEffect(()=>{const U=$.current,O=I.current;if(!U||!O)return;const R=Array.from(O.querySelectorAll("button")),C=()=>{const H=O.style.flexDirection;O.style.flexDirection="row";const B=getComputedStyle(O),G=parseFloat(B.columnGap)||0,D=R.reduce((T,P)=>T+P.getBoundingClientRect().width,0)+G*Math.max(0,R.length-1)+parseFloat(B.paddingLeft)+parseFloat(B.paddingRight)+parseFloat(B.borderLeftWidth)+parseFloat(B.borderRightWidth);O.style.flexDirection=H,E(D>U.clientWidth),k(O.offsetHeight)};C();const A=new ResizeObserver(C);return A.observe(U),A.observe(O),R.forEach(H=>A.observe(H)),()=>A.disconnect()},[a,_,M,o,e,h,k]),s.jsx(Tc,{ref:$,children:s.jsxs(Dc,{ref:I,$vertical:S,role:"group","aria-label":"Mask editing controls",onMouseEnter:g,onMouseLeave:b,children:[a&&s.jsx(Sc,{type:"button",onClick:d,title:"Create a new bounding box from the mask",children:"Identify new object"}),_&&s.jsx(Lt,{type:"button",onClick:p,title:"Mark this mask as finished and ready to submit (user-created boxes are also resized to the mask)",children:"Ready to submit"}),M&&s.jsx(Hc,{type:"button",onClick:f,title:"Delete this box and its mask",children:"Discard"}),s.jsx(vc,{type:"button",onClick:c,disabled:t,title:o?"Clear current mask (Ctrl+Z / ⌘Z)":"Undo last mask operation (Ctrl+Z / ⌘Z)",children:o?"Clear":"Undo"}),s.jsx($c,{type:"button",onClick:u,disabled:r,title:"Redo last undone mask operation (Ctrl+Shift+Z / ⌘Shift+Z)",children:"Redo"}),h&&s.jsx(Lt,{type:"button",onClick:y,disabled:x,title:"Return to the previous guided box. Edits stay in progress.",children:"Previous box"}),e&&e!=="-1"&&s.jsx(Lt,{type:"button",onClick:m,disabled:x,title:"Mark edits ready to submit and move to the next box",children:"Next box"})]})})}const ms={PRIMARY:"#32ff00",MODIFIER:"#00ffff"},Yn={BORDER_WIDTH:1,Z_INDEX:9999,BOX_SHADOW:"none"},qc=({tool:e,size:t,visible:o,x:r,y:a})=>{if(!o)return null;const i=e==="modifier_brush"?ms.MODIFIER:ms.PRIMARY,c=t*2;return s.jsx("div",{style:{position:"fixed",left:`${r-t}px`,top:`${a-t}px`,width:`${c}px`,height:`${c}px`,border:`${Yn.BORDER_WIDTH}px solid ${i}`,borderRadius:"50%",pointerEvents:"none",zIndex:Yn.Z_INDEX,boxShadow:Yn.BOX_SHADOW,transition:"none"}})},Zc=w.aside`
  box-sizing: border-box;
  flex: 0 0 auto;
  margin-left: auto;
  width: max-content;
  max-width: min(320px, 50%);
  max-height: ${({$hasEditingControls:e})=>e?Os:"65%"};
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
`,Vc=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
  font-weight: ${n.typography.fontWeight.medium};
`,Xc=w.button`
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
`,Jc=w.ul`
  display: grid;
  gap: ${n.spacing.xs};
  margin: ${n.spacing.sm} 0 0;
  padding: 0;
  list-style: none;
`,Qc=w.li`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,el=w.svg`
  display: inline-block;
  flex: 0 0 24px;
  width: 24px;
  height: 14px;
`;function tl({annotations:e,userRects:t,workflowBoxTypes:o,isInverted:r,hasEditingControls:a=!1,expanded:i,onToggleExpanded:c,onMouseEnter:u,onMouseLeave:d}){const p=l.useMemo(()=>{const f=new Map,y=h=>{const m=`${h.color}\0${h.label}`;f.has(m)||f.set(m,h)};for(const{color:h,label:m}of o)y({color:h,label:m}),y({color:h,label:`${m} with unsaved edits`,dash:Re.inProgress});for(const h of Ka)y(h);for(const h of e){if(h.toolType!=="rectangle")continue;const m=typeof h.markColour=="string"?h.markColour:ie.detected;if(m===ie.detected||o.some(k=>k.color===m))continue;const x=typeof h.markLabel=="string"&&h.markLabel?`${h.markLabel}`:"Workflow box colour";y({color:m,label:x}),y({color:m,label:`${x} with unsaved edits`,dash:Re.inProgress})}for(const h of Object.values(t))!h.markColour||h.markColour===ie.userCreated||(y({color:h.markColour,label:`User-created box: ${h.markLabel}`}),y({color:h.markColour,label:`User-created box: ${h.markLabel} with unsaved edits`,dash:Re.inProgress}));return Array.from(f.values())},[e,t,o]);return s.jsxs(Zc,{$expanded:i,$hasEditingControls:a,"aria-label":"Bounding box colour key",onMouseEnter:u,onMouseLeave:d,children:[s.jsxs(Vc,{children:[s.jsx("span",{children:"Box colour key"}),s.jsx(Xc,{type:"button",onClick:c,"aria-expanded":i,"aria-label":i?"Collapse box colour key":"Expand box colour key",title:i?"Collapse box colour key":"Expand box colour key",children:i?"Hide":"Show"})]}),i&&s.jsx(Jc,{children:p.map(({color:f,label:y,dash:h})=>s.jsxs(Qc,{children:[s.jsx(el,{viewBox:"0 0 24 14","aria-hidden":"true",style:{filter:r?"invert(1)":void 0},children:s.jsx("rect",{x:"1",y:"1",width:"22",height:"12",rx:"2",fill:"none",stroke:f,strokeWidth:"2",strokeDasharray:h==null?void 0:h.join(" ")})}),s.jsx("span",{children:y})]},`${f}\0${y}`))})]})}function nl(e,t,o){return!e||e==="-1"?{selectedCaesarAnnotation:null,selectedUserRectId:void 0}:Object.prototype.hasOwnProperty.call(o,e)?{selectedCaesarAnnotation:null,selectedUserRectId:e}:{selectedCaesarAnnotation:t.some(a=>a.toolType==="rectangle"&&a.markId===e)?e:null,selectedUserRectId:void 0}}function ol(e,t,o,r,a){if(!e||e==="-1")return null;if(e===o&&a[e]){const{x:c,y:u,width:d,height:p}=a[e];return{x:c,y:u,width:d,height:p}}if(e!==t)return null;const i=r.find(c=>c.toolType==="rectangle"&&c.markId===e);return!i||i.toolType!=="rectangle"?null:$n(i.x_center,i.y_center,i.width,i.height)}const sl=w.div`
  background: ${n.colors.background};
  border: 2px solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.md};
  margin-top: ${n.spacing.md};
`,rl=w.h3`
  margin: 0 0 ${n.spacing.md} 0;
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.bold};
  color: ${n.colors.text.primary};
`,al=w.div`
  display: flex;
  gap: ${n.spacing.md};
  margin-bottom: ${n.spacing.md};
  align-items: center;
  flex-wrap: wrap;
`,ys=w.label`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  font-weight: ${n.typography.fontWeight.medium};
`,il=w.select`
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
`,cl=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,ll=w.input`
  width: 150px;
`,dl=w.span`
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  min-width: 40px;
`,ul=w.div`
  position: relative;
  display: block;
  margin-bottom: ${n.spacing.md};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.secondary};
  overflow: auto;
  width: 100%;
  max-height: 700px;
`,hl=w.canvas`
  display: block;
  width: 100%;
  height: auto;
  image-rendering: crisp-edges;
`,gl=w.svg`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
`,pl=w.div`
  background: ${n.colors.secondary};
  border-radius: ${n.borders.radius.base};
  padding: ${n.spacing.sm};
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  line-height: 1.6;
`,Dt=w.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${n.spacing.xs};

  &:last-child {
    margin-bottom: 0;
  }
`,cn=w.span`
  display: inline-block;
  background: ${e=>e.$color};
  color: white;
  padding: 2px 6px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.bold};
  margin: 0 ${n.spacing.xs};
`,fl=({debugImageUrl:e,debugMasks:t,maskSelectionInfo:o,debugCrop:r,debugPrompts:a})=>{var g;const i=l.useRef(null),c=l.useRef(null),u=l.useRef(null),[d,p]=l.useState(null),[f,y]=l.useState(.5),[h,m]=l.useState({width:0,height:0});if(l.useEffect(()=>{t&&t.length>0&&o&&p(o.selected_idx)},[t,o]),l.useEffect(()=>{if(!i.current||!e)return;const b=i.current,$=b.getContext("2d");if(!$)return;const I=new Image;I.onload=()=>{if(b.width=I.width,b.height=I.height,m({width:I.width,height:I.height}),$.drawImage(I,0,0),d!==null&&typeof d=="number"&&t){const E=t.find(_=>_.idx===d);if(E){const _=new Image;_.onload=()=>{$.globalAlpha=f,$.drawImage(_,0,0),$.globalAlpha=1},_.onerror=()=>{j.debug("[DebugMasksPanel] Failed to load mask image")},_.src=E.url}}},I.src=e},[e,d,f,t]),!e||!t||!o||!a)return null;const x=a.filter(b=>b.label===1).length,k=a.filter(b=>b.label===0).length;return s.jsxs(sl,{children:[s.jsx(rl,{children:"Debug: SAM Mask Analysis"}),s.jsxs(al,{children:[s.jsxs("div",{children:[s.jsx(ys,{htmlFor:"mask-selector",children:"Overlay mask:"})," ",s.jsxs(il,{id:"mask-selector",value:d!==null?d:"",onChange:b=>p(b.target.value===""?null:parseInt(b.target.value)),children:[s.jsx("option",{value:"",children:"None (image only)"}),t.map(b=>s.jsxs("option",{value:b.idx,children:["Mask ",b.idx," (IoU: ",b.iou.toFixed(3),")",b.is_selected?" [SAM Selected]":""]},b.idx))]})]}),d!==null&&s.jsxs(cl,{children:[s.jsx(ys,{htmlFor:"opacity-slider",children:"Opacity:"}),s.jsx(ll,{id:"opacity-slider",type:"range",min:"0",max:"1",step:"0.1",value:f,onChange:b=>y(parseFloat(b.target.value))}),s.jsxs(dl,{children:[Math.round(f*100),"%"]})]})]}),s.jsxs(ul,{ref:u,children:[s.jsx(hl,{ref:i}),s.jsx(gl,{ref:c,viewBox:`0 0 ${h.width} ${h.height}`,style:{width:"100%",height:"auto",display:"block"},children:a&&r&&a.map((b,$)=>{const I=b.x-r.crop_x0,S=b.y-r.crop_y0,_=b.label===1?"#22c55e":"#ef4444",M=Math.max(3,Math.min(h.width,h.height)/40),U=M+5;return I<0||S<0||I>h.width||S>h.height?null:s.jsxs("g",{children:[s.jsx("circle",{cx:I,cy:S,r:M,fill:_,fillOpacity:.75}),s.jsx("circle",{cx:I,cy:S,r:M,fill:"none",stroke:"white",strokeWidth:"0.5"}),s.jsx("circle",{cx:I,cy:S,r:M-1,fill:"none",stroke:_,strokeWidth:"1"}),s.jsx("line",{x1:I-U,y1:S,x2:I+U,y2:S,stroke:"white",strokeWidth:"0.5"}),s.jsx("line",{x1:I,y1:S-U,x2:I,y2:S+U,stroke:"white",strokeWidth:"0.5"})]},$)})})]}),s.jsxs(pl,{children:[s.jsx(Dt,{children:s.jsxs("span",{children:["Prompts:",s.jsxs(cn,{$color:"#22c55e",children:[x," positive"]}),s.jsxs(cn,{$color:"#ef4444",children:[k," negative"]})]})}),s.jsx(Dt,{children:s.jsxs("span",{children:["Crop region: ",r==null?void 0:r.crop_w,"×",r==null?void 0:r.crop_h,"px"]})}),d!==null&&s.jsxs(Dt,{children:[s.jsxs("span",{children:["Selected mask:",d===o.selected_idx&&s.jsxs(cn,{$color:"#4285f4",children:["Alternative ",d," (SAM Selected)"]}),d!==o.selected_idx&&s.jsxs(cn,{$color:"#42f4c2",children:["Alternative ",d]})]}),s.jsxs("span",{children:["IoU: ",(g=t.find(b=>b.idx===d))==null?void 0:g.iou.toFixed(3)]})]}),o.has_background_prompts&&s.jsx(Dt,{children:s.jsx("span",{style:{color:"#ef9800",fontStyle:"italic"},children:"⚠ Background prompts detected. Check if mask respects them."})}),s.jsx(Dt,{children:s.jsxs("span",{children:["All IoU scores: ",o.all_iou_scores.map(b=>b.toFixed(3)).join(", ")]})})]})]})};function ml(e,t,o){const[r,a]=l.useState(null),[i,c]=l.useState(null),[u,d]=l.useState(null),[p,f]=l.useState({width:1200,height:800}),[y,h]=l.useState({zoom:1,pan:{x:0,y:0}}),m=l.useRef(null),x=l.useRef(null),k=l.useRef(!1),g=l.useRef(null),{zoom:b,pan:$}=y,I=l.useCallback((R,C)=>{f(A=>A.width===R&&A.height===C?A:{width:R,height:C})},[]),S=l.useCallback(R=>{if(g.current=R,!R)return;const{width:C,height:A}=R.getBoundingClientRect();C>0&&A>0&&I(C,A)},[I]);l.useLayoutEffect(()=>{if(!g.current)return;const{clientWidth:R,clientHeight:C}=g.current;R>0&&C>0&&I(R,C)},[I]),l.useEffect(()=>{if(!g.current)return;const R=new ResizeObserver(([C])=>{const{width:A,height:H}=C.contentRect;A>0&&H>0&&!k.current&&I(A,H)});return R.observe(g.current),()=>R.disconnect()},[I]),l.useEffect(()=>{r&&(p.width===0||p.height===0||h({zoom:1,pan:{x:0,y:0}}))},[r,p.width,p.height]);const E=l.useMemo(()=>!r||p.width===0||p.height===0?1:Math.min(p.width/r.naturalWidth,p.height/r.naturalHeight),[r,p.width,p.height]),_=l.useMemo(()=>E*b,[E,b]),{groupX:M,groupY:U}=l.useMemo(()=>{if(!r||p.width===0||p.height===0)return{groupX:0,groupY:0};const R=_,C=(p.width-r.naturalWidth*R)/2,A=(p.height-r.naturalHeight*R)/2;return{groupX:C+$.x,groupY:A+$.y}},[r,_,$,p.width,p.height]),O=l.useCallback((R,C)=>{const H=b,B=$,G=performance.now();k.current=!0;function D(T){const P=Math.min((T-G)/250,1),W=P<.5?2*P*P:-1+(4-2*P)*P;h({zoom:H+(R-H)*W,pan:{x:B.x+(C.x-B.x)*W,y:B.y+(C.y-B.y)*W}}),P<1?requestAnimationFrame(D):k.current=!1}requestAnimationFrame(D)},[b,$]);return l.useEffect(()=>{if(!e){a(null);return}const R=new window.Image;R.crossOrigin="anonymous",R.onload=()=>{a(R),L.setState({imageDimensions:{width:R.naturalWidth,height:R.naturalHeight}})},R.src=e},[e]),l.useEffect(()=>{if(!t){c(null);return}const R=new window.Image;R.onload=()=>c(R),R.src=t},[t]),l.useEffect(()=>{if(!o){d(null);return}const R=new window.Image;R.onload=()=>d(R),R.src=o},[o]),{viewportState:y,setViewportState:h,stageSize:p,image:r,maskImage:i,debugImage:u,stageRef:m,contentRef:x,canvasWrapperRef:g,isInteractingRef:k,setCanvasWrapper:S,updateStageSize:I,animateTo:O,zoom:b,pan:$,baseScale:E,contentScale:_,groupX:M,groupY:U}}function yl(e){const{tool:t,brushProps:o,image:r,isPanMode:a,suppressNextClick:i,setSuppressNextClick:c,selectedCaesarAnnotation:u,activeAnnotationId:d,setNoRectangleWarning:p,drawingPoints:f,setDrawingPoints:y,zoom:h,baseScale:m,contentScale:x,groupX:k,groupY:g,stageSize:b,stageRef:$,isInteractingRef:I,addAnnotation:S,onPointClick:E,setViewportState:_,animateTo:M}=e,U=.25,O=50,R=1.25,C=l.useCallback(Y=>({x:(Y.x-k)/x,y:(Y.y-g)/x}),[k,g,x]),A=l.useCallback(Y=>{var ne;if(a)return;if(i){c(!1);return}if("button"in Y.evt&&Y.evt.button!==0)return;const J=Y.target;if(J!=null&&J.getClassName&&["Circle","Line"].includes(J.getClassName())||!$.current||!r)return;const V=$.current.getPointerPosition();if(!V)return;const ee=$.current.getIntersection(V),be=((ne=ee==null?void 0:ee.getClassName)==null?void 0:ne.call(ee))==="Rect";t==="point"&&!d&&!u&&!be&&p(!0);const{x:te,y:ae}=C(V);if(t==="point"){const oe=d||(u?String(u):"-1");S({type:"point",x:te,y:ae,label:1,annotationId:oe});const Te={x:te,y:ae,label:1};j.canvas("[handleStageClick] Adding positive point (left-click):",Te),E==null||E(te,ae,1)}else(t==="freehand"||t==="brush")&&y([...f,{x:te,y:ae}])},[t,r,S,E,C,a,i,u,d,p,f,y,$]),H=l.useCallback(Y=>{if(Y.evt.preventDefault(),a||t!=="point"||!$.current||!r)return;c(!0);const J=$.current.getPointerPosition();if(!J)return;const{x:V,y:ee}=C(J),be=d||(u?String(u):"-1");S({type:"point",x:V,y:ee,label:0,annotationId:be});const te={x:V,y:ee,label:0};j.canvas("[handleContextMenu] Adding negative point (right-click):",te),E==null||E(V,ee,0)},[t,r,S,E,C,a,$,c,d,u]),B=l.useCallback(Y=>{if(a||t!=="freehand"&&t!=="brush"||!(Y.evt.buttons===1)||!$.current||!r)return;const V=$.current.getPointerPosition();if(!V)return;const{x:ee,y:be}=C(V);y([...f,{x:ee,y:be}])},[t,r,C,a,f,y,$]),G=l.useCallback(()=>{if(a)return;const Y=d||(u?String(u):"-1");t==="freehand"&&f.length>1?(S({type:"polyline",points:[...f],annotationId:Y}),y([])):t==="brush"&&f.length>1?(S({type:"brush",strokes:[{points:[...f],radius:2*o.brushSize}],annotationId:Y}),y([])):(t==="freehand"||t==="brush")&&f.length<=1&&y([])},[t,f,S,a,o.brushSize,y,u,d]),D=l.useCallback(Y=>{if(!r)return;const J=Math.max(U,Math.min(O,Y)),V=b.width/2,ee=b.height/2,be=(V-k)/x,te=(ee-g)/x,ae=m*J,ne=(b.width-r.naturalWidth*ae)/2,oe=(b.height-r.naturalHeight*ae)/2;_({zoom:J,pan:{x:V-ne-be*ae,y:ee-oe-te*ae}})},[r,b,k,g,x,m,_]),T=l.useCallback(()=>D(h*R),[h,D]),P=l.useCallback(()=>D(h/R),[h,D]),W=l.useCallback(()=>{_({zoom:1,pan:{x:0,y:0}})},[_]),F=l.useCallback(()=>{if(!r)return;const Y=Math.min(b.width/r.naturalWidth,b.height/r.naturalHeight);D(1/Y)},[r,b,D]),ce=l.useCallback(()=>{r&&M(1,{x:0,y:0})},[r,M]),$e=l.useCallback(Y=>{var De;I.current=!0,Y.evt.preventDefault();const J=1.08,V=(De=$.current)==null?void 0:De.getPointerPosition();if(!V||!r)return;const ee=Y.evt.deltaY<0?h*J:h/J,be=Math.max(U,Math.min(O,ee)),te=m*be,ae=(V.x-k)/x,ne=(V.y-g)/x,oe=(b.width-r.naturalWidth*te)/2,Te=(b.height-r.naturalHeight*te)/2;_({zoom:be,pan:{x:V.x-oe-ae*te,y:V.y-Te-ne*te}}),requestAnimationFrame(()=>{I.current=!1})},[h,m,x,k,g,r,b,_,$,I]),X=l.useCallback(Y=>{const J=Y.target,V=(b.width-((r==null?void 0:r.naturalWidth)??0)*x)/2,ee=(b.height-((r==null?void 0:r.naturalHeight)??0)*x)/2;_({zoom:h,pan:{x:J.x()-V,y:J.y()-ee}})},[x,r,b,h,_]);return{pointerToImage:C,handleStageClick:A,handleContextMenu:H,handleStageMouseMove:B,handleStageMouseUp:G,handleWheel:$e,handleContentDragMove:X,zoomIn:T,zoomOut:P,zoomFit:W,zoom100:F,zoomFitAnimated:ce}}function xl(e){const{tool:t,toolCursor:o,isBrushCursorVisible:r,debugImageUrl:a,selectedCaesarAnnotation:i,onUndo:c,onRedo:u,stageRef:d,setIsPanMode:p,setNoRectangleWarning:f}=e,y=h=>{if(!(h instanceof HTMLElement))return!1;if(h.isContentEditable)return!0;const m=h.tagName.toLowerCase();if(m==="textarea"||m==="select")return!0;if(m==="input"){const x=h;return x.type!=="button"&&x.type!=="checkbox"&&x.type!=="radio"&&x.type!=="range"}return!1};l.useEffect(()=>{const h=d.current;h&&(h.container().style.cursor=r?"none":a?"default":o)},[o,r,a,d]),l.useEffect(()=>{p(!1)},[t,p]),l.useEffect(()=>{const h=m=>{if(y(m.target))return;const x=d.current;if(!x||!x.container().matches(":hover"))return;const g=m.key.toLowerCase();if(!(m.metaKey||m.ctrlKey))return;const $=g==="z"&&!m.shiftKey,I=g==="z"&&m.shiftKey&&m.metaKey||g==="y"&&m.ctrlKey&&!m.metaKey;if($){m.preventDefault(),c==null||c();return}I&&(m.preventDefault(),u==null||u())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[c,u,d]),l.useEffect(()=>{i&&f(!1)},[i,f])}function Gn(e){const t=window.requestIdleCallback;typeof t=="function"?t(e):setTimeout(e,0)}const bl=({tool:e,brushProps:t,onPointClick:o,showPoints:r=!0,showTool2Boxes:a,isSubjectLoading:i=!1,welcomeActions:c})=>{var _o,To,Do,Po,Lo,Uo;const{token:u}=Ft(),d=L(v=>v.imageUrl),p=L(v=>v.subjectId),f=L(v=>v.debugImageUrl),y=L(v=>v.debugMasks),h=L(v=>v.maskSelectionInfo),m=L(v=>v.debugCrop),x=L(v=>v.debugPrompts),k=L(v=>v.annotations),g=L(v=>v.activeAnnotationId),b=L(v=>v.undoPerAnnotationMask),$=L(v=>v.setActiveAnnotation),I=L(v=>v.addAnnotation),S=L(v=>v.perAnnotationMasks),E=L(v=>v.compositeExcludingActiveMask),_=L(v=>v.userRects),M=L(v=>v.setDebugImage),U=L(v=>{if(!(!g||g==="-1"))return v.perAnnotationMasks[g]}),O=K(v=>v.annotations),R=K(v=>v.workflowBoxTypes),C=K(v=>v.setSelectedAnnotationId),A=K(v=>v.isLoading),H=K(v=>v.guidanceError),B=L(v=>v.isRestoringWork),G=i||A||B,D=io(U),[T,P]=l.useState(!1),[W,F]=l.useState(!1),[ce,$e]=l.useState(!0),[X,Y]=l.useState(!1),[J,V]=l.useState(!1),[ee,be]=l.useState(null),te=l.useRef(new Set),ae=l.useRef(new Set),ne=l.useCallback(v=>{ae.current.has(v)||te.current.has(v)||(te.current.add(v),be(v))},[]),[oe,Te]=l.useState(!1),[De,jn]=l.useState(!1),[Cn,Wt]=l.useState(!1),[kt,Nt]=l.useState([]),[lt,vt]=l.useState({visible:!1,text:"",x:0,y:0}),[Yt,In]=l.useState({x:0,y:0}),[Gt,Kt]=l.useState(!1),[qt,En]=l.useState(!1),[Q,Ee]=l.useState(!1),[ke,le]=l.useState(null),[fe,se]=l.useState(!1),[me,je]=l.useState(!1),[q,we]=l.useState(!0),[ge,Se]=l.useState(!1),[Pe,Ce]=l.useState(!1),[Ae,ye]=l.useState(!1),[$t,Ge]=l.useState(!1),[Ys,Gs]=l.useState(0),dt=ge||Pe||Ae||$t,[Ks,qs]=l.useState(null),[Zs,go]=l.useState(1),[Vs,An]=l.useState(null),[Xs,po]=l.useState(0),Mn=l.useRef(null),fo=l.useRef(null),Js=e==="point"||e==="modifier_brush",Xe=l.useRef(null),mo=l.useRef(null),Zt=l.useRef(null),Vt=l.useMemo(()=>a?new Set:new Set(Object.entries(S).filter(([,v])=>v.toolIndex===2).map(([v])=>v)),[S,a]);l.useLayoutEffect(()=>{var N;const v=mo.current;if(!v)return;(N=Zt.current)==null||N.destroy();const z=new Ho.Tween({node:v,opacity:G?0:1,duration:.12,easing:Ho.Easings.EaseOut});return Zt.current=z,z.play(),()=>{z.destroy(),Zt.current===z&&(Zt.current=null)}},[G]);const yo=l.useRef(t.nonSelectedMaskOpacity);yo.current=t.nonSelectedMaskOpacity;const Rn=Vs===(g||"-1");l.useEffect(()=>{const v=fo.current;!v||!Rn||(v.opacity(0),v.to({opacity:yo.current,duration:.25}))},[Rn,ke]);const St=g||"-1",{selectedCaesarAnnotation:Le,selectedUserRectId:_n}=l.useMemo(()=>nl(g,O,_),[g,O,_]);l.useEffect(()=>{C(Le)},[Le,C]);const Xt=S[St]||{history:[],historyIndex:-1},Tn=Xt.historyIndex<0,Dn=Xt.historyIndex>=Xt.history.length-1,ut=!!g||!Tn||!Dn||qt,Qs={"--mask-controls-height":`${Ys}px`};l.useEffect(()=>{(!ut||!d||f)&&Ge(!1)},[ut,d,f]),l.useEffect(()=>{T&&!J&&($e(!0),F(!1))},[T,J]),l.useEffect(()=>{const v=Mn.current;if(!E){le(null),An(v);return}let z=!1;const N=document.createElement("img");return N.onload=()=>{z||(le(N),An(v))},N.onerror=()=>{z||(j.canvas("[useEffect] Failed to load composite excluding active mask image"),le(null),An(v))},N.src=E,()=>{z=!0}},[E,Xs]),l.useEffect(()=>{d&&qs(d)},[d]);const Jt=g||"-1",xo=!Vt.has(Jt),er=xo&&S[Jt]?S[Jt].maskUrl:null,tr=((_o=S[Jt])==null?void 0:_o.maskBounds)??null,Ie=ml(d,er,f),{setViewportState:nr,stageRef:jt,contentRef:or,isInteractingRef:bo,setCanvasWrapper:sr,animateTo:Pn,zoom:wo,baseScale:Ln,contentScale:ht,groupX:ko,groupY:vo,image:Z,maskImage:rr,debugImage:Qt}=Ie;l.useEffect(()=>{if(!Z)return;Xe.current!==null&&cancelAnimationFrame(Xe.current);const v=220,z=performance.now();go(0);const N=de=>{const he=de-z,ue=Math.min(he/v,1);go(ue),ue<1?Xe.current=requestAnimationFrame(N):Xe.current=null};return Xe.current=requestAnimationFrame(N),()=>{Xe.current!==null&&(cancelAnimationFrame(Xe.current),Xe.current=null)}},[Z]);const ar=yl({tool:e,brushProps:t,image:Z,isPanMode:oe,suppressNextClick:Cn,setSuppressNextClick:Wt,selectedCaesarAnnotation:Le,activeAnnotationId:g,setNoRectangleWarning:P,drawingPoints:kt,setDrawingPoints:Nt,zoom:wo,baseScale:Ln,contentScale:ht,groupX:ko,groupY:vo,stageSize:{width:Ie.stageSize.width,height:Ie.stageSize.height},stageRef:jt,isInteractingRef:bo,addAnnotation:I,onPointClick:o,setViewportState:nr,animateTo:Pn}),{handleStageClick:$o,handleContextMenu:ir,handleStageMouseMove:cr,handleStageMouseUp:So,handleWheel:lr,handleContentDragMove:dr,zoomIn:ur,zoomOut:hr,zoomFit:gr,zoom100:pr,zoomFitAnimated:gt}=ar,Un=dt?"default":(Q||fe)&&!oe?"auto":oe?"grab":"crosshair",jo=!oe&&!f&&Gt&&!Q&&!fe&&!dt,fr=l.useRef(new Map),Co=l.useRef(null),zn=l.useRef(0),Io=l.useCallback(()=>{const v=L.getState(),z=v.activeAnnotationId||"-1";let N=`active:${z}`;for(const[Oe,st]of Object.entries(v.perAnnotationMasks))Oe===z||Vt.has(Oe)||(N+=`|${Oe}:${st.historyIndex}:${st.history.length}`);if(N===Co.current){j.canvas("[displayCompositeExcludingActive] No other annotation changed - skipping recompute");return}Co.current=N,j.canvas("[displayCompositeExcludingActive] Computing composite excluding "+z);const de=++zn.current,he=fr.current,ue=Object.entries(v.perAnnotationMasks).filter(([Oe])=>Oe!==z&&!Vt.has(Oe));let pe=null,re=null,xe=null,Ue=null,ve=0,Be=0;const ot=15,Et=()=>{if(de!==zn.current)return;if(bo.current){Gn(Et);return}const Oe=Math.min(Be+ot,ue.length);for(;Be<Oe;Be++){const[Ke,He]=ue[Be];if(He.history.length===0||He.historyIndex<0){he.delete(Ke);continue}const nn=he.get(Ke);let Me;if(nn&&nn.historyLength===He.history.length&&nn.historyIndex===He.historyIndex?Me=nn.snapshot:(Me=mn(He.history,He.historyIndex),Me?he.set(Ke,{historyLength:He.history.length,historyIndex:He.historyIndex,snapshot:Me}):he.delete(Ke)),!(Me!=null&&Me.bounds))continue;pe||(pe=document.createElement("canvas"),pe.width=Me.canvasWidth,pe.height=Me.canvasHeight,re=pe.getContext("2d",{willReadFrequently:!0}),re.globalCompositeOperation="lighter",xe=document.createElement("canvas"),xe.width=Me.imageData.width,xe.height=Me.imageData.height,Ue=xe.getContext("2d"));const{imageData:qe,bounds:zo}=Me;xe.width<qe.width&&(xe.width=qe.width),xe.height<qe.height&&(xe.height=qe.height),Ue.putImageData(qe,0,0),re.drawImage(xe,0,0,qe.width,qe.height,zo.x,zo.y,qe.width,qe.height),ve++,j.canvas(`  - Including composite from ${Ke}, historyIndex=${He.historyIndex} (${He.history.length} total entries)`)}if(Be<ue.length){Gn(Et);return}if(de!==zn.current)return;if(j.canvas(`[displayCompositeExcludingActive] Found ${ve} visible masks (excluding active)`),!pe||!re||ve===0){j.canvas("[displayCompositeExcludingActive] No masks - clearing display"),Mn.current=z,L.setState({compositeExcludingActiveMask:null}),po(Ke=>Ke+1);return}const st=re.getImageData(0,0,pe.width,pe.height);ci(st,Ze,tt.STROKE_ALPHA),re.putImageData(st,0,0);const Wr=pe.toDataURL();j.canvas(`[displayCompositeExcludingActive] Setting composite with ${ve} masks`),Mn.current=z,L.setState({compositeExcludingActiveMask:Wr}),po(Ke=>Ke+1)};Gn(Et)},[Vt]),Eo=l.useCallback(()=>{const v=g||"-1";j.canvas(`[handleUndoMask] Undoing for annotationId=${v}`),b(v)},[g,b]),Ao=l.useCallback(()=>{const v=g||"-1";j.canvas(`[handleRedoMask] Redoing for annotationId=${v}`);const{redoPerAnnotationMask:z}=L.getState();z(v)},[g]),mr=l.useCallback(async()=>{const v=g;if(!v||v==="-1"){j.canvas("[handleSaveUserRect] Invalid rect ID: "+v);return}try{await uo(v)&&ne("save")}catch(z){j.canvas(`[handleSaveUserRect] Error: ${z}`)}},[g,ne]),yr=l.useCallback(()=>Y(!0),[]),xr=l.useCallback(()=>{Y(!1);const v=g;!v||!v.startsWith("-")||v==="-1"||(L.getState().removeUserRect(v),gt(),j.canvas(`[handleDiscardUserRect] Discarded rect ${v}`))},[g,gt]);l.useEffect(()=>{j.canvas("[useEffect] activeAnnotationId or masks changed - recomputing excluding-active composite"),Io()},[g,S,Io]),l.useEffect(()=>{(async()=>{var de;const z=(de=S[-1])==null?void 0:de.maskUrl,N=await pc(z??null);En(N)})()},[(To=S[-1])==null?void 0:To.maskUrl]),xl({tool:e,toolCursor:Un,isBrushCursorVisible:jo,debugImageUrl:f,selectedCaesarAnnotation:Le,onUndo:Eo,onRedo:Ao,stageRef:jt,setIsPanMode:Te,setNoRectangleWarning:P});const ze=l.useCallback(({x:v,y:z,width:N,height:de})=>{if(!Z)return;const he=40,ue=(Ie.stageSize.width-2*he)/N,pe=(Ie.stageSize.height-2*he)/de,re=Math.min(ue,pe),xe=re/Ln,Ue=v+N/2,ve=z+de/2,Be=Ie.stageSize.width/2-Ue*re,ot=Ie.stageSize.height/2-ve*re,Et=(Ie.stageSize.width-Z.naturalWidth*re)/2,Oe=(Ie.stageSize.height-Z.naturalHeight*re)/2,st={x:Be-Et,y:ot-Oe};Pn(xe,st)},[Z,Ln,Pn,Ie.stageSize.width,Ie.stageSize.height]),br=l.useCallback((v,z)=>{P(!1),$(v),ze(z)},[$,ze]),wr=l.useCallback(()=>ne("save"),[ne]),{showIntro:pt,notice:en,advancing:kr,canGoPrevious:vr,dismissIntro:Ct,dismissNotice:It,start:$r,previous:Sr,next:jr}=Gc(p,br,wr),tn=l.useMemo(()=>ol(g,Le,_n,O,_),[g,Le,_n,O,_]),Cr=l.useCallback(()=>{tn&&ze(tn)},[tn,ze]),Ir=l.useCallback(v=>{var ue,pe,re,xe,Ue;if(oe||v.evt.isPrimary===!1||v.evt.button!==0||v.evt.pointerType==="mouse"&&(Q||fe||dt))return;const z=jt.current;if(!z){(pe=(ue=t.predModBrushRef)==null?void 0:ue.current)==null||pe.pointerDown(v);return}const N=z.getPointerPosition(),de=N?z.getIntersection(N):null,he=((re=de==null?void 0:de.getClassName)==null?void 0:re.call(de))==="Rect";!g&&!Le&&!he&&P(!0),!he&&((Ue=(xe=t.predModBrushRef)==null?void 0:xe.current)==null||Ue.pointerDown(v))},[oe,Q,fe,dt,g,Le,t.predModBrushRef,jt]),Er=l.useCallback(v=>{var z,N;v.evt.pointerType==="mouse"&&(Q||fe||dt)||(N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerMove(v)},[t.predModBrushRef,Q,fe,dt]),Ar=l.useCallback(v=>{var z,N;(N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerUp(v.evt.pointerId)},[t.predModBrushRef]),Mr=l.useCallback((v,z)=>{if(P(!1),Ct(),It(),g===z){gt(),$(null);return}$(z),ze(v)},[g,gt,$,ze,P,Ct,It]),Rr=l.useCallback((v,z)=>{if(P(!1),Ct(),It(),g===z){gt(),$(null);return}$(z),ze(v)},[g,gt,$,ze,P,Ct,It]),_r=l.useCallback(()=>Ee(!0),[]),Tr=l.useCallback(()=>Ee(!1),[]),Dr=l.useCallback(()=>se(!0),[]),Pr=l.useCallback(()=>se(!1),[]),Lr=l.useCallback(async()=>{const v=L.getState(),z=v.perAnnotationMasks[-1];if(!z||z.historyIndex<0){j.canvas("[handleIdentifyNewObject] No mask available for -1");return}try{const N=z.history[z.historyIndex],de=z.maskUrl;if(!de||!N){j.canvas("[handleIdentifyNewObject] No valid mask for -1");return}j.canvas("[handleIdentifyNewObject] Computing bounds from -1 mask");const he=await zs(de);if(!he){j.canvas("[handleIdentifyNewObject] Could not extract bounds from mask");return}const ue=z.maskBounds??N.bounds,pe={...he,x:he.x+((ue==null?void 0:ue.x)??0),y:he.y+((ue==null?void 0:ue.y)??0)},re=v.addUserRect(pe);j.canvas(`[handleIdentifyNewObject] Created user rect ${re}: ${JSON.stringify(pe)}`);const xe=z.history.slice(0,z.historyIndex+1);v.setPerAnnotationMask(re,de,ue);for(let ve=0;ve<xe.length;ve+=1){const Be=xe[ve],ot=z.samPointHistory?co(z.samPointHistory,ve):void 0;v.pushPerAnnotationMaskHistory(re,Be,ot)}v.markPerAnnotationMaskSaved(re),j.canvas(`[handleIdentifyNewObject] Initialized mask history for ${re} with ${xe.length} entries`),v.clearAnnotations("-1","sam2_mask"),v.clearPerAnnotationMaskHistory("-1"),j.canvas("[handleIdentifyNewObject] Cleared -1 mask history and mask URL");const Ue=v.annotations.filter(ve=>ve.type==="point"&&(ve.annotationId??"-1")==="-1");if(Ue.length>0){v.clearAnnotations("-1","point");for(const ve of Ue){const{id:Be,...ot}=ve;v.addAnnotation({...ot,annotationId:re})}j.canvas(`[handleIdentifyNewObject] Transferred ${Ue.length} SAM points from -1 to ${re}`)}$(re),j.canvas(`[handleIdentifyNewObject] Set new user rect ${re} as active annotation`),ze(pe),j.canvas(`[handleIdentifyNewObject] Zoomed to new rect at bounds: ${JSON.stringify(pe)}`),ne("identify")}catch(N){j.canvas(`[handleIdentifyNewObject] Error: ${N}`)}},[$,ze,ne]),Ur=l.useCallback(()=>{Kt(!0)},[]),zr=l.useCallback(()=>{Kt(!1)},[]),Bn=l.useCallback(v=>{var z,N;e==="modifier_brush"&&((N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerUp(v.pointerId))},[e,t.predModBrushRef]),Br=l.useCallback(()=>{var v,z;oe||(z=(v=t.predModBrushRef)==null?void 0:v.current)==null||z.pointerUp(),Te(!oe)},[oe,t.predModBrushRef]);l.useEffect(()=>{if(f)return;let v=0,z=0,N=null;const de=()=>{In({x:v,y:z}),N=null},he=ue=>{v=ue.clientX,z=ue.clientY,N===null&&(N=requestAnimationFrame(de))};return document.addEventListener("mousemove",he),()=>{document.removeEventListener("mousemove",he),N!==null&&cancelAnimationFrame(N)}},[f]);const Or=t.predModBrushSize*2,Mo=!!(X||ee||(T||W)&&ce&&!J||g||(((Do=S[St])==null?void 0:Do.historyIndex)??-1)>=0||(((Po=S[St])==null?void 0:Po.historyIndex)??-1)<(((Lo=S[St])==null?void 0:Lo.history.length)??0)-1||A||B||pt||en);if(l.useEffect(()=>{Mo||ye(!1)},[Mo]),l.useEffect(()=>{ye(!1)},[ee,X,T,W,pt,en]),l.useEffect(()=>{pt&&(Se(!1),Ce(!1))},[pt]),!d)return s.jsx(Nc,{isLoggedIn:!!u,isLoading:!!u&&i,previousImageUrl:Ks,actions:c});const Ro=g&&_[g]?_[g].markLabel:Le&&O?(Uo=O.filter(v=>v.toolType==="rectangle").find(v=>v.markId===Le))==null?void 0:Uo.markLabel:void 0,Hr=()=>{F(!0),setTimeout(()=>{$e(!1)},100)},Fr=()=>{V(!0),F(!0),setTimeout(()=>{$e(!1)},100)};return s.jsxs(xc,{children:[s.jsx(Fs,{zoom:wo,isPanMode:oe,isInverted:De,isDebugMode:!!f,onZoomIn:ur,onZoomOut:hr,onZoomFit:gr,onZoom100:pr,canZoomToSelectedBox:!!tn&&!G,onZoomToSelectedBox:Cr,onTogglePan:Br,onToggleInvert:()=>jn(v=>!v)}),f&&s.jsxs(s.Fragment,{children:[s.jsxs(Rc,{children:["Debug: Green = foreground (positive), Red = background (negative) ",s.jsx("button",{style:{marginLeft:"auto",padding:"4px 8px",cursor:"pointer",background:"rgba(255,255,255,0.3)",border:"1px solid white",color:"white",borderRadius:"4px"},onClick:()=>M(null),children:"Close ✕"})]}),s.jsx(fl,{debugImageUrl:f,debugMasks:y,maskSelectionInfo:h,debugCrop:m,debugPrompts:x})]}),!f&&s.jsx("div",{style:{width:"100%"},children:s.jsxs(bc,{ref:sr,onMouseEnter:Ur,onMouseLeave:zr,onPointerUp:Bn,onPointerCancel:Bn,onPointerLeave:Bn,children:[pt&&Z&&!G&&s.jsxs(ps,{onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[s.jsx("p",{children:"This is a large image. We can guide you to the boxes where your work is needed. You can zoom in or out and choose your own box at any time."}),H&&s.jsx("p",{role:"alert",children:H}),s.jsxs("div",{children:[!H&&s.jsx(Lt,{type:"button",onClick:$r,children:"Start guided editing"}),s.jsx(Je,{type:"button",onClick:Ct,children:"Choose my own box"})]})]}),en&&s.jsxs(ps,{$notice:!0,role:"status",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[s.jsx("p",{children:en}),s.jsx(Je,{type:"button",onClick:It,children:"Dismiss"})]}),s.jsx(qr,{ref:jt,style:{filter:De?"invert(1)":void 0,touchAction:"none"},width:Ie.stageSize.width,height:Ie.stageSize.height,onClick:$o,onTap:$o,onContextMenu:ir,onMouseMove:cr,onMouseUp:So,onMouseLeave:So,onWheel:lr,onPointerDown:e==="modifier_brush"?Ir:void 0,onPointerMove:e==="modifier_brush"?Er:void 0,onPointerUp:e==="modifier_brush"?Ar:void 0,children:s.jsx(Zr,{imageSmoothingEnabled:!1,children:s.jsxs(Fo,{ref:or,x:ko,y:vo,scaleX:ht,scaleY:ht,draggable:oe,onDragMove:dr,imageSmoothingEnabled:!1,children:[Z&&s.jsx(hn,{image:Z,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,opacity:Zs,listening:oe,scaleY:-1,offsetY:Z==null?void 0:Z.naturalWidth}),s.jsxs(Fo,{ref:mo,listening:!G,children:[ke&&s.jsx(hn,{ref:fo,image:ke,visible:Rn,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,opacity:t.nonSelectedMaskOpacity,listening:!1}),s.jsx(tc,{image:Z,externalMask:rr,externalMaskBounds:tr,opacity:t.selectedMaskOpacity,enableBrush:!oe&&xo&&e==="modifier_brush",brushRadius:t.predModBrushSize,brushMode:t.predModBrushMode,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,ref:t.predModBrushRef,contentScale:ht}),O&&s.jsx(dc,{annotations:O,showTool2Boxes:a,selectedId:Le||void 0,toolCursor:Un,setToolTip:vt,onAnnotationClick:Mr,onMouseEnterRect:_r,onMouseLeaveRect:Tr,isUserRectHovered:fe}),s.jsx(hc,{onRectClick:Rr,selectedRectId:_n,toolCursor:Un,onMouseEnter:Dr,onMouseLeave:Pr,isHoveringOverCaesarRect:Q,setToolTip:vt})]}),Qt&&s.jsx(hn,{image:Qt,width:Qt.naturalWidth??0,height:Qt.naturalHeight??0,listening:!1,opacity:1}),k.map((v,z)=>s.jsx(Bs,{annotation:v,index:z,contentScale:ht,debugImageUrl:f,showPoints:r},v.id??z)),kt.length>1&&s.jsx(Pt,{points:kt.flatMap(v=>[v.x,v.y]),stroke:e==="brush"?"lime":"cyan",strokeWidth:e==="brush"?t.brushSize*4/ht:3,lineCap:"round",lineJoin:"round"})]})})}),s.jsxs(_c,{children:[(g||!Tn||!Dn||A||B)&&s.jsxs(Pc,{$isEditingMinusOne:St==="-1",$hasEditingControls:ut,onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[(A||B)&&s.jsx(Hs,{"aria-hidden":"true"}),A?"AI-generated masks loading...":B?"Checking for previous work...":Ro?`Marking a ${Ro.toLowerCase()}`:"Marking a new object"]}),ut&&s.jsx(Kc,{activeAnnotationId:g,disableUndo:Tn,undoClearsMask:Xt.historyIndex===0,disableRedo:Dn,hasWholeImageMask:qt,hasUnsavedUserRectMaskChanges:D,onUndo:Eo,onRedo:Ao,onIdentifyNewObject:Lr,onSaveUserRect:mr,onDiscardUserRect:yr,onPreviousBox:Sr,showPreviousBox:vr,onNextBox:()=>void jr(),disableNextBox:kr||G,onHeightChange:Gs,onMouseEnter:()=>Ge(!0),onMouseLeave:()=>Ge(!1)})]}),X&&(g==null?void 0:g.startsWith("-"))&&g!=="-1"&&s.jsxs(Wn,{role:"alertdialog","aria-label":"Confirm discard",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:["⚠️ Are you sure you want to delete the mask for this object?",s.jsx(Je,{type:"button",onClick:xr,title:"Delete this box and its mask",children:"Delete"}),s.jsx(Je,{type:"button",onClick:()=>Y(!1),title:"Keep this box and its mask",children:"Cancel"})]}),ee&&s.jsxs(Wn,{role:"alertdialog","aria-label":"Submit reminder",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:["⚠️ Remember that you must submit your classification to send your changes to Zooniverse.",s.jsx(Je,{type:"button",onClick:()=>be(null),title:"Dismiss reminder",children:"Okay"}),s.jsx(Je,{type:"button",onClick:()=>{ae.current.add(ee),be(null)},title:"Hide this reminder for the rest of this session",children:"Do not remind me again"})]}),(T||W)&&ce&&!J&&s.jsxs(Wn,{$isLeaving:W,onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[`⚠️ You have not selected a bounding box so we assume you are annotating an artifact or contaminant that was completely missed by the machine learning model. Did you remember to check that good boxes using the "Show good boxes" button to make sure the object hasn't already been masked?`,s.jsx(Je,{type:"button",onClick:Hr,title:"Dismiss warning",children:"Okay"}),s.jsx(Je,{type:"button",onClick:Fr,title:"Hide this warning for the rest of this session",children:"Do not remind me again"})]}),!pt&&s.jsxs(Lc,{style:Qs,children:[Js&&s.jsxs(Uc,{$expanded:!me,$hasEditingControls:ut,onMouseEnter:()=>Se(!0),onMouseLeave:()=>Se(!1),children:[s.jsxs(zc,{children:[s.jsx("strong",{children:me?"Instructions":e==="point"?"Instructions for the SAM Point Tool":"Instructions for the Mask Modifier Tool"}),s.jsx(Oc,{type:"button",onClick:()=>je(v=>!v),"aria-label":me?"Show instructions":"Hide instructions",title:me?"Show instructions":"Hide instructions",children:me?"Show":"Hide"})]}),!me&&s.jsxs(Bc,{children:[s.jsxs("p",{children:["These instructions are intended as a quick reference. Click the ",s.jsx("i",{children:"Tutorial"})," button (or ",s.jsx(mt,{href:eo,target:"_blank",rel:"noopener noreferrer",children:"this link"}),") to open a more detailed tutorial in another browser window."]}),e==="point"?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Add SAM prompts by clicking in the image area for the currently selected bounding box."}),s.jsx("p",{children:"Point types:"}),s.jsxs("ul",{children:[s.jsx("li",{children:"Left-click adds a positive point (green) to include that region."}),s.jsx("li",{children:"Right-click adds a negative point (red) to exclude that region."})]}),s.jsx("p",{children:"Each new point updates the mask prediction for the selected bounding box."}),s.jsx("p",{children:'Use the "Clear SAM points" button in the Tools panel to reset the point prompts for the currently selected bounding box. The button becomes active when you have added at least one SAM point — either while annotating a new object (with no bounding box selected), or after selecting a bounding box that already has SAM points associated with it.'}),s.jsx("p",{children:"If no bounding box is selected, we assume you are marking an object that was missed by our automatic detectors."}),s.jsx("p",{children:'Once you have finished marking a new object, click the "Identify new object" button in the controls at the top right of the image viewer.'}),s.jsx("p",{children:"You can undo or redo your edits using the controls at the top right of the image viewer or using the following keyboard shortcuts while the mouse pointer is over the image viewer."}),s.jsxs("ul",{children:[s.jsx("li",{children:"Undo: Ctrl+Z / ⌘Z"}),s.jsx("li",{children:"Redo: Ctrl+Y / ⌘⇧Z"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:s.jsx("strong",{children:"How to edit an existing mask"})}),"Before you start, remember that we don't need you to mask horizontal stripes or small clusters of bright pixels because these are known side-effects of the way we made the images and we already know their locations. See step 3 of the ",s.jsx(mt,{href:eo,target:"_blank",rel:"noopener noreferrer",children:" tutorial "})," for more details.",s.jsxs("ol",{children:[s.jsx("li",{children:"Click or tap a box border to select it and zoom in. Selecting another box deselects the first. Click or tap the selected box border again to deselect it."}),s.jsxs("li",{children:["Choose ",s.jsx("em",{children:"Paint"})," (add to the mask) or ",s.jsx("em",{children:"Erase"})," (remove from the mask) in the ",s.jsx("em",{children:"Mask Modifier Tools"})," section of the tool palette."]}),s.jsxs("li",{children:["Drag inside the image with a mouse, finger or stylus, away from the box border. Your strokes change the selected box's existing mask by adding or subtracting pixels, depending on whether ",s.jsx("em",{children:"Paint"})," or ",s.jsx("em",{children:"Erase"})," is selected."]}),s.jsxs("li",{children:["You can adjust ",s.jsx("em",{children:"Modifier size"})," in the ",s.jsx("em",{children:"Mask Modifier Tools"})," section to change the brush diameter. The grey wedge below the slider shows the brush size at each point along it."]}),s.jsxs("li",{children:["In the ",s.jsx("em",{children:"Mask Visibility Tools"})," section, use ",s.jsx("em",{children:"Other masks opacity"})," to fade the unselected masks. If the selected mask is hard to see past, use ",s.jsx("em",{children:"Selected mask opacity"})," to fade it out (down to fully transparent). Painting and erasing still work while it is faded."]}),s.jsxs("li",{children:["Once you have painted on a box, its border becomes dashed. Click ",s.jsx("em",{children:"Ready to submit"})," in the controls at the top right of the viewer when you have finished editing it. See the box colour key for the appearance of boxes marked as ready. If auto-save is on, completed strokes can be saved locally before you click ",s.jsx("em",{children:"Ready to submit"}),"."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"How to show masks that were classified as good"})}),s.jsxs("p",{children:["By default, the viewer shows boxes and masks that Classic Artifact InSPECtor volunteers marked as needing fixes. To inspect or edit masks they marked as good, click ",s.jsx("em",{children:"Show good masks"})," under ",s.jsx("em",{children:"Good mask visibility"})," in the ",s.jsx("em",{children:"Mask Visibility Tools"})," section of the tool palette."]}),s.jsx("p",{children:s.jsx("strong",{children:"How to create a box and mask for a new object"})}),s.jsxs("ol",{children:[s.jsx("li",{children:"First make sure you have checked the set of good masks to make sure the object you want to add has not already been detected."}),s.jsxs("li",{children:["Make sure no box is selected, then select ",s.jsx("em",{children:"Paint"}),"."]}),s.jsxs("li",{children:["Click and drag over the object to paint its mask. A warning appears to explain that you are marking a new object. Dismiss it or choose ",s.jsx("em",{children:"Do not remind me again"})," to suppress future warnings for this session."]}),s.jsxs("li",{children:["When the mask is ready, click ",s.jsx("em",{children:"Identify new object"})," in the controls at the top right of the viewer to create a box around it."]}),s.jsxs("li",{children:["To edit a box you created, select it and paint as usual. Click ",s.jsx("em",{children:"Ready to submit"})," afterward to commit the updated mask (and box). To remove a box you created, select it and click ",s.jsx("em",{children:"Discard"}),", then confirm that you want to delete its mask."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Undo and redo"})}),s.jsxs("p",{children:["Each box has its own editing history. Select a box, then use ",s.jsx("em",{children:"Undo"})," or ",s.jsx("em",{children:"Redo"})," in the controls at the top right of the viewer to step through that box's mask edits. At the first history entry, ",s.jsx("em",{children:"Undo"})," becomes ",s.jsx("em",{children:"Clear"})," and clears the mask. ",s.jsx("em",{children:"Redo"})," restores it."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Finding the next box"})}),s.jsxs("p",{children:["After loading an image, choose ",s.jsx("em",{children:"Start guided editing"})," to go to a box that needs attention. You can also zoom out and select a box yourself. Click ",s.jsx("em",{children:"Next box"})," to move on. It marks edited work as ready to submit. If you have not edited the box, it is marked as seen without submitting its mask. Seen boxes are offered again once there are no new boxes to suggest."]}),s.jsxs("p",{children:["Click ",s.jsx("em",{children:"Previous box"})," to return to a box you visited through guidance. Edits in the current box stay in progress. After going back, ",s.jsx("em",{children:"Next box"})," returns through your guided boxes before suggesting another."]}),s.jsx("p",{children:s.jsx("strong",{children:"Submitting your classification"})}),s.jsxs("p",{children:["When you have finished, click ",s.jsx("em",{children:"Submit Classification"})," in the sidebar. If any boxes have been edited but not marked as ",s.jsx("em",{children:"Ready to submit"}),", you will be asked whether to mark them all as ready first. After a successful submission you can keep working on this image or click ",s.jsx("em",{children:"Load next image"})," to load a new one."]}),s.jsx("p",{children:s.jsx("strong",{children:"Zoom and pan"})}),s.jsxs("ul",{children:[s.jsxs("li",{children:["You can use ",s.jsx("em",{children:"+"})," and ",s.jsx("em",{children:"-"})," in the viewer toolbar to zoom in and out."]}),s.jsxs("li",{children:["On a touchscreen, use these buttons to zoom. Use ",s.jsx("em",{children:"Pan"})," to move the image."]}),s.jsx("li",{children:"Alternatively, scroll the mouse wheel over the image to zoom toward or away from the pointer. You can zoom in up to 3000%."}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Fit"})," to fit the whole image in the viewer, or ",s.jsx("em",{children:"100%"})," to view image pixels at screen-pixel size."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Selected box"})," to return to the currently selected box."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Pan"}),", then click and drag the image to move it. Click ",s.jsx("em",{children:"Pan"})," again to return to the mask modifier tool."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Invert"})," to invert the display colours of the image, annotations and box colour key. Click it again to restore the original colours."]})]})]},e)]}),s.jsx(tl,{annotations:O,userRects:_,workflowBoxTypes:R,isInverted:De,hasEditingControls:ut,expanded:q,onToggleExpanded:()=>we(v=>!v),onMouseEnter:()=>Ce(!0),onMouseLeave:()=>Ce(!1)})]})]})}),s.jsx(qc,{tool:"modifier_brush",size:Or,visible:jo,x:Yt.x,y:Yt.y}),lt.visible&&s.jsx("div",{style:{position:"absolute",top:lt.y,left:lt.x,background:"rgba(0,0,0,0.75)",color:"white",padding:"4px 8px",borderRadius:"4px",pointerEvents:"none",whiteSpace:"nowrap",zIndex:1e3},children:lt.text})]})},wl=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.md};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,ft=ka,Kn=bt,xs=Es;w(bt)`
  color: ${n.colors.error};
  border-color: ${n.colors.error};
  background: ${n.colors.secondary};
  margin-top: ${n.spacing.xs};

  &:hover:not(:disabled) {
    background: ${n.colors.error};
    color: ${n.colors.text.inverse};
  }
`;const kl=w(bt)`
  display: none;
`,vl=w(bt)`
  display: none;
`;w(bt)`
  display: none;
`;const $l=w.div`
  display: none;
`;w.label`
  display: flex;
  align-items: center;
  gap: ${n.spacing.md};
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.primary};
  cursor: pointer;

  input {
    cursor: pointer;
  }
`;const ln=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,dn=w.input`
  cursor: pointer;
  max-width: 120px;
  flex: 1;
`,Sl=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  align-items: flex-start;
  margin-top: ${n.spacing.xs};
`;w.input`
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
    
`;w.span`
  font-size: 11px;
  line-height: 1.5;
  color: ${n.colors.text.secondary};
  margin-top: ${n.spacing.md};
  display: block;
  white-space: pre-line;
`;const qn=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  width: 100%;
`;function jl({tool:e,brushProps:t,showTool2Boxes:o,onToggleTool2Boxes:r,onBrushSizeChange:a,onPredModBrushModeChange:i,onPredModBrushSizeChange:c,onSelectedMaskOpacityChange:u,onNonSelectedMaskOpacityChange:d,coordinateFix:p,onCoordinateFixChange:f,debugCoords:y,onDebugCoordsChange:h}){const m=e==="modifier_brush",x={margin:0,minWidth:"110px"},k=g=>{const b=g.currentTarget.getBoundingClientRect(),$=Math.max(b.width-20,1),I=Math.min(Math.max((g.clientX-b.left)/$,0),1);c(Math.round((1+9*I)*10)/10)};return s.jsxs(wl,{children:[s.jsx(xs,{children:"Mask Modifier Tools"}),s.jsxs(Sl,{children:[s.jsxs(qn,{children:[s.jsx(kl,{disabled:!0,onClick:()=>{var g,b;return(b=(g=t.predModBrushRef)==null?void 0:g.current)==null?void 0:b.undo()},children:"Undo"}),s.jsx(vl,{disabled:!0,onClick:()=>{var g,b;return(b=(g=t.predModBrushRef)==null?void 0:g.current)==null?void 0:b.redo()},children:"Redo"})]}),s.jsxs(ln,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:x,children:"Modifier mode:"}),s.jsxs(qn,{style:{flexDirection:"row"},children:[s.jsxs(Kn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="add","aria-pressed":t.predModBrushMode==="add","aria-label":"Paint brush: add to the mask",title:"Paint brush: add to the mask",disabled:!m,onClick:()=>i("add"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"translateY(2px) scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M18.4 2.6a2 2 0 0 1 2.8 2.8L12 14.6l-3.2-3.2z"}),s.jsx("path",{d:"M8.8 11.4C6.4 11.4 5 13 5 15c0 1.6-.8 2.6-2 3.4 3.6 1.6 8 .4 8-3.4"})]}),s.jsx("span",{style:{marginLeft:6},children:"Paint"})]}),s.jsxs(Kn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="subtract","aria-pressed":t.predModBrushMode==="subtract","aria-label":"Eraser: remove from the mask",title:"Eraser: remove from the mask",disabled:!m,onClick:()=>i("subtract"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M20 20H9l-5.3-5.3a1 1 0 0 1 0-1.4l9-9a1 1 0 0 1 1.4 0l6.6 6.6a1 1 0 0 1 0 1.4L12 20"}),s.jsx("path",{d:"M7 11l6 6"})]}),s.jsx("span",{style:{marginLeft:6},children:"Erase"})]})]})]}),s.jsxs(ln,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:x,children:"Modifier size:"}),s.jsx(dn,{type:"range",min:"1",max:"10",step:"0.1",value:t.predModBrushSize,id:"predmod_brush_size_slider",style:{maxWidth:"none",width:"100%",margin:0},disabled:!m,onChange:g=>c(parseFloat(g.target.value))}),s.jsxs("div",{"aria-hidden":"true",onPointerDown:g=>{m&&(g.currentTarget.setPointerCapture(g.pointerId),k(g))},onPointerMove:g=>{g.currentTarget.hasPointerCapture(g.pointerId)&&k(g)},style:{position:"relative",width:"100%",height:40,marginTop:2,opacity:m?1:.4,cursor:m?"ew-resize":"default",touchAction:"none"},children:[s.jsx("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none",shapeRendering:"crispEdges",style:{position:"absolute",left:0,top:0,width:"calc(100% - 20px)",height:40},children:s.jsx("polygon",{points:"0,18 100,0 100,40 0,22",fill:"#888"})}),s.jsx("div",{style:{position:"absolute",right:0,top:0,width:40,height:40,borderRadius:"50%",background:"#888"}}),s.jsx("div",{style:{position:"absolute",top:0,width:2,height:40,left:`calc((100% - 20px) * ${(t.predModBrushSize-1)/9})`,background:"#1e90ff"}})]})]}),s.jsx(xs,{style:{marginTop:n.spacing.md,marginBottom:n.spacing.xs},children:"Mask Visibility Tools"}),s.jsxs(ln,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:x,children:"Selected mask opacity:"}),s.jsx(dn,{type:"range",min:"0",max:"1",step:"0.05",value:t.selectedMaskOpacity,id:"selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:g=>u(parseFloat(g.target.value))}),s.jsx(ft,{style:x,children:"Other masks opacity:"}),s.jsx(dn,{type:"range",min:"0",max:"1",step:"0.05",value:t.nonSelectedMaskOpacity,id:"non_selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:g=>d(parseFloat(g.target.value))}),s.jsx(ft,{style:x,children:"Good mask visibility:"}),s.jsx(qn,{children:s.jsxs(Kn,{type:"button",$active:o,"aria-pressed":o,onClick:r,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"}),o&&s.jsx("path",{d:"M4 4l16 16"})]}),s.jsx("span",{children:o?"Hide good masks":"Show good masks"})]})})]})]}),s.jsx($l,{children:s.jsxs(ln,{children:[s.jsx(ft,{style:{margin:0},children:"Brush size"}),s.jsx(dn,{type:"range",min:"1",max:"10",defaultValue:"5",id:"brush_size_slider",onChange:g=>{a(parseFloat(g.target.value))}})]})}),!1]})}const Cl=w.div`
  width: 320px;
  padding: ${n.spacing.lg};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.lg};
`;w.h3`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.heading.h4.fontSize};
  font-weight: ${n.typography.fontWeight.medium};
`;w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`;w.label`
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  cursor: default;
`;w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
`;w.label`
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
`;w.textarea`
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
`;const Il=w.button`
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
`;w.button`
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
`;const El=w.section`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  min-width: 0;
  padding: ${n.spacing.lg};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
`,Al=w(Es).attrs({as:"h3"})``,Ml=w.h4`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.medium};
  overflow-wrap: anywhere;
`,Rl=w.a`
  color: ${n.colors.primary};
  text-decoration: underline;
  text-decoration-color: ${n.colors.primary};
  text-underline-offset: 2px;

  &:hover {
    color: ${n.colors.primary};
  }
`,bs=w.button`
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
`,Qe=w.p`
  margin: 0;
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.sm};
  overflow-wrap: anywhere;
`,_l=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,Tl=w.article`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
  padding: ${n.spacing.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.background.elevated};
  min-width: 0;
`,Dl=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.xs};

  strong {
    color: ${n.colors.text.primary};
    overflow-wrap: anywhere;
  }
`,Pl=w.p`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.sm};
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`,ws=w.button`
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
`,Ws=w.div`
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
`,Ll=w(Ws)`
  background: #2e9e57;
`,un=w.button`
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
`,Ul=w.pre`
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
`,zl="https://talk.zooniverse.org";function Bl(e){const t=Object.fromEntries(Object.entries(e).map(([o,r])=>[o,r===void 0?void 0:String(r)]));return so(t)}async function ho(e,t,o){return Ve(zl,`/${e}${Bl(t)}`,{token:o})}function Ol(e={},t){const o=`project-${ro}`;return ho("boards",{section:o,subject_default:!0,...e},t)}function Hl(e={},t){return ho("discussions",e,t)}async function Fl(e,t){const{boards:o}=await Ol({},t),r=o.find(i=>i.subject_default);if(!r)return{};const{discussions:a}=await Hl({board_id:r.id,focus_id:e,focus_type:"Subject",page:1,page_size:10},t);return{board:r,discussion:a.find(i=>i.focus_id===e&&i.focus_type==="Subject")}}function ks(e,t={},o){return ho("comments",{...t,discussion_id:e},o)}const vs=20,Wl="https://www.zooniverse.org/projects";function Ns(e){const t=e.split("/").map(o=>encodeURIComponent(o)).join("/");return`${Wl}/${t}/talk`}function Nl(e,t){return`${Ns(e)}/${encodeURIComponent(t.board_id)}/${encodeURIComponent(t.id)}`}function Yl(e,t){return`${Ns(e)}/subjects/${encodeURIComponent(t)}`}function Gl({projectSlug:e}){const t=L(g=>g.activeAnnotationId),{token:o}=Ft(),r=o==null?void 0:o.access_token,a=!!(t&&t!=="-1"&&t.startsWith("-")),i=t&&!t.startsWith("-")?t:null,[c,u]=l.useState({kind:"idle"}),[d,p]=l.useState(0),[f,y]=l.useState(!1),[h,m]=l.useState(null);l.useEffect(()=>{if(a){u({kind:"user-object"});return}if(!i){u({kind:"idle"});return}let g=!1;return u({kind:"loading"}),y(!1),m(null),(async()=>{try{const{board:$,discussion:I}=await Fl(i,r);if(g)return;if(!I){u({kind:"not-found",board:$,subjectId:i});return}const S=await ks(I.id,{page:1,page_size:vs},r);if(g)return;u({kind:"loaded",discussion:I,comments:S.comments,nextPage:S.meta.comments.next_page})}catch($){if(g)return;u({kind:"error",error:$ instanceof Error?$.message:"Talk request failed"})}})(),()=>{g=!0}},[r,a,d,i]);const x=l.useCallback(async()=>{if(!(c.kind!=="loaded"||c.nextPage===null||f)){y(!0),m(null);try{const g=await ks(c.discussion.id,{page:c.nextPage,page_size:vs},r);u(b=>b.kind!=="loaded"||b.discussion.id!==c.discussion.id?b:{...b,comments:[...b.comments,...g.comments],nextPage:g.meta.comments.next_page})}catch(g){m(g instanceof Error?g.message:"Could not load more comments")}finally{y(!1)}}},[r,f,c]),k=c.kind==="not-found"&&c.board?Yl(e||c.board.project_slug,c.subjectId):void 0;return s.jsxs(El,{"aria-live":"polite",children:[s.jsx(Al,{children:"Mini Talk"}),c.kind==="idle"&&s.jsx(Qe,{children:"Select a box to view its Talk discussion."}),c.kind==="user-object"&&s.jsx(Qe,{children:"Talk is not available for user-identified objects."}),c.kind==="loading"&&s.jsx(Qe,{children:"Loading discussion…"}),c.kind==="not-found"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{children:"No Talk posts exist for this box yet."}),k&&s.jsx(bs,{type:"button",onClick:()=>window.open(k,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk about this box"})]}),c.kind==="error"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{role:"alert",children:"Could not load the Talk discussion."}),s.jsx(Qe,{children:c.error}),s.jsx(ws,{type:"button",onClick:()=>p(g=>g+1),children:"Retry"})]}),c.kind==="loaded"&&s.jsxs(s.Fragment,{children:[s.jsx(Ml,{children:s.jsx(Rl,{href:Nl(e||c.discussion.project_slug,c.discussion),target:"_blank",rel:"noreferrer",title:"Click to open in a separate window",children:c.discussion.title})}),c.comments.length===0?s.jsx(Qe,{children:"This discussion has no comments yet."}):s.jsx(_l,{children:c.comments.map(g=>s.jsxs(Tl,{children:[s.jsxs(Dl,{children:[s.jsx("strong",{children:g.user_display_name||g.user_login}),s.jsx("time",{dateTime:g.created_at,children:new Date(g.created_at).toLocaleString()})]}),s.jsx(Pl,{children:g.is_deleted?"This comment has been deleted.":g.body})]},g.id))}),c.nextPage!==null&&s.jsxs(s.Fragment,{children:[s.jsx(ws,{type:"button",onClick:x,disabled:f,children:f?"Loading…":"Load older comments"}),h&&s.jsx(Qe,{role:"alert",children:h})]}),s.jsx(bs,{type:"button",onClick:()=>window.open(k,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk more about this box"})]})]})}function Kl({projectSlug:e}){const{buildPanoptesClassification:t,subjectId:o}=L(x=>({buildPanoptesClassification:x.buildPanoptesClassification,subjectId:x.subjectId})),r="false"===!0,[a,i]=l.useState(!1),[c,u]=l.useState(!1),[d,p]=l.useState(null),f=async()=>{var g;const x=await t(ro,at);j.app("Classifications (Panoptes format):",x);const k=Xr();if(k){j.panoptes(JSON.stringify(x),k.access_token);const b=await aa(x,k.access_token);j.panoptes("Submission response:",b);const $=(g=x.annotations.find(I=>I.task==="rect-annotations"))==null?void 0:g.value;if(Array.isArray($)){const I=$.flatMap(S=>typeof S=="object"&&S!==null&&"annotationId"in S&&typeof S.annotationId=="string"?[S.annotationId]:[]);K.getState().markBoxesSubmitted(I)}L.getState().markWorkSubmitted(),u(!0)}},y=()=>{gs().length>0?i(!0):f()},h=async()=>{i(!1);for(const x of gs())await uo(x);await f()},m=()=>{i(!1),f()};return s.jsxs(s.Fragment,{children:[s.jsxs(Cl,{children:[a&&s.jsxs(Ws,{role:"alertdialog","aria-label":"Unsaved changes",children:["⚠️ You have edited one or more masks without marking them as ready to submit. Do you want to mark all of them as ready before submitting?",s.jsx(un,{type:"button",onClick:h,children:"Mark all ready & submit"}),s.jsx(un,{type:"button",onClick:m,children:"Submit anyway"}),s.jsx(un,{type:"button",onClick:()=>i(!1),children:"Cancel"})]}),c&&s.jsxs(Ll,{role:"alertdialog","aria-label":"Classification submitted",children:[s.jsx("b",{children:"Thank you for your classification!"}),s.jsx("br",{}),'You can keep working on this image or click "Load next image" to load a new one.',s.jsx(un,{type:"button",onClick:()=>u(!1),children:"Okay"})]}),d&&s.jsx(Ul,{"aria-label":"Dry-run classification preview",children:`DRY RUN - not submitted
${d}`}),s.jsxs(Il,{onClick:y,children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"}),s.jsx("path",{d:"M14 3v5h4M8 14l2.5 2.5L16 11"})]}),s.jsx("span",{children:"Submit Classification"})]}),r]}),s.jsx(Gl,{projectSlug:e})]})}async function $s(e,t,o="",r={}){throw new Error("SAM2 segmentation is disabled")}function Zn(e){return new Promise((t,o)=>{const r=new Image;r.onload=()=>{const a=document.createElement("canvas");a.width=r.naturalWidth,a.height=r.naturalHeight;const i=a.getContext("2d");if(!i){o(new Error("Failed to get canvas context"));return}i.drawImage(r,0,0);const c=i.getImageData(0,0,a.width,a.height);t(c)},r.onerror=()=>o(new Error("Failed to load image from data URI")),r.src=e})}function Vn(e,t){return{type:"sam",modelId:t,...ui(e)}}function ql(){const{token:e}=Ft(),t=Qi(e==null?void 0:e.access_token),[o,r]=l.useState("modifier_brush"),[a,i]=l.useState(5),[c,u]=l.useState(5),[d,p]=l.useState("sam1-vit_b"),[f,y]=l.useState("none"),[h,m]=l.useState(!1),[x,k]=l.useState(!0),[g,b]=l.useState(!1),[$,I]=l.useState(!1),[S,E]=l.useState(void 0),[_,M]=l.useState(!1),[U,O]=l.useState(!1),[R,C]=l.useState(!1),[A,H]=l.useState(!1),[B,G]=l.useState(!1),[D,T]=l.useState(!1),[P,W]=l.useState(void 0),[F,ce]=l.useState(void 0),[$e,X]=l.useState(void 0),Y=l.useCallback(Q=>{if(I(Q),Q){const Ee=K.getState();Ee.clearAnnotations(),Ee.setSelectedAnnotationId(null)}},[]),J=Ri({onLoadingChange:Y,drafts:t}),{imageUrl:V,annotations:ee,undoLastAnnotation:be,setDebugImage:te,setDebugMasks:ae,setPerAnnotationMask:ne,pushPerAnnotationMaskHistory:oe,imageDimensions:Te,activeAnnotationId:De}=L();l.useEffect(()=>{la("30908").then(Q=>{var ke,le;if(!Q)return;X(Q.slug),W(Q.display_name||"Defies definition"),ce(Q.description||"Indescribable");const Ee=((le=(ke=Q.links)==null?void 0:ke.avatar)==null?void 0:le.href)||null;Ee&&da(Ee).then(fe=>{var se;E(((se=fe.media)==null?void 0:se[0].src)||"https://zooniverse.github.io/panoptes/images/logo.png")})})},[]);const jn=l.useCallback(async()=>{var fe;if(!be())return;const Ee=L.getState().annotations,ke=De||"-1",le=Ee.filter(se=>se.type==="point"&&(se.annotationId||"-1")===ke).map(se=>{const me=se;return{x:me.x,y:me.y,label:me.label}});if(le.length===0){ne(ke,null),te(null),ae(null,null);return}if(V)try{const se=await $s(V,le,"",{debug:h,imageSize:Te??void 0,coordinateFix:f,modelId:d});if(h&&se.debug_url){if(te(se.debug_url),se.debug_masks&&se.mask_selection){const me=le.map(je=>({x:je.x,y:je.y,label:je.label}));ae(se.debug_masks,se.mask_selection,se.debug_crop||void 0,me)}ne(ke,null)}else if(te(null),ae(null,null),(fe=se.image)!=null&&fe.url){const me=se.image.url;Zn(me).then(je=>{const q=Vn(je,d),we=L.getState().perAnnotationMasks[ke];let ge=[],Se=0;if(we){const Ae=we.history.slice(0,we.historyIndex+1);ge=[...Ae,q],Se=Ae.length}else ge=[q],Se=0;const Pe=fn(ge,Se)||je,Ce=rt(Pe);oe(ke,q,le),ne(ke,Ce)}).catch(je=>{j.app("Failed to convert SAM mask to ImageData:",je),ne(ke,me)})}}catch(se){j.app("SAM2 not available:",se)}},[V,be,ne,te,ae,Te,f,h,d,De,oe]),Cn=l.useCallback(async(Q,Ee,ke)=>{var se,me,je;if(!V)return;const le=De||"-1",fe=[...ee.filter(q=>q.type==="point"&&(q.annotationId||"-1")===le).map(q=>{const we=q;return{x:we.x,y:we.y,label:we.label}}),{x:Q,y:Ee,label:ke}];if(fe.length!==0)try{const q=await $s(V,fe,"",{debug:h,imageSize:Te??void 0,coordinateFix:f,modelId:d});if(j.sam2("[handlePointClick] SAM response: %O",{debugMode:h,hasDebugUrl:!!q.debug_url,hasDebugMasks:!!q.debug_masks,maskSelection:q.mask_selection,debugMasksLength:(se=q.debug_masks)==null?void 0:se.length}),h){if(q.debug_url){if(te(q.debug_url),q.debug_masks&&q.mask_selection){j.debug("[handlePointClick] Setting debug masks: %d masks",q.debug_masks.length);const we=fe.map(ge=>({x:ge.x,y:ge.y,label:ge.label}));ae(q.debug_masks,q.mask_selection,q.debug_crop||void 0,we)}else j.debug("[handlePointClick] Debug masks missing: %O",{hasDebugMasks:!!q.debug_masks,hasMaskSelection:!!q.mask_selection});ne(le,null)}else if(te(null),ae(null,null),j.debug("Debug requested but no debug_url in response: %O",q),(me=q.image)!=null&&me.url){const we=q.image.url;Zn(we).then(ge=>{const Se=Vn(ge,d),Pe=L.getState().perAnnotationMasks[le];let Ce=[],Ae=0;if(Pe){const Ge=Pe.history.slice(0,Pe.historyIndex+1);Ce=[...Ge,Se],Ae=Ge.length}else Ce=[Se],Ae=0;const ye=fn(Ce,Ae)||ge,$t=rt(ye);oe(le,Se,fe),ne(le,$t)}).catch(ge=>{j.app("Failed to convert SAM mask to ImageData: %O",ge),ne(le,we)})}}else if(te(null),ae(null,null),(je=q.image)!=null&&je.url){const we=q.image.url;Zn(we).then(ge=>{const Se=Vn(ge,d),Pe=L.getState().perAnnotationMasks[le];let Ce=[],Ae=0;if(Pe){const Ge=Pe.history.slice(0,Pe.historyIndex+1);Ce=[...Ge,Se],Ae=Ge.length}else Ce=[Se],Ae=0;const ye=fn(Ce,Ae)||ge,$t=rt(ye);oe(le,Se,fe),ne(le,$t)}).catch(ge=>{j.app("Failed to convert SAM mask to ImageData:",ge),ne(le,we)})}}catch(q){j.app("SAM2 not available:",q)}},[V,ee,ne,te,ae,Te,f,h,d,De,oe]),[Wt,kt]=l.useState("add"),[Nt,lt]=l.useState(1),[vt,Yt]=l.useState(1),In=l.useRef(null),Gt=l.useMemo(()=>({brushSize:a,predModBrushSize:c,predModBrushMode:Wt,selectedMaskOpacity:Nt,nonSelectedMaskOpacity:vt,predModBrushRef:In}),[a,c,Wt,Nt,vt]),Kt=l.useCallback(Q=>{i(Q)},[]),qt=l.useCallback(Q=>{kt(Q)},[]),En=l.useCallback(Q=>{u(Q)},[]);return s.jsxs(Sa,{children:[s.jsxs(ja,{children:[s.jsx(Da,{src:S,$loaded:_,onLoad:()=>M(!0)}),s.jsxs(Ca,{children:[s.jsx(Ia,{children:P}),s.jsx(Ea,{children:F})]}),s.jsx(Ma,{children:s.jsx(Ga,{})}),s.jsxs(Aa,{children:[s.jsx(As,{}),s.jsx(_i,{loader:J})]}),e&&s.jsxs(Ra,{children:[s.jsx(Hi,{drafts:t,disabled:$}),s.jsx(Bi,{drafts:t,disabled:$||t.clearing})]})]}),s.jsxs(Pa,{children:[s.jsxs(La,{children:[s.jsx(_a,{children:s.jsx(ds,{})}),s.jsx(jl,{tool:o,onToolChange:r,brushProps:Gt,showTool2Boxes:g,onToggleTool2Boxes:()=>b(Q=>!Q),onBrushSizeChange:Kt,onPredModBrushModeChange:qt,modelId:d,onModelChange:p,showPoints:x,onShowPointsChange:k,onPredModBrushSizeChange:En,onSelectedMaskOpacityChange:lt,onNonSelectedMaskOpacityChange:Yt,coordinateFix:f,onCoordinateFixChange:y,debugCoords:h,onDebugCoordsChange:m})]}),s.jsx(Ua,{children:s.jsx(bl,{tool:o,brushProps:Gt,onPointClick:Cn,onUndo:jn,showPoints:x,showTool2Boxes:g,isSubjectLoading:$,welcomeActions:s.jsxs(s.Fragment,{children:[s.jsx(ds,{}),s.jsx(Ds,{loader:J})]})})}),s.jsx(za,{children:s.jsx(Kl,{projectSlug:$e})})]}),s.jsx(Ko,{children:s.jsxs("p",{children:["This project's data is stored within the Zooniverse database and is governed by the Zooniverse Terms & Conditions (",s.jsx(mt,{href:"https://www.zooniverse.org/privacy",children:"User Agreement and Privacy Policy"})," and ",s.jsx(mt,{href:"https://www.zooniverse.org/security",children:"Security Policy"}),")."]})}),s.jsxs(Ko,{children:[s.jsxs("p",{children:[s.jsx(Rt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/c9885821-ab6c-4d7b-9bf1-99c03a057743.png",style:{backgroundColor:"#fff"},$loaded:U,onLoad:()=>O(!0)}),s.jsx("br",{}),"This work is funded by NASA. Learn more about NASA Citizen Science Projects by following ",s.jsx(mt,{href:"https://science.nasa.gov/citizen-science/",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(Rt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/e0b1e0ef-d0f8-4ae8-846e-31cf47dc3556.png",$loaded:B,onLoad:()=>G(!0)}),s.jsx("br",{}),"This project makes use of Q1 data from European Space Agency's Euclid mission; learn more by following ",s.jsx(mt,{href:"https://www.cosmos.esa.int/web/euclid/euclid-q1-data-release",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(Rt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/46278779-bb06-4747-91f9-1e8ea5dd749b.png",$loaded:R,onLoad:()=>C(!0)}),s.jsx(Rt,{src:"https://thumbnails.zooniverse.org/200x/panoptes-uploads.zooniverse.org/project_attached_image/1817f12b-3dca-4d2b-bb7d-ccc18f882751.png",$loaded:A,onLoad:()=>H(!0)}),s.jsx("br",{}),"ELSA: Euclid Legacy Science Advanced analysis tools (Grant Agreement no. 101135203) is funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or Innovate UK. Neither the European Union nor the granting authority can be held responsible for them. UK participation is funded through the UK Horizon guarantee scheme under Innovate UK grant 10093177."]}),s.jsxs("p",{children:[s.jsx(Rt,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/6ccd5c0e-1edf-40c0-aac4-db826b04bbcb.png",$loaded:D,onLoad:()=>T(!0)}),s.jsx("br",{}),"We acknowledge partial support from NSF award OAC 2513443."]})]})]})}Gr(document.getElementById("root")).render(s.jsx(l.StrictMode,{children:s.jsx(ba,{children:s.jsx(ql,{})})}));
