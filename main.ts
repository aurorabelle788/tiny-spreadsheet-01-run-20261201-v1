import*as f from'fs';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},
isE=v=>v?.e!==undefined,
TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(src){const ts=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);let i=0;
const op=v=>ts[i]&&ts[i][5]===v,
bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=[6,ts[i++][5],a,n()];return a;},
prim=()=>{const t=ts[i++];
if(t[1]!==undefined)return[0,+t[1]];
if(t[2]!==undefined)return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const z=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),p=z[0],q=z[1];return q?[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:[1,p[0],p[1]];}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[3,w,a];}if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];return[0,N];}
const e=cmp();i++;return e;},
un=()=>{let a=op('-')||op('+')?[4,ts[i++][5],un()]:prim();for(;op('%');i++)a=[5,a];return a;},
cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((n,o)=>bin(n,o),un);
return cmp();}
const cn=c=>c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function evaluate(text){const mp={};
for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,t),co=l.slice(t+1),f=co[0]==='=';mp[r*32+c]={ref:l.slice(0,t),c,r,f,a:f?parse(co.slice(1)):null,v:f?undefined:cn(co)};}
const fs=Object.values(mp).filter(x=>x.f);
const fin=x=>isFinite(x)?x:U,
vs=new Set(),
cv=(c,r)=>{const x=mp[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(vs.has(x))return C;vs.add(x);x.v=ev(x.a)??0;vs.delete(x);return x.v;},
NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
cx=(v,k)=>{if(isE(v))return v;
if(k===0){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;const m=NT.exec(v);return m===null?V:m[2]==='%'?+m[1]/100:+m[1];}
if(k===1){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);}
if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return!!v;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V;},
bd=v=>typeof v=='number'?0:typeof v=='string'?'':false,
ky=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,+v],
ord=(a,b)=>{if(a===null)a=bd(b);else if(b===null)b=bd(a);const x=ky(a),y=ky(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);},
rc=n=>!n?null:n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null,
cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;},
nums=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=cx(ev(x),0);if(isE(v))return v;o.push(v);}}return o;},
lk=(v,l,t)=>{const q=ky(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x))continue;const y=ky(x);if(y[0]!==q[0])continue;const o=y[1]<q[1]?-1:y[1]>q[1]?1:0;if(t===0){if(o===0)return k;continue;}if(t===1?o<=0:o>=0)f=k;else break;}return f;},
wi=x=>{const v=cx(ev(x),0);return isE(v)?v:Math.trunc(v);},
ag=(a,f)=>{const x=nums(a);return isE(x)?x:f(x);},
sm=x=>x.reduce((s,v)=>s+v,0),
F={SUM:a=>ag(a,x=>fin(sm(x))),AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q!==null)return n+cs(q).filter(v=>typeof v=='number').length;const v=ev(x);return n+(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(cx(v,0)))?1:0);},0),
IF:a=>{if(a.length<2||a.length>3)return V;const c=cx(ev(a[0]),2);if(isE(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(q===null)return V;const c=wi(a[2]);if(isE(c))return c;const ap=a.length<4||cx(ev(a[3]),2);if(isE(ap))return ap;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return A;return cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(q===null)return V;let r=wi(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wi(a[2]);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(q===null)return V;let t=1;if(a.length===3){t=wi(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cs(q):[ev(x)]){const t=cx(v,1);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(a.length!==1)return V;const t=cx(ev(a[0]),1);return isE(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return V;const p=a.map(wi);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return U;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(a.length<1||a.length>2)return V;const t=cx(ev(a[0]),1);if(isE(t))return t;const n=a.length===2?wi(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(a.length!==1)return V;let n=cx(ev(a[0]),0);if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
function ev(n){if(!n)return V;const k=n[0];
if(k===0)return n[1];
if(k===1)return cv(n[1],n[2]);
if(k===2)return V;
if(k===3){const g=F[n[1]];return g?g(n[2]):N;}
if(k===4){const v=ev(n[2]);if(n[1]==='+')return v;const x=cx(v,0);return isE(x)?x:-x||0;}
if(k===5){const x=cx(ev(n[1]),0);return isE(x)?x:x/100;}
return bn(n[1],ev(n[2]),ev(n[3]));}
function bn(o,a,b){if(o==='&'){const s=cx(a,1);if(isE(s))return s;const t=cx(b,1);return isE(t)?t:s+t;}
if(/^[=<>]/.test(o)){if(isE(a))return a;if(isE(b))return b;const x=ord(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0;}
const x=cx(a,0);if(isE(x))return x;const y=cx(b,0);if(isE(y))return y;
if(o==='/')return y===0?D:fin(x/y);
if(o==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:fin(p);}
return fin(o==='+'?x+y:o==='-'?x-y:x*y);}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
return fs.map(x=>x.ref+'\t'+fv(cv(x.c,x.r))+'\n').join('');}
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of f.readdirSync(I)){f.mkdirSync(`${O}/${id}`,{recursive:true});f.writeFileSync(`${O}/${id}/values.txt`,evaluate(f.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));}
