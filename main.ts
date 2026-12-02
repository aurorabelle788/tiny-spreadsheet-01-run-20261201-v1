import fs from 'node:fs';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const I=v=>v&&v.e;
const F=v=>isFinite(v)?v:U;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=v=>{if(typeof v!='string')return I(v)?v:+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):V};
const S=v=>typeof v=='string'?v:v==null?'':I(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>{if(typeof v!='string')return I(v)?v:+v!=0;const l=v.toLowerCase();return l=='true'?true:l=='false'?false:V};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Y=(a,b)=>a!=null&&b!=null&&!I(a)&&!I(b)&&K(a)==K(b);
const O=(a,b)=>{if(a==null||b==null){if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const r=K(a),q=K(b);if(r!=q)return r<q?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const G=(y,m,d)=>{const t=new Date(0);return t.setUTCFullYear(y,m-1,d)/864e5};
const EP=G(1899,12,30);
const fv=v=>I(v)?v.e:v==null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function PS(s){X.lastIndex=0;let t;const nx=()=>{t=X.exec(s)};nx();
const q=v=>t&&t[5]==v;
const R=[];
function prim(){const w=t;nx();
if(w[1]!=null)return['l',+w[1]];
if(w[2]!=null)return['l',w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]!=null){const p=w[3].replaceAll('$','').split(':'),a=[p[0].charCodeAt(0)-64,+p[0].slice(1)];if(p.length==1){const g=['g',a[0],a[1],a[0],a[1],1];R.push(g);return g}const b=[p[1].charCodeAt(0)-64,+p[1].slice(1)];const g=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];R.push(g);return g}
if(w[4]!=null){const d=w[4].toUpperCase();if(q('(')){nx();const a=[];if(!q(')'))for(;;){a.push(pr(0));if(q(',')){nx();continue}break}if(q(')'))nx();return['f',d,a]}if(d=='TRUE')return['l',true];if(d=='FALSE')return['l',false];return['n',d]}
if(w[5]=='('){const a=pr(0);if(q(')'))nx();return a}
throw 0}
function nud(){if(q('-')||q('+')){const o=t[5];nx();return['e',o,pr(6)]}const a=prim();let r=a;for(;q('%');){nx();r=['p',r]}return r}
function pr(b){let a=nud();for(;;){if(!t||BP[t[5]]==null||BP[t[5]]<b)break;const o=t[5];nx();a=['b',o,a,pr(BP[o]+1)]}return a}
const a=pr(0);a.G=R;return a}
function SH(cl){
const at=new Map();
for(const x of cl){const f=x.content[0]=='=';let a=null,v;if(f)a=PS(x.content.slice(1));else{const s=x.content;v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}at.set(x.r*32+x.c,{...x,f,a,v})}
const fl=[...at.values()].filter(x=>x.f);
const dp=new Map();
for(const x of fl){const d=[];for(const g of x.a.G){if(g[5]){const y=at.get(g[2]*32+g[1]);if(y&&y.f)d.push(y)}else for(const y of fl)if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])d.push(y)}dp.set(x,d)}
const CI=new Set();
const cy=(f,x,s)=>{for(const g of dp.get(x))if(g==f||!s.has(g)&&s.add(g)&&cy(f,g,s))return 1;return 0};
for(const x of fl)if(cy(x,x,new Set()))CI.add(x);
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return C;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const rt=n=>n[0]=='g'?n.slice(1,5):null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nb=a=>{const o=[];for(const n of a){const q=rt(n);if(q){for(const v of cs(q)){if(I(v))return v;if(typeof v=='number')o.push(v)}}else{const v=T(ev(n));if(I(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!Y(x,v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
return cl.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+fv(cv(x.c,x.r))).join('\n')+'\n'}
