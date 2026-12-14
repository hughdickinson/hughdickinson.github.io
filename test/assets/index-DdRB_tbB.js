var Hr=Object.defineProperty;var Fr=(e,t,o)=>t in e?Hr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var zo=(e,t,o)=>Fr(e,typeof t!="symbol"?t+"":t,o);import{r as d,j as s,a as Wr,R as Bo,b as Nr}from"./vendor-react-CaQjHF3Y.js";import{g as no,h as vs,G as Yr}from"./vendor-n4JLRFd3.js";import{u as w,f as fn}from"./vendor-styled-C6MM2jKt.js";import{I as cn,R as $s,L as _t,K as Oo,S as Gr,a as Kr,G as Ho}from"./vendor-konva-Cww-hc5D.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const gn={BASE_URL:"https://krklw5qhvnewm2tgmsimbb3eva0twxkm.lambda-url.eu-north-1.on.aws",EXCHANGE_ENDPOINT:"/oauth/exchange",REFRESH_ENDPOINT:"/oauth/refresh"},Jt={AUTHORIZE_URL:"https://panoptes.zooniverse.org/oauth/authorize",CLIENT_ID:"LrhZwulhoxS3nplhpKg6cJb22Gilyjz3gaRGlubAtEk",REDIRECT_URI:"https://hughdickinson.github.io/test",SCOPES:["public","classification"]},It={BUFFER_SECONDS:300,MAX_RETRIES:3,RETRY_DELAY_BASE_MS:1e3},Pt={TOKENS_KEY:"zoo_tokens"},qr={CODE:"code"};function Zr(e,t){return!1}const Fe=e=>function(...o){if(!Zr())return;const r=new Date,i=`${r.toLocaleTimeString("en-US",{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}.${String(r.getMilliseconds()).padStart(3,"0")}`;console.log(`%c${e}%c [${i}]`,"color: #0099ff; font-weight: bold;","color: #888;",...o)},j={app:Fe("app:main"),canvas:Fe("app:canvas"),sam2:Fe("app:sam2"),store:Fe("app:store"),auth:Fe("app:auth"),debug:Fe("app:debug"),masks:Fe("app:masks"),annotationRenderer:Fe("app:annotationRenderer"),history:Fe("app:history"),panoptes:Fe("app:panoptes")};let mn=null,Tt=0;function Fo(e){if(mn=e,e&&e.expires_in?Tt=Date.now()+e.expires_in*1e3:Tt=0,e){const t={...e,token_expires_at:Tt};localStorage.setItem(Pt.TOKENS_KEY,JSON.stringify(t))}else localStorage.removeItem(Pt.TOKENS_KEY)}function Vr(){return mn}function Xr(){try{const e=localStorage.getItem(Pt.TOKENS_KEY);if(!e)return null;const t=JSON.parse(e),o=t.token_expires_at;if(o&&Date.now()>o)return localStorage.removeItem(Pt.TOKENS_KEY),null;const r={access_token:t.access_token,refresh_token:t.refresh_token,expires_in:t.expires_in};return mn=r,Tt=o||0,r}catch(e){return j.auth("Failed to load token from storage:",e),null}}function Jr(){mn=null,Tt=0,localStorage.removeItem(Pt.TOKENS_KEY)}function Qr(e,t){const o=d.useRef(null),r=d.useRef(!1),{onTokenRefreshed:a,onRefreshFailed:i}=t,c=d.useCallback(async(p=0)=>{if(r.current)return j.auth("[useTokenRefresh] Refresh already in progress, skipping"),!1;if(!(e!=null&&e.refresh_token))return j.auth("[useTokenRefresh] No refresh token available"),p===0&&(i==null||i()),!1;r.current=!0;try{const g=`${gn.BASE_URL}${gn.REFRESH_ENDPOINT}`,x=await fetch(g,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refresh_token:e.refresh_token})});if(r.current=!1,!x.ok)throw new Error(`Refresh failed with status ${x.status}`);const h=await x.json();return a(h),j.auth("[useTokenRefresh] Token refreshed successfully"),!0}catch(g){if(r.current=!1,j.auth(`[useTokenRefresh] Token refresh error (attempt ${p+1}/${It.MAX_RETRIES}):`,g),p<It.MAX_RETRIES-1){const x=Math.pow(2,p)*It.RETRY_DELAY_BASE_MS;return j.auth(`[useTokenRefresh] Retrying refresh in ${x}ms...`),await new Promise(h=>setTimeout(h,x)),c(p+1)}else return j.auth(`[useTokenRefresh] Token refresh failed after ${It.MAX_RETRIES} attempts`),i==null||i(),!1}},[e,a,i]),u=d.useCallback(p=>{o.current&&clearTimeout(o.current);const g=Math.max(0,p-It.BUFFER_SECONDS);j.auth(`[useTokenRefresh] Scheduling refresh in ${g}s (token expires in ${p}s)`),g<=0?c():o.current=setTimeout(()=>{j.auth("[useTokenRefresh] Refresh deadline reached, refreshing token..."),c()},g*1e3)},[c]),l=d.useCallback(()=>{o.current&&(clearTimeout(o.current),o.current=null)},[]);return d.useEffect(()=>()=>{l()},[l]),{scheduleRefresh:u,refreshToken:c,cancelRefresh:l}}async function Ve(e,t,o={}){const{token:r,method:a="GET",body:i}=o,c={Accept:"application/vnd.api+json; version=1","Content-Type":a==="GET"||a==="HEAD"?"application/vnd.api+json; version=1":"application/json"};r&&(c.Authorization=`Bearer ${r}`);const u=`${e}${t}`;try{const l={method:a,headers:c};i&&(l.body=JSON.stringify(i));const p=await fetch(u,l);if(!p.ok){let g;try{const x=await p.json();g=x.detail??x.error??`HTTP ${p.status}`}catch{g=`HTTP ${p.status}`}throw new Error(`${a} ${t} failed: ${g}`)}return p.json()}catch(l){throw l instanceof Error?l:new Error(`API call failed: ${String(l)}`)}}function oo(e){const t=new URLSearchParams;for(const[r,a]of Object.entries(e))a!==void 0&&t.set(r,a);const o=t.toString();return o?`?${o}`:""}const Ne="https://www.zooniverse.org/api",Ye="https://panoptes-staging.zooniverse.org/api",so="30908",at="32554".trim()??"29070",yn=!1,Wo="138809".trim()||void 0,ln={staging:yn};Wo&&(ln.subjectSetId=Wo);function ea(e,t="application/vnd.api+json; version=1"){const o={Accept:"application/vnd.api+json; version=1","Content-Type":t};return e&&(o.Authorization=`Bearer ${e}`),o}async function ta(e,t,o){const r=typeof o=="boolean"?{staging:o}:o??{},{staging:a=!1,subjectSetId:i}=r,c=a?Ye:Ne,u=oo({workflow_id:e,subject_set_id:i});return(await Ve(c,`/subjects/queued${u}`,{token:t})).subjects??[]}const Xn=100;async function dn(e,t,o,r,a){var c;const i=[];for(let u=1;;u++){const l=oo({...o,page_size:String(Xn),page:String(u)}),p=await Ve(e,`${t}${l}`,{token:a});i.push(...p[r]??[]);const g=(c=p.meta)==null?void 0:c[r];if(!(g!=null&&g.next_page))return i}}async function na(e,t,o=!1){const r=o?Ye:Ne,a=await dn(r,"/subject_sets",{workflow_id:e},"subject_sets",t);if(a.length===0)return[];const i=await dn(r,"/set_member_subjects",{subject_set_id:a.map(l=>l.id).join(",")},"set_member_subjects",t),c=[...new Set(i.map(l=>l.links.subject))],u=new Map;for(let l=0;l<c.length;l+=Xn){const p=await dn(r,"/subjects",{id:c.slice(l,l+Xn).join(",")},"subjects",t);for(const g of p)u.set(g.id,g)}return c.map(l=>u.get(l)).filter(l=>!!l)}async function oa(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/subjects/${e}`,{token:t})).subjects)==null?void 0:i[0]}async function sa(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/workflows/${e}`,{token:t})).workflows)==null?void 0:i[0]}async function ra(e,t,o=!1){var i,c;return{id:((c=(i=(await Ve(o?Ye:Ne,"/classifications",{token:t,method:"POST",body:{classifications:e}})).classifications)==null?void 0:i[0])==null?void 0:c.id)??""}}async function aa(e,t,o,r,a=!1){const c=await dn(a?Ye:Ne,"/classifications",{subject_id:e,workflow_id:t,user_id:o,sort:"-created_at"},"classifications",r),u=c.filter(l=>{var p,g,x;return String((p=l.links)==null?void 0:p.user)===o&&String((g=l.links)==null?void 0:g.workflow)===t&&(((x=l.links)==null?void 0:x.subjects)??[]).map(String).includes(String(e))});return u.length!==c.length&&console.warn("Skipped classifications with missing or mismatched identity links"),u.sort((l,p)=>(p.created_at??"").localeCompare(l.created_at??"")),u}async function ia(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/users/${e}`,{token:t})).users)==null?void 0:i[0]}async function ca(e,t,o=!1){var i;return(i=(await Ve(o?Ye:Ne,`/projects/${e}`,{token:t})).projects)==null?void 0:i[0]}async function la(e,t,o=!1){return await Ve(o?Ye:Ne,e,{token:t})}const et=no(e=>({user:null,isLoading:!1,error:null,setUser:t=>e({user:t,error:null}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),clearUser:()=>e({user:null,error:null})}));function xn(e){if(!e)return{header:{alg:"",typ:""},payload:{},signature:""};const[t,o,r]=e.split("."),a=i=>JSON.parse(atob(i.replace(/-/g,"+").replace(/_/g,"/")));return{header:a(t),payload:a(o),signature:r}}const Ss=d.createContext({token:null,login:()=>{},logout:()=>{}}),da=({children:e})=>{const[t,o]=d.useState(null),r=d.useRef(!1);d.useEffect(()=>{(async()=>{var x,h,m;const g=(m=(h=(x=xn((t==null?void 0:t.access_token)||"").payload)==null?void 0:x.data)==null?void 0:h.id)==null?void 0:m.toString();if(!t||!g){et.getState().clearUser();return}try{et.getState().setLoading(!0);const y=await ia(g,t.access_token);j.auth("User details fetched:",y),et.getState().setUser(y)}catch(y){j.auth("Failed to fetch user details:",y),et.getState().setError(y instanceof Error?y.message:"Failed to fetch user details")}finally{et.getState().setLoading(!1)}})()},[t]),d.useEffect(()=>{const l=Xr();l&&(o(l),j.auth("[AuthContext] Token loaded from localStorage"))},[]);const{scheduleRefresh:a}=Qr(t,{onTokenRefreshed:l=>{o(l),Fo(l)},onRefreshFailed:()=>{c()}});d.useEffect(()=>{t!=null&&t.expires_in&&a(t.expires_in)},[t==null?void 0:t.access_token,a]),d.useEffect(()=>{if(r.current)return;r.current=!0;const p=new URL(window.location.href).searchParams.get(qr.CODE);p&&(async()=>{try{const g=`${gn.BASE_URL}${gn.EXCHANGE_ENDPOINT}`,h=await(await fetch(g,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:p})})).json();o(h),Fo(h),window.history.replaceState({},"","/")}catch(g){j.auth("Token exchange error:",g)}})()},[]);const i=()=>{const l=new URL(Jt.AUTHORIZE_URL);l.searchParams.set("response_type","code"),l.searchParams.set("client_id",Jt.CLIENT_ID),l.searchParams.set("redirect_uri",Jt.REDIRECT_URI),l.searchParams.set("scope",Jt.SCOPES.join(" ")),window.location.href=l.toString()},c=()=>{o(null),Jr(),et.getState().clearUser()},u=d.useMemo(()=>({token:t,login:i,logout:c}),[t]);return s.jsx(Ss.Provider,{value:u,children:e})},Ut=()=>d.useContext(Ss),ua={primary:"#00979d",primaryLight:"#addde0",secondary:"#0F191E",neutral:{light:"#DEE3E9",medium:"#A8B0B8",dark:"#667788"},success:"#1ED359",error:"#E45950",warning:"#CC9200",info:"#009B9B",text:{primary:"#0F191E",secondary:"#667788",light:"#A8B0B8",inverse:"#FFFFFF"},background:{default:"#F5F7FA",surface:"#FFFFFF",elevated:"#F5F7FA"},border:"#DEE3E9"},ha={fontFamily:'"Karla", Arial, sans-serif',fontWeight:{regular:400,medium:500,bold:700},size:{xs:"12px",sm:"14px",base:"16px","2xl":"24px"},lineHeight:{tight:1.2,normal:1.5},heading:{h1:{fontSize:"36px",letterSpacing:"0.01em"},h2:{fontSize:"28px"},h3:{fontSize:"24px"},h4:{fontSize:"20px"},h5:{fontSize:"18px"},h6:{fontSize:"16px"}}},ga={xs:"4px",sm:"8px",md:"12px",lg:"16px",xl:"24px"},pa={radius:{sm:"4px",base:"6px",lg:"8px",full:"9999px"},width:{thin:"1px"}},fa={sm:"0 1px 2px 0 rgba(0, 0, 0, 0.05)",md:"0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"},ma={base:"250ms ease-in-out"},n={colors:ua,typography:ha,spacing:ga,borders:pa,shadows:fa,transitions:ma},bn=w.button`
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
`,ya=w(bn)`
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
`;w(bn)`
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
`;w(bn)`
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
`;w(bn)`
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
`;const yt=w.button`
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
`;const xa=w.label`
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
`;const xt=w.h1`
  font-family: ${n.typography.fontFamily};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.tight};
`;w(xt)`
  font-size: ${n.typography.heading.h1.fontSize};
  letter-spacing: ${n.typography.heading.h1.letterSpacing};
`;w(xt)`
  font-size: ${n.typography.heading.h2.fontSize};
`;const js=w(xt)`
  font-size: ${n.typography.heading.h3.fontSize};
`;w(xt)`
  font-size: ${n.typography.heading.h4.fontSize};
`;w(xt)`
  font-size: ${n.typography.heading.h5.fontSize};
`;w(xt)`
  font-size: ${n.typography.heading.h6.fontSize};
`;const ba=w.p`
  font-family: ${n.typography.fontFamily};
  font-size: ${e=>e.size||n.typography.size.base};
  font-weight: ${e=>e.weight||n.typography.fontWeight.regular};
  color: ${e=>e.color||n.colors.text.primary};
  margin: 0;
  line-height: ${n.typography.lineHeight.normal};
`;w(ba)`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
`;const wa=w.div`
  background-color: ${e=>e.bg||n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.md};
`;w(wa)`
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
`;const ka=w.div`
  min-height: 100vh;
  background-color: ${n.colors.background.default};
  color: ${n.colors.text.primary};
  font-family: ${n.typography.fontFamily};
  display: flex;
  flex-direction: column;
`,va=w.header`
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
`,$a=w.div`
  grid-area: title;
`,Sa=w.h1`
  margin: 0;
  font-size: ${n.typography.heading.h2.fontSize};
  font-weight: ${n.typography.fontWeight.medium};
`,ja=w.p`
  margin: ${n.spacing.xs} 0 ${n.spacing.md};
  color: ${n.colors.neutral.light};
  font-size: ${n.typography.size.sm};
`,Ca=w.div`
  grid-area: controls;
  display: flex;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
  align-items: center;
`,Ia=w.div`
  grid-area: profile;
  display: flex;
  justify-content: flex-end;
`,Aa=w.div`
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
`;const Ea=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.md};
  margin: 0 0 ${n.spacing.sm} 0;
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,Ma=w.a`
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
`,Ra=w.img`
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
`,At=w.img`
  // width: 4em;
  height: 4em;
  margin-right:20px;
  vertical-align: middle;
  // border-radius: 50%;
  object-fit: cover;
  background-color: ${n.colors.secondary};
  opacity: ${e=>e.$loaded?1:0};
  transition: opacity ${n.transitions.base};
`,_a=w.main`
  display: flex;
  gap: ${n.spacing.xl};
  padding: ${n.spacing.xl};
  align-items: flex-start;
  flex: 1;
  min-width: 1400px;
  overflow: hidden;
`,Ta=w.aside`
  flex-shrink: 0;
  width: 15%;
  min-width: 280px;
`,Da=w.section`
  flex: 1;
  min-width: 700px;
  overflow: visible;
  min-height: 70vh;
  background-color: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  box-shadow: ${n.shadows.sm};
`,Pa=w.aside`
  flex-shrink: 0;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.lg};
  max-height: calc(100vh - 120px);
  min-height: 0;
  overflow-y: auto;
`,No=w.header`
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
`,La=w.div`
  display: inline-block;
`,Yo=ya,Ua="Login to Zooniverse",za="Logout of Zooniverse";function Go({logout:e}){return s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M10 17v2a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v2"}),e?s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4",transform:"rotate(180 9.5 12)"}):s.jsx("path",{d:"M3 12h13m-4-4 4 4-4 4"})]})}function Cs(){const{token:e,login:t,logout:o}=Ut();return s.jsxs(La,{children:[!e&&s.jsxs(Yo,{onClick:t,children:[s.jsx(Go,{logout:!1}),s.jsx("span",{children:Ua})]}),e&&s.jsxs(Yo,{onClick:o,children:[s.jsx(Go,{logout:!0}),s.jsx("span",{children:za})]})]})}const Ba=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,Oa=w.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${n.colors.text.inverse};
`,Ha=w.div`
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
`,Fa=w.span`
  font-size: ${n.typography.size.sm};
  font-weight: ${n.typography.fontWeight.medium};
  color: ${n.colors.text.inverse};
  white-space: nowrap;
`,Ko=20;function Wa(){const{user:e,isLoading:t}=et();return!e||t?null:s.jsxs(Ba,{children:[e.avatar_url?s.jsx(Oa,{src:e.avatar_url,alt:e.display_name||e.login,title:e.display_name||e.login}):s.jsx(Ha,{title:e.display_name||e.login,children:s.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",width:Ko,height:Ko,children:[s.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),s.jsx(Fa,{children:e.display_name||e.login})]})}const ie={detected:"#17eb81",userCreated:"#008cff",saved:"#c77dff",previouslyInspected:"#859cf6",previouslyAnnotated:"#ffcd44",repeatedlyAnnotated:"#ff9844"},Re={inProgress:[5,5],previouslyAnnotated:[]},Na=[{color:ie.saved,label:"Saved box (ready to submit)"},{color:ie.previouslyInspected,label:"Previously inspected box"},{color:ie.previouslyInspected,label:"Seen this visit, not submitted"},{color:ie.previouslyInspected,label:"Previously inspected box with unsaved edits",dash:Re.inProgress},{color:ie.userCreated,label:"Volunteer-created box"},{color:ie.userCreated,label:"Volunteer-created box with unsaved edits",dash:Re.inProgress},{color:ie.previouslyAnnotated,label:"Box has one other classification",dash:Re.previouslyAnnotated},{color:ie.previouslyAnnotated,label:"Box has one other classification and unsaved edits",dash:Re.inProgress},{color:ie.repeatedlyAnnotated,label:"Box has several other classifications",dash:Re.previouslyAnnotated},{color:ie.repeatedlyAnnotated,label:"Box has several other classifications and unsaved edits",dash:Re.inProgress}],Ya="https://caesar.zooniverse.org/graphql",On={bboxCounts:"bbox_per_rect_counter_launch".trim()||"bbox_per_rect_counter",userBboxes:"user_bbox_anno_reducer_launch".trim()||"user_bbox_anno_reducer",machineLearnt:"machineLearnt"},Hn={staging:yn,defaultToolSpec:{type:"rectangle",color:ie.detected,label:"Unknown artifact"}},Ga=vs`
    query FetchSubjectReductions($workflowId: ID!, $subjectId: ID!, $reducerKey: String!) {
        workflow(id: $workflowId) {
            subject_reductions(subjectId: $subjectId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`,Ka=vs`
    query FetchUserReductions($workflowId: ID!, $userId: ID!, $reducerKey: String) {
        workflow(id: $workflowId) {
            user_reductions(userId: $userId, reducerKey: $reducerKey) {
                data
            }
        }
    }
`;function qa(e,t){const o=Ya;return new Yr(o,{headers:ea(e,"application/json")})}async function qo(e,t,o,r,a){var i,c;if(!t){if(j.app("fetchCaesarReductions: reducerKey is required"),a!=null&&a.throwOnError)throw new Error("Caesar reducer key is required");return[]}try{if(!r||!o)throw new Error(`Invalid workflow or subject ID: workflowID=${r}, subjectID=${o}`);console.debug("Fetching Caesar reductions:",{workflowID:r,subjectID:o,reducerKey:t});const u=await e.request(Ga,{workflowId:r,subjectId:o,reducerKey:t});if(console.debug("Caesar reductions response:",u),a!=null&&a.throwOnError&&!Array.isArray((i=u.workflow)==null?void 0:i.subject_reductions))throw new Error("Caesar subject reductions were not returned");return((c=u.workflow)==null?void 0:c.subject_reductions)??[]}catch(u){const l=u instanceof Error?u.message:String(u),p=u instanceof Error?u:{error:u};if(j.app(`Failed to fetch Caesar reductions for subject ${o}:`,{message:l,details:p,stack:u instanceof Error?u.stack:void 0}),a!=null&&a.throwOnError)throw u;return[]}}async function Za(e,t,o,r,a){var i,c;try{if(!o||!t)throw new Error(`Invalid workflow or user ID: workflowID=${o}, userID=${t}`);const u=await e.request(Ka,{workflowId:o,userId:t,reducerKey:r??null});if(a!=null&&a.throwOnError&&!Array.isArray((i=u.workflow)==null?void 0:i.user_reductions))throw new Error("Caesar user reductions were not returned");return((c=u.workflow)==null?void 0:c.user_reductions)??[]}catch(u){const l=u instanceof Error?u.message:String(u);throw j.app(`Failed to fetch Caesar user reductions for user ${t}:`,{message:l,details:u instanceof Error?u:{error:u},stack:u instanceof Error?u.stack:void 0}),u}}function Va(e,t){return d.useMemo(()=>qa(e),[e])}const Ze=[30,144,255],Qt={BRUSH_MODE:"add",BRUSH_RADIUS:20,ENABLE_BRUSH:!1,ADD_COLOR:`rgba(${Ze[0]},${Ze[1]},${Ze[2]},0.6)`},tt={STROKE_ALPHA:.2,SELECTED_ALPHA:.45,LINE_WIDTH_MULTIPLIER:4,STROKE_COVERAGE_THRESHOLD:128,LINE_CAP:"round",LINE_JOIN:"round"},en={RED:30,GREEN:144,BLUE:255,ALPHA:.6};function Xa(e){const{data:t,width:o,height:r}=e,a=o*r,i=new Uint8Array(a);for(let c=0,u=0;c<t.length;c+=4,u++)i[u]=t[c+3]>0?1:0;return i}function Ja(e,t,o,r,a,i,c,u=[0,255,200]){const l=new Uint8ClampedArray(t*o*4);var p=0;for(let g=o-c;g<o-c+a;g++)for(let x=i;x<i+r;x++){const h=t*g+x,m=e[p];l[4*h]=u[0],l[4*h+1]=u[1],l[4*h+2]=u[2],l[4*h+3]=m>0?255*1:0,p++}return new ImageData(l,t,o)}function Qa(e,t,o,r,a,i,c,u=[0,255,200]){const l=i,p=o-c,g=Math.max(0,l),x=Math.max(0,p),h=Math.min(t,l+r),m=Math.min(o,p+a);if(h<=g||m<=x)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const y=h-g,$=m-x,f=new ImageData(y,$);let b=!1;for(let v=x;v<m;v++){const I=(v-p)*r,S=(v-x)*y;for(let A=g;A<h;A++){const _=e[I+A-l],U=(S+A-g)*4;f.data[U]=u[0],f.data[U+1]=u[1],f.data[U+2]=u[2],f.data[U+3]=_>0?255:0,b||(b=_>0)}}return{imageData:b?f:new ImageData(1,1),bounds:b?{x:g,y:x,width:y,height:$}:null,canvasWidth:t,canvasHeight:o}}function rt(e){const t=document.createElement("canvas");t.width=e.width,t.height=e.height;const o=t.getContext("2d");if(!o)throw new Error("Failed to get canvas context");return o.putImageData(e,0,0),t.toDataURL("image/png")}function Zo(e){let t="";for(let o=0;o<e.length;o++)t+=String.fromCharCode(e[o]);return btoa(t)}function tn(e){const t=atob(e),o=new Uint8Array(t.length);for(let r=0;r<t.length;r++)o[r]=t.charCodeAt(r);return o}async function ei(e){const t=new CompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}async function Vo(e){const t=new DecompressionStream("gzip"),o=t.writable.getWriter();o.write(new Uint8Array(e)),o.close();const r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}class Lt{constructor(t,o,r,a="array",i="composite",c){zo(this,"_preparedJson",null);this.width=t,this.height=o,this.mask=r,this.encoding=a,this.maskType=i,this.placement=c}get header(){const t=this.placement??{imageWidth:this.width,imageHeight:this.height,x0:0,y0:0};return{width:this.width,height:this.height,image_width:t.imageWidth,image_height:t.imageHeight,mask_x0:t.x0,mask_y0:t.y0}}async prepareForJson(){if(this.encoding==="array")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Array.from(this.mask)};else if(this.encoding==="base64")this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Zo(this.mask)};else if(this.encoding==="gzip-base64"){const t=await ei(this.mask);this._preparedJson={...this.header,encoding:this.encoding,maskType:this.maskType,mask:Zo(t)}}}toJSON(){if(!this._preparedJson)throw new Error("CompressedMask must be prepared first: await mask.prepareForJson()");return this._preparedJson}static async decodeMaskArray(t){if(!t.mask||!t.mask_width||!t.mask_height||!t.image_width||!t.image_height)throw new Error(`Supplied JSON must contain \`mask\`, \`mask_width\`, \`mask_height\`, \`image_width\` and \`image_height\` attribute: ${JSON.stringify(t)}`);t.encoding||(t.encoding="gzip-base64");let o;if(t.encoding=="array")o=new Uint8Array(JSON.parse(t.mask));else if(t.encoding=="base64")o=tn(t.mask);else if(t.encoding=="gzip-base64")o=await Vo(tn(t.mask));else throw new Error(`Usupported encoding ${t.encoding} supplied`);return o}static async imageDatafromJSON(t){const o=await Lt.decodeMaskArray(t);return Ja(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...Ze])}static async maskSnapshotfromJSON(t){const o=await Lt.decodeMaskArray(t);return Qa(o,t.image_width,t.image_height,t.mask_width,t.mask_height,t.mask_x0||0,t.mask_y0||0,[...Ze])}static async snapshotFromExportedJSON(t){const{width:o,height:r,encoding:a,mask:i}=t,c=t.image_width===void 0&&t.image_height===void 0&&t.mask_x0===void 0&&t.mask_y0===void 0,u=c?o:t.image_width,l=c?r:t.image_height,p=c?0:t.mask_x0,g=c?0:t.mask_y0,x=$=>typeof $=="number"&&Number.isInteger($)&&$>=0;if(!x(o)||!x(r)||!x(u)||!x(l)||u===0||l===0)throw new Error("Exported mask has invalid dimensions");if(o===0||r===0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:u,canvasHeight:l};if(!x(p)||!x(g)||p+o>u||g+r>l)throw new Error("Exported mask does not fit inside its image");let h;if(a==="array"&&Array.isArray(i))h=Uint8Array.from(i);else if(a==="base64"&&typeof i=="string")h=tn(i);else if(a==="gzip-base64"&&typeof i=="string")h=await Vo(tn(i));else throw new Error(`Unsupported exported mask encoding: ${String(a)}`);if(h.length!==o*r)throw new Error("Exported mask data does not match its dimensions");const m=new ImageData(o,r);let y=!1;for(let $=0;$<h.length;$++){const f=$*4;m.data[f]=Ze[0],m.data[f+1]=Ze[1],m.data[f+2]=Ze[2],m.data[f+3]=h[$]>0?255:0,y||(y=h[$]>0)}return y?{imageData:m,bounds:{x:p,y:g,width:o,height:r},canvasWidth:u,canvasHeight:l}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:u,canvasHeight:l}}}async function Xo(e,t="gzip-base64",o="composite"){const{bounds:r,canvasWidth:a,canvasHeight:i}=e,c=r?Xa(e.imageData):new Uint8Array(0),u=new Lt(r?r.width:0,r?r.height:0,c,t,o,{imageWidth:a,imageHeight:i,x0:(r==null?void 0:r.x)??0,y0:(r==null?void 0:r.y)??0});return await u.prepareForJson(),u}function Jo(e,t,o,r){const a=e.createImageData(t.width,t.height);let i=Math.floor(o.x),c=Math.floor(o.y);const u=Math.floor(r.x),l=Math.floor(r.y),p=Math.abs(u-i),g=Math.abs(l-c),x=i<u?1:-1,h=c<l?1:-1;let m=p-g;for(;;){const y=i-t.x,$=c-t.y;if(y>=0&&y<t.width&&$>=0&&$<t.height&&(a.data[($*t.width+y)*4+3]=255),i===u&&c===l)break;const f=2*m;f>-g&&(m-=g,i+=x),f<p&&(m+=p,c+=h)}return a}function ti(e,t,o,r,a){e.width!==t.width&&(e.width=t.width),e.height!==t.height&&(e.height=t.height);const i=e.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to create brush coverage context");if(i.clearRect(0,0,t.width,t.height),a<=1)return Jo(i,t,o,r);i.strokeStyle="#fff",i.lineWidth=a,i.lineCap=tt.LINE_CAP,i.lineJoin=tt.LINE_JOIN,i.beginPath(),i.moveTo(o.x-t.x,o.y-t.y),i.lineTo(r.x-t.x,r.y-t.y),i.stroke();const c=i.getImageData(0,0,t.width,t.height);for(let u=3;u<c.data.length;u+=4)if(c.data[u]>=tt.STROKE_COVERAGE_THRESHOLD)return c;return Jo(i,t,o,r)}function ni(e,t,o,r){if(e.width!==t.width||e.height!==t.height)throw new Error("Brush coverage and mask dimensions do not match");const[a,i,c]=r,u=Math.floor(tt.SELECTED_ALPHA*255);for(let l=0;l<e.data.length;l+=4)t.data[l+3]<tt.STROKE_COVERAGE_THRESHOLD||(e.data[l]=o==="add"?a:0,e.data[l+1]=o==="add"?i:0,e.data[l+2]=o==="add"?c:0,e.data[l+3]=o==="add"?u:0)}function Qo(e){const t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*([\d\.]+)?\)/);return t?[Number(t[1]),Number(t[2]),Number(t[3]),Math.floor(Number(t[4]??1)*255)]:[en.RED,en.GREEN,en.BLUE,Math.floor(en.ALPHA*255)]}function oi(e){if(e instanceof ImageData)return{data:e,width:e.width,height:e.height};const t=e.width||e.naturalWidth,o=e.height||e.naturalHeight,r=document.createElement("canvas");r.width=t,r.height=o;const a=r.getContext("2d");return a.drawImage(e,0,0),{data:a.getImageData(0,0,t,o),width:t,height:o}}function si(e,t,o){const[r,a,i]=o,c=e.data,u=t.data;for(let l=0;l<c.length;l+=4){const p=u[l+3]||c[l+3];c[l]=r,c[l+1]=a,c[l+2]=i,c[l+3]=p}return e}function ri(e,t,o){const r=e.data,a=Math.floor(o*255);for(let i=0;i<r.length;i+=4)r[i+3]>0&&(r[i]=t[0],r[i+1]=t[1],r[i+2]=t[2],r[i+3]=a)}function ai(e,t){const o=e.data,r=Math.floor(t*255);for(let a=0;a<o.length;a+=4)o[a+3]>0&&(o[a+3]=r)}function Jn(e,t){if(!e)return t;if(!t)return e;const o=Math.min(e.x,t.x),r=Math.min(e.y,t.y),a=Math.max(e.x+e.width,t.x+t.width),i=Math.max(e.y+e.height,t.y+t.height);return{x:o,y:r,width:a-o,height:i-r}}function Is(e,t,o){const r=Math.max(0,Math.min(e.x,t)),a=Math.max(0,Math.min(e.y,o)),i=Math.max(r,Math.min(e.x+e.width,t)),c=Math.max(a,Math.min(e.y+e.height,o));return{x:r,y:a,width:i-r,height:c-a}}function ro(e){const{data:t,width:o}=e;let r=1/0,a=-1/0,i=1/0,c=-1/0;for(let u=3;u<t.length;u+=4)if(t[u]>0){const l=(u-3)/4,p=l%o,g=l/o|0;p<r&&(r=p),p>a&&(a=p),g<i&&(i=g),g>c&&(c=g)}return a<0||a===-1/0?null:{x:r,y:i,width:a-r+1,height:c-i+1}}function As(e,t){const o=new ImageData(t.width,t.height),r=e.data,a=o.data;for(let i=0;i<t.height;i++){const c=((t.y+i)*e.width+t.x)*4,u=i*t.width*4;a.set(r.subarray(c,c+t.width*4),u)}return o}function ii(e,t,o,r){const a=r?Is(r,t,o):{x:0,y:0,width:t,height:o};if(a.width<=0||a.height<=0)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const i=e.getImageData(a.x,a.y,a.width,a.height),c=ro(i);if(!c)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o};const u={x:a.x+c.x,y:a.y+c.y,width:c.width,height:c.height};return{imageData:As(i,c),bounds:u,canvasWidth:t,canvasHeight:o}}function ci(e){const t=e.width,o=e.height,r=ro(e);return r?{imageData:As(e,r),bounds:r,canvasWidth:t,canvasHeight:o}:{imageData:new ImageData(1,1),bounds:null,canvasWidth:t,canvasHeight:o}}function pn(e){const t=document.createElement("canvas");t.width=e.canvasWidth,t.height=e.canvasHeight;const o=t.getContext("2d");return e.bounds&&o.putImageData(e.imageData,e.bounds.x,e.bounds.y),o.getImageData(0,0,e.canvasWidth,e.canvasHeight)}function un(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return j.masks(`[getSimpleComposite] modifier_brush at index=${o}, using snapshot directly`),pn(r);if(o===0)return j.masks("[getSimpleComposite] sam at index=0, single entry - expanding directly"),pn(e[0]);j.masks(`[getSimpleComposite] sam at index=${o}, OR-compositing ${o+1} entries`);const{canvasWidth:a,canvasHeight:i}=e[0],c=new Uint8ClampedArray(a*i*4);for(let u=0;u<=o&&u<e.length;u++){const l=e[u].bounds;if(!l)continue;const p=e[u].imageData.data;for(let g=0;g<l.height;g++){const x=g*l.width*4,h=((l.y+g)*a+l.x)*4;for(let m=0;m<l.width*4;m++)c[h+m]|=p[x+m]}}return new ImageData(c,a,i)}function hn(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1),r=e[o];if(r.type==="modifier_brush")return r;let a=null;for(let l=0;l<=o;l++)a=Jn(a,e[l].bounds);const{canvasWidth:i,canvasHeight:c}=e[0];if(!a)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:i,canvasHeight:c};const u=new ImageData(a.width,a.height);for(let l=0;l<=o;l++){const p=e[l],g=p.bounds;if(!g)continue;const x=p.imageData.data,h=g.x-a.x,m=g.y-a.y;for(let y=0;y<g.height;y++){const $=y*g.width*4,f=((m+y)*a.width+h)*4;for(let b=0;b<g.width*4;b++)u.data[f+b]|=x[$+b]}}return{imageData:u,bounds:a,canvasWidth:i,canvasHeight:c}}function li(e,t){if(e.length===0||t<0)return null;const o=Math.min(t,e.length-1);return un(e,o)}function ao(e){return(e==null?void 0:e.status)==="in_progress"}function es(e,t){return(e.lastSavedHistoryIndex>=0||e.savedEmptyHistory)&&t===e.lastSavedHistoryIndex?"committed":"in_progress"}function io(e,t){const o=e.activePointsPerHistoryIndex;let a=o[t];if(!a){for(let i=Math.min(t-1,o.length-1);i>=0;i-=1)if(o[i]){a=o[i];break}}return a?a.map(i=>e.allSamPoints[i]).filter(i=>!!i):[]}function di(e,t){return t.findIndex(o=>o.x===e.x&&o.y===e.y&&o.label===e.label)}function ts(e){const t={};for(const a of e.annotations){if(a.type!=="point")continue;const i=String(a.annotationId??"-1");t[i]=(t[i]??0)+1}const o=new Set([...Object.keys(e.perAnnotationMasks),...Object.keys(t)]),r=[];for(const a of[...o].sort()){const i=e.perAnnotationMasks[a],c=(i==null?void 0:i.status)??"untouched",u=t[a]??0;u===0&&c==="untouched"||r.push(`${a}:${c}:${(i==null?void 0:i.historyIndex)??-1}:${u}`)}return r.join("|")}const Fn=()=>({subjectId:null,imageUrl:null,imageDimensions:null,annotations:[],taskAnswers:{},debugImageUrl:null,debugMasks:null,maskSelectionInfo:null,debugCrop:null,debugPrompts:null,finishedAt:null,perAnnotationMasks:{},activeAnnotationId:null,globalCompositeMask:null,compositeExcludingActiveMask:null,userRects:{},nextUserRectId:-2,submittedWorkSignature:null,isRestoringWork:!1,startedAt:new Date().toISOString()}),L=no((e,t)=>({...Fn(),setSubject:(o,r,a)=>e({...Fn(),subjectId:o,imageUrl:r,imageDimensions:a??null,startedAt:new Date().toISOString()}),addAnnotation:o=>e(r=>({annotations:[...r.annotations,{...o,id:crypto.randomUUID()}]})),removeAnnotation:o=>e(r=>({annotations:r.annotations.filter(a=>(a.id??"")!==o)})),undoLastAnnotation:()=>{const{annotations:o}=t();if(o.length===0)return;const r=o[o.length-1];return e({annotations:o.slice(0,-1)}),r},clearAnnotations:(o,r)=>e(a=>{if(o===void 0&&r===void 0)return{annotations:[],debugImageUrl:null};const i=r?Array.isArray(r)?r:[r]:null;return{annotations:a.annotations.filter(u=>!!(i&&!i.includes(u.type)||o!==void 0&&(u.annotationId??"-1")!==o))}}),clearSamPoints:o=>e(r=>{const a=r.annotations.filter(i=>i.type==="point"&&(i.annotationId||"-1")===o).length;return j.history(`[clearSamPoints] annotationId=${o}, pointsCleared=${a}`),{annotations:r.annotations.filter(i=>!(i.type==="point"&&(i.annotationId||"-1")===o))}}),setTaskAnswer:(o,r)=>e(a=>({taskAnswers:{...a.taskAnswers,[o]:r}})),setDebugImage:o=>e({debugImageUrl:o}),setDebugMasks:(o,r,a,i)=>e({debugMasks:o,maskSelectionInfo:r,debugCrop:a||null,debugPrompts:i||null}),setActiveAnnotation:o=>e({activeAnnotationId:o}),setPerAnnotationMask:(o,r,a=null)=>e(i=>({perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...i.perAnnotationMasks[o]||{history:[],historyIndex:-1,lastSavedHistoryIndex:-1},maskUrl:r,maskBounds:a}}})),setGlobalCompositeMask:o=>e({globalCompositeMask:o}),setCompositeExcludingActiveMask:o=>e({compositeExcludingActiveMask:o}),pushPerAnnotationMaskHistory:(o,r,a)=>e(i=>{var h,m,y;const c=i.perAnnotationMasks[o]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},u=c.history.slice(0,c.historyIndex+1),l=u.length+1,p=u.length;j.store(`[pushPerAnnotationMaskHistory] annotationId=${o}, type=${r.type}, newHistoryLength=${l}, historyIndex=${p}`);const g=a??(r.type==="sam"?i.annotations.filter($=>$.type==="point"&&String($.annotationId??"-1")===String(o)).map($=>({x:$.x,y:$.y,label:$.label})):void 0);let x=c.samPointHistory;if(g){let $=[...((h=c.samPointHistory)==null?void 0:h.allSamPoints)??[]];const f=g.map(S=>{const A=di(S,$);return A!==-1?A:($.push(S),$.length-1)}),v=[...((y=(m=c.samPointHistory)==null?void 0:m.activePointsPerHistoryIndex)==null?void 0:y.slice(0,c.historyIndex+1))??[]],I=v.length>0?v[v.length-1]:[];for(;v.length<p;)v.push([...I]);x={allSamPoints:$,activePointsPerHistoryIndex:[...v,f]},j.history(`[pushPerAnnotationMaskHistory] samPointHistory updated, historyIndex=${p}, pointCount=${g.length}, poolSize=${$.length}`)}else if(c.samPointHistory){const f=[...c.samPointHistory.activePointsPerHistoryIndex.slice(0,c.historyIndex+1)],b=f.length>0?f[f.length-1]:[];for(;f.length<p;)f.push([...b]);x={allSamPoints:c.samPointHistory.allSamPoints,activePointsPerHistoryIndex:[...f,[...b]]}}return{perAnnotationMasks:{...i.perAnnotationMasks,[o]:{...c,history:[...u,r],historyIndex:p,samPointHistory:x,status:"in_progress"}}}}),pushPerAnnotationMaskHistoryBatch:o=>e(r=>{const a={...r.perAnnotationMasks};for(const{annotationId:i,entry:c,maskUrl:u,toolIndex:l}of o){const p=a[i]||{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},g=p.history.slice(0,p.historyIndex+1);a[i]={...p,history:[...g,c],historyIndex:g.length,maskUrl:u!==void 0?u:p.maskUrl,maskBounds:c.bounds,toolIndex:l??p.toolIndex}}return j.store(`[pushPerAnnotationMaskHistoryBatch] Pushed ${o.length} entries in a single update`),{perAnnotationMasks:a}}),undoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex<0)return j.store(`[undoPerAnnotationMask] annotationId=${o}, cannotUndo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"})`),null;const i=a.historyIndex-1;j.store(`[undoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,u=null;if(i>=0){const l=hn(a.history,i);l&&(c=rt(l.imageData),u=l.bounds)}return e(l=>({perAnnotationMasks:{...l.perAnnotationMasks,[o]:{...l.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:u,status:es(l.perAnnotationMasks[o],i)}}})),j.history(`[undoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),i>=0?a.history[i]:null},redoPerAnnotationMask:o=>{const a=t().perAnnotationMasks[o];if(!a||a.historyIndex>=a.history.length-1)return j.store(`[redoPerAnnotationMask] annotationId=${o}, cannotRedo=true (historyIndex=${(a==null?void 0:a.historyIndex)??"N/A"}, historyLength=${(a==null?void 0:a.history.length)??"N/A"})`),null;const i=a.historyIndex+1;j.store(`[redoPerAnnotationMask] annotationId=${o}, oldIndex=${a.historyIndex}, newIndex=${i}, historyLength=${a.history.length}`);let c=null,u=null;if(i<a.history.length){const l=hn(a.history,i);l&&(c=rt(l.imageData),u=l.bounds)}return e(l=>({perAnnotationMasks:{...l.perAnnotationMasks,[o]:{...l.perAnnotationMasks[o],historyIndex:i,maskUrl:c,maskBounds:u,status:es(l.perAnnotationMasks[o],i)}}})),j.history(`[redoPerAnnotationMask] annotationId=${o}, historyIndex=${a.historyIndex} -> ${i}`),a.samPointHistory&&t().syncAnnotationsToHistoryIndex(o),a.history[i]},syncAnnotationsToHistoryIndex:o=>{e(r=>{j.history("[syncAnnotationsToHistoryIndex] Called");const a=r.perAnnotationMasks[o];if(!(a!=null&&a.samPointHistory))return j.history("[syncAnnotationsToHistoryIndex] No SAM point history"),r;const i=io(a.samPointHistory,a.historyIndex);j.history(`[syncAnnotationsToHistoryIndex] annotationId=${o}, historyIndex=${a.historyIndex}, activePointsCount=${i.length}`);const c=r.annotations.filter(p=>!(p.type==="point"&&(p.annotationId||"-1")===o)),u=r.annotations.length-c.length,l=i.map((p,g)=>({type:"point",x:p.x,y:p.y,label:p.label,annotationId:o,id:`${o}-point-${g}`}));return j.history(`[syncAnnotationsToHistoryIndex] removed=${u} points, adding=${l.length} points`),{...r,annotations:[...c,...l]}})},saveMask:o=>e({activeAnnotationId:null}),markPerAnnotationMaskSaved:o=>e(r=>{const a=r.perAnnotationMasks[o];return a?{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{...a,lastSavedHistoryIndex:a.historyIndex,savedEmptyHistory:a.historyIndex===-1,status:"committed"}}}:r}),clearPerAnnotationMaskHistory:o=>e(r=>(j.store(`[clearPerAnnotationMaskHistory] Clearing all history for ${o}`),{perAnnotationMasks:{...r.perAnnotationMasks,[o]:{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1,status:"untouched"}}})),addUserRect:o=>{const r=t(),a=String(r.nextUserRectId);return e(i=>({userRects:{...i.userRects,[a]:{...o,markLabel:"Volunteer-defined object",markColour:ie.userCreated,markStroke:"dashed"}},nextUserRectId:i.nextUserRectId-1})),j.store(`[addUserRect] Created rect ${a}: x=${o.x}, y=${o.y}, width=${o.width}, height=${o.height}`),a},updateUserRect:(o,r)=>{e(a=>{const i=a.userRects[o];return{userRects:{...a.userRects,[o]:{...i,...r}}}}),j.store(`[updateUserRect] Updated rect ${o}: x=${r.x}, y=${r.y}, width=${r.width}, height=${r.height}`)},removeUserRect:o=>{e(r=>{const{[o]:a,...i}=r.userRects,{[o]:c,...u}=r.perAnnotationMasks;return{userRects:i,perAnnotationMasks:u,annotations:r.annotations.filter(l=>String(l.annotationId??"-1")!==o),activeAnnotationId:r.activeAnnotationId===o?null:r.activeAnnotationId}}),j.store(`[removeUserRect] Removed rect ${o}`)},clearUserRects:()=>{e({userRects:{},nextUserRectId:-2}),j.store("[clearUserRects] Cleared all user rects")},buildPanoptesAnnotations:async()=>{const{annotations:o,taskAnswers:r,perAnnotationMasks:a,userRects:i}=t(),c=[],u=[],l=new Set(o.filter(x=>x.type==="point").map(x=>String(x.annotationId??"-1"))),p=new Set([...Object.keys(a).map(x=>String(x)),...l]);for(const x of p){const h=a[x],y=o.filter(S=>S.type==="point"&&String(S.annotationId??"-1")===x).map((S,A)=>({x:S.x,y:S.y,label:S.label,pointId:A})),$=h!=null&&h.samPointHistory?{allSamPoints:h.samPointHistory.allSamPoints,activePointsPerHistoryIndex:h.samPointHistory.activePointsPerHistoryIndex}:{allSamPoints:y.map(({x:S,y:A,label:_})=>({x:S,y:A,label:_})),activePointsPerHistoryIndex:y.length>0?[y.map((S,A)=>A)]:[]},f=(h==null?void 0:h.status)??"untouched";if(y.length===0&&f==="untouched")continue;let b="",v="";if(h&&h.history.length>0){const S=h.history.slice(0,h.historyIndex+1);for(let A=S.length-1;A>=0;A--){const _=S[A];if(_.type==="sam"){b=await Xo(_,"gzip-base64","sam"),v=_.modelId;break}}}let I="";if(h&&h.history.length>0){const S=h.history.slice(0,h.historyIndex+1),A=h.historyIndex===-1?{imageData:new ImageData(1,1),bounds:null,canvasWidth:h.history[0].canvasWidth,canvasHeight:h.history[0].canvasHeight}:hn(S,h.historyIndex);A&&(I=await Xo(A,"gzip-base64","composite"))}u.push({annotationId:x,samPoints:y,samPointHistory:$,latestSamMask:b,compositeMask:I,samModelId:v,status:f==="untouched"?"in_progress":f,...(h==null?void 0:h.toolIndex)!==void 0?{toolIndex:h.toolIndex}:{},...i[x]?{userRect:i[x]}:{}})}u.length>0&&c.push({task:"rect-annotations",value:u});let g=0;return o.forEach(x=>{x.type!=="point"&&c.push({task:`drawing-${g++}`,value:ui(x)})}),Object.entries(r).forEach(([x,h])=>{c.push({task:x,value:h})}),c},buildPanoptesClassification:async(o=so,r=at)=>{if(!o||!r)throw new Error("Project ID and Workflow ID are required to build classification");const{subjectId:a,startedAt:i}=t();if(!a)throw new Error("No subject is set for classification");return{metadata:{user_agent:navigator.userAgent,started_at:i,finished_at:new Date().toISOString(),user_language:navigator.language,workflow_version:"1.1"},annotations:await t().buildPanoptesAnnotations(),links:{subjects:t().subjectId?[t().subjectId]:[],workflow:r,project:o}}},setRestoringWork:o=>e({isRestoringWork:o}),restoreRect:({annotationId:o,entries:r,maskUrl:a,samPoints:i,status:c,toolIndex:u,userRect:l})=>e(p=>{const g=p.perAnnotationMasks[o],x=g?g.history.slice(0,g.historyIndex+1):[],h=[...x,...r],m=h.length-1,y=h[m],$=i.length>0?{allSamPoints:i,activePointsPerHistoryIndex:h.map((v,I)=>I>=x.length||x.length===0?i.map((S,A)=>A):[])}:g==null?void 0:g.samPointHistory,f=p.annotations.filter(v=>!(v.type==="point"&&String(v.annotationId??"-1")===o)),b=i.map(v=>({type:"point",x:v.x,y:v.y,label:v.label,annotationId:o,id:crypto.randomUUID()}));return{annotations:[...f,...b],perAnnotationMasks:{...p.perAnnotationMasks,[o]:{...g??{maskUrl:null,history:[],historyIndex:-1,lastSavedHistoryIndex:-1},history:h,historyIndex:m,lastSavedHistoryIndex:m,savedEmptyHistory:c==="committed"&&m===-1,maskUrl:a,maskBounds:(y==null?void 0:y.bounds)??null,toolIndex:u??(g==null?void 0:g.toolIndex),samPointHistory:$,status:c}},...l?{userRects:{...p.userRects,[o]:l},nextUserRectId:Math.min(p.nextUserRectId,Number(o)-1)}:{}}}),markWorkSubmitted:()=>e({submittedWorkSignature:ts(t())}),hasUnsubmittedWork:()=>{const o=t(),r=ts(o);return r!==""&&r!==o.submittedWorkSignature},reset:()=>e(Fn())}));function ui(e){switch(e.type){case"point":return{type:"point",x:e.x,y:e.y,label:e.label};case"polyline":return{type:"polyline",points:e.points};case"brush":return{type:"brush",strokes:e.strokes};case"sam2_mask":return{type:"sam2_mask",prompts:e.prompts,maskUrl:e.maskUrl};default:return e}}const K=no(e=>({annotations:[],workflowBoxTypes:[],previouslyInspectedBoxIds:[],seenBoxIds:[],selectedAnnotationId:null,isLoading:!1,error:null,guidanceError:null,setAnnotations:t=>e({annotations:t,error:null}),setWorkflowBoxTypes:t=>e({workflowBoxTypes:t}),setGoodBoxColor:t=>e({goodBoxColor:t}),setPreviouslyInspectedBoxIds:t=>e({previouslyInspectedBoxIds:[...new Set(t.filter(o=>o!=="-1"))]}),markBoxesSubmitted:t=>e(o=>({previouslyInspectedBoxIds:[...new Set([...o.previouslyInspectedBoxIds,...t.filter(r=>r!=="-1")])]})),markBoxSeen:t=>e(o=>({seenBoxIds:o.seenBoxIds.includes(t)?o.seenBoxIds:[...o.seenBoxIds,t]})),clearAnnotations:()=>e({annotations:[],workflowBoxTypes:[],goodBoxColor:void 0,previouslyInspectedBoxIds:[],seenBoxIds:[],error:null,guidanceError:null}),setSelectedAnnotationId:t=>e({selectedAnnotationId:t}),setLoading:t=>e({isLoading:t}),setError:t=>e({error:t}),setGuidanceError:t=>e({guidanceError:t})})),Es="rect-annotations",ns="Volunteer-defined object";function nt(e){return typeof e=="object"&&e!==null}function it(e){return typeof e=="number"&&Number.isFinite(e)}function Ms(e){return Array.isArray(e)?e.flatMap(t=>!nt(t)||!it(t.x)||!it(t.y)?[]:t.label!==0&&t.label!==1?[]:[{x:t.x,y:t.y,label:t.label}]):[]}function hi(e){return e==="committed"?"committed":"in_progress"}async function Qn(e){if(!nt(e))return null;try{return await Lt.snapshotFromExportedJSON(e)}catch(t){return console.warn("Could not decode a previously saved mask; skipping it",t),null}}function gi(e,t){const o=e.userRect;if(nt(o)&&[o.x,o.y,o.width,o.height].every(it))return{x:o.x,y:o.y,width:o.width,height:o.height,markLabel:typeof o.markLabel=="string"?o.markLabel:ns,markColour:typeof o.markColour=="string"?o.markColour:ie.userCreated,markStroke:typeof o.markStroke=="string"?o.markStroke:"solid"};if(t)return{...t,markLabel:ns,markColour:ie.userCreated,markStroke:"solid"}}function os(e,t){if(!(e!=null&&e.bounds))return e;const{imageData:o}=e;let r=!0;for(let p=3;p<o.data.length;p+=4)if(o.data[p]===0){r=!1;break}if(r)return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight};if(!t||![t.x,t.y,t.width,t.height].every(Number.isFinite)||t.width<=0||t.height<=0)return e;const a=Math.ceil(t.x-.5),i=Math.ceil(t.y-.5),c=Math.ceil(t.x+t.width-.5),u=Math.ceil(t.y+t.height-.5);if(a<0||i<0||c>e.canvasWidth||u>e.canvasHeight||c<=a||u<=i)return e;const{bounds:l}=e;if(l.x>a||l.y>i||l.x+l.width<c||l.y+l.height<u)return e;for(let p=0;p<l.height;p++)for(let g=0;g<l.width;g++){const x=l.x+g>=a&&l.x+g<c&&l.y+p>=i&&l.y+p<u;if(o.data[(p*l.width+g)*4+3]>0!==x)return e}return{imageData:new ImageData(1,1),bounds:null,canvasWidth:e.canvasWidth,canvasHeight:e.canvasHeight}}function ss(e){if(!(e!=null&&e.bounds))return!1;for(let t=3;t<e.imageData.data.length;t+=4)if(e.imageData.data[t]===0)return!1;return!0}function rs(e){return e==null?"[]":!Array.isArray(e)||e.some(t=>!nt(t)||!it(t.x)||!it(t.y)||t.label!==0&&t.label!==1)?null:JSON.stringify(Ms(e))}async function pi(e,t,o){if(!ss(t)||!(t!=null&&t.bounds))return null;const r=rs(e.samPoints);if(r===null)return null;for(const a of o){const i=a.find(l=>l.task===Es);if(!Array.isArray(i==null?void 0:i.value))continue;const c=i.value.find(l=>nt(l)&&String(l.annotationId)===String(e.annotationId));if(!nt(c))continue;const u=await Qn(c.compositeMask);if(!(u!=null&&u.bounds)||rs(c.samPoints)!==r||u.canvasWidth!==t.canvasWidth||u.canvasHeight!==t.canvasHeight||u.bounds.x!==t.bounds.x||u.bounds.y!==t.bounds.y||u.bounds.width!==t.bounds.width||u.bounds.height!==t.bounds.height)break;if(!ss(u))return u}return null}async function fi(e,t=new Map,o=[]){var i;const r=e.find(c=>c.task===Es);if(!r||!Array.isArray(r.value))return[];const a=[];for(const c of r.value){if(!nt(c)||typeof c.annotationId!="string"&&typeof c.annotationId!="number")continue;const u=String(c.annotationId),l=await Qn(c.latestSamMask),p=await Qn(c.compositeMask),g=Ms(c.samPoints),x=Number(u)<-1,h=x?gi(c,((i=p??l)==null?void 0:i.bounds)??null):void 0;if(x&&!h)continue;const m=x?nt(c.userRect)&&[c.userRect.x,c.userRect.y,c.userRect.width,c.userRect.height].every(it)?h:void 0:t.get(u),y=os(l,m),f=await pi(c,p,o)??os(p,m),b=f??y,v=[];y&&v.push({type:"sam",modelId:typeof c.samModelId=="string"&&c.samModelId?c.samModelId:"sam2",...y}),f?v.push({type:"modifier_brush",mode:"restored",...f}):y&&y!==l&&v.push({type:"modifier_brush",mode:"restored",...y}),!(v.length===0&&g.length===0&&!x)&&a.push({annotationId:u,entries:v,maskUrl:b!=null&&b.bounds?rt(b.imageData):null,samPoints:g,status:hi(c.status),toolIndex:it(c.toolIndex)?c.toolIndex:void 0,userRect:h})}return a}function wn(e,t,o,r){const a=o/2,i=r/2;return{x:e-a,y:t-i,width:o,height:r}}function as(e,t){return{x:e+32+-5,y:t+32+-5}}function mi(e,t,o){return Promise.resolve().then(()=>{var a;const r=(a=xn(o).payload.data)==null?void 0:a.id;if(r==null)throw new Error("Token has no user ID");return aa(e,t,String(r),o,yn)}).catch(r=>(console.warn("Could not check for previous work",r),null))}async function yi(e,t){if(t.length===0)return!0;try{const o=new Map(K.getState().annotations.flatMap(u=>u.toolType==="rectangle"?[[String(u.markId),wn(u.x_center,u.y_center,u.width,u.height)]]:[])),r=await fi(t[0].annotations??[],o,t.slice(1).map(u=>u.annotations??[]));if(L.getState().subjectId!==e)return!1;const{restoreRect:a,markWorkSubmitted:i}=L.getState(),c=[];for(const u of r){const l=Number(u.annotationId)<-1;!l&&u.annotationId!=="-1"&&!o.has(u.annotationId)||(a(u),!l&&u.annotationId!=="-1"&&c.push(u.annotationId))}return c.length>0&&K.getState().markBoxesSubmitted(c),i(),!0}catch(o){return console.warn("Could not restore previous work",o),!1}}const is=w.div`
  display: inline-flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,xi=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
  flex-wrap: wrap;
`,Ue=w.button`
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
`;const kn=w.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.6);
`,vn=w.div`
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
`,$n=w.div`
  display: flex;
  justify-content: flex-end;
  gap: ${n.spacing.sm};
`;function bi(e){return new Promise((t,o)=>{const r=new FileReader;r.onload=()=>{typeof r.result=="string"?t(r.result):o(new Error("Failed to encode Caesar mask image"))},r.onerror=()=>o(r.error??new Error("Failed to read Caesar mask image")),r.readAsDataURL(e)})}async function wi(e){if(e.length===0)return[];const t=new Worker(new URL("/test/assets/caesarMask.worker-CIjqmtMu.js",import.meta.url),{type:"module"});try{const o=await new Promise((r,a)=>{t.onmessage=({data:i})=>{if("error"in i){a(new Error(i.error));return}r(i.results)},t.onerror=i=>a(new Error(i.message||"Caesar mask worker failed")),t.postMessage({marks:e})});return await Promise.all(o.map(async({pixels:r,pixelWidth:a,pixelHeight:i,bounds:c,canvasWidth:u,canvasHeight:l,png:p})=>({snapshot:{imageData:new ImageData(r,a,i),bounds:c,canvasWidth:u,canvasHeight:l},maskUrl:await bi(p)})))}finally{t.terminate()}}function ki(e){const t=new Set,o=r=>{if(Array.isArray(r)){r.forEach(o);return}if(typeof r!="object"||r===null)return;const a=r,i=a.bbox_keys,c=a.bbox_num_masks;if(Array.isArray(i)&&Array.isArray(c)){i.forEach((u,l)=>{const p=Number(c[l]);typeof u=="string"&&u!=="-1"&&Number.isFinite(p)&&p>0&&t.add(u)});return}if("data"in a){o(a.data);return}for(const[u,l]of Object.entries(a)){const p=typeof l=="number"?l:Number(l);u!=="-1"&&Number.isFinite(p)&&p>0&&t.add(u)}};return e.forEach(r=>o(r.data)),[...t]}const vi={maxRetries:3,retryDelayMs:1e3};function $i(e){return e.reduce((t,o)=>((Array.isArray(o.data)?o.data:[o.data]).forEach(a=>{const i=a,c=typeof i=="object"&&i!==null&&"data"in i?i.data:i,u=typeof c=="object"&&c!==null?c:{},l=Array.isArray(u.bbox_keys)?u.bbox_keys:[],p=Array.isArray(u.bbox_num_masks)?u.bbox_num_masks:[];l.forEach((g,x)=>{if(typeof g!="string")return;const h=p[x],m=typeof h=="number"?h:Number(h);t[g]=Number.isFinite(m)?m:0})}),t),{})}function Si(e,t,o,r=vi){const a=d.useRef(e),i=d.useRef(o),c=L(p=>p.pushPerAnnotationMaskHistoryBatch);d.useEffect(()=>{a.current=e},[e]),d.useEffect(()=>{i.current=o},[o]);const u=d.useCallback(async(p,g,x)=>{const h=[],m=p.flatMap(y=>(Array.isArray(y.data)?y.data:[y.data]).flatMap(f=>(Array.isArray(f==null?void 0:f.data)?f.data??[]:[]).map(v=>{var B,G;const I=v.taskIndex??0,S=v.toolIndex??0;if(S<1)return{toolType:"hidden"};const _=(g==null?void 0:g.tasks)&&Object.keys(g.tasks).length>0?{...Hn.defaultToolSpec,...(G=(B=g.tasks[`T${I}`])==null?void 0:B.tools)==null?void 0:G[S]}:Hn.defaultToolSpec,M=v.markId?String(v.markId):crypto.randomUUID(),U=v.x_center,O=v.y_center,R=v.mask_width,C=v.mask_height,E=typeof U=="number"&&typeof O=="number"&&typeof R=="number"&&typeof C=="number",H=v.mask??"";return H.length?h.push({annotationId:M,toolIndex:S,mark:v}):j.panoptes(`[Caesar] No mask supplied for annotation ${M}`),(_==null?void 0:_.type)==="rectangle"&&E?{toolType:"rectangle",x_center:U,y_center:O,width:R,height:C,markId:M,toolIndex:S,previousAnnotationCount:x[M]??0,markColour:_.color,markLabel:_.label,mask:H}:{toolType:"custom",data:void 0}}).filter(v=>v.toolType!="hidden")));if(h.length>0){const $=(await wi(h.map(({mark:f})=>f))).map(({snapshot:f,maskUrl:b},v)=>({annotationId:h[v].annotationId,entry:{type:"sam",modelId:"sam2",...f},maskUrl:b,toolIndex:h[v].toolIndex}));c($)}return m},[c]);return d.useCallback(async p=>{if(!a.current||!i.current){const x="Cannot process Caesar reductions: missing caesarClient or accessToken";console.debug(x),K.getState().setError(x),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.");return}K.getState().setLoading(!0),K.getState().setWorkflowBoxTypes([]),K.getState().setPreviouslyInspectedBoxIds([]),K.getState().setGuidanceError(null);const g=async(x=0)=>{var h,m;try{j.panoptes(`[Caesar] Fetching volunteer bounding box annotation reductions for subject ${p} (attempt ${x+1}/${r.maxRetries})`);let y=[],$=[];try{y=await qo(a.current,On.bboxCounts,p,t,{throwOnError:!0});const M=i.current;if(!M)throw new Error("Cannot identify the volunteer without an access token");const U=((h=xn(M).payload.data)==null?void 0:h.id)??((m=et.getState().user)==null?void 0:m.id);if(U==null)throw new Error("Cannot identify the volunteer");$=await Za(a.current,String(U),t,On.userBboxes,{throwOnError:!0})}catch(M){console.error("Could not load data for guided box selection:",M),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself.")}j.panoptes("[Caesar] Raw user bounding box reductions:",JSON.stringify($,null,2)),j.panoptes("[Caesar] User bounding box reductions:",$);const f=ki($);K.getState().setPreviouslyInspectedBoxIds(f);const b=$i(y);j.panoptes("[Caesar] Raw bbox count reductions:",JSON.stringify(y,null,2)),j.panoptes("[Caesar] Volunteer bounding box counts:",b),j.panoptes(`[Caesar] Fetching ML reductions/predictions for subject ${p} (attempt ${x+1}/${r.maxRetries})`);const v=await qo(a.current,On.machineLearnt,p,t,{throwOnError:!0}),I=await sa(t,i.current,Hn.staging),S=Object.values((I==null?void 0:I.tasks)??{}).flatMap(M=>(M.tools??[]).flatMap((U,O)=>O>=1&&U.type==="rectangle"&&typeof U.color=="string"?[{label:U.label||"Workflow box",color:U.color}]:[]));K.getState().setWorkflowBoxTypes(S);const A=Object.values((I==null?void 0:I.tasks)??{}).map(M=>{var U;return(U=M.tools)==null?void 0:U[2]}).find(M=>(M==null?void 0:M.type)==="rectangle"&&typeof M.color=="string");K.getState().setGoodBoxColor(A==null?void 0:A.color);const _=await u(v,I,b);K.getState().setAnnotations(_),K.getState().setLoading(!1),j.panoptes(`[Caesar] Successfully fetched ${_.length} annotations for subject ${p}`)}catch(y){if(x<r.maxRetries-1){const $=r.retryDelayMs*Math.pow(2,x);return j.app(`[Caesar] Fetch failed (attempt ${x+1}), retrying in ${$}ms...`,y),await new Promise(f=>setTimeout(f,$)),g(x+1)}else{const $=`Caesar annotation fetch failed after ${r.maxRetries} attempts`;j.app(`[Caesar] ${$}:`,y),K.getState().setError($),K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),K.getState().setLoading(!1)}}};return g()},[t,u,r])}async function ji(e,t=3e4){if(e instanceof File)return new Promise((o,r)=>{const a=new FileReader,i=setTimeout(()=>{a.abort(),r(new Error(`File reading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o(a.result)},a.onerror=()=>{var c;clearTimeout(i),r(new Error(`Failed to read file: ${((c=a.error)==null?void 0:c.message)??"unknown error"}`))},a.readAsDataURL(e)});try{const o=new AbortController,r=setTimeout(()=>o.abort(),t),a=await fetch(e,{signal:o.signal});if(clearTimeout(r),!a.ok)throw new Error(`Failed to fetch image from URL: HTTP ${a.status}`);const i=await a.blob();return URL.createObjectURL(i)}catch(o){throw o instanceof Error?o.name==="AbortError"?new Error(`Image fetch timeout after ${t}ms`):o:new Error(`Failed to load image from URL: ${String(o)}`)}}async function Ci(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image normalization timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i);try{const c=document.createElement("canvas");c.width=a.naturalWidth,c.height=a.naturalHeight;const u=c.getContext("2d");if(!u)throw new Error("Could not get canvas context for image normalization");u.drawImage(a,0,0),o(c.toDataURL("image/png"))}catch(c){r(c instanceof Error?c:new Error(String(c)))}},a.onerror=()=>{clearTimeout(i),r(new Error("Failed to load image for normalization"))},a.src=e})}function Ii(e,t=1e4){return new Promise((o,r)=>{const a=new Image,i=setTimeout(()=>{r(new Error(`Image dimension loading timeout after ${t}ms`))},t);a.onload=()=>{clearTimeout(i),o({width:a.naturalWidth,height:a.naturalHeight})},a.onerror=()=>{clearTimeout(i),r(new Error(`Failed to load image from URL: ${e}`))},a.src=e})}function Ai(e,t,o){const[r,a]=d.useState(0),[i,c]=d.useState(!1),u=d.useRef(!1),l=L(b=>b.setSubject),p=L(b=>b.reset),g=d.useRef(null),x=d.useRef(null),h=d.useRef(0),m=d.useRef(!1),y=d.useRef(t);d.useEffect(()=>{y.current=t},[t]);const $=d.useCallback(async b=>{var v;try{const I=await ji(b.locations[0]["image/png"]),S=await Ci(I),A=await Ii(S);l(b.id,S,A),await((v=y.current)==null?void 0:v.call(y,b.id))}catch(I){j.app("Failed to load and process subject:",I)}},[l]),f=d.useCallback(async b=>{if(!e||u.current)return;const v=b==null?void 0:b.trim();u.current=!0,c(!0),o==null||o(!0);try{if(p(),v)try{const M=await oa(v,e,ln.staging);if(!M){j.app(`Subject ${v} was not found`);return}await $(M);return}catch(M){j.app(`Failed to fetch subject ${v}:`,M);return}if(!m.current)try{const M=await na(at,e,ln.staging);x.current=M,h.current=0,m.current=!0}catch(M){j.app("Failed to fetch all workflow subjects, falling back to queue:",M)}const I=x.current;if(I&&I.length>0){const M=I[h.current%I.length];h.current=(h.current+1)%I.length,a(I.length-1),await $(M);return}if(!g.current||g.current.length===0)try{g.current=await ta(at,e,ln)}catch(M){j.app("Failed to fetch queued subjects:",M);return}const S=g.current;if(!S||S.length===0){j.app("No subjects available in queue");return}const[A,..._]=S;g.current=_,a(_.length),await $(A)}finally{u.current=!1,c(!1),o==null||o(!1)}},[e,o,$,p]);return{queueSize:r,isLoading:i,loadNextSubject:f}}function Ei({onLoadingChange:e,drafts:t}){const{token:o}=Ut(),[r,a]=d.useState(null),i=d.useRef(null),c=o==null?void 0:o.access_token,u=Va(c),l=Si(u,at,c),p=async y=>{const{setRestoringWork:$}=L.getState();$(!0);try{const f=c?mi(y,at,c):Promise.resolve([]);await l(y);const b=await f,v=b!==null&&await yi(y,b);!v&&L.getState().subjectId===y&&K.getState().setGuidanceError("Guided selection is unavailable. You can still select boxes yourself."),await t.restore(y,b??[],v)}finally{L.getState().subjectId===y&&$(!1)}},{loadNextSubject:g,isLoading:x}=Ai(c,p,e);d.useEffect(()=>{!t.settings||i.current===t.settings.scope||(i.current=t.settings.scope,t.settings.enabled&&t.settings.lastSubjectId&&!L.getState().subjectId&&g(t.settings.lastSubjectId))},[t.settings,g]);const h=async y=>{var $;if(($=t.settings)!=null&&$.enabled){try{await t.flush()}catch{return}await g(y);return}L.getState().hasUnsubmittedWork()?a({subjectId:y}):g(y)},m=()=>{const y=r==null?void 0:r.subjectId;a(null),g(y)};return{authenticated:!!c,isLoading:x,canLoad:!!c&&!x&&!!(t.settings||t.error),requestLoad:h,pendingLoad:r,confirmDiscard:m,cancelDiscard:()=>a(null)}}function Rs({loader:e}){return s.jsxs(Ue,{onClick:()=>void e.requestLoad(),disabled:!e.canLoad,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("rect",{x:"2",y:"4",width:"14",height:"16",rx:"2"}),s.jsx("circle",{cx:"7",cy:"8",r:"1"}),s.jsx("path",{d:"m3 17 4-4 3 3 2-2 4 4M17 12h5m-3-3 3 3-3 3"})]}),s.jsx("span",{children:e.isLoading?"Loading...":"Load next image"})]})}function Mi({loader:e}){const[t,o]=d.useState(""),r=!1;return e.authenticated?s.jsxs(is,{children:[s.jsxs(xi,{children:[s.jsx(Rs,{loader:e}),r,r]}),e.pendingLoad&&s.jsx(kn,{children:s.jsxs(vn,{role:"alertdialog","aria-modal":"true","aria-label":"Unsubmitted work",children:[s.jsx("span",{children:"⚠️ You have work on this image that hasn't been submitted. Changes since the last saved draft or submission will be discarded. Submit your classification first if you want to keep them."}),s.jsxs($n,{children:[s.jsx(Ue,{type:"button",autoFocus:!0,onClick:e.cancelDiscard,children:"Stay on this image"}),s.jsx(Ue,{type:"button",onClick:e.confirmDiscard,children:"Discard & continue"})]})]})})]}):s.jsx(is,{})}const eo="https://www.astronaimee.com/Artifact-InSPECtor-CFE/";function cs(){return s.jsxs(Ma,{href:eo,target:"_blank",rel:"noopener noreferrer",children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M12 6c-2-2-5-2.5-9-1.5v13c4-1 7-.5 9 1.5m0-13c2-2 5-2.5 9-1.5v13c-4-1-7-.5-9 1.5M12 6v13"}),s.jsx("path",{d:"M6 8h3m-3 3h3m6-3h3m-3 3h3"})]}),s.jsx("span",{children:"Tutorial"})]})}const Ri=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${n.spacing.xs};
  max-width: 16rem;
`,_i=w(yt)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${n.spacing.sm};
  width: auto;
  text-align: center;

  svg {
    transform: scale(1.5);
  }
`,Ti=w.span`
  font-size: ${n.typography.size.sm};
  text-align: right;
`,Di=w(vn)`
  background: ${n.colors.error};
  border-color: ${n.colors.error};
`,Pi=w(Ue)`
  background: transparent;
  border-color: ${n.colors.text.inverse};

  &:hover {
    background: ${n.colors.text.inverse};
    color: ${n.colors.error};
  }
`;function Li({message:e,onDismiss:t}){const o=d.useRef(null),r=d.useId(),a=d.useId();return d.useEffect(()=>{var c;const i=document.activeElement;return(c=o.current)==null||c.focus(),()=>{i instanceof HTMLElement&&i.isConnected&&i.focus()}},[]),Wr.createPortal(s.jsx(kn,{children:s.jsxs(Di,{role:"alertdialog","aria-modal":"true","aria-labelledby":r,"aria-describedby":a,onKeyDown:i=>{var c;i.key==="Escape"&&t(),i.key==="Tab"&&(i.preventDefault(),(c=o.current)==null||c.focus())},children:[s.jsx("strong",{id:r,children:"Auto-save warning"}),s.jsx("span",{id:a,children:e}),s.jsx($n,{children:s.jsx(Pi,{ref:o,type:"button",onClick:t,children:"Dismiss"})})]})}),document.body)}function Ui({drafts:e,disabled:t}){var x;const[o,r]=d.useState(!1),[a,i]=d.useState(!1),c=d.useRef(null),u=d.useRef(!1),l=((x=e.settings)==null?void 0:x.enabled)??!1,p=l?"Stop saving new drafts. Choose to keep or delete saved drafts.":"Save edits in this browser after a short pause. This does not submit your work.";d.useEffect(()=>{var h;u.current&&!o&&!a&&((h=c.current)==null||h.focus()),u.current=o},[o,a]);const g=async(h=!1)=>{i(!0);try{await e.changeEnabled(!l,h),r(!1)}finally{i(!1)}};return s.jsxs(Ri,{children:[s.jsxs(_i,{ref:c,type:"button",$active:l,"aria-pressed":l,title:p,disabled:!e.settings||t||a,onClick:()=>r(!0),children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M12 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l4 4v4"}),s.jsx("path",{d:"M7 3v5h8V3M7 20v-7h5"}),s.jsx("circle",{cx:"17",cy:"17",r:"4"}),s.jsx("path",{d:"M17 15v2.5l1.5 1"})]}),s.jsxs("span",{children:["Auto-save: ",l?"On":"Off"]})]}),e.saving&&s.jsx(Ti,{role:"status",children:"Saving draft..."}),e.warning&&s.jsx(Li,{message:e.warning,onDismiss:e.dismissWarning}),o&&s.jsx(kn,{children:s.jsxs(vn,{role:"dialog","aria-modal":"true","aria-label":l?"Turn off auto-save":"Turn on auto-save",onKeyDown:h=>{if(h.key==="Escape"&&!a&&r(!1),h.key==="Tab"){const m=h.currentTarget.querySelectorAll("button:not(:disabled)"),y=m[0],$=m[m.length-1];h.shiftKey&&document.activeElement===y?(h.preventDefault(),$==null||$.focus()):!h.shiftKey&&document.activeElement===$&&(h.preventDefault(),y==null||y.focus())}},children:[l?s.jsx("span",{children:"Turning off auto-save stops saving new changes on this browser. You can keep existing drafts for recovery or permanently delete them for this workflow. Neither choice submits your work."}):s.jsx("span",{children:"Auto-save stores completed strokes and other edits in this browser after a short pause. You do not need to click Ready to submit for auto-save. Ready to submit marks a box for submission. Browser storage can be cleared or fill up. Changes since the last save may be lost. Auto-save does not submit your work."}),s.jsxs($n,{children:[s.jsx(Ue,{type:"button",autoFocus:!0,disabled:a,onClick:()=>r(!1),children:"Cancel"}),l?s.jsxs(s.Fragment,{children:[s.jsx(Ue,{type:"button",disabled:a,onClick:()=>void g(),children:"Keep drafts"}),s.jsx(Ue,{type:"button",disabled:a,onClick:()=>void g(!0),children:"Delete drafts"})]}):s.jsx(Ue,{type:"button",disabled:a,onClick:()=>void g(),children:"Turn on auto-save"})]})]})})]})}const zi=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;function Bi({drafts:e,disabled:t}){var h;const[o,r]=d.useState(!1),[a,i]=d.useState(null),[c,u]=d.useState(!1),l=d.useRef(null),p=d.useRef(null),g=d.useRef(!1);d.useEffect(()=>{var m,y;g.current&&!o&&(c?(m=p.current)==null||m.focus():(y=l.current)==null||y.focus()),g.current=o},[o,c]);const x=async()=>{i(null);try{await e.clearSavedDrafts(),u(!0),r(!1)}catch(m){console.error("Could not clear local drafts:",m),i("Could not clear saved drafts. Please try again.")}};return s.jsxs(s.Fragment,{children:[e.hasSavedDrafts&&s.jsx(Ue,{ref:l,type:"button",title:"Permanently delete your saved drafts for this workflow from this browser.",disabled:t||e.clearing,onClick:()=>{u(!1),i(null),r(!0)},children:"Clear saved drafts"}),c&&s.jsx(zi,{ref:p,role:"status",tabIndex:-1,children:"Saved drafts cleared."}),o&&s.jsx(kn,{children:s.jsxs(vn,{role:"alertdialog","aria-modal":"true","aria-label":"Clear saved drafts",onKeyDown:m=>{if(m.key==="Escape"&&!e.clearing&&r(!1),m.key==="Tab"){const y=m.currentTarget.querySelectorAll("button:not(:disabled)"),$=y[0],f=y[y.length-1];m.shiftKey&&document.activeElement===$?(m.preventDefault(),f==null||f.focus()):!m.shiftKey&&document.activeElement===f&&(m.preventDefault(),$==null||$.focus())}},children:[s.jsx("strong",{children:"Clear saved drafts?"}),s.jsx("span",{children:"This permanently deletes your saved drafts for this workflow from this browser. This cannot be undone. Submit any work you want to keep first. Other accounts and workflows are not affected."}),s.jsx("span",{children:(h=e.settings)!=null&&h.enabled?"Auto-save stays on. Future edits may be saved again.":"Auto-save stays off."}),a&&s.jsx("span",{role:"alert",children:a}),s.jsxs($n,{children:[s.jsx(Ue,{type:"button",autoFocus:!0,disabled:e.clearing,onClick:()=>r(!1),children:"Cancel"}),s.jsx(Ue,{type:"button",disabled:e.clearing,onClick:()=>void x(),children:e.clearing?"Clearing...":"Clear drafts"})]})]})})]})}const Oi="zooife-classification-drafts",Hi=1;function Fi(e,t,o){return JSON.stringify([o,t,e])}function Et(e){return{startedAt:e.startedAt,finishedAt:e.finishedAt,annotations:e.annotations,taskAnswers:e.taskAnswers,perAnnotationMasks:e.perAnnotationMasks,userRects:e.userRects,nextUserRectId:e.nextUserRectId,submittedWorkSignature:e.submittedWorkSignature}}function Wi(e,t){const o=t?Date.parse(t):NaN;return!Number.isFinite(o)||e.updatedAt>=o}function Ni(){return new Promise((e,t)=>{const o=indexedDB.open(Oi,Hi);o.onupgradeneeded=()=>{o.result.createObjectStore("drafts",{keyPath:["scope","subjectId"]}),o.result.createObjectStore("settings",{keyPath:"scope"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error??new Error("Unable to open draft storage")),o.onblocked=()=>t(new Error("Draft storage upgrade is blocked by another tab"))})}function co(e){return IDBKeyRange.bound([e,""],[e,"￿"])}async function ct(e,t,o){const r=await Ni();return new Promise((a,i)=>{let c;const u=r.transaction(e,t);u.oncomplete=()=>{r.close(),a(c)},u.onabort=()=>{r.close(),i(u.error??new Error("Draft storage transaction failed"))},u.onerror=()=>{};try{o(u,l=>{c=l})}catch(l){u.abort(),r.close(),i(l)}})}async function Yi(e){return ct(["settings"],"readonly",(t,o)=>{const r=t.objectStore("settings").get(e);r.onsuccess=()=>o(r.result??{scope:e,enabled:!1})})}async function Gi(e,t,o=!1){return ct(o?["settings","drafts"]:["settings"],"readwrite",(r,a)=>{const i=r.objectStore("settings"),c=i.get(e);c.onsuccess=()=>{const l={...c.result??{scope:e,enabled:!1},enabled:t,...o?{lastSubjectId:void 0}:{}};i.put(l),a(l)},o&&r.objectStore("drafts").delete(co(e))})}async function Ki(e){return ct(["drafts"],"readonly",(t,o)=>{const r=t.objectStore("drafts").count(co(e));r.onsuccess=()=>o(r.result>0)})}async function qi(e){return ct(["drafts","settings"],"readwrite",t=>{t.objectStore("drafts").delete(co(e));const o=t.objectStore("settings"),r=o.get(e);r.onsuccess=()=>{const a=r.result;a&&o.put({...a,lastSubjectId:void 0})}})}async function Zi(e,t){return ct(["settings"],"readwrite",o=>{const r=o.objectStore("settings"),a=r.get(e);a.onsuccess=()=>{const i=a.result;i!=null&&i.enabled&&r.put({...i,lastSubjectId:t})}})}async function Vi(e,t){return ct(["drafts"],"readonly",(o,r)=>{const a=o.objectStore("drafts").get([e,t]);a.onsuccess=()=>r(a.result)})}async function ls(e){return ct(["drafts","settings"],"readwrite",t=>{const o=t.objectStore("settings"),r=o.get(e.scope);r.onsuccess=()=>{const a=r.result;if(!(a!=null&&a.enabled)){t.abort();return}const i=t.objectStore("drafts"),c=i.get([e.scope,e.subjectId]);c.onsuccess=()=>{if(c.result&&c.result.updatedAt>e.updatedAt){t.abort();return}i.put(e),o.put({...a,lastSubjectId:e.subjectId})}}})}const ds=1e3;function Xi(e){const[t,o]=d.useState(null),[r,a]=d.useState(null),[i,c]=d.useState(null),[u,l]=d.useState(!1),[p,g]=d.useState(!1),[x,h]=d.useState(!1),m=d.useRef(null),y=d.useRef(null),$=d.useRef(null),f=d.useRef(null),b=d.useRef(null),v=d.useRef(null),I=d.useRef(!1),S=d.useRef(null),A=d.useRef(0),_=d.useRef(null),M=d.useMemo(()=>{var D;if(!e)return null;try{const T=(D=xn(e).payload.data)==null?void 0:D.id;return T==null?null:Fi(String(T),at,yn?Ye:Ne)}catch{return null}},[e]),U=d.useCallback(D=>{console.error("Classification draft storage error:",D);const T="Auto-save failed. Your work may not be recoverable. Submit it before leaving.";a(T),c(T)},[]),O=d.useCallback((D,T)=>{var P,W;((P=f.current)==null?void 0:P.scope)===D&&(A.current+=1,g(T));try{(W=_.current)==null||W.postMessage("drafts-changed")}catch(F){console.warn("Could not notify other tabs about draft storage:",F)}},[]),R=d.useCallback(async D=>{var P,W;const T=++A.current;try{const F=await Ki(D);T===A.current&&((P=f.current)==null?void 0:P.scope)===D&&g(F)}catch(F){T===A.current&&((W=f.current)==null?void 0:W.scope)===D&&U(F)}},[U]);d.useEffect(()=>{if(typeof BroadcastChannel>"u")return;let D;try{D=new BroadcastChannel("zooife-classification-drafts")}catch(T){console.warn("Cross-tab draft storage notifications are unavailable:",T);return}return _.current=D,D.onmessage=T=>{T.data==="drafts-changed"&&f.current&&R(f.current.scope)},()=>{_.current=null,D.close()}},[R]);const C=d.useCallback(async()=>{if(I.current)throw new Error("Cannot save drafts while local drafts are being cleared");if(b.current&&b.current===L.getState().subjectId)throw new Error("Cannot save a subject whose draft could not be read");if(y.current&&clearTimeout(y.current),y.current=null,$.current)return $.current;const T=(async()=>{for(;m.current&&!I.current;){const P=m.current;m.current=null,l(!0);try{await ls(P),O(P.scope,!0),a(null)}catch(W){throw I.current?S.current=P:m.current||(m.current=P),U(W),W}finally{l(!1)}}})();$.current=T;try{await T}finally{$.current===T&&($.current=null)}},[U,O]);d.useEffect(()=>{let D=!1;if(v.current&&v.current!==M&&(L.getState().reset(),K.getState().clearAnnotations(),b.current=null),v.current=M,f.current=null,o(null),A.current+=1,g(!1),!M){e&&U(new Error("Cannot identify the user for draft storage"));return}return Yi(M).then(T=>{D||(f.current=T,o(T),R(T.scope))}).catch(T=>{D||U(T)}),()=>{var T;D=!0,((T=m.current)==null?void 0:T.scope)===M&&C().catch(()=>{})}},[M,U,C,R]),d.useEffect(()=>{if(!t)return;const D=()=>{R(t.scope)};return window.addEventListener("focus",D),()=>window.removeEventListener("focus",D)},[t==null?void 0:t.scope,R]),d.useEffect(()=>{if(!(t!=null&&t.enabled))return;const D=L.subscribe((T,P)=>{var F,ce;if(!((F=f.current)!=null&&F.enabled)||!T.subjectId||T.subjectId!==P.subjectId||T.isRestoringWork||P.isRestoringWork||b.current===T.subjectId)return;const W=Object.keys(T.perAnnotationMasks).length!==Object.keys(P.perAnnotationMasks).length||Object.entries(T.perAnnotationMasks).some(([$e,X])=>{const Y=P.perAnnotationMasks[$e];return!Y||X.history!==Y.history||X.historyIndex!==Y.historyIndex||X.lastSavedHistoryIndex!==Y.lastSavedHistoryIndex||X.savedEmptyHistory!==Y.savedEmptyHistory||X.status!==Y.status||X.samPointHistory!==Y.samPointHistory});if(T.annotations===P.annotations&&T.taskAnswers===P.taskAnswers&&!W&&T.userRects===P.userRects&&T.submittedWorkSignature===P.submittedWorkSignature){((ce=m.current)==null?void 0:ce.subjectId)===T.subjectId&&(m.current.state=Et(T));return}m.current={scope:t.scope,subjectId:T.subjectId,updatedAt:Date.now(),state:Et(T)},y.current&&clearTimeout(y.current),y.current=I.current?null:setTimeout(()=>{C().catch(()=>{})},ds)});return()=>{D(),y.current&&clearTimeout(y.current),y.current=null}},[t==null?void 0:t.scope,t==null?void 0:t.enabled,C]),d.useEffect(()=>{if(!(t!=null&&t.enabled))return;const D=()=>{document.visibilityState==="hidden"&&m.current&&C().catch(()=>{})},T=P=>{(m.current||$.current)&&(P.preventDefault(),P.returnValue="")};return document.addEventListener("visibilitychange",D),window.addEventListener("beforeunload",T),()=>{document.removeEventListener("visibilitychange",D),window.removeEventListener("beforeunload",T)}},[t==null?void 0:t.enabled,C]);const E=d.useCallback(async(D,T,P=!0)=>{var F;const W=f.current;if(W)try{const ce=await Vi(W.scope,D);b.current=null;const $e=(F=T[0])==null?void 0:F.created_at;ce&&L.getState().subjectId===D&&(Wi(ce,$e)||!P?L.setState(ce.state):W.enabled&&$e&&(await ls({scope:W.scope,subjectId:D,updatedAt:Date.parse($e),state:Et(L.getState())}),O(W.scope,!0))),W.enabled&&L.getState().subjectId===D&&await Zi(W.scope,D)}catch(ce){b.current=D,U(ce)}},[U,O]),H=d.useCallback(async(D,T=!1)=>{const P=f.current;if(P)try{if(D&&b.current&&b.current===L.getState().subjectId){const F="Could not read the saved draft. Reload this image before enabling auto-save.";a(F),c(F);return}if(!D&&T){f.current={...P,enabled:!1},y.current&&clearTimeout(y.current),y.current=null,m.current=null;try{await $.current}catch(F){U(F)}m.current=null}else!D&&!b.current&&await C();D||(f.current={...P,enabled:!1});let W;try{W=await Gi(P.scope,D,T)}catch(F){f.current=P;const ce=L.getState();throw T&&P.enabled&&ce.subjectId&&!ce.isRestoringWork&&(m.current={scope:P.scope,subjectId:ce.subjectId,updatedAt:Date.now(),state:Et(ce)}),F}if(f.current=W,o(W),!D&&T&&O(P.scope,!1),D){const F=L.getState();F.subjectId&&!F.isRestoringWork&&b.current!==F.subjectId&&(m.current={scope:P.scope,subjectId:F.subjectId,updatedAt:Date.now(),state:Et(F)},await C())}a(null)}catch(W){U(W)}},[C,U,O]),B=d.useCallback(async()=>{var P,W;const D=f.current;if(!D)throw new Error("Draft settings are not available");if(I.current)throw new Error("Drafts are already being cleared");I.current=!0,h(!0),y.current&&clearTimeout(y.current),y.current=null;const T=m.current;m.current=null,S.current=null;try{if($.current)try{await $.current}catch(F){console.warn("A draft save failed before clearing local drafts:",F)}await qi(D.scope),((P=f.current)==null?void 0:P.scope)===D.scope&&(f.current={...f.current,lastSubjectId:void 0},o(F=>(F==null?void 0:F.scope)===D.scope?{...F,lastSubjectId:void 0}:F)),O(D.scope,!1)}catch(F){throw m.current||(m.current=S.current??T),F}finally{S.current=null,I.current=!1,h(!1);const F=((W=f.current)==null?void 0:W.scope)===D.scope?f.current.enabled:D.enabled;m.current&&F&&(y.current=setTimeout(()=>{C().catch(()=>{})},ds))}},[C,O]),G=d.useCallback(()=>c(null),[]);return{settings:t,error:r,warning:i,dismissWarning:G,saving:u,hasSavedDrafts:p,clearing:x,clearSavedDrafts:B,restore:E,flush:C,changeEnabled:H}}function Ji(){const{activeAnnotationId:e,perAnnotationMasks:t,pushPerAnnotationMaskHistory:o,setPerAnnotationMask:r,undoPerAnnotationMask:a,redoPerAnnotationMask:i}=L(h=>({activeAnnotationId:h.activeAnnotationId,perAnnotationMasks:h.perAnnotationMasks,pushPerAnnotationMaskHistory:h.pushPerAnnotationMaskHistory,setPerAnnotationMask:h.setPerAnnotationMask,undoPerAnnotationMask:h.undoPerAnnotationMask,redoPerAnnotationMask:h.redoPerAnnotationMask})),c=()=>e||"-1";return{handlePushMaskHistory:(h,m)=>{const y=c(),$={type:"modifier_brush",mode:m,...h};o(y,$)},handleUndoMask:()=>{const h=c(),m=a(h);return m?{imageData:pn(m),bounds:m.bounds}:null},handleRedoMask:()=>{const h=c(),m=i(h);return m?{imageData:pn(m),bounds:m.bounds}:null},handleUpdateMaskDisplay:(h,m=null)=>{const y=c();r(y,h,m)},getActiveMaskState:()=>{const h=c();return t[h]||{maskUrl:null,history:[],historyIndex:0}},activeAnnotationId:e,perAnnotationMasks:t}}const Qi=d.forwardRef(({enableBrush:e=Qt.ENABLE_BRUSH,brushRadius:t=Qt.BRUSH_RADIUS,brushMode:o=Qt.BRUSH_MODE,addColor:r=Qt.ADD_COLOR,image:a,externalMask:i,externalMaskBounds:c,contentScale:u,...l},p)=>{const g=d.useRef(null),x=d.useRef(!1),h=d.useRef(null),m=d.useRef(e);m.current=e;const y=d.useRef(null),$=d.useRef(null),f=d.useRef(null),[b]=d.useState(()=>document.createElement("canvas")),[v]=d.useState(()=>document.createElement("canvas")),[I]=d.useState(()=>document.createElement("canvas")),S=C=>{var H,B;(v.width!==b.width||v.height!==b.height)&&(v.width=b.width,v.height=b.height);const E=v.getContext("2d");if(E.imageSmoothingEnabled=!1,C&&C.width>0&&C.height>0)E.clearRect(C.x,C.y,C.width,C.height),E.drawImage(b,C.x,C.y,C.width,C.height,C.x,C.y,C.width,C.height);else if(!C)E.clearRect(0,0,v.width,v.height),E.drawImage(b,0,0);else return;(B=(H=g.current)==null?void 0:H.getLayer())==null||B.batchDraw()},{handlePushMaskHistory:A,handleUndoMask:_,handleRedoMask:M,handleUpdateMaskDisplay:U}=Ji(),O=()=>{if(o!=="add")return;const C=L.getState(),E=C.activeAnnotationId||"-1",H=C.perAnnotationMasks[E];if(H&&H.history.length>0)return;b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,b.width,b.height),f.current=null};d.useEffect(()=>{if(!i){const W=b.getContext("2d",{willReadFrequently:!0});W.imageSmoothingEnabled=!1,W.clearRect(0,0,b.width,b.height),f.current=null,S();return}const C=b.getContext("2d",{willReadFrequently:!0});C.imageSmoothingEnabled=!1;const{data:E,width:H,height:B}=oi(i),G=(a==null?void 0:a.naturalWidth)||l.width||b.width,D=(a==null?void 0:a.naturalHeight)||l.height||b.height;b.width!==G&&(b.width=G),b.height!==D&&(b.height=D),C.clearRect(0,0,G,D);const T=Qo(r),P=new ImageData(H,B);si(P,E,T),ai(P,tt.SELECTED_ALPHA),C.putImageData(P,(c==null?void 0:c.x)??0,(c==null?void 0:c.y)??0),f.current=c??ro(E),S()},[i,c,a]),d.useEffect(()=>{if(!a)return;const C=a.width||a.naturalWidth,E=a.height||a.naturalHeight;if(!C||!E)return;b.width=C,b.height=E,b.getContext("2d",{willReadFrequently:!0}).clearRect(0,0,C,E),f.current=null,S()},[a]);const R=C=>{const E=b.getContext("2d",{willReadFrequently:!0}),H=g.current;if(!H)return;const B=H.getRelativePointerPosition();if(!B)return;const G=u??1,D=tt.LINE_WIDTH_MULTIPLIER*t/G,T=y.current??B,P=D/2+1,W=Math.floor(Math.min(T.x,B.x)-P),F=Math.floor(Math.min(T.y,B.y)-P),ce=Math.ceil(Math.max(T.x,B.x)+P),$e=Math.ceil(Math.max(T.y,B.y)+P),X=Is({x:W,y:F,width:ce-W,height:$e-F},b.width,b.height);if(y.current=B,x.current&&X.width>0&&X.height>0){$.current=Jn($.current,X);const Y=E.getImageData(X.x,X.y,X.width,X.height),J=ti(I,X,T,B,D);ni(Y,J,o,Qo(r)),E.putImageData(Y,X.x,X.y)}S(X.width>0&&X.height>0?X:void 0)};return d.useImperativeHandle(p,()=>({pointerDown:C=>{m.current&&C.evt.isPrimary!==!1&&C.evt.button===0&&!x.current&&(O(),x.current=!0,h.current=C.evt.pointerId,$.current=null,R())},pointerMove:C=>{!m.current||!x.current||C.evt.pointerId!==h.current||R()},pointerUp:C=>{if(!(C!==void 0&&C!==h.current)){if(x.current){const E=b.getContext("2d",{willReadFrequently:!0}),H=Jn(f.current,$.current),B=ii(E,b.width,b.height,H);A(B,o),f.current=B.bounds;const G=rt(B.imageData);U(G,B.bounds)}x.current=!1,h.current=null,y.current=null,$.current=null}},undo:()=>{const C=b.getContext("2d",{willReadFrequently:!0}),E=_();E&&(C.putImageData(E.imageData,0,0),f.current=E.bounds,S())},redo:()=>{const C=b.getContext("2d",{willReadFrequently:!0}),E=M();E&&(C.putImageData(E.imageData,0,0),f.current=E.bounds,S())}})),s.jsx(cn,{ref:g,image:v,...l})}),ec=2,tc=5,nc=2,oc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='10' y1='6' x2='10' y2='14' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E",sc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpolygon points='0,0 7,2 2,7' fill='black'/%3E%3Ccircle cx='10' cy='10' r='8' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='16' y1='16' x2='24' y2='24' stroke='black' stroke-width='2'/%3E%3Cline x1='6' y1='10' x2='14' y2='10' stroke='black' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E";function to(e){return`url("${e?sc:oc}") 0 0, auto`}const _s="default",rc=1,Ts=5;function ac(e,t,o=!1,r,a=!1){if(o)return{color:ie.previouslyInspected,label:"Previously inspected box"};if(t)return{color:ie.saved,label:"Saved mask"};if(a)return{color:ie.previouslyInspected,label:"Seen box"};const i=e.previousAnnotationCount??0;return i>0?i>=Ts&&r?{color:r,label:"Retired box"}:i>=rc?{color:ie.repeatedlyAnnotated,label:"Previously annotated repeatedly"}:{color:ie.previouslyAnnotated,label:"Previously annotated once"}:{color:typeof e.markColour=="string"?e.markColour:ie.detected,label:typeof e.markLabel=="string"&&e.markLabel?e.markLabel:"Detected box"}}function Ds(e,t,o,r=!1){const a=d.useCallback(u=>{if(!o)return;const l=u.target.getStage(),p=l==null?void 0:l.container();if(l&&p){const g=l.getPointerPosition();if(g){const{x,y:h}=as(g.x,g.y);e({visible:!0,x,y:h,text:r?"Deselect this box":o})}p.style.cursor=to(r)}},[o,r,e]),i=d.useCallback(u=>{if(!o)return;const l=u.target.getStage(),p=l==null?void 0:l.container();if(l&&p){const g=l.getPointerPosition();if(g){const{x,y:h}=as(g.x,g.y),m=r?"Deselect this box":o;e(y=>({...y,x,y:h,text:m}))}p.style.cursor=to(r)}},[o,r,e]),c=d.useCallback(u=>{var p;e(g=>({...g,visible:!1}));const l=(p=u.target.getStage())==null?void 0:p.container();l&&(l.style.cursor=t??_s)},[t,e]);return{handleMouseEnter:a,handleMouseMove:i,handleMouseLeave:c}}const ic=d.memo(function({annotation:t,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:i,toolCursor:c,setToolTip:u,onMouseEnterRect:l,onMouseLeaveRect:p,isUserRectHovered:g}){const x=wn(t.x_center,t.y_center,t.width,t.height),h=L(E=>{var H;return((H=E.perAnnotationMasks[t.markId])==null?void 0:H.status)==="committed"}),m=L(E=>ao(E.perAnnotationMasks[t.markId])),y=K(E=>E.previouslyInspectedBoxIds.includes(t.markId)),$=K(E=>E.seenBoxIds.includes(t.markId)),f=K(E=>E.goodBoxColor),b=d.useRef(null),v=d.useRef(null),I=t.previousAnnotationCount,S=typeof I=="number"&&I>0,A=[...h&&!y?["Ready to submit"]:[],...y?["Already seen"]:[],...$&&!y&&!h?["Seen this visit"]:[],...S?[`${I} previous annotation${I===1?"":"s"}`]:[]],_=A.length>0?`${t.markLabel??"Box"} (${A.join(", ")})`:t.markLabel,M=a===t.markId,U=i===t.markId,O=ac(t,h,y,f,$);let R;g||a===void 0&&i!==void 0&&!U?R=.5:a===void 0||M||U?R=1:R=.5,d.useEffect(()=>{if(b.current){const E=v.current,H=b.current;if(E===null)H.opacity(R);else if(R!==E){const G=R>E?.2:.1;H.to({opacity:R,duration:G})}}v.current=R},[R,g]);const C=Ds(u,c,_,M);return s.jsx($s,{ref:b,x:x.x,y:x.y,width:x.width,height:x.height,stroke:O.color,strokeWidth:M?o*nc:o,strokeScaleEnabled:!1,dash:m?Re.inProgress:S?Re.previouslyAnnotated:void 0,dashEnabled:m||S,listening:!0,hitStrokeWidth:o*tc,fillEnabled:!1,onMouseEnter:E=>{C.handleMouseEnter(E),l==null||l(t.markId)},onMouseMove:C.handleMouseMove,onMouseLeave:E=>{C.handleMouseLeave(E),p==null||p()},onClick:E=>{E.cancelBubble=!0,r==null||r(x,t.markId)},onTap:E=>{E.cancelBubble=!0,r==null||r(x,t.markId)}},t.markId)}),cc=d.memo(function({annotations:t,strokeWidth:o=ec,onAnnotationClick:r,selectedId:a,showTool2Boxes:i=!1,toolCursor:c,setToolTip:u,onMouseEnterRect:l,onMouseLeaveRect:p,isUserRectHovered:g=!1}){const[x,h]=d.useState();return s.jsx(s.Fragment,{children:t.filter(m=>m.toolType==="rectangle"&&(i||m.toolIndex!==2)).map(m=>s.jsx(ic,{annotation:m,strokeWidth:o,onAnnotationClick:r,selectedId:a,hoveredRectId:x,toolCursor:c,setToolTip:u,isUserRectHovered:g,onMouseEnterRect:y=>{h(y),l==null||l()},onMouseLeaveRect:()=>{h(void 0),p==null||p()}},m.markId))})});function lc({rectId:e,rect:t,isSelected:o,opacity:r,baseStrokeWidth:a,onMouseEnter:i,onMouseLeave:c,onMouseMove:u,onClick:l,onTap:p,toolCursor:g,markLabel:x,hasUnsavedChanges:h,setToolTip:m}){const y=d.useRef(null),$=d.useRef(t),f=d.useRef(null),[b,v]=d.useState(t);d.useEffect(()=>{const A=$.current,_=t;A.x!==_.x||A.y!==_.y||A.width!==_.width||A.height!==_.height?(y.current&&y.current.to({x:_.x,y:_.y,width:_.width,height:_.height,duration:.2,onFinish:()=>{v(_)}}),$.current=_):v(_)},[t]),d.useEffect(()=>{if(y.current){const A=f.current,_=y.current;if(A===null)_.opacity(r);else if(r!==A){const U=r>A?.2:.1;_.to({opacity:r,duration:U})}}f.current=r},[r]);const I=o?a*2:a,S=Ds(m,g,x,o);return s.jsx($s,{ref:y,x:b.x,y:b.y,width:b.width,height:b.height,stroke:t.markColour,strokeWidth:I,strokeScaleEnabled:!1,dash:h?Re.inProgress:void 0,fillEnabled:!1,listening:!0,hitStrokeWidth:a*4,onMouseEnter:A=>{i(),S.handleMouseEnter(A)},onMouseLeave:A=>{c(),S.handleMouseLeave(A)},onMouseMove:A=>{u(A),S.handleMouseMove(A)},onClick:A=>{A.cancelBubble=!0,l(A)},onTap:A=>{A.cancelBubble=!0,p(A)}},e)}const dc=d.memo(function({onRectClick:t,selectedRectId:o,toolCursor:r=_s,onMouseEnter:a,onMouseLeave:i,isHoveringOverCaesarRect:c=!1,setToolTip:u}){const l=L(m=>m.userRects),p=L(m=>m.perAnnotationMasks),[g,x]=d.useState();if(Object.keys(l).length===0)return null;const h=g!==void 0;return s.jsx(s.Fragment,{children:Object.entries(l).map(([m,y])=>{const $=o===m,f=g===m,b=2;let v=1;(h&&!f||c||o!==void 0&&!$)&&(v=.5);const I=p[m],S=ao(I);return s.jsx(lc,{rectId:m,rect:y,isSelected:$,isHovered:f,opacity:v,baseStrokeWidth:b,toolCursor:r,markLabel:y.markLabel,hasUnsavedChanges:S,setToolTip:u,onMouseEnter:()=>{x(m),a==null||a()},onMouseLeave:()=>{x(void 0),i==null||i()},onMouseMove:A=>{var M;const _=(M=A.target.getStage())==null?void 0:M.container();_&&(_.style.cursor=to($))},onClick:()=>{t==null||t(y,m)},onTap:()=>{t==null||t(y,m)}},m)})})});async function Ps(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){j.masks("[computeMaskBounds] Failed to get canvas context"),t(null);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),c=uc(i);c?j.masks(`[computeMaskBounds] Extracted bounds: x=${c.x}, y=${c.y}, width=${c.width}, height=${c.height} from ${o.width}x${o.height}`):j.masks("[computeMaskBounds] No non-transparent pixels found in mask"),t(c)}catch(r){j.masks(`[computeMaskBounds] Error extracting bounds: ${r}`),t(null)}},o.onerror=()=>{j.masks("[computeMaskBounds] Failed to load image from mask URL"),t(null)},o.src=e}):(j.masks("[computeMaskBounds] No mask URL provided"),null)}function uc(e){const{data:t,width:o,height:r}=e;let a=o,i=-1,c=r,u=-1,l=!1;for(let p=0;p<t.length;p+=4)if(t[p+3]>0){const x=p/4,h=x%o,m=Math.floor(x/o);a=Math.min(a,h),i=Math.max(i,h),c=Math.min(c,m),u=Math.max(u,m),l=!0}return l?{x:a,y:c,width:i-a+1,height:u-c+1}:null}async function hc(e){return e?new Promise(t=>{const o=new Image;o.onload=()=>{try{const r=document.createElement("canvas");r.width=o.width,r.height=o.height;const a=r.getContext("2d");if(!a){t(!1);return}a.drawImage(o,0,0);const i=a.getImageData(0,0,o.width,o.height),{data:c}=i;for(let u=3;u<c.length;u+=4)if(c[u]>0){t(!0);return}t(!1)}catch(r){j.masks(`[hasMaskPixels] Error checking mask pixels: ${r}`),t(!1)}},o.onerror=()=>{t(!1)},o.src=e}):!1}async function lo(e){const t=L.getState(),o=t.perAnnotationMasks[e],r=t.subjectId;if(!e||e==="-1"||!o||o.history.length===0)return j.canvas("[commitRectMask] Nothing to commit for "+e),!1;if(o.historyIndex>=0){const a=li(o.history,o.historyIndex);if(!a)return j.canvas("[commitRectMask] Failed to create composite"),!1;const i=document.createElement("canvas");i.width=a.width,i.height=a.height,i.getContext("2d").putImageData(a,0,0);const c=await Ps(i.toDataURL()),u=L.getState();if(u.subjectId!==r||u.perAnnotationMasks[e]!==o)return console.warn("Cannot commit a mask that changed while it was being saved:",e),!1;c&&e.startsWith("-")&&t.updateUserRect(e,c)}return t.markPerAnnotationMaskSaved(e),t.clearAnnotations(e,"sam2_mask"),!0}function us(){const{perAnnotationMasks:e}=L.getState();return Object.keys(e).filter(t=>{var o;return t!=="-1"&&((o=e[t])==null?void 0:o.status)==="in_progress"})}const Ls=d.memo(({annotation:e,index:t,contentScale:o,debugImageUrl:r,showPoints:a})=>{if(e.type==="point"&&!r&&a){const i=12/o,c=e.label===0?"#e94560":"lime",u=2/o;return s.jsxs(Bo.Fragment,{children:[s.jsx(_t,{points:[e.x-i,e.y,e.x+i,e.y],stroke:c,strokeWidth:u,listening:!1}),s.jsx(_t,{points:[e.x,e.y-i,e.x,e.y+i],stroke:c,strokeWidth:u,listening:!1})]},e.id??t)}return e.type==="polyline"&&e.points.length>1?s.jsx(_t,{points:e.points.flatMap(i=>[i.x,i.y]),stroke:"lime",strokeWidth:3,lineCap:"round",lineJoin:"round",listening:!1},e.id??t):e.type==="brush"?s.jsx(Bo.Fragment,{children:e.strokes.map((i,c)=>s.jsx(_t,{points:i.points.flatMap(u=>[u.x,u.y]),stroke:"lime",strokeWidth:i.radius*2/o,lineCap:"round",lineJoin:"round",listening:!1},c))},e.id??t):null});Ls.displayName="AnnotationRenderer";const Us=`min(calc(55% - ${n.spacing.lg} - ${n.spacing.lg}), max(0px, calc(100% - var(--mask-controls-height, 0px) - ${n.spacing.lg} - ${n.spacing.lg})))`,Sn=fn`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,gc=fn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,pc=fn`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,fc=fn`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,mc=w.div`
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
`,yc=w.div`
  width: 100%;
  height: auto;
  min-height: max(400px, calc(70vh - 60px));
  max-height: max(400px, calc(70vh - 60px));
  position: relative;
  overflow: hidden;
  background: ${n.colors.background.surface};
  border-radius: ${n.borders.radius.lg};
  display: block;
`,xc=w.div`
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
`,bc=w.div`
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
`,wc=w(We)`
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
`,kc=w(We)`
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
`,$c=w.span`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  min-width: 58px;
  text-align: center;
`,Sc=w.div`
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
`,jc=w.div`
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
`,Cc=w.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: ${n.spacing.md};
`,Ic=w.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${fc} 220ms ease-out forwards;
`,Ac=w.div`
  display: inline-flex;
  align-items: center;
  gap: ${n.spacing.sm};
  position: relative;
  z-index: 1;
  padding: 8px 12px;
  border-radius: ${n.borders.radius.base};
  background: rgba(255, 255, 255, 0.82);
`,zs=w.span`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${n.colors.border};
  border-top-color: ${n.colors.primary};
  animation: ${pc} 0.9s linear infinite;
`,Ec=w.div`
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
  animation: ${e=>e.$isLeaving?gc:Sn} 0.1s ease-in-out;
`;w.div`
  position: relative;
  width: 100%;
`;const Mc=w.div`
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
`,hs=w.div`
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
`,Rc=w.div`
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  pointer-events: none;
`,_c=w.div`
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
`,Tc=w.div`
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
`,Dc=w.div`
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
`,Pc=w.div`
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
  max-height: ${({$hasEditingControls:e})=>e?Us:"75%"};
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
`,Lc=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
`,Uc=w.div`
  animation: ${Sn} 0.12s ease-in-out;
`,zc=w.button`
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
`,Dt=w.button`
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
`,Bc=w(Dt)`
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
`;const Mt={display:"inline-flex",alignItems:"center",gap:4},nn=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[s.jsx("circle",{cx:"6.5",cy:"6.5",r:"4.5"}),s.jsx("line",{x1:"10",y1:"10",x2:"14.5",y2:"14.5"})]}),Oc=()=>s.jsx("svg",{style:{margin:"-3px 0"},width:"18",height:"18",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"M5.5 8V3a1 1 0 0 1 2 0v4M7.5 7V2a1 1 0 0 1 2 0v5M9.5 7V3a1 1 0 0 1 2 0v5M11.5 6.5a1 1 0 0 1 2 0V10c0 3-2 5-5 5-2 0-3.2-.9-4.2-2.3L2 10.5a1 1 0 0 1 1.6-1.2L5.5 11V8"})}),Hc=()=>s.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("path",{d:"M8 1.5a6.5 6.5 0 0 1 0 13z",fill:"currentColor"}),s.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})]}),Bs=d.memo(({zoom:e,isPanMode:t,isInverted:o,isDebugMode:r,onZoomIn:a,onZoomOut:i,onZoomFit:c,onZoom100:u,canZoomToSelectedBox:l,onZoomToSelectedBox:p,onTogglePan:g,onToggleInvert:x})=>r?null:s.jsxs(xc,{children:[s.jsxs(bc,{children:[s.jsx(We,{type:"button",onClick:i,title:"Zoom out one step","aria-label":"Zoom out one step",children:"-"}),s.jsxs($c,{children:[s.jsx("span",{style:{position:"relative",top:2,display:"inline-flex"},children:s.jsx(nn,{})})," ",Math.round(e*100),"%"]}),s.jsx(We,{type:"button",onClick:a,title:"Zoom in one step","aria-label":"Zoom in one step",children:"+"})]}),s.jsxs(We,{type:"button",onClick:c,title:"Fit the entire image in the viewer","aria-label":"Fit the entire image in the viewer",style:Mt,children:[s.jsx(nn,{}),"Fit"]}),s.jsxs(We,{type:"button",onClick:u,title:"Show image at native pixel size (1 image pixel per screen pixel)","aria-label":"Show image at native pixel size",style:Mt,children:[s.jsx(nn,{}),"100%"]}),s.jsxs(We,{type:"button",onClick:p,disabled:!l,title:"Zoom to the selected box","aria-label":"Zoom to the selected box",style:Mt,children:[s.jsx(nn,{}),"Selected box"]}),s.jsxs(We,{type:"button",$active:t,onClick:g,title:t?"Exit pan mode and return to the annotation tool":"Enter pan mode, then drag the image to reposition it","aria-label":t?"Exit pan mode":"Enter pan mode",style:Mt,children:[s.jsx(Oc,{}),"Pan"]}),s.jsxs(We,{type:"button",$active:o,onClick:x,title:"Invert canvas colours","aria-label":"Invert canvas colours","aria-pressed":o,style:Mt,children:[s.jsx(Hc,{}),"Invert"]})]}));Bs.displayName="CanvasToolbar";function Fc({isLoggedIn:e,isLoading:t,previousImageUrl:o,actions:r}){return s.jsx(Sc,{children:t?s.jsxs(s.Fragment,{children:[o&&s.jsx(Ic,{src:o,alt:"","aria-hidden":"true"}),s.jsxs(Ac,{role:"status",children:[s.jsx(zs,{"aria-hidden":"true"}),s.jsx("span",{children:"Image loading..."})]})]}):s.jsxs(jc,{children:[s.jsx("h2",{children:"Welcome to the Artifact InSPECTor mask editing workflow"}),e?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Take a look at the short tutorial. Then load your first image to get started."}),s.jsx(Cc,{children:r})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Please log in to Zooniverse to get started."}),s.jsx(Cs,{})]})]})})}function Wc(e,t,o,r,a,i){const c=new Set(o),u=new Set(r),l=new Set(a),p=e.filter(m=>{var $,f;if(m.toolType!=="rectangle")return!1;const y=m.previousAnnotationCount??0;return m.markId!==i&&m.toolIndex!==2&&Number.isFinite(y)&&y>=0&&y<Ts&&!c.has(m.markId)&&!u.has(m.markId)&&(!(($=t[m.markId])!=null&&$.status)||((f=t[m.markId])==null?void 0:f.status)==="untouched")}),g=p.filter(m=>!l.has(m.markId)),h=(g.length?g:p).reduce((m,y)=>!m||(y.previousAnnotationCount??0)<(m.previousAnnotationCount??0)?y:m,null);return h?{box:h,revisitingSeen:g.length===0}:null}function Nn(e,t,o){for(let r=e.index+t;r>=0&&r<e.ids.length;r+=t){const a=o.find(i=>i.toolType==="rectangle"&&i.markId===e.ids[r]);if(a)return{box:a,index:r}}return null}function gs(e){var a;const t=L.getState(),o=K.getState(),r=(a=t.perAnnotationMasks[e])==null?void 0:a.status;(!r||r==="untouched")&&!t.annotations.some(i=>String(i.annotationId??"-1")===e)&&o.annotations.some(i=>i.toolType==="rectangle"&&i.markId===e)&&!o.previouslyInspectedBoxIds.includes(e)&&o.markBoxSeen(e)}function Nc(e,t,o){const[r,a]=d.useState(null),[i,c]=d.useState(null),[u,l]=d.useState(!1),[p,g]=d.useState({subjectId:e,ids:[],index:-1}),x=d.useRef(!1),h=L(M=>M.activeAnnotationId),m=K(M=>M.annotations);d.useEffect(()=>{a(e),c(null),g({subjectId:e,ids:[],index:-1})},[e]);const y=d.useCallback(()=>a(null),[]),$=d.useCallback(()=>c(null),[]),f=d.useCallback(M=>{t(M.markId,wn(M.x_center,M.y_center,M.width,M.height))},[t]),b=d.useCallback(M=>{const U=L.getState(),O=K.getState();if(!e||U.subjectId!==e)return;if(O.guidanceError){c(O.guidanceError);return}const R=Wc(O.annotations,U.perAnnotationMasks,O.previouslyInspectedBoxIds,U.annotations.map(E=>String(E.annotationId??"-1")),O.seenBoxIds,M);if(!R){c("No new boxes need attention. You can review boxes yourself, submit your classification, or load a new image.");return}c(R.revisitingSeen?"No new boxes need attention. You can review seen boxes, submit your classification, or load a new image.":null);const{box:C}=R;g(E=>{const H=E.subjectId===e?E:{subjectId:e,ids:[],index:-1};if(H.ids[H.index]===C.markId)return H;const B=[...H.ids.slice(0,H.index+1),C.markId];return{subjectId:e,ids:B,index:B.length-1}}),f(C)},[f,e]),v=d.useCallback(()=>{y(),b(null)},[y,b]),S=p.subjectId===e&&p.ids[p.index]===h&&!!Nn(p,-1,m),A=d.useCallback(()=>{const M=L.getState();if(x.current||!e||M.subjectId!==e||p.subjectId!==e||p.ids[p.index]!==M.activeAnnotationId)return;const U=Nn(p,-1,K.getState().annotations);!U||!M.activeAnnotationId||(gs(M.activeAnnotationId),c(null),g({...p,index:U.index}),f(U.box))},[p,f,e]),_=d.useCallback(async()=>{if(x.current)return;const M=L.getState(),U=K.getState(),O=M.activeAnnotationId;if(!(!e||M.subjectId!==e||!O||O==="-1")){if(U.guidanceError){c(U.guidanceError);return}x.current=!0,l(!0);try{const R=M.perAnnotationMasks[O],C=M.annotations.filter(B=>B.type==="point"&&String(B.annotationId??"-1")===O),E=R!=null&&R.samPointHistory?io(R.samPointHistory,R.historyIndex):[];if(C.length!==E.length||C.some((B,G)=>{var D,T,P;return B.type==="point"&&(B.x!==((D=E[G])==null?void 0:D.x)||B.y!==((T=E[G])==null?void 0:T.y)||B.label!==((P=E[G])==null?void 0:P.label))})){c("The mask for your points is not ready. Wait for the prediction or undo the points before moving on.");return}if((R==null?void 0:R.status)==="in_progress"){const B=await lo(O),G=L.getState();if(G.subjectId!==e||G.activeAnnotationId!==O)return;if(!B){c("This box could not be marked ready to submit. Your edits are still in progress.");return}o()}else if((!(R!=null&&R.status)||R.status==="untouched")&&M.annotations.some(B=>String(B.annotationId??"-1")===O)){c("This box has unfinished work. Finish the mask before moving on.");return}else gs(O);const H=p.subjectId===e&&p.ids[p.index]===O?Nn(p,1,K.getState().annotations):null;H?(c(null),g({...p,index:H.index}),f(H.box)):b(O)}catch(R){console.error("Could not move to the next box:",R),L.getState().subjectId===e&&c("Could not move to the next box. Please try again.")}finally{x.current=!1,l(!1)}}},[p,o,f,b,e]);return{showIntro:!!e&&r===e,notice:i,advancing:u,canGoPrevious:S,dismissIntro:y,dismissNotice:$,start:v,previous:A,next:_}}function Yc({activeAnnotationId:e,disableUndo:t,undoClearsMask:o,disableRedo:r,hasWholeImageMask:a,hasUnsavedUserRectMaskChanges:i,onUndo:c,onRedo:u,onIdentifyNewObject:l,onSaveUserRect:p,onDiscardUserRect:g,onPreviousBox:x,showPreviousBox:h,onNextBox:m,disableNextBox:y,onHeightChange:$,onMouseEnter:f,onMouseLeave:b}){const v=d.useRef(null),I=d.useRef(null),[S,A]=d.useState(!1),_=!!e&&e!=="-1"&&i,M=!!(e!=null&&e.startsWith("-"))&&e!=="-1";return d.useLayoutEffect(()=>{const U=v.current,O=I.current;if(!U||!O)return;const R=Array.from(O.querySelectorAll("button")),C=()=>{const H=O.style.flexDirection;O.style.flexDirection="row";const B=getComputedStyle(O),G=parseFloat(B.columnGap)||0,D=R.reduce((T,P)=>T+P.getBoundingClientRect().width,0)+G*Math.max(0,R.length-1)+parseFloat(B.paddingLeft)+parseFloat(B.paddingRight)+parseFloat(B.borderLeftWidth)+parseFloat(B.borderRightWidth);O.style.flexDirection=H,A(D>U.clientWidth),$(O.offsetHeight)};C();const E=new ResizeObserver(C);return E.observe(U),E.observe(O),R.forEach(H=>E.observe(H)),()=>E.disconnect()},[a,_,M,o,e,h,$]),s.jsx(Rc,{ref:v,children:s.jsxs(_c,{ref:I,$vertical:S,role:"group","aria-label":"Mask editing controls",onMouseEnter:f,onMouseLeave:b,children:[a&&s.jsx(vc,{type:"button",onClick:l,title:"Create a new bounding box from the mask",children:"Identify new object"}),_&&s.jsx(Dt,{type:"button",onClick:p,title:"Mark this mask as finished and ready to submit (user-created boxes are also resized to the mask)",children:"Ready to submit"}),M&&s.jsx(Bc,{type:"button",onClick:g,title:"Delete this box and its mask",children:"Discard"}),s.jsx(wc,{type:"button",onClick:c,disabled:t,title:o?"Clear current mask (Ctrl+Z / ⌘Z)":"Undo last mask operation (Ctrl+Z / ⌘Z)",children:o?"Clear":"Undo"}),s.jsx(kc,{type:"button",onClick:u,disabled:r,title:"Redo last undone mask operation (Ctrl+Shift+Z / ⌘Shift+Z)",children:"Redo"}),h&&s.jsx(Dt,{type:"button",onClick:x,disabled:y,title:"Return to the previous guided box. Edits stay in progress.",children:"Previous box"}),e&&e!=="-1"&&s.jsx(Dt,{type:"button",onClick:m,disabled:y,title:"Mark edits ready to submit and move to the next box",children:"Next box"})]})})}const ps={PRIMARY:"#32ff00",MODIFIER:"#00ffff"},Yn={BORDER_WIDTH:1,Z_INDEX:9999,BOX_SHADOW:"none"},Gc=({tool:e,size:t,visible:o,x:r,y:a})=>{if(!o)return null;const i=e==="modifier_brush"?ps.MODIFIER:ps.PRIMARY,c=t*2;return s.jsx("div",{style:{position:"fixed",left:`${r-t}px`,top:`${a-t}px`,width:`${c}px`,height:`${c}px`,border:`${Yn.BORDER_WIDTH}px solid ${i}`,borderRadius:"50%",pointerEvents:"none",zIndex:Yn.Z_INDEX,boxShadow:Yn.BOX_SHADOW,transition:"none"}})},Kc=w.aside`
  box-sizing: border-box;
  flex: 0 0 auto;
  margin-left: auto;
  width: max-content;
  max-width: min(320px, 50%);
  max-height: ${({$hasEditingControls:e})=>e?Us:"65%"};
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
`,qc=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${n.spacing.sm};
  font-weight: ${n.typography.fontWeight.medium};
`,Zc=w.button`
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
`,Vc=w.ul`
  display: grid;
  gap: ${n.spacing.xs};
  margin: ${n.spacing.sm} 0 0;
  padding: 0;
  list-style: none;
`,Xc=w.li`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,Jc=w.svg`
  display: inline-block;
  flex: 0 0 24px;
  width: 24px;
  height: 14px;
`;function Qc({annotations:e,userRects:t,workflowBoxTypes:o,isInverted:r,hasEditingControls:a=!1,expanded:i,onToggleExpanded:c,onMouseEnter:u,onMouseLeave:l}){const p=d.useMemo(()=>{const g=new Map,x=h=>{const m=`${h.color}\0${h.label}`;g.has(m)||g.set(m,h)};for(const{color:h,label:m}of o)x({color:h,label:m}),x({color:h,label:`${m} with unsaved edits`,dash:Re.inProgress});for(const h of Na)x(h);for(const h of e){if(h.toolType!=="rectangle")continue;const m=typeof h.markColour=="string"?h.markColour:ie.detected;if(m===ie.detected||o.some($=>$.color===m))continue;const y=typeof h.markLabel=="string"&&h.markLabel?`${h.markLabel}`:"Workflow box colour";x({color:m,label:y}),x({color:m,label:`${y} with unsaved edits`,dash:Re.inProgress})}for(const h of Object.values(t))!h.markColour||h.markColour===ie.userCreated||(x({color:h.markColour,label:`User-created box: ${h.markLabel}`}),x({color:h.markColour,label:`User-created box: ${h.markLabel} with unsaved edits`,dash:Re.inProgress}));return Array.from(g.values())},[e,t,o]);return s.jsxs(Kc,{$expanded:i,$hasEditingControls:a,"aria-label":"Bounding box colour key",onMouseEnter:u,onMouseLeave:l,children:[s.jsxs(qc,{children:[s.jsx("span",{children:"Box colour key"}),s.jsx(Zc,{type:"button",onClick:c,"aria-expanded":i,"aria-label":i?"Collapse box colour key":"Expand box colour key",title:i?"Collapse box colour key":"Expand box colour key",children:i?"Hide":"Show"})]}),i&&s.jsx(Vc,{children:p.map(({color:g,label:x,dash:h})=>s.jsxs(Xc,{children:[s.jsx(Jc,{viewBox:"0 0 24 14","aria-hidden":"true",style:{filter:r?"invert(1)":void 0},children:s.jsx("rect",{x:"1",y:"1",width:"22",height:"12",rx:"2",fill:"none",stroke:g,strokeWidth:"2",strokeDasharray:h==null?void 0:h.join(" ")})}),s.jsx("span",{children:x})]},`${g}\0${x}`))})]})}function el(e,t,o){return!e||e==="-1"?{selectedCaesarAnnotation:null,selectedUserRectId:void 0}:Object.prototype.hasOwnProperty.call(o,e)?{selectedCaesarAnnotation:null,selectedUserRectId:e}:{selectedCaesarAnnotation:t.some(a=>a.toolType==="rectangle"&&a.markId===e)?e:null,selectedUserRectId:void 0}}function tl(e,t,o,r,a){if(!e||e==="-1")return null;if(e===o&&a[e]){const{x:c,y:u,width:l,height:p}=a[e];return{x:c,y:u,width:l,height:p}}if(e!==t)return null;const i=r.find(c=>c.toolType==="rectangle"&&c.markId===e);return!i||i.toolType!=="rectangle"?null:wn(i.x_center,i.y_center,i.width,i.height)}const nl=w.div`
  background: ${n.colors.background};
  border: 2px solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  padding: ${n.spacing.md};
  margin-top: ${n.spacing.md};
`,ol=w.h3`
  margin: 0 0 ${n.spacing.md} 0;
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.bold};
  color: ${n.colors.text.primary};
`,sl=w.div`
  display: flex;
  gap: ${n.spacing.md};
  margin-bottom: ${n.spacing.md};
  align-items: center;
  flex-wrap: wrap;
`,fs=w.label`
  font-size: ${n.typography.size.sm};
  color: ${n.colors.text.secondary};
  font-weight: ${n.typography.fontWeight.medium};
`,rl=w.select`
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
`,al=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,il=w.input`
  width: 150px;
`,cl=w.span`
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  min-width: 40px;
`,ll=w.div`
  position: relative;
  display: block;
  margin-bottom: ${n.spacing.md};
  border: 1px solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.secondary};
  overflow: auto;
  width: 100%;
  max-height: 700px;
`,dl=w.canvas`
  display: block;
  width: 100%;
  height: auto;
  image-rendering: crisp-edges;
`,ul=w.svg`
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
`,hl=w.div`
  background: ${n.colors.secondary};
  border-radius: ${n.borders.radius.base};
  padding: ${n.spacing.sm};
  font-size: ${n.typography.size.xs};
  color: ${n.colors.text.secondary};
  line-height: 1.6;
`,Rt=w.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${n.spacing.xs};

  &:last-child {
    margin-bottom: 0;
  }
`,on=w.span`
  display: inline-block;
  background: ${e=>e.$color};
  color: white;
  padding: 2px 6px;
  border-radius: ${n.borders.radius.base};
  font-size: ${n.typography.size.xs};
  font-weight: ${n.typography.fontWeight.bold};
  margin: 0 ${n.spacing.xs};
`,gl=({debugImageUrl:e,debugMasks:t,maskSelectionInfo:o,debugCrop:r,debugPrompts:a})=>{var f;const i=d.useRef(null),c=d.useRef(null),u=d.useRef(null),[l,p]=d.useState(null),[g,x]=d.useState(.5),[h,m]=d.useState({width:0,height:0});if(d.useEffect(()=>{t&&t.length>0&&o&&p(o.selected_idx)},[t,o]),d.useEffect(()=>{if(!i.current||!e)return;const b=i.current,v=b.getContext("2d");if(!v)return;const I=new Image;I.onload=()=>{if(b.width=I.width,b.height=I.height,m({width:I.width,height:I.height}),v.drawImage(I,0,0),l!==null&&typeof l=="number"&&t){const A=t.find(_=>_.idx===l);if(A){const _=new Image;_.onload=()=>{v.globalAlpha=g,v.drawImage(_,0,0),v.globalAlpha=1},_.onerror=()=>{j.debug("[DebugMasksPanel] Failed to load mask image")},_.src=A.url}}},I.src=e},[e,l,g,t]),!e||!t||!o||!a)return null;const y=a.filter(b=>b.label===1).length,$=a.filter(b=>b.label===0).length;return s.jsxs(nl,{children:[s.jsx(ol,{children:"Debug: SAM Mask Analysis"}),s.jsxs(sl,{children:[s.jsxs("div",{children:[s.jsx(fs,{htmlFor:"mask-selector",children:"Overlay mask:"})," ",s.jsxs(rl,{id:"mask-selector",value:l!==null?l:"",onChange:b=>p(b.target.value===""?null:parseInt(b.target.value)),children:[s.jsx("option",{value:"",children:"None (image only)"}),t.map(b=>s.jsxs("option",{value:b.idx,children:["Mask ",b.idx," (IoU: ",b.iou.toFixed(3),")",b.is_selected?" [SAM Selected]":""]},b.idx))]})]}),l!==null&&s.jsxs(al,{children:[s.jsx(fs,{htmlFor:"opacity-slider",children:"Opacity:"}),s.jsx(il,{id:"opacity-slider",type:"range",min:"0",max:"1",step:"0.1",value:g,onChange:b=>x(parseFloat(b.target.value))}),s.jsxs(cl,{children:[Math.round(g*100),"%"]})]})]}),s.jsxs(ll,{ref:u,children:[s.jsx(dl,{ref:i}),s.jsx(ul,{ref:c,viewBox:`0 0 ${h.width} ${h.height}`,style:{width:"100%",height:"auto",display:"block"},children:a&&r&&a.map((b,v)=>{const I=b.x-r.crop_x0,S=b.y-r.crop_y0,_=b.label===1?"#22c55e":"#ef4444",M=Math.max(3,Math.min(h.width,h.height)/40),U=M+5;return I<0||S<0||I>h.width||S>h.height?null:s.jsxs("g",{children:[s.jsx("circle",{cx:I,cy:S,r:M,fill:_,fillOpacity:.75}),s.jsx("circle",{cx:I,cy:S,r:M,fill:"none",stroke:"white",strokeWidth:"0.5"}),s.jsx("circle",{cx:I,cy:S,r:M-1,fill:"none",stroke:_,strokeWidth:"1"}),s.jsx("line",{x1:I-U,y1:S,x2:I+U,y2:S,stroke:"white",strokeWidth:"0.5"}),s.jsx("line",{x1:I,y1:S-U,x2:I,y2:S+U,stroke:"white",strokeWidth:"0.5"})]},v)})})]}),s.jsxs(hl,{children:[s.jsx(Rt,{children:s.jsxs("span",{children:["Prompts:",s.jsxs(on,{$color:"#22c55e",children:[y," positive"]}),s.jsxs(on,{$color:"#ef4444",children:[$," negative"]})]})}),s.jsx(Rt,{children:s.jsxs("span",{children:["Crop region: ",r==null?void 0:r.crop_w,"×",r==null?void 0:r.crop_h,"px"]})}),l!==null&&s.jsxs(Rt,{children:[s.jsxs("span",{children:["Selected mask:",l===o.selected_idx&&s.jsxs(on,{$color:"#4285f4",children:["Alternative ",l," (SAM Selected)"]}),l!==o.selected_idx&&s.jsxs(on,{$color:"#42f4c2",children:["Alternative ",l]})]}),s.jsxs("span",{children:["IoU: ",(f=t.find(b=>b.idx===l))==null?void 0:f.iou.toFixed(3)]})]}),o.has_background_prompts&&s.jsx(Rt,{children:s.jsx("span",{style:{color:"#ef9800",fontStyle:"italic"},children:"⚠ Background prompts detected. Check if mask respects them."})}),s.jsx(Rt,{children:s.jsxs("span",{children:["All IoU scores: ",o.all_iou_scores.map(b=>b.toFixed(3)).join(", ")]})})]})]})};function pl(e,t,o){const[r,a]=d.useState(null),[i,c]=d.useState(null),[u,l]=d.useState(null),[p,g]=d.useState({width:1200,height:800}),[x,h]=d.useState({zoom:1,pan:{x:0,y:0}}),m=d.useRef(null),y=d.useRef(null),$=d.useRef(!1),f=d.useRef(null),{zoom:b,pan:v}=x,I=d.useCallback((R,C)=>{g(E=>E.width===R&&E.height===C?E:{width:R,height:C})},[]),S=d.useCallback(R=>{if(f.current=R,!R)return;const{width:C,height:E}=R.getBoundingClientRect();C>0&&E>0&&I(C,E)},[I]);d.useLayoutEffect(()=>{if(!f.current)return;const{clientWidth:R,clientHeight:C}=f.current;R>0&&C>0&&I(R,C)},[I]),d.useEffect(()=>{if(!f.current)return;const R=new ResizeObserver(([C])=>{const{width:E,height:H}=C.contentRect;E>0&&H>0&&!$.current&&I(E,H)});return R.observe(f.current),()=>R.disconnect()},[I]),d.useEffect(()=>{r&&(p.width===0||p.height===0||h({zoom:1,pan:{x:0,y:0}}))},[r,p.width,p.height]);const A=d.useMemo(()=>!r||p.width===0||p.height===0?1:Math.min(p.width/r.naturalWidth,p.height/r.naturalHeight),[r,p.width,p.height]),_=d.useMemo(()=>A*b,[A,b]),{groupX:M,groupY:U}=d.useMemo(()=>{if(!r||p.width===0||p.height===0)return{groupX:0,groupY:0};const R=_,C=(p.width-r.naturalWidth*R)/2,E=(p.height-r.naturalHeight*R)/2;return{groupX:C+v.x,groupY:E+v.y}},[r,_,v,p.width,p.height]),O=d.useCallback((R,C)=>{const H=b,B=v,G=performance.now();$.current=!0;function D(T){const P=Math.min((T-G)/250,1),W=P<.5?2*P*P:-1+(4-2*P)*P;h({zoom:H+(R-H)*W,pan:{x:B.x+(C.x-B.x)*W,y:B.y+(C.y-B.y)*W}}),P<1?requestAnimationFrame(D):$.current=!1}requestAnimationFrame(D)},[b,v]);return d.useEffect(()=>{if(!e){a(null);return}const R=new window.Image;R.crossOrigin="anonymous",R.onload=()=>{a(R),L.setState({imageDimensions:{width:R.naturalWidth,height:R.naturalHeight}})},R.src=e},[e]),d.useEffect(()=>{if(!t){c(null);return}const R=new window.Image;R.onload=()=>c(R),R.src=t},[t]),d.useEffect(()=>{if(!o){l(null);return}const R=new window.Image;R.onload=()=>l(R),R.src=o},[o]),{viewportState:x,setViewportState:h,stageSize:p,image:r,maskImage:i,debugImage:u,stageRef:m,contentRef:y,canvasWrapperRef:f,isInteractingRef:$,setCanvasWrapper:S,updateStageSize:I,animateTo:O,zoom:b,pan:v,baseScale:A,contentScale:_,groupX:M,groupY:U}}function fl(e){const{tool:t,brushProps:o,image:r,isPanMode:a,suppressNextClick:i,setSuppressNextClick:c,selectedCaesarAnnotation:u,activeAnnotationId:l,setNoRectangleWarning:p,drawingPoints:g,setDrawingPoints:x,zoom:h,baseScale:m,contentScale:y,groupX:$,groupY:f,stageSize:b,stageRef:v,isInteractingRef:I,addAnnotation:S,onPointClick:A,setViewportState:_,animateTo:M}=e,U=.25,O=50,R=1.25,C=d.useCallback(Y=>({x:(Y.x-$)/y,y:(Y.y-f)/y}),[$,f,y]),E=d.useCallback(Y=>{var ne;if(a)return;if(i){c(!1);return}if("button"in Y.evt&&Y.evt.button!==0)return;const J=Y.target;if(J!=null&&J.getClassName&&["Circle","Line"].includes(J.getClassName())||!v.current||!r)return;const V=v.current.getPointerPosition();if(!V)return;const ee=v.current.getIntersection(V),be=((ne=ee==null?void 0:ee.getClassName)==null?void 0:ne.call(ee))==="Rect";t==="point"&&!l&&!u&&!be&&p(!0);const{x:te,y:ae}=C(V);if(t==="point"){const oe=l||(u?String(u):"-1");S({type:"point",x:te,y:ae,label:1,annotationId:oe});const _e={x:te,y:ae,label:1};j.canvas("[handleStageClick] Adding positive point (left-click):",_e),A==null||A(te,ae,1)}else(t==="freehand"||t==="brush")&&x([...g,{x:te,y:ae}])},[t,r,S,A,C,a,i,u,l,p,g,x,v]),H=d.useCallback(Y=>{if(Y.evt.preventDefault(),a||t!=="point"||!v.current||!r)return;c(!0);const J=v.current.getPointerPosition();if(!J)return;const{x:V,y:ee}=C(J),be=l||(u?String(u):"-1");S({type:"point",x:V,y:ee,label:0,annotationId:be});const te={x:V,y:ee,label:0};j.canvas("[handleContextMenu] Adding negative point (right-click):",te),A==null||A(V,ee,0)},[t,r,S,A,C,a,v,c,l,u]),B=d.useCallback(Y=>{if(a||t!=="freehand"&&t!=="brush"||!(Y.evt.buttons===1)||!v.current||!r)return;const V=v.current.getPointerPosition();if(!V)return;const{x:ee,y:be}=C(V);x([...g,{x:ee,y:be}])},[t,r,C,a,g,x,v]),G=d.useCallback(()=>{if(a)return;const Y=l||(u?String(u):"-1");t==="freehand"&&g.length>1?(S({type:"polyline",points:[...g],annotationId:Y}),x([])):t==="brush"&&g.length>1?(S({type:"brush",strokes:[{points:[...g],radius:2*o.brushSize}],annotationId:Y}),x([])):(t==="freehand"||t==="brush")&&g.length<=1&&x([])},[t,g,S,a,o.brushSize,x,u,l]),D=d.useCallback(Y=>{if(!r)return;const J=Math.max(U,Math.min(O,Y)),V=b.width/2,ee=b.height/2,be=(V-$)/y,te=(ee-f)/y,ae=m*J,ne=(b.width-r.naturalWidth*ae)/2,oe=(b.height-r.naturalHeight*ae)/2;_({zoom:J,pan:{x:V-ne-be*ae,y:ee-oe-te*ae}})},[r,b,$,f,y,m,_]),T=d.useCallback(()=>D(h*R),[h,D]),P=d.useCallback(()=>D(h/R),[h,D]),W=d.useCallback(()=>{_({zoom:1,pan:{x:0,y:0}})},[_]),F=d.useCallback(()=>{if(!r)return;const Y=Math.min(b.width/r.naturalWidth,b.height/r.naturalHeight);D(1/Y)},[r,b,D]),ce=d.useCallback(()=>{r&&M(1,{x:0,y:0})},[r,M]),$e=d.useCallback(Y=>{var Te;I.current=!0,Y.evt.preventDefault();const J=1.08,V=(Te=v.current)==null?void 0:Te.getPointerPosition();if(!V||!r)return;const ee=Y.evt.deltaY<0?h*J:h/J,be=Math.max(U,Math.min(O,ee)),te=m*be,ae=(V.x-$)/y,ne=(V.y-f)/y,oe=(b.width-r.naturalWidth*te)/2,_e=(b.height-r.naturalHeight*te)/2;_({zoom:be,pan:{x:V.x-oe-ae*te,y:V.y-_e-ne*te}}),requestAnimationFrame(()=>{I.current=!1})},[h,m,y,$,f,r,b,_,v,I]),X=d.useCallback(Y=>{const J=Y.target,V=(b.width-((r==null?void 0:r.naturalWidth)??0)*y)/2,ee=(b.height-((r==null?void 0:r.naturalHeight)??0)*y)/2;_({zoom:h,pan:{x:J.x()-V,y:J.y()-ee}})},[y,r,b,h,_]);return{pointerToImage:C,handleStageClick:E,handleContextMenu:H,handleStageMouseMove:B,handleStageMouseUp:G,handleWheel:$e,handleContentDragMove:X,zoomIn:T,zoomOut:P,zoomFit:W,zoom100:F,zoomFitAnimated:ce}}function ml(e){const{tool:t,toolCursor:o,isBrushCursorVisible:r,debugImageUrl:a,selectedCaesarAnnotation:i,onUndo:c,onRedo:u,stageRef:l,setIsPanMode:p,setNoRectangleWarning:g}=e,x=h=>{if(!(h instanceof HTMLElement))return!1;if(h.isContentEditable)return!0;const m=h.tagName.toLowerCase();if(m==="textarea"||m==="select")return!0;if(m==="input"){const y=h;return y.type!=="button"&&y.type!=="checkbox"&&y.type!=="radio"&&y.type!=="range"}return!1};d.useEffect(()=>{const h=l.current;h&&(h.container().style.cursor=r?"none":a?"default":o)},[o,r,a,l]),d.useEffect(()=>{p(!1)},[t,p]),d.useEffect(()=>{const h=m=>{if(x(m.target))return;const y=l.current;if(!y||!y.container().matches(":hover"))return;const f=m.key.toLowerCase();if(!(m.metaKey||m.ctrlKey))return;const v=f==="z"&&!m.shiftKey,I=f==="z"&&m.shiftKey&&m.metaKey||f==="y"&&m.ctrlKey&&!m.metaKey;if(v){m.preventDefault(),c==null||c();return}I&&(m.preventDefault(),u==null||u())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[c,u,l]),d.useEffect(()=>{i&&g(!1)},[i,g])}function Gn(e){const t=window.requestIdleCallback;typeof t=="function"?t(e):setTimeout(e,0)}const yl=({tool:e,brushProps:t,onPointClick:o,showPoints:r=!0,showTool2Boxes:a,isSubjectLoading:i=!1,welcomeActions:c})=>{var Ro,_o,To,Do,Po,Lo;const{token:u}=Ut(),l=L(k=>k.imageUrl),p=L(k=>k.subjectId),g=L(k=>k.debugImageUrl),x=L(k=>k.debugMasks),h=L(k=>k.maskSelectionInfo),m=L(k=>k.debugCrop),y=L(k=>k.debugPrompts),$=L(k=>k.annotations),f=L(k=>k.activeAnnotationId),b=L(k=>k.undoPerAnnotationMask),v=L(k=>k.setActiveAnnotation),I=L(k=>k.addAnnotation),S=L(k=>k.perAnnotationMasks),A=L(k=>k.compositeExcludingActiveMask),_=L(k=>k.userRects),M=L(k=>k.setDebugImage),U=L(k=>{if(!(!f||f==="-1"))return k.perAnnotationMasks[f]}),O=K(k=>k.annotations),R=K(k=>k.workflowBoxTypes),C=K(k=>k.setSelectedAnnotationId),E=K(k=>k.isLoading),H=K(k=>k.guidanceError),B=L(k=>k.isRestoringWork),G=i||E||B,D=ao(U),[T,P]=d.useState(!1),[W,F]=d.useState(!1),[ce,$e]=d.useState(!0),[X,Y]=d.useState(!1),[J,V]=d.useState(!1),[ee,be]=d.useState(null),te=d.useRef(new Set),ae=d.useRef(new Set),ne=d.useCallback(k=>{ae.current.has(k)||te.current.has(k)||(te.current.add(k),be(k))},[]),[oe,_e]=d.useState(!1),[Te,jn]=d.useState(!1),[Cn,zt]=d.useState(!1),[bt,Bt]=d.useState([]),[lt,wt]=d.useState({visible:!1,text:"",x:0,y:0}),[Ot,In]=d.useState({x:0,y:0}),[Ht,Ft]=d.useState(!1),[Wt,An]=d.useState(!1),[Q,Ae]=d.useState(!1),[ke,le]=d.useState(null),[fe,se]=d.useState(!1),[me,je]=d.useState(!1),[q,we]=d.useState(!0),[ge,Se]=d.useState(!1),[De,Ce]=d.useState(!1),[Ee,ye]=d.useState(!1),[kt,Ge]=d.useState(!1),[Fs,Ws]=d.useState(0),dt=ge||De||Ee||kt,[Ns,Ys]=d.useState(null),[Gs,ho]=d.useState(1),[Ks,En]=d.useState(null),[qs,go]=d.useState(0),Mn=d.useRef(null),po=d.useRef(null),Zs=e==="point"||e==="modifier_brush",Xe=d.useRef(null),fo=d.useRef(null),Nt=d.useRef(null),Yt=d.useMemo(()=>a?new Set:new Set(Object.entries(S).filter(([,k])=>k.toolIndex===2).map(([k])=>k)),[S,a]);d.useLayoutEffect(()=>{var N;const k=fo.current;if(!k)return;(N=Nt.current)==null||N.destroy();const z=new Oo.Tween({node:k,opacity:G?0:1,duration:.12,easing:Oo.Easings.EaseOut});return Nt.current=z,z.play(),()=>{z.destroy(),Nt.current===z&&(Nt.current=null)}},[G]);const mo=d.useRef(t.nonSelectedMaskOpacity);mo.current=t.nonSelectedMaskOpacity;const Rn=Ks===(f||"-1");d.useEffect(()=>{const k=po.current;!k||!Rn||(k.opacity(0),k.to({opacity:mo.current,duration:.25}))},[Rn,ke]);const vt=f||"-1",{selectedCaesarAnnotation:Pe,selectedUserRectId:_n}=d.useMemo(()=>el(f,O,_),[f,O,_]);d.useEffect(()=>{C(Pe)},[Pe,C]);const Gt=S[vt]||{history:[],historyIndex:-1},Tn=Gt.historyIndex<0,Dn=Gt.historyIndex>=Gt.history.length-1,ut=!!f||!Tn||!Dn||Wt,Vs={"--mask-controls-height":`${Fs}px`};d.useEffect(()=>{(!ut||!l||g)&&Ge(!1)},[ut,l,g]),d.useEffect(()=>{T&&!J&&($e(!0),F(!1))},[T,J]),d.useEffect(()=>{const k=Mn.current;if(!A){le(null),En(k);return}let z=!1;const N=document.createElement("img");return N.onload=()=>{z||(le(N),En(k))},N.onerror=()=>{z||(j.canvas("[useEffect] Failed to load composite excluding active mask image"),le(null),En(k))},N.src=A,()=>{z=!0}},[A,qs]),d.useEffect(()=>{l&&Ys(l)},[l]);const Kt=f||"-1",yo=!Yt.has(Kt),Xs=yo&&S[Kt]?S[Kt].maskUrl:null,Js=((Ro=S[Kt])==null?void 0:Ro.maskBounds)??null,Ie=pl(l,Xs,g),{setViewportState:Qs,stageRef:$t,contentRef:er,isInteractingRef:xo,setCanvasWrapper:tr,animateTo:Pn,zoom:bo,baseScale:Ln,contentScale:ht,groupX:wo,groupY:ko,image:Z,maskImage:nr,debugImage:qt}=Ie;d.useEffect(()=>{if(!Z)return;Xe.current!==null&&cancelAnimationFrame(Xe.current);const k=220,z=performance.now();ho(0);const N=de=>{const he=de-z,ue=Math.min(he/k,1);ho(ue),ue<1?Xe.current=requestAnimationFrame(N):Xe.current=null};return Xe.current=requestAnimationFrame(N),()=>{Xe.current!==null&&(cancelAnimationFrame(Xe.current),Xe.current=null)}},[Z]);const or=fl({tool:e,brushProps:t,image:Z,isPanMode:oe,suppressNextClick:Cn,setSuppressNextClick:zt,selectedCaesarAnnotation:Pe,activeAnnotationId:f,setNoRectangleWarning:P,drawingPoints:bt,setDrawingPoints:Bt,zoom:bo,baseScale:Ln,contentScale:ht,groupX:wo,groupY:ko,stageSize:{width:Ie.stageSize.width,height:Ie.stageSize.height},stageRef:$t,isInteractingRef:xo,addAnnotation:I,onPointClick:o,setViewportState:Qs,animateTo:Pn}),{handleStageClick:vo,handleContextMenu:sr,handleStageMouseMove:rr,handleStageMouseUp:$o,handleWheel:ar,handleContentDragMove:ir,zoomIn:cr,zoomOut:lr,zoomFit:dr,zoom100:ur,zoomFitAnimated:gt}=or,Un=dt?"default":(Q||fe)&&!oe?"auto":oe?"grab":"crosshair",So=!oe&&!g&&Ht&&!Q&&!fe&&!dt,hr=d.useRef(new Map),jo=d.useRef(null),zn=d.useRef(0),Co=d.useCallback(()=>{const k=L.getState(),z=k.activeAnnotationId||"-1";let N=`active:${z}`;for(const[Oe,st]of Object.entries(k.perAnnotationMasks))Oe===z||Yt.has(Oe)||(N+=`|${Oe}:${st.historyIndex}:${st.history.length}`);if(N===jo.current){j.canvas("[displayCompositeExcludingActive] No other annotation changed - skipping recompute");return}jo.current=N,j.canvas("[displayCompositeExcludingActive] Computing composite excluding "+z);const de=++zn.current,he=hr.current,ue=Object.entries(k.perAnnotationMasks).filter(([Oe])=>Oe!==z&&!Yt.has(Oe));let pe=null,re=null,xe=null,Le=null,ve=0,Be=0;const ot=15,Ct=()=>{if(de!==zn.current)return;if(xo.current){Gn(Ct);return}const Oe=Math.min(Be+ot,ue.length);for(;Be<Oe;Be++){const[Ke,He]=ue[Be];if(He.history.length===0||He.historyIndex<0){he.delete(Ke);continue}const Xt=he.get(Ke);let Me;if(Xt&&Xt.historyLength===He.history.length&&Xt.historyIndex===He.historyIndex?Me=Xt.snapshot:(Me=hn(He.history,He.historyIndex),Me?he.set(Ke,{historyLength:He.history.length,historyIndex:He.historyIndex,snapshot:Me}):he.delete(Ke)),!(Me!=null&&Me.bounds))continue;pe||(pe=document.createElement("canvas"),pe.width=Me.canvasWidth,pe.height=Me.canvasHeight,re=pe.getContext("2d",{willReadFrequently:!0}),re.globalCompositeOperation="lighter",xe=document.createElement("canvas"),xe.width=Me.imageData.width,xe.height=Me.imageData.height,Le=xe.getContext("2d"));const{imageData:qe,bounds:Uo}=Me;xe.width<qe.width&&(xe.width=qe.width),xe.height<qe.height&&(xe.height=qe.height),Le.putImageData(qe,0,0),re.drawImage(xe,0,0,qe.width,qe.height,Uo.x,Uo.y,qe.width,qe.height),ve++,j.canvas(`  - Including composite from ${Ke}, historyIndex=${He.historyIndex} (${He.history.length} total entries)`)}if(Be<ue.length){Gn(Ct);return}if(de!==zn.current)return;if(j.canvas(`[displayCompositeExcludingActive] Found ${ve} visible masks (excluding active)`),!pe||!re||ve===0){j.canvas("[displayCompositeExcludingActive] No masks - clearing display"),Mn.current=z,L.setState({compositeExcludingActiveMask:null}),go(Ke=>Ke+1);return}const st=re.getImageData(0,0,pe.width,pe.height);ri(st,Ze,tt.STROKE_ALPHA),re.putImageData(st,0,0);const Or=pe.toDataURL();j.canvas(`[displayCompositeExcludingActive] Setting composite with ${ve} masks`),Mn.current=z,L.setState({compositeExcludingActiveMask:Or}),go(Ke=>Ke+1)};Gn(Ct)},[Yt]),Io=d.useCallback(()=>{const k=f||"-1";j.canvas(`[handleUndoMask] Undoing for annotationId=${k}`),b(k)},[f,b]),Ao=d.useCallback(()=>{const k=f||"-1";j.canvas(`[handleRedoMask] Redoing for annotationId=${k}`);const{redoPerAnnotationMask:z}=L.getState();z(k)},[f]),gr=d.useCallback(async()=>{const k=f;if(!k||k==="-1"){j.canvas("[handleSaveUserRect] Invalid rect ID: "+k);return}try{await lo(k)&&ne("save")}catch(z){j.canvas(`[handleSaveUserRect] Error: ${z}`)}},[f,ne]),pr=d.useCallback(()=>Y(!0),[]),fr=d.useCallback(()=>{Y(!1);const k=f;!k||!k.startsWith("-")||k==="-1"||(L.getState().removeUserRect(k),gt(),j.canvas(`[handleDiscardUserRect] Discarded rect ${k}`))},[f,gt]);d.useEffect(()=>{j.canvas("[useEffect] activeAnnotationId or masks changed - recomputing excluding-active composite"),Co()},[f,S,Co]),d.useEffect(()=>{(async()=>{var de;const z=(de=S[-1])==null?void 0:de.maskUrl,N=await hc(z??null);An(N)})()},[(_o=S[-1])==null?void 0:_o.maskUrl]),ml({tool:e,toolCursor:Un,isBrushCursorVisible:So,debugImageUrl:g,selectedCaesarAnnotation:Pe,onUndo:Io,onRedo:Ao,stageRef:$t,setIsPanMode:_e,setNoRectangleWarning:P});const ze=d.useCallback(({x:k,y:z,width:N,height:de})=>{if(!Z)return;const he=40,ue=(Ie.stageSize.width-2*he)/N,pe=(Ie.stageSize.height-2*he)/de,re=Math.min(ue,pe),xe=re/Ln,Le=k+N/2,ve=z+de/2,Be=Ie.stageSize.width/2-Le*re,ot=Ie.stageSize.height/2-ve*re,Ct=(Ie.stageSize.width-Z.naturalWidth*re)/2,Oe=(Ie.stageSize.height-Z.naturalHeight*re)/2,st={x:Be-Ct,y:ot-Oe};Pn(xe,st)},[Z,Ln,Pn,Ie.stageSize.width,Ie.stageSize.height]),mr=d.useCallback((k,z)=>{P(!1),v(k),ze(z)},[v,ze]),yr=d.useCallback(()=>ne("save"),[ne]),{showIntro:pt,notice:Zt,advancing:xr,canGoPrevious:br,dismissIntro:St,dismissNotice:jt,start:wr,previous:kr,next:vr}=Nc(p,mr,yr),Vt=d.useMemo(()=>tl(f,Pe,_n,O,_),[f,Pe,_n,O,_]),$r=d.useCallback(()=>{Vt&&ze(Vt)},[Vt,ze]),Sr=d.useCallback(k=>{var ue,pe,re,xe,Le;if(oe||k.evt.isPrimary===!1||k.evt.button!==0||k.evt.pointerType==="mouse"&&(Q||fe||dt))return;const z=$t.current;if(!z){(pe=(ue=t.predModBrushRef)==null?void 0:ue.current)==null||pe.pointerDown(k);return}const N=z.getPointerPosition(),de=N?z.getIntersection(N):null,he=((re=de==null?void 0:de.getClassName)==null?void 0:re.call(de))==="Rect";!f&&!Pe&&!he&&P(!0),!he&&((Le=(xe=t.predModBrushRef)==null?void 0:xe.current)==null||Le.pointerDown(k))},[oe,Q,fe,dt,f,Pe,t.predModBrushRef,$t]),jr=d.useCallback(k=>{var z,N;k.evt.pointerType==="mouse"&&(Q||fe||dt)||(N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerMove(k)},[t.predModBrushRef,Q,fe,dt]),Cr=d.useCallback(k=>{var z,N;(N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerUp(k.evt.pointerId)},[t.predModBrushRef]),Ir=d.useCallback((k,z)=>{if(P(!1),St(),jt(),f===z){gt(),v(null);return}v(z),ze(k)},[f,gt,v,ze,P,St,jt]),Ar=d.useCallback((k,z)=>{if(P(!1),St(),jt(),f===z){gt(),v(null);return}v(z),ze(k)},[f,gt,v,ze,P,St,jt]),Er=d.useCallback(()=>Ae(!0),[]),Mr=d.useCallback(()=>Ae(!1),[]),Rr=d.useCallback(()=>se(!0),[]),_r=d.useCallback(()=>se(!1),[]),Tr=d.useCallback(async()=>{const k=L.getState(),z=k.perAnnotationMasks[-1];if(!z||z.historyIndex<0){j.canvas("[handleIdentifyNewObject] No mask available for -1");return}try{const N=z.history[z.historyIndex],de=z.maskUrl;if(!de||!N){j.canvas("[handleIdentifyNewObject] No valid mask for -1");return}j.canvas("[handleIdentifyNewObject] Computing bounds from -1 mask");const he=await Ps(de);if(!he){j.canvas("[handleIdentifyNewObject] Could not extract bounds from mask");return}const ue=z.maskBounds??N.bounds,pe={...he,x:he.x+((ue==null?void 0:ue.x)??0),y:he.y+((ue==null?void 0:ue.y)??0)},re=k.addUserRect(pe);j.canvas(`[handleIdentifyNewObject] Created user rect ${re}: ${JSON.stringify(pe)}`);const xe=z.history.slice(0,z.historyIndex+1);k.setPerAnnotationMask(re,de,ue);for(let ve=0;ve<xe.length;ve+=1){const Be=xe[ve],ot=z.samPointHistory?io(z.samPointHistory,ve):void 0;k.pushPerAnnotationMaskHistory(re,Be,ot)}k.markPerAnnotationMaskSaved(re),j.canvas(`[handleIdentifyNewObject] Initialized mask history for ${re} with ${xe.length} entries`),k.clearAnnotations("-1","sam2_mask"),k.clearPerAnnotationMaskHistory("-1"),j.canvas("[handleIdentifyNewObject] Cleared -1 mask history and mask URL");const Le=k.annotations.filter(ve=>ve.type==="point"&&(ve.annotationId??"-1")==="-1");if(Le.length>0){k.clearAnnotations("-1","point");for(const ve of Le){const{id:Be,...ot}=ve;k.addAnnotation({...ot,annotationId:re})}j.canvas(`[handleIdentifyNewObject] Transferred ${Le.length} SAM points from -1 to ${re}`)}v(re),j.canvas(`[handleIdentifyNewObject] Set new user rect ${re} as active annotation`),ze(pe),j.canvas(`[handleIdentifyNewObject] Zoomed to new rect at bounds: ${JSON.stringify(pe)}`),ne("identify")}catch(N){j.canvas(`[handleIdentifyNewObject] Error: ${N}`)}},[v,ze,ne]),Dr=d.useCallback(()=>{Ft(!0)},[]),Pr=d.useCallback(()=>{Ft(!1)},[]),Bn=d.useCallback(k=>{var z,N;e==="modifier_brush"&&((N=(z=t.predModBrushRef)==null?void 0:z.current)==null||N.pointerUp(k.pointerId))},[e,t.predModBrushRef]),Lr=d.useCallback(()=>{var k,z;oe||(z=(k=t.predModBrushRef)==null?void 0:k.current)==null||z.pointerUp(),_e(!oe)},[oe,t.predModBrushRef]);d.useEffect(()=>{if(g)return;let k=0,z=0,N=null;const de=()=>{In({x:k,y:z}),N=null},he=ue=>{k=ue.clientX,z=ue.clientY,N===null&&(N=requestAnimationFrame(de))};return document.addEventListener("mousemove",he),()=>{document.removeEventListener("mousemove",he),N!==null&&cancelAnimationFrame(N)}},[g]);const Ur=t.predModBrushSize*2,Eo=!!(X||ee||(T||W)&&ce&&!J||f||(((To=S[vt])==null?void 0:To.historyIndex)??-1)>=0||(((Do=S[vt])==null?void 0:Do.historyIndex)??-1)<(((Po=S[vt])==null?void 0:Po.history.length)??0)-1||E||B||pt||Zt);if(d.useEffect(()=>{Eo||ye(!1)},[Eo]),d.useEffect(()=>{ye(!1)},[ee,X,T,W,pt,Zt]),d.useEffect(()=>{pt&&(Se(!1),Ce(!1))},[pt]),!l)return s.jsx(Fc,{isLoggedIn:!!u,isLoading:!!u&&i,previousImageUrl:Ns,actions:c});const Mo=f&&_[f]?_[f].markLabel:Pe&&O?(Lo=O.filter(k=>k.toolType==="rectangle").find(k=>k.markId===Pe))==null?void 0:Lo.markLabel:void 0,zr=()=>{F(!0),setTimeout(()=>{$e(!1)},100)},Br=()=>{V(!0),F(!0),setTimeout(()=>{$e(!1)},100)};return s.jsxs(mc,{children:[s.jsx(Bs,{zoom:bo,isPanMode:oe,isInverted:Te,isDebugMode:!!g,onZoomIn:cr,onZoomOut:lr,onZoomFit:dr,onZoom100:ur,canZoomToSelectedBox:!!Vt&&!G,onZoomToSelectedBox:$r,onTogglePan:Lr,onToggleInvert:()=>jn(k=>!k)}),g&&s.jsxs(s.Fragment,{children:[s.jsxs(Ec,{children:["Debug: Green = foreground (positive), Red = background (negative) ",s.jsx("button",{style:{marginLeft:"auto",padding:"4px 8px",cursor:"pointer",background:"rgba(255,255,255,0.3)",border:"1px solid white",color:"white",borderRadius:"4px"},onClick:()=>M(null),children:"Close ✕"})]}),s.jsx(gl,{debugImageUrl:g,debugMasks:x,maskSelectionInfo:h,debugCrop:m,debugPrompts:y})]}),!g&&s.jsx("div",{style:{width:"100%"},children:s.jsxs(yc,{ref:tr,onMouseEnter:Dr,onMouseLeave:Pr,onPointerUp:Bn,onPointerCancel:Bn,onPointerLeave:Bn,children:[pt&&Z&&!G&&s.jsxs(hs,{onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[s.jsx("p",{children:"This is a large image. We can guide you to the boxes where your work is needed. You can zoom in or out and choose your own box at any time."}),H&&s.jsx("p",{role:"alert",children:H}),s.jsxs("div",{children:[!H&&s.jsx(Dt,{type:"button",onClick:wr,children:"Start guided editing"}),s.jsx(Je,{type:"button",onClick:St,children:"Choose my own box"})]})]}),Zt&&s.jsxs(hs,{$notice:!0,role:"status",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[s.jsx("p",{children:Zt}),s.jsx(Je,{type:"button",onClick:jt,children:"Dismiss"})]}),s.jsx(Gr,{ref:$t,style:{filter:Te?"invert(1)":void 0,touchAction:"none"},width:Ie.stageSize.width,height:Ie.stageSize.height,onClick:vo,onTap:vo,onContextMenu:sr,onMouseMove:rr,onMouseUp:$o,onMouseLeave:$o,onWheel:ar,onPointerDown:e==="modifier_brush"?Sr:void 0,onPointerMove:e==="modifier_brush"?jr:void 0,onPointerUp:e==="modifier_brush"?Cr:void 0,children:s.jsx(Kr,{imageSmoothingEnabled:!1,children:s.jsxs(Ho,{ref:er,x:wo,y:ko,scaleX:ht,scaleY:ht,draggable:oe,onDragMove:ir,imageSmoothingEnabled:!1,children:[Z&&s.jsx(cn,{image:Z,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,opacity:Gs,listening:oe,scaleY:-1,offsetY:Z==null?void 0:Z.naturalWidth}),s.jsxs(Ho,{ref:fo,listening:!G,children:[ke&&s.jsx(cn,{ref:po,image:ke,visible:Rn,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,opacity:t.nonSelectedMaskOpacity,listening:!1}),s.jsx(Qi,{image:Z,externalMask:nr,externalMaskBounds:Js,opacity:t.selectedMaskOpacity,enableBrush:!oe&&yo&&e==="modifier_brush",brushRadius:t.predModBrushSize,brushMode:t.predModBrushMode,width:(Z==null?void 0:Z.naturalWidth)??0,height:(Z==null?void 0:Z.naturalHeight)??0,ref:t.predModBrushRef,contentScale:ht}),O&&s.jsx(cc,{annotations:O,showTool2Boxes:a,selectedId:Pe||void 0,toolCursor:Un,setToolTip:wt,onAnnotationClick:Ir,onMouseEnterRect:Er,onMouseLeaveRect:Mr,isUserRectHovered:fe}),s.jsx(dc,{onRectClick:Ar,selectedRectId:_n,toolCursor:Un,onMouseEnter:Rr,onMouseLeave:_r,isHoveringOverCaesarRect:Q,setToolTip:wt})]}),qt&&s.jsx(cn,{image:qt,width:qt.naturalWidth??0,height:qt.naturalHeight??0,listening:!1,opacity:1}),$.map((k,z)=>s.jsx(Ls,{annotation:k,index:z,contentScale:ht,debugImageUrl:g,showPoints:r},k.id??z)),bt.length>1&&s.jsx(_t,{points:bt.flatMap(k=>[k.x,k.y]),stroke:e==="brush"?"lime":"cyan",strokeWidth:e==="brush"?t.brushSize*4/ht:3,lineCap:"round",lineJoin:"round"})]})})}),s.jsxs(Mc,{children:[(f||!Tn||!Dn||E||B)&&s.jsxs(Tc,{$isEditingMinusOne:vt==="-1",$hasEditingControls:ut,onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[(E||B)&&s.jsx(zs,{"aria-hidden":"true"}),E?"AI-generated masks loading...":B?"Checking for previous work...":Mo?`Marking a ${Mo.toLowerCase()}`:"Marking a new object"]}),ut&&s.jsx(Yc,{activeAnnotationId:f,disableUndo:Tn,undoClearsMask:Gt.historyIndex===0,disableRedo:Dn,hasWholeImageMask:Wt,hasUnsavedUserRectMaskChanges:D,onUndo:Io,onRedo:Ao,onIdentifyNewObject:Tr,onSaveUserRect:gr,onDiscardUserRect:pr,onPreviousBox:kr,showPreviousBox:br,onNextBox:()=>void vr(),disableNextBox:xr||G,onHeightChange:Ws,onMouseEnter:()=>Ge(!0),onMouseLeave:()=>Ge(!1)})]}),X&&(f==null?void 0:f.startsWith("-"))&&f!=="-1"&&s.jsxs(Wn,{role:"alertdialog","aria-label":"Confirm discard",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:["⚠️ Are you sure you want to delete the mask for this object?",s.jsx(Je,{type:"button",onClick:fr,title:"Delete this box and its mask",children:"Delete"}),s.jsx(Je,{type:"button",onClick:()=>Y(!1),title:"Keep this box and its mask",children:"Cancel"})]}),ee&&s.jsxs(Wn,{role:"alertdialog","aria-label":"Submit reminder",onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:["⚠️ Remember that you must submit your classification to send your changes to Zooniverse.",s.jsx(Je,{type:"button",onClick:()=>be(null),title:"Dismiss reminder",children:"Okay"}),s.jsx(Je,{type:"button",onClick:()=>{ae.current.add(ee),be(null)},title:"Hide this reminder for the rest of this session",children:"Do not remind me again"})]}),(T||W)&&ce&&!J&&s.jsxs(Wn,{$isLeaving:W,onMouseEnter:()=>ye(!0),onMouseLeave:()=>ye(!1),children:[`⚠️ You have not selected a bounding box so we assume you are annotating an artifact or contaminant that was completely missed by the machine learning model. Did you remember to check that good boxes using the "Show good boxes" button to make sure the object hasn't already been masked?`,s.jsx(Je,{type:"button",onClick:zr,title:"Dismiss warning",children:"Okay"}),s.jsx(Je,{type:"button",onClick:Br,title:"Hide this warning for the rest of this session",children:"Do not remind me again"})]}),!pt&&s.jsxs(Dc,{style:Vs,children:[Zs&&s.jsxs(Pc,{$expanded:!me,$hasEditingControls:ut,onMouseEnter:()=>Se(!0),onMouseLeave:()=>Se(!1),children:[s.jsxs(Lc,{children:[s.jsx("strong",{children:me?"Instructions":e==="point"?"Instructions for the SAM Point Tool":"Instructions for the Mask Modifier Tool"}),s.jsx(zc,{type:"button",onClick:()=>je(k=>!k),"aria-label":me?"Show instructions":"Hide instructions",title:me?"Show instructions":"Hide instructions",children:me?"Show":"Hide"})]}),!me&&s.jsxs(Uc,{children:[s.jsxs("p",{children:["These instructions are intended as a quick reference. Click the ",s.jsx("i",{children:"Tutorial"})," button (or ",s.jsx(mt,{href:eo,target:"_blank",rel:"noopener noreferrer",children:"this link"}),") to open a more detailed tutorial in another browser window."]}),e==="point"?s.jsxs(s.Fragment,{children:[s.jsx("p",{children:"Add SAM prompts by clicking in the image area for the currently selected bounding box."}),s.jsx("p",{children:"Point types:"}),s.jsxs("ul",{children:[s.jsx("li",{children:"Left-click adds a positive point (green) to include that region."}),s.jsx("li",{children:"Right-click adds a negative point (red) to exclude that region."})]}),s.jsx("p",{children:"Each new point updates the mask prediction for the selected bounding box."}),s.jsx("p",{children:'Use the "Clear SAM points" button in the Tools panel to reset the point prompts for the currently selected bounding box. The button becomes active when you have added at least one SAM point — either while annotating a new object (with no bounding box selected), or after selecting a bounding box that already has SAM points associated with it.'}),s.jsx("p",{children:"If no bounding box is selected, we assume you are marking an object that was missed by our automatic detectors."}),s.jsx("p",{children:'Once you have finished marking a new object, click the "Identify new object" button in the controls at the top right of the image viewer.'}),s.jsx("p",{children:"You can undo or redo your edits using the controls at the top right of the image viewer or using the following keyboard shortcuts while the mouse pointer is over the image viewer."}),s.jsxs("ul",{children:[s.jsx("li",{children:"Undo: Ctrl+Z / ⌘Z"}),s.jsx("li",{children:"Redo: Ctrl+Y / ⌘⇧Z"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{children:s.jsx("strong",{children:"How to edit an existing mask"})}),"Before you start, remember that we don't need you to mask horizontal stripes or small clusters of bright pixels because these are known side-effects of the way we made the images and we already know their locations. See step 3 of the ",s.jsx(mt,{href:eo,target:"_blank",rel:"noopener noreferrer",children:" tutorial "})," for more details.",s.jsxs("ol",{children:[s.jsx("li",{children:"Click or tap a box border to select it and zoom in. Selecting another box deselects the first. Click or tap the selected box border again to deselect it."}),s.jsxs("li",{children:["Choose ",s.jsx("em",{children:"Paint"})," (add to the mask) or ",s.jsx("em",{children:"Erase"})," (remove from the mask) in the ",s.jsx("em",{children:"Mask Modifier Tools"})," section of the tool palette."]}),s.jsxs("li",{children:["Drag inside the image with a mouse, finger or stylus, away from the box border. Your strokes change the selected box's existing mask by adding or subtracting pixels, depending on whether ",s.jsx("em",{children:"Paint"})," or ",s.jsx("em",{children:"Erase"})," is selected."]}),s.jsxs("li",{children:["You can adjust ",s.jsx("em",{children:"Modifier size"})," in the ",s.jsx("em",{children:"Mask Modifier Tools"})," section to change the brush diameter. The grey wedge below the slider shows the brush size at each point along it."]}),s.jsxs("li",{children:["In the ",s.jsx("em",{children:"Mask Visibility Tools"})," section, use ",s.jsx("em",{children:"Other masks opacity"})," to fade the unselected masks. If the selected mask is hard to see past, use ",s.jsx("em",{children:"Selected mask opacity"})," to fade it out (down to fully transparent). Painting and erasing still work while it is faded."]}),s.jsxs("li",{children:["Once you have painted on a box, its border becomes dashed. Click ",s.jsx("em",{children:"Ready to submit"})," in the controls at the top right of the viewer when you have finished editing it. See the box colour key for the appearance of boxes marked as ready. If auto-save is on, completed strokes can be saved locally before you click ",s.jsx("em",{children:"Ready to submit"}),"."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"How to show masks that were classified as good"})}),s.jsxs("p",{children:["By default, the viewer shows boxes and masks that Classic Artifact InSPECtor volunteers marked as needing fixes. To inspect or edit masks they marked as good, click ",s.jsx("em",{children:"Show good masks"})," under ",s.jsx("em",{children:"Good mask visibility"})," in the ",s.jsx("em",{children:"Mask Visibility Tools"})," section of the tool palette."]}),s.jsx("p",{children:s.jsx("strong",{children:"How to create a box and mask for a new object"})}),s.jsxs("ol",{children:[s.jsx("li",{children:"First make sure you have checked the set of good masks to make sure the object you want to add has not already been detected."}),s.jsxs("li",{children:["Make sure no box is selected, then select ",s.jsx("em",{children:"Paint"}),"."]}),s.jsxs("li",{children:["Click and drag over the object to paint its mask. A warning appears to explain that you are marking a new object. Dismiss it or choose ",s.jsx("em",{children:"Do not remind me again"})," to suppress future warnings for this session."]}),s.jsxs("li",{children:["When the mask is ready, click ",s.jsx("em",{children:"Identify new object"})," in the controls at the top right of the viewer to create a box around it."]}),s.jsxs("li",{children:["To edit a box you created, select it and paint as usual. Click ",s.jsx("em",{children:"Ready to submit"})," afterward to commit the updated mask (and box). To remove a box you created, select it and click ",s.jsx("em",{children:"Discard"}),", then confirm that you want to delete its mask."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Undo and redo"})}),s.jsxs("p",{children:["Each box has its own editing history. Select a box, then use ",s.jsx("em",{children:"Undo"})," or ",s.jsx("em",{children:"Redo"})," in the controls at the top right of the viewer to step through that box's mask edits. At the first history entry, ",s.jsx("em",{children:"Undo"})," becomes ",s.jsx("em",{children:"Clear"})," and clears the mask. ",s.jsx("em",{children:"Redo"})," restores it."]})]}),s.jsx("p",{children:s.jsx("strong",{children:"Finding the next box"})}),s.jsxs("p",{children:["After loading an image, choose ",s.jsx("em",{children:"Start guided editing"})," to go to a box that needs attention. You can also zoom out and select a box yourself. Click ",s.jsx("em",{children:"Next box"})," to move on. It marks edited work as ready to submit. If you have not edited the box, it is marked as seen without submitting its mask. Seen boxes are offered again once there are no new boxes to suggest."]}),s.jsxs("p",{children:["Click ",s.jsx("em",{children:"Previous box"})," to return to a box you visited through guidance. Edits in the current box stay in progress. After going back, ",s.jsx("em",{children:"Next box"})," returns through your guided boxes before suggesting another."]}),s.jsx("p",{children:s.jsx("strong",{children:"Submitting your classification"})}),s.jsxs("p",{children:["When you have finished, click ",s.jsx("em",{children:"Submit Classification"})," in the sidebar. If any boxes have been edited but not marked as ",s.jsx("em",{children:"Ready to submit"}),", you will be asked whether to mark them all as ready first. After a successful submission you can keep working on this image or click ",s.jsx("em",{children:"Load next image"})," to load a new one."]}),s.jsx("p",{children:s.jsx("strong",{children:"Zoom and pan"})}),s.jsxs("ul",{children:[s.jsxs("li",{children:["You can use ",s.jsx("em",{children:"+"})," and ",s.jsx("em",{children:"-"})," in the viewer toolbar to zoom in and out."]}),s.jsxs("li",{children:["On a touchscreen, use these buttons to zoom. Use ",s.jsx("em",{children:"Pan"})," to move the image."]}),s.jsx("li",{children:"Alternatively, scroll the mouse wheel over the image to zoom toward or away from the pointer. You can zoom in up to 3000%."}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Fit"})," to fit the whole image in the viewer, or ",s.jsx("em",{children:"100%"})," to view image pixels at screen-pixel size."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Selected box"})," to return to the currently selected box."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Pan"}),", then click and drag the image to move it. Click ",s.jsx("em",{children:"Pan"})," again to return to the mask modifier tool."]}),s.jsxs("li",{children:["Click ",s.jsx("em",{children:"Invert"})," to invert the display colours of the image, annotations and box colour key. Click it again to restore the original colours."]})]})]},e)]}),s.jsx(Qc,{annotations:O,userRects:_,workflowBoxTypes:R,isInverted:Te,hasEditingControls:ut,expanded:q,onToggleExpanded:()=>we(k=>!k),onMouseEnter:()=>Ce(!0),onMouseLeave:()=>Ce(!1)})]})]})}),s.jsx(Gc,{tool:"modifier_brush",size:Ur,visible:So,x:Ot.x,y:Ot.y}),lt.visible&&s.jsx("div",{style:{position:"absolute",top:lt.y,left:lt.x,background:"rgba(0,0,0,0.75)",color:"white",padding:"4px 8px",borderRadius:"4px",pointerEvents:"none",whiteSpace:"nowrap",zIndex:1e3},children:lt.text})]})},xl=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  padding: ${n.spacing.md};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
  width: 100%;
`,ft=xa,Kn=yt,ms=js;w(yt)`
  color: ${n.colors.error};
  border-color: ${n.colors.error};
  background: ${n.colors.secondary};
  margin-top: ${n.spacing.xs};

  &:hover:not(:disabled) {
    background: ${n.colors.error};
    color: ${n.colors.text.inverse};
  }
`;const bl=w(yt)`
  display: none;
`,wl=w(yt)`
  display: none;
`;w(yt)`
  display: none;
`;const kl=w.div`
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
`;const sn=w.div`
  display: flex;
  align-items: center;
  gap: ${n.spacing.sm};
`,rn=w.input`
  cursor: pointer;
  max-width: 120px;
  flex: 1;
`,vl=w.div`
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
`;function $l({tool:e,brushProps:t,showTool2Boxes:o,onToggleTool2Boxes:r,onBrushSizeChange:a,onPredModBrushModeChange:i,onPredModBrushSizeChange:c,onSelectedMaskOpacityChange:u,onNonSelectedMaskOpacityChange:l,coordinateFix:p,onCoordinateFixChange:g,debugCoords:x,onDebugCoordsChange:h}){const m=e==="modifier_brush",y={margin:0,minWidth:"110px"},$=f=>{const b=f.currentTarget.getBoundingClientRect(),v=Math.max(b.width-20,1),I=Math.min(Math.max((f.clientX-b.left)/v,0),1);c(Math.round((1+9*I)*10)/10)};return s.jsxs(xl,{children:[s.jsx(ms,{children:"Mask Modifier Tools"}),s.jsxs(vl,{children:[s.jsxs(qn,{children:[s.jsx(bl,{disabled:!0,onClick:()=>{var f,b;return(b=(f=t.predModBrushRef)==null?void 0:f.current)==null?void 0:b.undo()},children:"Undo"}),s.jsx(wl,{disabled:!0,onClick:()=>{var f,b;return(b=(f=t.predModBrushRef)==null?void 0:f.current)==null?void 0:b.redo()},children:"Redo"})]}),s.jsxs(sn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:y,children:"Modifier mode:"}),s.jsxs(qn,{style:{flexDirection:"row"},children:[s.jsxs(Kn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="add","aria-pressed":t.predModBrushMode==="add","aria-label":"Paint brush: add to the mask",title:"Paint brush: add to the mask",disabled:!m,onClick:()=>i("add"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"translateY(2px) scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M18.4 2.6a2 2 0 0 1 2.8 2.8L12 14.6l-3.2-3.2z"}),s.jsx("path",{d:"M8.8 11.4C6.4 11.4 5 13 5 15c0 1.6-.8 2.6-2 3.4 3.6 1.6 8 .4 8-3.4"})]}),s.jsx("span",{style:{marginLeft:6},children:"Paint"})]}),s.jsxs(Kn,{style:{display:"flex",alignItems:"center",justifyContent:"center"},type:"button",$active:t.predModBrushMode==="subtract","aria-pressed":t.predModBrushMode==="subtract","aria-label":"Eraser: remove from the mask",title:"Eraser: remove from the mask",disabled:!m,onClick:()=>i("subtract"),children:[s.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",style:{transform:"scale(1.35)"},fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M20 20H9l-5.3-5.3a1 1 0 0 1 0-1.4l9-9a1 1 0 0 1 1.4 0l6.6 6.6a1 1 0 0 1 0 1.4L12 20"}),s.jsx("path",{d:"M7 11l6 6"})]}),s.jsx("span",{style:{marginLeft:6},children:"Erase"})]})]})]}),s.jsxs(sn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:y,children:"Modifier size:"}),s.jsx(rn,{type:"range",min:"1",max:"10",step:"0.1",value:t.predModBrushSize,id:"predmod_brush_size_slider",style:{maxWidth:"none",width:"100%",margin:0},disabled:!m,onChange:f=>c(parseFloat(f.target.value))}),s.jsxs("div",{"aria-hidden":"true",onPointerDown:f=>{m&&(f.currentTarget.setPointerCapture(f.pointerId),$(f))},onPointerMove:f=>{f.currentTarget.hasPointerCapture(f.pointerId)&&$(f)},style:{position:"relative",width:"100%",height:40,marginTop:2,opacity:m?1:.4,cursor:m?"ew-resize":"default",touchAction:"none"},children:[s.jsx("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none",shapeRendering:"crispEdges",style:{position:"absolute",left:0,top:0,width:"calc(100% - 20px)",height:40},children:s.jsx("polygon",{points:"0,18 100,0 100,40 0,22",fill:"#888"})}),s.jsx("div",{style:{position:"absolute",right:0,top:0,width:40,height:40,borderRadius:"50%",background:"#888"}}),s.jsx("div",{style:{position:"absolute",top:0,width:2,height:40,left:`calc((100% - 20px) * ${(t.predModBrushSize-1)/9})`,background:"#1e90ff"}})]})]}),s.jsx(ms,{style:{marginTop:n.spacing.md,marginBottom:n.spacing.xs},children:"Mask Visibility Tools"}),s.jsxs(sn,{style:{flexDirection:"column",alignItems:"stretch",width:"100%"},children:[s.jsx(ft,{style:y,children:"Selected mask opacity:"}),s.jsx(rn,{type:"range",min:"0",max:"1",step:"0.05",value:t.selectedMaskOpacity,id:"selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:f=>u(parseFloat(f.target.value))}),s.jsx(ft,{style:y,children:"Other masks opacity:"}),s.jsx(rn,{type:"range",min:"0",max:"1",step:"0.05",value:t.nonSelectedMaskOpacity,id:"non_selected_mask_opacity_slider",style:{maxWidth:"none",width:"100%",margin:0},onChange:f=>l(parseFloat(f.target.value))}),s.jsx(ft,{style:y,children:"Good mask visibility:"}),s.jsx(qn,{children:s.jsxs(Kn,{type:"button",$active:o,"aria-pressed":o,onClick:r,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"}),o&&s.jsx("path",{d:"M4 4l16 16"})]}),s.jsx("span",{children:o?"Hide good masks":"Show good masks"})]})})]})]}),s.jsx(kl,{children:s.jsxs(sn,{children:[s.jsx(ft,{style:{margin:0},children:"Brush size"}),s.jsx(rn,{type:"range",min:"1",max:"10",defaultValue:"5",id:"brush_size_slider",onChange:f=>{a(parseFloat(f.target.value))}})]})}),!1]})}const Sl=w.div`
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
`;const jl=w.button`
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
`;const Cl=w.section`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
  min-width: 0;
  padding: ${n.spacing.lg};
  background: ${n.colors.background.surface};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.lg};
`,Il=w(js).attrs({as:"h3"})``,Al=w.h4`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.base};
  font-weight: ${n.typography.fontWeight.medium};
  overflow-wrap: anywhere;
`,El=w.a`
  color: ${n.colors.primary};
  text-decoration: underline;
  text-decoration-color: ${n.colors.primary};
  text-underline-offset: 2px;

  &:hover {
    color: ${n.colors.primary};
  }
`,ys=w.button`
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
`,Ml=w.div`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.sm};
`,Rl=w.article`
  display: flex;
  flex-direction: column;
  gap: ${n.spacing.xs};
  padding: ${n.spacing.sm};
  border: ${n.borders.width.thin} solid ${n.colors.border};
  border-radius: ${n.borders.radius.base};
  background: ${n.colors.background.elevated};
  min-width: 0;
`,_l=w.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: ${n.colors.text.secondary};
  font-size: ${n.typography.size.xs};

  strong {
    color: ${n.colors.text.primary};
    overflow-wrap: anywhere;
  }
`,Tl=w.p`
  margin: 0;
  color: ${n.colors.text.primary};
  font-size: ${n.typography.size.sm};
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`,xs=w.button`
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
`,Os=w.div`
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
`,Dl=w(Os)`
  background: #2e9e57;
`,an=w.button`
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
`,Pl=w.pre`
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
`,Ll="https://talk.zooniverse.org";function Ul(e){const t=Object.fromEntries(Object.entries(e).map(([o,r])=>[o,r===void 0?void 0:String(r)]));return oo(t)}async function uo(e,t,o){return Ve(Ll,`/${e}${Ul(t)}`,{token:o})}function zl(e={},t){const o=`project-${so}`;return uo("boards",{section:o,subject_default:!0,...e},t)}function Bl(e={},t){return uo("discussions",e,t)}async function Ol(e,t){const{boards:o}=await zl({},t),r=o.find(i=>i.subject_default);if(!r)return{};const{discussions:a}=await Bl({board_id:r.id,focus_id:e,focus_type:"Subject",page:1,page_size:10},t);return{board:r,discussion:a.find(i=>i.focus_id===e&&i.focus_type==="Subject")}}function bs(e,t={},o){return uo("comments",{...t,discussion_id:e},o)}const ws=20,Hl="https://www.zooniverse.org/projects";function Hs(e){const t=e.split("/").map(o=>encodeURIComponent(o)).join("/");return`${Hl}/${t}/talk`}function Fl(e,t){return`${Hs(e)}/${encodeURIComponent(t.board_id)}/${encodeURIComponent(t.id)}`}function Wl(e,t){return`${Hs(e)}/subjects/${encodeURIComponent(t)}`}function Nl({projectSlug:e}){const t=L(f=>f.activeAnnotationId),{token:o}=Ut(),r=o==null?void 0:o.access_token,a=!!(t&&t!=="-1"&&t.startsWith("-")),i=t&&!t.startsWith("-")?t:null,[c,u]=d.useState({kind:"idle"}),[l,p]=d.useState(0),[g,x]=d.useState(!1),[h,m]=d.useState(null);d.useEffect(()=>{if(a){u({kind:"user-object"});return}if(!i){u({kind:"idle"});return}let f=!1;return u({kind:"loading"}),x(!1),m(null),(async()=>{try{const{board:v,discussion:I}=await Ol(i,r);if(f)return;if(!I){u({kind:"not-found",board:v,subjectId:i});return}const S=await bs(I.id,{page:1,page_size:ws},r);if(f)return;u({kind:"loaded",discussion:I,comments:S.comments,nextPage:S.meta.comments.next_page})}catch(v){if(f)return;u({kind:"error",error:v instanceof Error?v.message:"Talk request failed"})}})(),()=>{f=!0}},[r,a,l,i]);const y=d.useCallback(async()=>{if(!(c.kind!=="loaded"||c.nextPage===null||g)){x(!0),m(null);try{const f=await bs(c.discussion.id,{page:c.nextPage,page_size:ws},r);u(b=>b.kind!=="loaded"||b.discussion.id!==c.discussion.id?b:{...b,comments:[...b.comments,...f.comments],nextPage:f.meta.comments.next_page})}catch(f){m(f instanceof Error?f.message:"Could not load more comments")}finally{x(!1)}}},[r,g,c]),$=c.kind==="not-found"&&c.board?Wl(e||c.board.project_slug,c.subjectId):void 0;return s.jsxs(Cl,{"aria-live":"polite",children:[s.jsx(Il,{children:"Mini Talk"}),c.kind==="idle"&&s.jsx(Qe,{children:"Select a box to view its Talk discussion."}),c.kind==="user-object"&&s.jsx(Qe,{children:"Talk is not available for user-identified objects."}),c.kind==="loading"&&s.jsx(Qe,{children:"Loading discussion…"}),c.kind==="not-found"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{children:"No Talk posts exist for this box yet."}),$&&s.jsx(ys,{type:"button",onClick:()=>window.open($,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk about this box"})]}),c.kind==="error"&&s.jsxs(s.Fragment,{children:[s.jsx(Qe,{role:"alert",children:"Could not load the Talk discussion."}),s.jsx(Qe,{children:c.error}),s.jsx(xs,{type:"button",onClick:()=>p(f=>f+1),children:"Retry"})]}),c.kind==="loaded"&&s.jsxs(s.Fragment,{children:[s.jsx(Al,{children:s.jsx(El,{href:Fl(e||c.discussion.project_slug,c.discussion),target:"_blank",rel:"noreferrer",title:"Click to open in a separate window",children:c.discussion.title})}),c.comments.length===0?s.jsx(Qe,{children:"This discussion has no comments yet."}):s.jsx(Ml,{children:c.comments.map(f=>s.jsxs(Rl,{children:[s.jsxs(_l,{children:[s.jsx("strong",{children:f.user_display_name||f.user_login}),s.jsx("time",{dateTime:f.created_at,children:new Date(f.created_at).toLocaleString()})]}),s.jsx(Tl,{children:f.is_deleted?"This comment has been deleted.":f.body})]},f.id))}),c.nextPage!==null&&s.jsxs(s.Fragment,{children:[s.jsx(xs,{type:"button",onClick:y,disabled:g,children:g?"Loading…":"Load older comments"}),h&&s.jsx(Qe,{role:"alert",children:h})]}),s.jsx(ys,{type:"button",onClick:()=>window.open($,"_blank","noopener,noreferrer"),title:"Open the Talk board to start a discussion about this box",children:"Talk more about this box"})]})]})}function Yl({projectSlug:e}){const{buildPanoptesClassification:t,subjectId:o}=L(y=>({buildPanoptesClassification:y.buildPanoptesClassification,subjectId:y.subjectId})),r="false"===!0,[a,i]=d.useState(!1),[c,u]=d.useState(!1),[l,p]=d.useState(null),g=async()=>{var f;const y=await t(so,at);j.app("Classifications (Panoptes format):",y);const $=Vr();if($){j.panoptes(JSON.stringify(y),$.access_token);const b=await ra(y,$.access_token);j.panoptes("Submission response:",b);const v=(f=y.annotations.find(I=>I.task==="rect-annotations"))==null?void 0:f.value;if(Array.isArray(v)){const I=v.flatMap(S=>typeof S=="object"&&S!==null&&"annotationId"in S&&typeof S.annotationId=="string"?[S.annotationId]:[]);K.getState().markBoxesSubmitted(I)}L.getState().markWorkSubmitted(),u(!0)}},x=()=>{us().length>0?i(!0):g()},h=async()=>{i(!1);for(const y of us())await lo(y);await g()},m=()=>{i(!1),g()};return s.jsxs(s.Fragment,{children:[s.jsxs(Sl,{children:[a&&s.jsxs(Os,{role:"alertdialog","aria-label":"Unsaved changes",children:["⚠️ You have edited one or more masks without marking them as ready to submit. Do you want to mark all of them as ready before submitting?",s.jsx(an,{type:"button",onClick:h,children:"Mark all ready & submit"}),s.jsx(an,{type:"button",onClick:m,children:"Submit anyway"}),s.jsx(an,{type:"button",onClick:()=>i(!1),children:"Cancel"})]}),c&&s.jsxs(Dl,{role:"alertdialog","aria-label":"Classification submitted",children:[s.jsx("b",{children:"Thank you for your classification!"}),s.jsx("br",{}),'You can keep working on this image or click "Load next image" to load a new one.',s.jsx(an,{type:"button",onClick:()=>u(!1),children:"Okay"})]}),l&&s.jsx(Pl,{"aria-label":"Dry-run classification preview",children:`DRY RUN - not submitted
${l}`}),s.jsxs(jl,{onClick:x,children:[s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{transform:"scale(1.5)"},children:[s.jsx("path",{d:"M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"}),s.jsx("path",{d:"M14 3v5h4M8 14l2.5 2.5L16 11"})]}),s.jsx("span",{children:"Submit Classification"})]}),r]}),s.jsx(Nl,{projectSlug:e})]})}async function ks(e,t,o="",r={}){throw new Error("SAM2 segmentation is disabled")}function Zn(e){return new Promise((t,o)=>{const r=new Image;r.onload=()=>{const a=document.createElement("canvas");a.width=r.naturalWidth,a.height=r.naturalHeight;const i=a.getContext("2d");if(!i){o(new Error("Failed to get canvas context"));return}i.drawImage(r,0,0);const c=i.getImageData(0,0,a.width,a.height);t(c)},r.onerror=()=>o(new Error("Failed to load image from data URI")),r.src=e})}function Vn(e,t){return{type:"sam",modelId:t,...ci(e)}}function Gl(){const{token:e}=Ut(),t=Xi(e==null?void 0:e.access_token),[o,r]=d.useState("modifier_brush"),[a,i]=d.useState(5),[c,u]=d.useState(5),[l,p]=d.useState("sam1-vit_b"),[g,x]=d.useState("none"),[h,m]=d.useState(!1),[y,$]=d.useState(!0),[f,b]=d.useState(!1),[v,I]=d.useState(!1),[S,A]=d.useState(void 0),[_,M]=d.useState(!1),[U,O]=d.useState(!1),[R,C]=d.useState(!1),[E,H]=d.useState(!1),[B,G]=d.useState(!1),[D,T]=d.useState(!1),[P,W]=d.useState(void 0),[F,ce]=d.useState(void 0),[$e,X]=d.useState(void 0),Y=d.useCallback(Q=>{if(I(Q),Q){const Ae=K.getState();Ae.clearAnnotations(),Ae.setSelectedAnnotationId(null)}},[]),J=Ei({onLoadingChange:Y,drafts:t}),{imageUrl:V,annotations:ee,undoLastAnnotation:be,setDebugImage:te,setDebugMasks:ae,setPerAnnotationMask:ne,pushPerAnnotationMaskHistory:oe,imageDimensions:_e,activeAnnotationId:Te}=L();d.useEffect(()=>{ca("30908").then(Q=>{var ke,le;if(!Q)return;X(Q.slug),W(Q.display_name||"Defies definition"),ce(Q.description||"Indescribable");const Ae=((le=(ke=Q.links)==null?void 0:ke.avatar)==null?void 0:le.href)||null;Ae&&la(Ae).then(fe=>{var se;A(((se=fe.media)==null?void 0:se[0].src)||"https://zooniverse.github.io/panoptes/images/logo.png")})})},[]);const jn=d.useCallback(async()=>{var fe;if(!be())return;const Ae=L.getState().annotations,ke=Te||"-1",le=Ae.filter(se=>se.type==="point"&&(se.annotationId||"-1")===ke).map(se=>{const me=se;return{x:me.x,y:me.y,label:me.label}});if(le.length===0){ne(ke,null),te(null),ae(null,null);return}if(V)try{const se=await ks(V,le,"",{debug:h,imageSize:_e??void 0,coordinateFix:g,modelId:l});if(h&&se.debug_url){if(te(se.debug_url),se.debug_masks&&se.mask_selection){const me=le.map(je=>({x:je.x,y:je.y,label:je.label}));ae(se.debug_masks,se.mask_selection,se.debug_crop||void 0,me)}ne(ke,null)}else if(te(null),ae(null,null),(fe=se.image)!=null&&fe.url){const me=se.image.url;Zn(me).then(je=>{const q=Vn(je,l),we=L.getState().perAnnotationMasks[ke];let ge=[],Se=0;if(we){const Ee=we.history.slice(0,we.historyIndex+1);ge=[...Ee,q],Se=Ee.length}else ge=[q],Se=0;const De=un(ge,Se)||je,Ce=rt(De);oe(ke,q,le),ne(ke,Ce)}).catch(je=>{j.app("Failed to convert SAM mask to ImageData:",je),ne(ke,me)})}}catch(se){j.app("SAM2 not available:",se)}},[V,be,ne,te,ae,_e,g,h,l,Te,oe]),Cn=d.useCallback(async(Q,Ae,ke)=>{var se,me,je;if(!V)return;const le=Te||"-1",fe=[...ee.filter(q=>q.type==="point"&&(q.annotationId||"-1")===le).map(q=>{const we=q;return{x:we.x,y:we.y,label:we.label}}),{x:Q,y:Ae,label:ke}];if(fe.length!==0)try{const q=await ks(V,fe,"",{debug:h,imageSize:_e??void 0,coordinateFix:g,modelId:l});if(j.sam2("[handlePointClick] SAM response: %O",{debugMode:h,hasDebugUrl:!!q.debug_url,hasDebugMasks:!!q.debug_masks,maskSelection:q.mask_selection,debugMasksLength:(se=q.debug_masks)==null?void 0:se.length}),h){if(q.debug_url){if(te(q.debug_url),q.debug_masks&&q.mask_selection){j.debug("[handlePointClick] Setting debug masks: %d masks",q.debug_masks.length);const we=fe.map(ge=>({x:ge.x,y:ge.y,label:ge.label}));ae(q.debug_masks,q.mask_selection,q.debug_crop||void 0,we)}else j.debug("[handlePointClick] Debug masks missing: %O",{hasDebugMasks:!!q.debug_masks,hasMaskSelection:!!q.mask_selection});ne(le,null)}else if(te(null),ae(null,null),j.debug("Debug requested but no debug_url in response: %O",q),(me=q.image)!=null&&me.url){const we=q.image.url;Zn(we).then(ge=>{const Se=Vn(ge,l),De=L.getState().perAnnotationMasks[le];let Ce=[],Ee=0;if(De){const Ge=De.history.slice(0,De.historyIndex+1);Ce=[...Ge,Se],Ee=Ge.length}else Ce=[Se],Ee=0;const ye=un(Ce,Ee)||ge,kt=rt(ye);oe(le,Se,fe),ne(le,kt)}).catch(ge=>{j.app("Failed to convert SAM mask to ImageData: %O",ge),ne(le,we)})}}else if(te(null),ae(null,null),(je=q.image)!=null&&je.url){const we=q.image.url;Zn(we).then(ge=>{const Se=Vn(ge,l),De=L.getState().perAnnotationMasks[le];let Ce=[],Ee=0;if(De){const Ge=De.history.slice(0,De.historyIndex+1);Ce=[...Ge,Se],Ee=Ge.length}else Ce=[Se],Ee=0;const ye=un(Ce,Ee)||ge,kt=rt(ye);oe(le,Se,fe),ne(le,kt)}).catch(ge=>{j.app("Failed to convert SAM mask to ImageData:",ge),ne(le,we)})}}catch(q){j.app("SAM2 not available:",q)}},[V,ee,ne,te,ae,_e,g,h,l,Te,oe]),[zt,bt]=d.useState("add"),[Bt,lt]=d.useState(1),[wt,Ot]=d.useState(1),In=d.useRef(null),Ht=d.useMemo(()=>({brushSize:a,predModBrushSize:c,predModBrushMode:zt,selectedMaskOpacity:Bt,nonSelectedMaskOpacity:wt,predModBrushRef:In}),[a,c,zt,Bt,wt]),Ft=d.useCallback(Q=>{i(Q)},[]),Wt=d.useCallback(Q=>{bt(Q)},[]),An=d.useCallback(Q=>{u(Q)},[]);return s.jsxs(ka,{children:[s.jsxs(va,{children:[s.jsx(Ra,{src:S,$loaded:_,onLoad:()=>M(!0)}),s.jsxs($a,{children:[s.jsx(Sa,{children:P}),s.jsx(ja,{children:F})]}),s.jsx(Ia,{children:s.jsx(Wa,{})}),s.jsxs(Ca,{children:[s.jsx(Cs,{}),s.jsx(Mi,{loader:J})]}),e&&s.jsxs(Aa,{children:[s.jsx(Bi,{drafts:t,disabled:v}),s.jsx(Ui,{drafts:t,disabled:v||t.clearing})]})]}),s.jsxs(_a,{children:[s.jsxs(Ta,{children:[s.jsx(Ea,{children:s.jsx(cs,{})}),s.jsx($l,{tool:o,onToolChange:r,brushProps:Ht,showTool2Boxes:f,onToggleTool2Boxes:()=>b(Q=>!Q),onBrushSizeChange:Ft,onPredModBrushModeChange:Wt,modelId:l,onModelChange:p,showPoints:y,onShowPointsChange:$,onPredModBrushSizeChange:An,onSelectedMaskOpacityChange:lt,onNonSelectedMaskOpacityChange:Ot,coordinateFix:g,onCoordinateFixChange:x,debugCoords:h,onDebugCoordsChange:m})]}),s.jsx(Da,{children:s.jsx(yl,{tool:o,brushProps:Ht,onPointClick:Cn,onUndo:jn,showPoints:y,showTool2Boxes:f,isSubjectLoading:v,welcomeActions:s.jsxs(s.Fragment,{children:[s.jsx(cs,{}),s.jsx(Rs,{loader:J})]})})}),s.jsx(Pa,{children:s.jsx(Yl,{projectSlug:$e})})]}),s.jsx(No,{children:s.jsxs("p",{children:["This project's data is stored within the Zooniverse database and is governed by the Zooniverse Terms & Conditions (",s.jsx(mt,{href:"https://www.zooniverse.org/privacy",children:"User Agreement and Privacy Policy"})," and ",s.jsx(mt,{href:"https://www.zooniverse.org/security",children:"Security Policy"}),")."]})}),s.jsxs(No,{children:[s.jsxs("p",{children:[s.jsx(At,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/c9885821-ab6c-4d7b-9bf1-99c03a057743.png",style:{backgroundColor:"#fff"},$loaded:U,onLoad:()=>O(!0)}),s.jsx("br",{}),"This work is funded by NASA. Learn more about NASA Citizen Science Projects by following ",s.jsx(mt,{href:"https://science.nasa.gov/citizen-science/",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(At,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/e0b1e0ef-d0f8-4ae8-846e-31cf47dc3556.png",$loaded:B,onLoad:()=>G(!0)}),s.jsx("br",{}),"This project makes use of Q1 data from European Space Agency's Euclid mission; learn more by following ",s.jsx(mt,{href:"https://www.cosmos.esa.int/web/euclid/euclid-q1-data-release",children:" this link"}),"."]}),s.jsxs("p",{children:[s.jsx(At,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/46278779-bb06-4747-91f9-1e8ea5dd749b.png",$loaded:R,onLoad:()=>C(!0)}),s.jsx(At,{src:"https://thumbnails.zooniverse.org/200x/panoptes-uploads.zooniverse.org/project_attached_image/1817f12b-3dca-4d2b-bb7d-ccc18f882751.png",$loaded:E,onLoad:()=>H(!0)}),s.jsx("br",{}),"ELSA: Euclid Legacy Science Advanced analysis tools (Grant Agreement no. 101135203) is funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or Innovate UK. Neither the European Union nor the granting authority can be held responsible for them. UK participation is funded through the UK Horizon guarantee scheme under Innovate UK grant 10093177."]}),s.jsxs("p",{children:[s.jsx(At,{src:"https://thumbnails.zooniverse.org/50x/panoptes-uploads.zooniverse.org/project_attached_image/6ccd5c0e-1edf-40c0-aac4-db826b04bbcb.png",$loaded:D,onLoad:()=>T(!0)}),s.jsx("br",{}),"We acknowledge partial support from NSF award OAC 2513443."]})]})]})}Nr(document.getElementById("root")).render(s.jsx(d.StrictMode,{children:s.jsx(da,{children:s.jsx(Gl,{})})}));
