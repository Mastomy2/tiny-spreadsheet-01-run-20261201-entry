import{readdirSync as a,readFileSync as b,mkdirSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[D,V,R,U,K,E,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const ie=v=>v?.e;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function parse(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]];}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
const e=cmp();i++;return e;};
const u=()=>{if(op('-')||op('+'))return['n',t[i++][5],u()];let a=prim();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
function wb(text){const S=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]==='='){try{x.a=parse(s.slice(1))}catch{x.a=['l',V]}x.f=1;ord.push(ref);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(r*32+c,x);}
const busy=new Set();
const get=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(busy.has(x))return C;if(x.v===undefined){busy.add(x);x.v=ev(x.a)??0;busy.delete(x);}return x.v;};
const fin=x=>Number.isFinite(x)?x:E;
const N=v=>typeof v=='number'?v:v==null?0:ie(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const Bo=v=>typeof v=='boolean'?v:ie(v)?v:v==null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}
return a<b?-1:a>b?1:0;};
const rct=n=>n[0]==='g'?n[1]:null;
const rc=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rct(n);if(q){for(const v of rc(q)){if(ie(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(ie(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||ie(x)||rk(x)!==rk(v))continue;const o=cm(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const W2=v=>ie(v)?v:Math.trunc(v);
const ar=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
const agg=(a,f)=>{const x=nums(a);return ie(x)?x:f(x);};
const sum=a=>a.reduce((s,y)=>s+y,0);
const side=l=>ar(a=>{const t=T(ev(a[0]));if(ie(t))return t;const n=a.length===2?W2(N(ev(a[1]))):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);},1,2);
const part=k=>ar(a=>{let n=N(ev(a[0]));if(ie(n))return n;n|=0;if(n<61||n>2958465)return E;const t=new Date(n*864e5-2209161600000);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];},1,1);
const F={SUM:a=>agg(a,x=>fin(sum(x))),AVERAGE:a=>agg(a,x=>x.length?fin(sum(x)/x.length):D),MIN:a=>agg(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),MAX:a=>agg(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),COUNT:a=>{let n=0;for(const t of a){const q=rct(t);if(q){for(const v of rc(q))if(typeof v=='number')n++;}else{const v=ev(t);n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!ie(N(v))?1:0;}}return n;},IF:ar(a=>{const c=Bo(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},2,3),VLOOKUP:ar(a=>{const v=ev(a[0]);if(ie(v))return v;if(v==null)return K;const q=rct(a[1]);if(!q)return V;const c=W2(N(ev(a[2])));if(ie(c))return c;const p=a.length===4?Bo(ev(a[3])):true;if(ie(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,rc([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?K:get(q[0]+c-1,q[1]+k);},3,4),INDEX:ar(a=>{const q=rct(a[0]);if(!q)return V;let r=W2(N(ev(a[1])));if(ie(r))return r;let c=1;if(a.length===3){c=W2(N(ev(a[2])));if(ie(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1);},2,3),MATCH:ar(a=>{const v=ev(a[0]);if(ie(v))return v;if(v==null)return K;const q=rct(a[1]);if(!q)return V;let t=1;if(a.length===3){t=W2(N(ev(a[2])));if(ie(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return K;const k=lk(v,rc(q),t);return k<0?K:k+1;},2,3),CONCAT:a=>{let s='';for(const t of a){const q=rct(t);for(const v of q?rc(q):[ev(t)]){const x=T(v);if(ie(x))return x;s+=x;}}return s;},LEFT:side(1),RIGHT:side(0),LEN:ar(a=>{const t=T(ev(a[0]));return ie(t)?t:t.length;},1,1),DATE:ar(a=>{const p=a.map(t=>W2(N(ev(t)))),x=p.find(ie);if(x)return x;const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return E;const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465?E:s;},3,3),YEAR:part(0),MONTH:part(1),DAY:part(2)};
const B=(o,a,b)=>{if(o==='&'){const s=T(a);if(ie(s))return s;const t=T(b);return ie(t)?t:s+t;}
if(o==='^'||o>='*'&&o<='/'){const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
if(o==='/')return y===0?D:fin(x/y);
if(x===0&&y===0)return E;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?E:fin(p);}
if(ie(a))return a;if(ie(b))return b;const r=cm(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g'){const q=n[1];return q[0]===q[2]&&q[1]===q[3]?get(q[0],q[1]):V;}
if(k==='m')return U;
if(k==='n'){const v=ev(n[2]);return n[1]==='+'?v:(x=>ie(x)?x:x===0?0:-x)(N(v));}
if(k==='p'){const x=N(ev(n[1]));return ie(x)?x:x/100;}
if(k==='f'){const f=F[n[1]];return typeof f=='function'?f(n[2]):U;}
return B(n[1],ev(n[2]),ev(n[3]));}
const fmt=v=>ie(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v||0);
return ord.map(ref=>`${ref}\t${fmt(get(at(ref)[0],at(ref)[1]))}\n`).join('');}
for(const id of a(I).sort()){c(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',wb(b(I+'/'+id+'/workbook.txt','utf8')));}
