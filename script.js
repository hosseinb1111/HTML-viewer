/* ---------- utils ---------- */
const $=s=>document.querySelector(s);
const MOD=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl+';
document.querySelectorAll('.mod').forEach(k=>k.textContent=MOD);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtSize=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(n<10240?1:0)+' K':n<1073741824?(n/1048576).toFixed(1)+' M':(n/1073741824).toFixed(2)+' G';
const fmtDur=s=>{if(!isFinite(s))return'';s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0')};
const dirname=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'';
const extOf=n=>{const m=/\.([^.\/]+)$/.exec(n);return m?m[1].toLowerCase():''};
let msgT;const say=m=>{$('#msg').textContent=m;clearTimeout(msgT);msgT=setTimeout(()=>$('#msg').textContent='',2600)};
const tabKey=ev=>{if(ev.key==='Tab'){ev.preventDefault();const t=ev.target;t.setRangeText('  ',t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input'))}};
const isMobile=()=>matchMedia('(max-width:720px)').matches;

async function copyText(t){
  try{await navigator.clipboard.writeText(t)}
  catch{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch{}ta.remove()}
}

const EXT={html:'html',htm:'html',xhtml:'html',
css:'code',scss:'code',less:'code',js:'code',mjs:'code',cjs:'code',jsx:'code',ts:'code',tsx:'code',vue:'code',py:'code',rb:'code',php:'code',java:'code',kt:'code',swift:'code',c:'code',h:'code',cpp:'code',hpp:'code',cc:'code',cs:'code',go:'code',rs:'code',sh:'code',bash:'code',zsh:'code',ps1:'code',sql:'code',xml:'code',yaml:'code',yml:'code',toml:'code',ini:'code',env:'code',conf:'code',lua:'code',r:'code',dart:'code',
txt:'text',log:'text',gitignore:'text',license:'text','':'text',
json:'json',jsonc:'json',map:'json',md:'md',markdown:'md',mdx:'md',csv:'table',tsv:'table',
png:'image',jpg:'image',jpeg:'image',gif:'image',webp:'image',bmp:'image',ico:'image',avif:'image',svg:'svg',
mp4:'video',webm:'video',mov:'video',m4v:'video',ogv:'video',mp3:'audio',wav:'audio',flac:'audio',m4a:'audio',aac:'audio',ogg:'audio',opus:'audio',
pdf:'pdf',ttf:'font',otf:'font',woff:'font',woff2:'font'};
/* explicit MIME types: browsers often leave File.type empty (or wrong) which breaks blob URLs, data URLs and new tabs */
const MIME={html:'text/html',htm:'text/html',xhtml:'application/xhtml+xml',css:'text/css',js:'text/javascript',mjs:'text/javascript',cjs:'text/javascript',
json:'application/json',jsonc:'application/json',map:'application/json',md:'text/markdown',markdown:'text/markdown',txt:'text/plain',csv:'text/csv',tsv:'text/tab-separated-values',xml:'application/xml',
png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',bmp:'image/bmp',ico:'image/x-icon',avif:'image/avif',svg:'image/svg+xml',
mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',m4v:'video/mp4',ogv:'video/ogg',mp3:'audio/mpeg',wav:'audio/wav',flac:'audio/flac',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',opus:'audio/ogg',
pdf:'application/pdf',ttf:'font/ttf',otf:'font/otf',woff:'font/woff',woff2:'font/woff2'};
const KC={html:'#e8734a',code:'#5b9cf5',text:'#9a9a9a',json:'#a3c85a',md:'#b48ef0',table:'#4cbf7a',image:'#ea6fa3',svg:'#f088b9',video:'#ef5f6f',audio:'#3bbcae',pdf:'#e05555',font:'#f27b8f',bin:'#7a7a7a'};
const LANGOF={js:'js',mjs:'js',cjs:'js',jsx:'js',ts:'js',tsx:'js',vue:'html',php:'js',dart:'js',py:'py',rb:'py',lua:'py',r:'py',c:'c',h:'c',cpp:'c',hpp:'c',cc:'c',cs:'c',swift:'c',kt:'c',java:'java',go:'go',rs:'rs',sh:'sh',bash:'sh',zsh:'sh',ps1:'sh',env:'conf',sql:'sql',json:'json',jsonc:'json',map:'json',css:'css',scss:'css',less:'css',html:'html',htm:'html',xhtml:'html',xml:'html',svg:'html',yaml:'conf',yml:'conf',toml:'conf',ini:'conf',conf:'conf',gitignore:'conf'};

/* ---------- highlighting ---------- */
const KW={
js:'abstract arguments as async await break case catch class const continue debugger default delete do else enum export extends finally for from function get if implements import in instanceof interface let new of package private protected public return set static super switch this throw try typeof var void while with yield type declare namespace readonly keyof echo fn',
py:'and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case self end do then local function require module',
c:'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while class namespace template typename using public private protected virtual override new delete this bool nullptr include define ifdef ifndef endif pragma var val fun let func guard in is as',
go:'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var',
rs:'as break const continue crate else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while dyn async await',
sh:'if then else elif fi for while do done case esac function in return exit export local echo set unset source alias',
sql:'select from where insert into values update set delete create table drop alter add index join left right inner outer on as and or not null primary key foreign references group by order having limit offset union distinct exists between like in is case when then else end with',
java:'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws transient try void volatile while var record'};
const LIT='true false null undefined None True False NaN Infinity nil';
const sp=(t,s)=>s.split('\n').map(p=>p?(t?`<span class="tk-${t}">${esc(p)}</span>`:esc(p)):'').join('\n');
const _rules={};
function rules(lang){
  if(_rules[lang])return _rules[lang];const r=[];const kw=KW[lang];
  if(['py','sh','conf'].includes(lang))r.push({t:'cm',re:/#.*/y});
  if(lang==='sql')r.push({t:'cm',re:/--.*/y});
  if(!['py','sh','conf'].includes(lang))r.push({t:'cm',re:/\/\/.*|\/\*[\s\S]*?\*\//y});
  if(lang==='py')r.push({t:'str',re:/("""|''')[\s\S]*?\1/y});
  if(lang==='json')r.push({t:'key',re:/"(?:[^"\\\n]|\\.)*"(?=\s*:)/y});
  r.push({t:'str',re:/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/y});
  if(lang==='py')r.push({t:'dec',re:/@[\w.]+/y});
  if(lang==='sh')r.push({t:'dec',re:/\$\{?[\w@#?*]+\}?/y});
  if(lang==='css')r.push({t:'dec',re:/@[\w-]+|![\w-]+/y},{t:'sel',re:/[.#:&]?[\w-]+(?=[^{};]*\{)/y},{t:'prop',re:/[\w-]+(?=\s*:)/y},{t:'num',re:/#[0-9a-fA-F]{3,8}\b/y});
  if(lang==='conf')r.push({t:'sel',re:/^\s*\[[^\]\n]*\]/my},{t:'prop',re:/^[ \t-]*[\w."'-]+(?=\s*[:=])/my});
  r.push({t:'num',re:/\b0x[\da-fA-F]+\b|\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?[a-zA-Z%]*/y});
  if(kw)r.push({t:'kw',re:new RegExp('\\b(?:'+kw.split(' ').join('|')+')\\b',lang==='sql'?'yi':'y')});
  r.push({t:'lit',re:new RegExp('\\b(?:'+LIT.split(' ').join('|')+')\\b','y')});
  if(!['css','conf'].includes(lang))r.push({t:'fn',re:/[A-Za-z_$][\w$]*(?=\s*\()/y});
  r.push({t:'pun',re:/[{}[\]()<>;,.=+\-*/%!&|^~?:]+/y});
  r.push({t:'',re:/[\w$]+|\s+|[\s\S]/y});
  return _rules[lang]=r;
}
function tokenize(src,rs){
  let out='',i=0;
  while(i<src.length){let m=null,t='';for(const r of rs){r.re.lastIndex=i;const mm=r.re.exec(src);if(mm&&mm[0].length){m=mm;t=r.t;break}}
    if(m){out+=sp(t,m[0]);i+=m[0].length}else{out+=esc(src[i]);i++}}
  return out;
}
function hlTag(t){
  const m=/^(<\/?)([\w:-]+)([\s\S]*?)(\/?>)$/.exec(t);if(!m)return esc(t);
  const attrs=m[3].replace(/([^\s=\/>]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)|([^\s\/>]+)/g,(a,n,e,v,solo)=>solo?sp('attr',solo):sp('attr',n)+esc(e)+sp('str',v));
  return sp('pun',m[1])+sp('tag',m[2])+attrs+sp('pun',m[4]);
}
function hlHtml(src){
  let out='',i=0,m;const re=/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<[!?][^>]*>|<\/?[\w:-]+(?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>/g;
  while((m=re.exec(src))){
    out+=esc(src.slice(i,m.index));const t=m[0];
    out+=t.startsWith('<!--')?sp('cm',t):/^<[!?]/.test(t)?sp('dec',t):hlTag(t);
    i=re.lastIndex;
    const nm=/^<(script|style)\b/i.exec(t);
    if(nm&&!t.endsWith('/>')){const tag=nm[1].toLowerCase();const close=src.toLowerCase().indexOf('</'+tag,i);const end=close<0?src.length:close;
      out+=tokenize(src.slice(i,end),rules(tag==='script'?'js':'css'));i=end;re.lastIndex=end}
  }
  return out+esc(src.slice(i));
}
const highlight=(src,lang)=>!lang?esc(src):lang==='html'?hlHtml(src):tokenize(src,rules(lang));

/* ---------- markdown ---------- */
const safeHref=h=>/^javascript:/i.test(h)?'#':h;
function mdInline(s){
  s=esc(s);const codes=[];
  s=s.replace(/`([^`]+)`/g,(m,c)=>`\u0000${codes.push(`<code>${c}</code>`)-1}\u0000`);
  s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g,(m,a,u)=>`<img alt="${a}" src="${safeHref(u)}">`);
  s=s.replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g,(m,t,u)=>`<a href="${safeHref(u)}" target="_blank" rel="noopener">${t}</a>`);
  s=s.replace(/\*\*(.+?)\*\*|__(.+?)__/g,(m,a,b)=>`<strong>${a||b}</strong>`);
  s=s.replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g,'$1<em>$2</em>').replace(/(^|[^_\w])_(?!\s)(.+?)_(?!\w)/g,'$1<em>$2</em>');
  s=s.replace(/~~(.+?)~~/g,'<del>$1</del>');
  s=s.replace(/(^|\s)(https?:\/\/[^\s<]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  s=s.replace(/ {2,}\n/g,'<br>');
  return s.replace(/\u0000(\d+)\u0000/g,(m,i)=>codes[i]);
}
function md(src){
  const lines=src.replace(/\r\n?/g,'\n').split('\n');let out='',i=0,m;
  const isBlock=l=>/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|\s*\|)/.test(l)||/^\s*([-*_])(\s*\1){2,}\s*$/.test(l);
  const indentOf=l=>l.match(/^\s*/)[0].length;
  const ALIAS={javascript:'js',typescript:'js',python:'py',bash:'sh',shell:'sh',console:'sh',cpp:'c',csharp:'c',rust:'rs',golang:'go'};
  while(i<lines.length){
    const l=lines[i];
    if(/^\s*$/.test(l)){i++;continue}
    if((m=/^\s*```(\w*)/.exec(l))){let j=i+1,buf=[];while(j<lines.length&&!/^\s*```/.test(lines[j]))buf.push(lines[j++]);const k=m[1].toLowerCase();out+=`<pre><code>${highlight(buf.join('\n'),LANGOF[k]||ALIAS[k])}</code></pre>`;i=j+1;continue}
    if((m=/^(#{1,6})\s+(.*)/.exec(l))){out+=`<h${m[1].length}>${mdInline(m[2].replace(/\s#+$/,''))}</h${m[1].length}>`;i++;continue}
    if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)){out+='<hr>';i++;continue}
    if(/^\s*>/.test(l)){let buf=[];while(i<lines.length&&/^\s*>/.test(lines[i]))buf.push(lines[i++].replace(/^\s*>\s?/,''));out+=`<blockquote>${md(buf.join('\n'))}</blockquote>`;continue}
    if(/^\s*[-*+]\s+/.test(l)||/^\s*\d+\.\s+/.test(l)){
      const ol=/^\s*\d+\./.test(l);const ind=indentOf(l);
      /* items must sit at exactly this indent, so deeper bullets nest instead of flattening */
      const re=new RegExp('^\\s{'+ind+'}'+(ol?'\\d+\\.':'[-*+]')+'\\s+');const items=[];
      while(i<lines.length&&re.test(lines[i])){
        let it=lines[i++].replace(re,''),sub=[];
        while(i<lines.length&&/\S/.test(lines[i])&&indentOf(lines[i])>ind&&!re.test(lines[i]))sub.push(lines[i++].slice(ind));
        items.push([it,sub.join('\n')]);
      }
      out+=`<${ol?'ol':'ul'}>`+items.map(([it,sub])=>{const task=/^\[([ xX])\]\s+/.exec(it);const inner=(task?`<input type="checkbox" disabled ${task[1]!==' '?'checked':''}> `+mdInline(it.slice(task[0].length)):mdInline(it))+(sub?md(sub):'');return`<li${task?' class="task"':''}>${inner}</li>`}).join('')+`</${ol?'ol':'ul'}>`;continue}
    if(/^\s*\|.*\|\s*$/.test(l)&&i+1<lines.length&&/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(lines[i+1])){
      const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());const head=cells(l);const al=cells(lines[i+1]).map(a=>/^:-+:$/.test(a)?'center':/-+:$/.test(a)?'right':'left');i+=2;const rows=[];
      while(i<lines.length&&/^\s*\|/.test(lines[i]))rows.push(cells(lines[i++]));
      out+=`<table><thead><tr>${head.map((h,k)=>`<th style="text-align:${al[k]}">${mdInline(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,k)=>`<td style="text-align:${al[k]||'left'}">${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;continue}
    const buf=[lines[i++]];while(i<lines.length&&!/^\s*$/.test(lines[i])&&!isBlock(lines[i]))buf.push(lines[i++]);
    out+=`<p>${mdInline(buf.join('\n'))}</p>`;
  }
  return out;
}

/* ---------- state ---------- */
let prefs={};try{prefs=JSON.parse(localStorage.getItem('viewer-prefs')||'{}')}catch{}
const save=()=>{try{localStorage.setItem('viewer-prefs',JSON.stringify(prefs))}catch{}};
document.documentElement.dataset.theme=prefs.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
let files=[],cur=null,nextId=1,filter='',seq=0;

class Entry{
  constructor(file,path){this.id=nextId++;this.file=file;this.path=path.replace(/^\/+/,'');this.name=file.name;this.size=file.size;this.mtime=file.lastModified;this.dirty=false;this._type()}
  _type(){this.ext=extOf(this.name);this.kind=EXT[this.ext]||'bin';this.lang=LANGOF[this.ext];this.mime=MIME[this.ext]||this.file.type||'application/octet-stream'}
  /* blob URL with a guaranteed MIME type, so images/svg/pdf/video/new-tab all work */
  get url(){return this._url||(this._url=URL.createObjectURL(new Blob([this.file],{type:this.mime})))}
  async text(){if(this._text==null)this._text=await this.file.text();return this._text}
  async dataURL(){if(!this._data){const b=new Blob([this.file],{type:this.mime});this._data=await new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=()=>j(fr.error);fr.readAsDataURL(b)})}return this._data}
  async isText(){if(this._isText!=null)return this._isText;const b=new Uint8Array(await this.file.slice(0,8192).arrayBuffer());let ok=!b.includes(0);if(ok){try{new TextDecoder('utf-8',{fatal:true}).decode(b.slice(0,Math.max(0,b.length-4)))}catch{ok=false}}return this._isText=ok}
  revoke(){if(this._url)URL.revokeObjectURL(this._url);this._url=null;this._data=null}
  setText(t){this.revoke();this.file=new File([t],this.name,{type:this.file.type||'text/plain',lastModified:Date.now()});this._text=t;this._isText=true;this.size=this.file.size;this.mtime=this.file.lastModified;this.dirty=true}
  rename(n){this.revoke();this.name=n;const d=dirname(this.path);this.path=(d?d+'/':'')+n;this.file=new File([this.file],n,{type:this.file.type,lastModified:this.file.lastModified});this._type();this.dirty=true}
}
const sortFiles=()=>files.sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true,sensitivity:'base'}));
function addFiles(list){
  const added=[];
  for(const{file,path}of list){if(!file)continue;const e=new Entry(file,path);const ix=files.findIndex(f=>f.path===e.path);if(ix>=0){files[ix].revoke();files[ix]=e}else files.push(e);added.push(e)}
  sortFiles();renderList();setStatus();
  if(added.length){openFile(added.find(f=>/^index\.html?$/i.test(f.name))||added[0]);say(`added ${added.length}`)}
}
function newHtml(){
  let n=1,name='untitled.html';while(files.some(f=>f.path===name))name=`untitled-${++n}.html`;
  const t='<!doctype html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>Untitled</title>\n  <style>\n    body { font-family: sans-serif; margin: 2rem; }\n  </style>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>\n';
  const e=new Entry(new File([t],name,{type:'text/html',lastModified:Date.now()}),name);e.dirty=true;
  files.push(e);sortFiles();renderList();setStatus();openFile(e,'edit');
}
const findByPath=p=>{p=p.replace(/^\/+/,'');let e=files.find(f=>f.path===p);if(e)return e;const lp=p.toLowerCase();e=files.find(f=>f.path.toLowerCase()===lp);if(e)return e;return files.filter(f=>f.path.toLowerCase().endsWith('/'+lp)).sort((a,b)=>a.path.length-b.path.length)[0]};
function resolvePath(base,rel){rel=rel.split(/[?#]/)[0];try{rel=decodeURIComponent(rel)}catch{}const parts=rel.startsWith('/')?[]:base?base.split('/'):[];for(const s of rel.replace(/^\/+/,'').split('/')){if(s==='..')parts.pop();else if(s!=='.'&&s!=='')parts.push(s)}return parts.join('/')}
const download=e=>{const a=document.createElement('a');a.href=e.url;a.download=e.name;a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),0);e.dirty=false;renderList();say('saved')};

/* ---------- open in new tab ---------- */
const mkBlobUrl=(s,t)=>URL.createObjectURL(new Blob([s],{type:t}));
async function mdPage(e){
  const css='body{font:16px/1.7 Georgia,"Iowan Old Style",serif;max-width:740px;margin:40px auto;padding:0 20px;color:#1c1b18}pre{background:#f3f0ea;padding:12px 14px;overflow:auto;border-radius:8px}code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.9em}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:5px 10px}blockquote{margin:1em 0;padding:.1em 1em;border-left:3px solid #b7472a;color:#555}';
  const d=new DOMParser().parseFromString(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(e.name)}</title><style>${css}</style><body>${md(await e.text())}`,'text/html');
  for(const img of d.querySelectorAll('img')){const s=img.getAttribute('src');if(s&&!/^(https?:|data:|#)/i.test(s)){const f=findByPath(resolvePath(dirname(e.path),s));if(f)img.setAttribute('src',await f.dataURL())}}
  return'<!doctype html>\n'+d.documentElement.outerHTML;
}
/* builds a URL that a fresh browser tab can load for any file kind */
async function tabUrl(e){
  if(e.kind==='html')return mkBlobUrl(await inlineAssets(await e.text(),e),'text/html;charset=utf-8');
  if(e.kind==='md')return mkBlobUrl(await mdPage(e),'text/html;charset=utf-8');
  if(['code','text','json','table'].includes(e.kind)||(e.kind==='bin'&&await e.isText()))return mkBlobUrl(await e.text(),'text/plain;charset=utf-8');
  return e.url;
}
/* the tab is opened synchronously (keeps the click's user-activation, avoids popup blockers), then filled in */
async function openInTab(e){
  const w=window.open('about:blank','_blank');
  if(!w){say('popup blocked — allow popups for this page');return}
  try{w.document.title='opening…'}catch{}
  try{w.location.href=await tabUrl(e)}
  catch(err){console.error(err);try{w.close()}catch{}say('could not open: '+err.message)}
}

/* ---------- sidebar ---------- */
const visible=()=>{const f=filter.toLowerCase();return files.filter(e=>!f||e.path.toLowerCase().includes(f))};
const dot=k=>`<i class="k" style="--k:${KC[k]}"></i>`;
function renderList(){
  const L=$('#side');const shown=visible();const rs='<div id="rs"></div>';
  if(!files.length){L.innerHTML=rs+'<div class="hint">nothing here yet</div>';bindResize();return}
  if(!shown.length){L.innerHTML=rs+'<div class="hint">no matches</div>';bindResize();return}
  L.innerHTML=rs+shown.map(e=>`<div class="fi${e===cur?' on':''}" data-id="${e.id}" title="${esc(e.path)}">${dot(e.kind)}<span class="nm">${esc(e.name)}${e.dirty?'<span class="dirty">•</span>':''}${dirname(e.path)?`<span class="dir">${esc(dirname(e.path))}</span>`:''}</span><span class="sz">${fmtSize(e.size)}</span><button class="x" data-x="${e.id}" title="remove">×</button></div>`).join('');
  bindResize();const s=L.querySelector('.on');if(s)s.scrollIntoView({block:'nearest'});
}
$('#side').onclick=e=>{const x=e.target.closest('[data-x]');if(x){removeFile(+x.dataset.x);return}const it=e.target.closest('.fi');if(it)openFile(files.find(f=>f.id===+it.dataset.id))};
function removeFile(id){const ix=files.findIndex(f=>f.id===id);if(ix<0)return;const[e]=files.splice(ix,1);e.revoke();if(cur===e){cur=null;const n=files[Math.min(ix,files.length-1)];n?openFile(n):showEmpty()}renderList();setStatus()}
$('#q').oninput=e=>{filter=e.target.value;renderList()};
function setStatus(extra){
  $('#stL').textContent=files.length?`${files.length} file${files.length!==1?'s':''} · ${fmtSize(files.reduce((a,f)=>a+f.size,0))}`:'';
  $('#stR').textContent=cur?[cur.path,fmtSize(cur.size),cur.mime,extra].filter(Boolean).join('  ·  '):'';
}
/* resizable sidebar */
const main=$('#main');if(prefs.sw)main.style.setProperty('--sw',prefs.sw+'px');
function bindResize(){const rs=$('#rs');if(!rs)return;let on=false;
  rs.onpointerdown=ev=>{on=true;rs.setPointerCapture(ev.pointerId);document.body.style.cursor='col-resize';document.body.style.userSelect='none'};
  rs.onpointermove=ev=>{if(!on)return;const w=Math.min(540,Math.max(170,ev.clientX));main.style.setProperty('--sw',w+'px');prefs.sw=w};
  rs.onpointerup=rs.onpointercancel=()=>{if(on){on=false;document.body.style.cursor='';document.body.style.userSelect='';save()}}}

/* ---------- viewer ---------- */
const TB=$('#tb'),C=$('#content');
const tb=h=>{TB.innerHTML=h};
const modes=(id,opts,on)=>`<span class="modes" id="${id}">${opts.map(o=>`<button class="b${o===on?' on':''}" data-v="${o}">${o}</button>`).join('')}</span>`;
function bindModes(id,fn){const s=$('#'+id);if(!s)return;s.onclick=e=>{const b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v)}}
const common=`<button class="b" id="bRename">Rename</button><button class="b" id="bDl">Download</button>`;
const cp=`<button class="b" id="bCp">Copy</button>`,tab=`<button class="b" id="bTab">Open in tab</button>`;
function bindCommon(e,modeFn){
  const dl=$('#bDl');if(dl)dl.onclick=()=>download(e);
  const c=$('#bCp');if(c)c.onclick=async()=>{await copyText(await e.text());say('copied')};
  const rn=$('#bRename');if(rn)rn.onclick=()=>{const n=prompt('New name',e.name);if(n&&n.trim()&&n.trim()!==e.name){e.rename(n.trim());sortFiles();renderList();openFile(e,modeFn&&modeFn())}};
  const nt=$('#bTab');if(nt)nt.onclick=()=>openInTab(e);
}
function showEmpty(){
  TB.innerHTML='';C.className='homebg';
  C.innerHTML=`<div class="home">
    <h1>Drop <em>anything</em> here.</h1>
    <p>Files, folders, pasted text, screenshots. HTML renders with its local scripts, styles and images resolved; text files can be edited in place. Nothing leaves this tab.</p>
    <div class="acts"><a href="#" class="pri" data-a="open">Open files</a><a href="#" data-a="folder">Open a folder</a><a href="#" data-a="new">Write HTML</a></div>
    <div class="keys">
      <div>Open files<span><kbd>${MOD}O</kbd></span></div>
      <div>New HTML document<span><kbd>${MOD}N</kbd></span></div>
      <div>Jump to file<span><kbd>${MOD}K</kbd></span></div>
      <div>Download current<span><kbd>${MOD}S</kbd></span></div>
      <div>Toggle list<span><kbd>${MOD}B</kbd></span></div>
      <div>Filter list<span><kbd>/</kbd></span></div>
      <div>Next / previous<span><kbd>↑</kbd><kbd>↓</kbd></span></div>
      <div>Remove current<span><kbd>Del</kbd></span></div>
    </div>
    <div class="types">html · css · js · ts · py · go · rs · c · java · sh · sql · yaml · md · json · csv · png · jpg · gif · webp · svg · mp4 · webm · mp3 · wav · pdf · ttf · woff · anything else as hex</div>
  </div>`;
  C.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;e.preventDefault();({open:()=>$('#fIn').click(),folder:()=>$('#dIn').click(),new:newHtml})[a.dataset.a]()};
  setStatus();
}
function mountEditor(e,after){
  C.innerHTML='<textarea class="ed" spellcheck="false"></textarea>';const ta=C.firstChild;let tm;
  e.text().then(t=>{if(cur!==e)return;ta.value=t;ta.focus()});
  ta.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{e.setText(ta.value);renderList();setStatus();after&&after()},300)};
  ta.onkeydown=tabKey;return ta;
}
async function openFile(e,force){
  if(!e)return;cur=e;const my=++seq;renderList();setStatus();C.onclick=null;C.className='';
  main.classList.remove('mshow');
  C.innerHTML='';TB.innerHTML='';
  let kind=e.kind;if(kind==='bin'&&await e.isText())kind='text';
  if(my!==seq)return;
  try{
    switch(kind){
      case'html':await viewHtml(e,force);break;
      case'code':case'text':await viewCode(e,force);break;
      case'json':await viewJson(e,force);break;
      case'md':await viewMd(e,force);break;
      case'table':await viewTable(e,force);break;
      case'image':viewImage(e);break;
      case'svg':await viewSvg(e,force);break;
      case'video':viewVideo(e);break;
      case'audio':viewAudio(e);break;
      case'pdf':viewPdf(e);break;
      case'font':await viewFont(e);break;
      default:await viewHex(e);
    }
  }catch(err){console.error(err);C.innerHTML=`<div class="note">could not display: ${esc(err.message)}</div>`}
  /* views with a mode switch bind their own toolbar (so Rename keeps the mode); the rest bind here */
  if(my===seq&&['image','video','audio','pdf','font','bin'].includes(kind))bindCommon(e);
}
const lineInfo=t=>`${t.split('\n').length} lines`;

/* code */
function codeHTML(text,lang){
  const MAX=1.5e6;let note='';if(text.length>MAX){note=`<div class="note">showing first ${fmtSize(MAX)} of ${fmtSize(text.length)}</div>`;text=text.slice(0,MAX)}
  const lines=(text.length>400000?esc(text):highlight(text,lang)).split('\n');
  return note+`<div class="code${prefs.wrap?' wrap':''}">${lines.map((l,i)=>`<div class="ln"><span class="n">${i+1}</span><span class="c">${l||' '}</span></div>`).join('')}</div>`;
}
async function viewCode(e,force){
  let mode=force||'view';
  tb(modes('m',['view','edit'],mode)+`<span class="sp"></span><button class="b ${prefs.wrap?'on':''}" id="bWrap">Wrap</button>`+tab+cp+common);
  const render=async()=>{const t=await e.text();if(mode==='edit')mountEditor(e);else C.innerHTML=codeHTML(t,e.lang);setStatus(lineInfo(t))};
  bindModes('m',v=>{mode=v;render()});
  $('#bWrap').onclick=()=>{prefs.wrap=!prefs.wrap;save();$('#bWrap').classList.toggle('on',prefs.wrap);C.querySelectorAll('.code').forEach(c=>c.classList.toggle('wrap',prefs.wrap))};
  bindCommon(e,()=>mode);await render();
}

/* html */
async function inlineAssets(html,entry,depth=0){
  const doc=new DOMParser().parseFromString(html,'text/html');
  const skip=v=>!v||/^(https?:|data:|blob:|#|mailto:|tel:|javascript:|\/\/)/i.test(v);
  const get=async rel=>{if(skip(rel))return null;const t=findByPath(resolvePath(dirname(entry.path),rel));if(!t)return null;if(t.ext==='css'&&depth<3)return cssToData(await t.text(),t,depth+1);if(t.kind==='html'&&depth<2)return'data:text/html;charset=utf-8,'+encodeURIComponent(await inlineAssets(await t.text(),t,depth+1));return t.dataURL()};
  for(const[tag,attr]of[['img','src'],['script','src'],['link','href'],['video','src'],['video','poster'],['audio','src'],['source','src'],['iframe','src'],['embed','src'],['object','data'],['image','href'],['use','href'],['input','src'],['track','src']])
    for(const el of doc.querySelectorAll(`${tag}[${attr}]`)){const d=await get(el.getAttribute(attr));if(d)el.setAttribute(attr,d)}
  for(const el of doc.querySelectorAll('img[srcset],source[srcset]')){const parts=[];for(const p of el.getAttribute('srcset').split(',')){const[u,...r]=p.trim().split(/\s+/);const d=await get(u);parts.push([d||u,...r].join(' '))}el.setAttribute('srcset',parts.join(', '))}
  for(const st of doc.querySelectorAll('style'))st.textContent=await cssRewrite(st.textContent,entry,depth+1);
  for(const el of doc.querySelectorAll('[style*="url("]'))el.setAttribute('style',await cssRewrite(el.getAttribute('style'),entry,depth+1));
  for(const a of doc.querySelectorAll('a[href]')){const h=a.getAttribute('href');if(!skip(h)){const t=findByPath(resolvePath(dirname(entry.path),h));if(t){a.setAttribute('data-open',t.id);a.setAttribute('href','#');a.removeAttribute('target')}}}
  /* link router: works inside the preview iframe (talks to parent) AND in a standalone tab (talks to opener) */
  const s=doc.createElement('script');
  s.textContent=`(function(){var top=window.top===window;var host=top?window.opener:window.parent;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-open]');if(!a)return;e.preventDefault();if(!host)return;host.postMessage(top?{tabOpen:+a.dataset.open}:{open:+a.dataset.open},'*')});
window.addEventListener('message',function(e){if(e.data&&e.data.go)location.href=e.data.go});})();`;
  doc.body.appendChild(s);
  return'<!DOCTYPE html>\n'+doc.documentElement.outerHTML;
}
async function cssRewrite(css,from,depth){
  if(depth>4)return css;const re=/url\(\s*(['"]?)([^'")]+)\1\s*\)|@import\s+(['"])([^'"]+)\3/g;let out='',last=0,m;
  while((m=re.exec(css))){out+=css.slice(last,m.index);const rel=m[2]||m[4];let rep=m[0];
    if(rel&&!/^(https?:|data:|blob:|#|\/\/)/i.test(rel)){const t=findByPath(resolvePath(dirname(from.path),rel));if(t){const d=t.ext==='css'?await cssToData(await t.text(),t,depth+1):await t.dataURL();rep=m[2]!=null?`url("${d}")`:`@import "${d}"`}}
    out+=rep;last=re.lastIndex}
  return out+css.slice(last);
}
const cssToData=async(css,from,depth)=>'data:text/css;charset=utf-8,'+encodeURIComponent(await cssRewrite(css,from,depth));
addEventListener('message',async ev=>{
  const d=ev.data;if(!d||typeof d!=='object')return;
  if(d.open){const t=files.find(f=>f.id===d.open);if(t)openFile(t)}
  else if(d.tabOpen){ /* a link was clicked inside a standalone tab: build the target and send its URL back */
    const t=files.find(f=>f.id===d.tabOpen);if(!t||!ev.source)return;
    try{ev.source.postMessage({go:await tabUrl(t)},'*')}catch(err){console.error(err)}
  }
});

async function viewHtml(e,force){
  let mode=force||prefs.htmlMode||'preview',srcdoc=null,tm;
  tb(modes('m',['preview','source','edit'],mode)+`<span class="sp"></span>`+tab+cp+common);
  const frame='<iframe class="pv" sandbox="allow-scripts allow-forms allow-modals allow-popups allow-pointer-lock" title="preview"></iframe>';
  const load=async fr=>{srcdoc=await inlineAssets(await e.text(),e);if(cur===e&&fr.isConnected)fr.srcdoc=srcdoc};
  const render=async()=>{
    const t=await e.text();setStatus(lineInfo(t));
    if(mode==='source'){C.innerHTML=codeHTML(t,'html');return}
    if(mode==='preview'){C.innerHTML=frame;await load(C.querySelector('iframe'));return}
    C.innerHTML=`<div class="split"><textarea class="ed" spellcheck="false"></textarea>${frame}</div>`;
    const ta=C.querySelector('textarea'),fr=C.querySelector('iframe');ta.value=t;ta.onkeydown=tabKey;ta.focus();
    ta.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{e.setText(ta.value);renderList();setStatus(lineInfo(ta.value));load(fr)},300)};
    await load(fr);
  };
  bindModes('m',v=>{mode=v;if(v!=='edit'){prefs.htmlMode=v;save()}render()});
  bindCommon(e,()=>mode);await render();
}

/* json */
const jv=v=>v===null?'<span class="jv-null">null</span>':typeof v==='string'?`<span class="jv-str">${esc(JSON.stringify(v))}</span>`:typeof v==='number'?`<span class="jv-num">${v}</span>`:`<span class="jv-bool">${v}</span>`;
function jsonTree(v,key,depth){
  const k=key===undefined?'':`<span class="jk">${key}</span><span class="jb">: </span>`;
  if(v===null||typeof v!=='object')return`<div class="jleaf">${k}${jv(v)}</div>`;
  const arr=Array.isArray(v),keys=Object.keys(v),n=keys.length;
  if(!n)return`<div class="jleaf">${k}<span class="jb">${arr?'[]':'{}'}</span></div>`;
  return`<details class="jn"${depth<2?' open':''}><summary>${k}<span class="jb">${arr?'[':'{'}</span><span class="jp">${n}</span><span class="jb">${arr?']':'}'}</span></summary><div class="jc">${keys.map(kk=>jsonTree(v[kk],arr?`<span class="jv-num">${kk}</span>`:esc(JSON.stringify(kk)),depth+1)).join('')}</div></details>`;
}
async function viewJson(e,force){
  let mode=force||prefs.jsonMode||'tree';
  tb(modes('m',['tree','raw','formatted','edit'],mode)+`<span class="sp"></span><span class="dim" id="jErr"></span>`+tab+cp+common);
  const render=async()=>{
    const t=await e.text();let data,err=null;try{data=JSON.parse(t)}catch(x){err=x.message}
    $('#jErr').textContent=err?'invalid json: '+err:'';setStatus(lineInfo(t));
    if(mode==='edit')mountEditor(e,()=>{try{JSON.parse(e._text);$('#jErr').textContent=''}catch(x){$('#jErr').textContent='invalid json: '+x.message}});
    else if(mode==='tree'&&!err&&t.length<2e6)C.innerHTML=`<div class="jtree">${jsonTree(data,undefined,0)}</div>`;
    else if(mode==='formatted'&&!err)C.innerHTML=codeHTML(JSON.stringify(data,null,2),'json');
    else C.innerHTML=codeHTML(t,'json');
  };
  bindModes('m',v=>{mode=v;if(v!=='edit'){prefs.jsonMode=v;save()}render()});bindCommon(e,()=>mode);await render();
}

/* markdown */
async function viewMd(e,force){
  let mode=force||prefs.mdMode||'rendered';
  tb(modes('m',['rendered','source','edit'],mode)+`<span class="sp"></span>`+tab+cp+common);
  const render=async()=>{
    const t=await e.text();setStatus(`${t.split(/\s+/).filter(Boolean).length} words`);
    if(mode==='edit'){mountEditor(e);return}
    if(mode==='source'){C.innerHTML=codeHTML(t);return}
    C.innerHTML=`<div class="doc">${md(t)}</div>`;
    C.querySelectorAll('img').forEach(img=>{const s=img.getAttribute('src');if(s&&!/^(https?:|data:|#)/.test(s)){const f=findByPath(resolvePath(dirname(e.path),s));if(f)img.src=f.url}});
    C.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h&&!/^(https?:|mailto:|#)/.test(h)){const f=findByPath(resolvePath(dirname(e.path),h));if(f)a.onclick=ev=>{ev.preventDefault();openFile(f)}}});
  };
  bindModes('m',v=>{mode=v;if(v!=='edit'){prefs.mdMode=v;save()}render()});bindCommon(e,()=>mode);await render();
}

/* csv */
function parseCSV(t,d){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else{if(c==='"')q=true;else if(c===d){row.push(f);f=''}else if(c==='\n'){row.push(f);rows.push(row);row=[];f=''}else if(c!=='\r')f+=c}}if(f!==''||row.length){row.push(f);rows.push(row)}return rows}
async function viewTable(e,force){
  let mode=force||'table';const MAX=3000;
  tb(modes('m',['table','raw','edit'],mode)+`<span class="sp"></span>`+tab+cp+common);
  const render=async()=>{
    const t=await e.text();
    if(mode==='edit'){mountEditor(e);return}
    if(mode==='raw'){C.innerHTML=codeHTML(t);setStatus(lineInfo(t));return}
    const first=t.split('\n')[0];const d=e.ext==='tsv'?'\t':first.split(';').length>first.split(',').length?';':',';
    const[h,...body]=parseCSV(t,d);setStatus(`${body.length} rows × ${(h||[]).length} cols`);
    C.innerHTML=`<div class="grid">${body.length>MAX?`<div class="note">first ${MAX} of ${body.length} rows</div>`:''}<table><thead><tr><th></th>${(h||[]).map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${body.slice(0,MAX).map((r,i)=>`<tr><td>${i+1}</td>${r.map(c=>`<td class="${c.trim()&&/^-?[\d.,]+%?$/.test(c.trim())?'num':''}" title="${esc(c)}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  bindModes('m',v=>{mode=v;render()});bindCommon(e,()=>mode);await render();
}

/* image */
function viewImage(e,extra=''){
  let s=1,x=0,y=0,nw=0,nh=0;
  tb(extra+`<button class="b" id="zO">−</button><button class="b" id="zP" style="min-width:56px;justify-content:center;font-family:var(--mono);font-size:12px">100%</button><button class="b" id="zI">+</button><button class="b" id="zF">Fit</button><button class="b" id="z1">1:1</button><span class="sp"></span>`+tab+common);
  C.innerHTML='<div class="img" id="iw"><img id="im" alt="" draggable="false"></div>';
  const iw=$('#iw'),im=$('#im');im.src=e.url;
  const apply=()=>{im.style.transform=`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(${s})`;$('#zP').textContent=Math.round(s*100)+'%'};
  const fit=()=>{if(!nw)return;const r=iw.getBoundingClientRect();s=Math.min((r.width-48)/nw,(r.height-48)/nh,1);x=y=0;apply()};
  im.onload=()=>{
    /* SVGs without width/height report 0×0; give them a sane size so they are visible */
    if(!im.naturalWidth){nw=512;nh=512;im.style.width=nw+'px';im.style.height=nh+'px'}else{nw=im.naturalWidth;nh=im.naturalHeight}
    setStatus(`${nw} × ${nh}`);fit()};
  im.onerror=()=>{C.innerHTML=`<div class="note">could not decode this image</div>`};
  const zoom=(k,cx,cy)=>{const r=iw.getBoundingClientRect();const px=cx===undefined?0:cx-r.left-r.width/2,py=cy===undefined?0:cy-r.top-r.height/2;const ns=Math.min(64,Math.max(.02,s*k));x=px-(px-x)*(ns/s);y=py-(py-y)*(ns/s);s=ns;apply()};
  iw.addEventListener('wheel',ev=>{ev.preventDefault();zoom(Math.exp(-ev.deltaY*.0015),ev.clientX,ev.clientY)},{passive:false});
  let drag=null;iw.onpointerdown=ev=>{drag={x:ev.clientX-x,y:ev.clientY-y};iw.setPointerCapture(ev.pointerId);iw.classList.add('grab')};
  iw.onpointermove=ev=>{if(drag){x=ev.clientX-drag.x;y=ev.clientY-drag.y;apply()}};iw.onpointerup=iw.onpointercancel=()=>{drag=null;iw.classList.remove('grab')};
  iw.ondblclick=ev=>s<1?zoom(1/s,ev.clientX,ev.clientY):fit();
  $('#zI').onclick=()=>zoom(1.25);$('#zO').onclick=()=>zoom(.8);$('#zF').onclick=fit;$('#z1').onclick=()=>{s=1;x=y=0;apply()};
}
async function viewSvg(e,force){
  let mode=force||'rendered';
  const go=async()=>{
    if(mode==='rendered')viewImage(e,modes('m',['rendered','source','edit'],mode));
    else{tb(modes('m',['rendered','source','edit'],mode)+`<span class="sp"></span>`+tab+cp+common);if(mode==='edit')mountEditor(e);else C.innerHTML=codeHTML(await e.text(),'html')}
    bindModes('m',v=>{mode=v;go()});bindCommon(e,()=>mode);
  };
  await go();
}

/* media, pdf, font, hex */
function viewVideo(e){tb(`<span class="sp"></span>`+tab+common);C.innerHTML=`<div class="media"><video controls autoplay src="${e.url}"></video></div>`;const v=C.querySelector('video');v.onloadedmetadata=()=>setStatus(`${v.videoWidth} × ${v.videoHeight}, ${fmtDur(v.duration)}`)}
function viewAudio(e){tb(`<span class="sp"></span>`+tab+common);C.innerHTML=`<div class="media"><audio controls autoplay src="${e.url}"></audio></div>`;const a=C.querySelector('audio');a.onloadedmetadata=()=>setStatus(fmtDur(a.duration))}
function viewPdf(e){tb(`<span class="sp"></span>`+tab+common);C.innerHTML=`<iframe class="pv" src="${e.url}" title="pdf"></iframe>`}
async function viewFont(e){
  const fam='f'+e.id;try{const ff=new FontFace(fam,`url(${e.url})`);await ff.load();document.fonts.add(ff)}catch(x){C.innerHTML=`<div class="note">could not load font: ${esc(x.message)}</div>`;return}
  tb(`<span class="sp"></span>`+common);const txt='The quick brown fox jumps over the lazy dog 0123456789';
  C.innerHTML=`<div class="font" style="font-family:'${fam}'"><textarea>${txt}</textarea>${[12,16,20,28,36,48,64,96].map(s=>`<div class="r"><small>${s}</small><span style="font-size:${s}px" class="ft">${txt}</span></div>`).join('')}</div>`;
  const ta=C.querySelector('textarea');ta.oninput=()=>C.querySelectorAll('.ft').forEach(s=>s.textContent=ta.value||txt);
}
async function viewHex(e){
  const N=65536;const b=new Uint8Array(await e.file.slice(0,N).arrayBuffer());
  tb(`<span class="dim">binary${e.size>N?`, first ${fmtSize(N)}`:''}</span><span class="sp"></span>`+common);
  const rows=[];for(let o=0;o<b.length;o+=16){const ch=b.subarray(o,o+16);let hex='';for(let i=0;i<16;i++)hex+=(i<ch.length?ch[i].toString(16).padStart(2,'0'):'  ')+(i===7?'  ':' ');const asc=[...ch].map(c=>c>=32&&c<127?String.fromCharCode(c):'.').join('');rows.push(`<span class="o">${o.toString(16).padStart(8,'0')}</span>  ${hex} <span class="a">${esc(asc)}</span>`)}
  C.innerHTML=`<div class="hex">${rows.join('\n')||'empty file'}</div>`;
}

/* ---------- jump palette ---------- */
const pal=$('#pal'),pq=$('#pq'),pl=$('#pl');let pi=0,pres=[];
function fuzzy(q,s){q=q.toLowerCase();s=s.toLowerCase();let i=0,score=0,last=-2;const idx=[];
  for(let j=0;j<s.length&&i<q.length;j++){if(s[j]===q[i]){idx.push(j);score+=last===j-1?3:1;if(j===0||/[\/._-]/.test(s[j-1]))score+=2;last=j;i++}}
  return i===q.length?{score:score-s.length*.01,idx}:null}
const hlPath=(s,idx)=>{if(!idx)return esc(s);const set=new Set(idx);let o='';for(let i=0;i<s.length;i++)o+=set.has(i)?`<b>${esc(s[i])}</b>`:esc(s[i]);return o};
function palOpen(){pal.hidden=false;pq.value='';pq.focus();palRender()}
function palClose(){pal.hidden=true}
function palRender(){const q=pq.value.trim();
  pres=(q?files.map(f=>({f,m:fuzzy(q,f.path)})).filter(x=>x.m).sort((a,b)=>b.m.score-a.m.score):files.map(f=>({f,m:null}))).slice(0,50);pi=0;palDraw()}
function palDraw(){pl.innerHTML=pres.map((r,i)=>`<div class="pi${i===pi?' on':''}" data-i="${i}">${dot(r.f.kind)}<span>${hlPath(r.f.path,r.m&&r.m.idx)}</span><small>${fmtSize(r.f.size)}</small></div>`).join('')||`<div class="pn">${files.length?'nothing matches':'no files loaded'}</div>`;
  const o=pl.querySelector('.on');if(o)o.scrollIntoView({block:'nearest'})}
pq.oninput=palRender;
pq.onkeydown=ev=>{if(ev.key==='ArrowDown'){ev.preventDefault();pi=Math.min(pres.length-1,pi+1);palDraw()}else if(ev.key==='ArrowUp'){ev.preventDefault();pi=Math.max(0,pi-1);palDraw()}else if(ev.key==='Enter'){if(pres[pi]){openFile(pres[pi].f);palClose()}}else if(ev.key==='Escape')palClose()};
pl.onclick=ev=>{const it=ev.target.closest('.pi');if(it){openFile(pres[+it.dataset.i].f);palClose()}};
pal.onclick=ev=>{if(ev.target===pal)palClose()};
$('#bPal').onclick=palOpen;

/* ---------- input ---------- */
$('#bOpen').onclick=()=>$('#fIn').click();$('#bFolder').onclick=()=>$('#dIn').click();$('#bNew').onclick=newHtml;
$('#fIn').onchange=ev=>{addFiles([...ev.target.files].map(f=>({file:f,path:f.name})));ev.target.value=''};
$('#dIn').onchange=ev=>{addFiles([...ev.target.files].map(f=>({file:f,path:f.webkitRelativePath||f.name})));ev.target.value=''};
async function readEntry(en,base){
  if(en.isFile){const f=await new Promise((r,j)=>en.file(r,j));return[{file:f,path:base+f.name}]}
  if(en.isDirectory){const rd=en.createReader();const out=[];let batch;do{batch=await new Promise((r,j)=>rd.readEntries(r,j));for(const c of batch)out.push(...await readEntry(c,base+en.name+'/'))}while(batch.length);return out}
  return[];
}
let dd=0;
document.addEventListener('dragenter',ev=>{ev.preventDefault();if(++dd===1)document.body.classList.add('dragging')});
document.addEventListener('dragleave',ev=>{ev.preventDefault();if(--dd<=0){dd=0;document.body.classList.remove('dragging')}});
document.addEventListener('dragover',ev=>{ev.preventDefault();ev.dataTransfer.dropEffect='copy'});
document.addEventListener('drop',async ev=>{ev.preventDefault();dd=0;document.body.classList.remove('dragging');
  const items=[...ev.dataTransfer.items||[]];const ents=items.map(it=>it.webkitGetAsEntry?it.webkitGetAsEntry():null);const list=[];
  if(ents.some(Boolean)){for(let i=0;i<ents.length;i++){if(ents[i])list.push(...await readEntry(ents[i],''));else{const f=items[i].getAsFile();if(f)list.push({file:f,path:f.name})}}}
  else for(const f of ev.dataTransfer.files)list.push({file:f,path:f.name});
  if(list.length)addFiles(list)});
document.addEventListener('paste',ev=>{
  if(ev.target.matches('input,textarea'))return;
  const fs=[...ev.clipboardData.files||[]];if(fs.length){addFiles(fs.map(f=>({file:f,path:f.name})));return}
  const t=ev.clipboardData.getData('text');if(!t)return;
  const name=/^\s*<(!doctype|html|div|body|head|p|h\d|section|main|span)\b/i.test(t)?'pasted.html':/^\s*[{[]/.test(t)?'pasted.json':'pasted.txt';
  let n=1,p=name;while(files.some(f=>f.path===p))p=name.replace(/\./,`-${++n}.`);
  addFiles([{file:new File([t],p,{type:'text/plain',lastModified:Date.now()}),path:p}]);
});

/* ---------- ui ---------- */
if(prefs.noside)main.classList.add('noside');
$('#bSide').onclick=()=>{if(isMobile())main.classList.toggle('mshow');else{prefs.noside=main.classList.toggle('noside');save()}};
const themeBtn=()=>$('#bTheme').textContent=document.documentElement.dataset.theme==='dark'?'Light':'Dark';
$('#bTheme').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';prefs.theme=h.dataset.theme;save();themeBtn()};themeBtn();
document.addEventListener('keydown',ev=>{
  const mod=ev.ctrlKey||ev.metaKey,k=ev.key.toLowerCase(),typing=ev.target.matches('input,textarea');
  if(mod&&k==='o'){ev.preventDefault();$('#fIn').click()}
  else if(mod&&k==='n'){ev.preventDefault();newHtml()}
  else if(mod&&(k==='k'||k==='p')){ev.preventDefault();pal.hidden?palOpen():palClose()}
  else if(mod&&k==='b'){ev.preventDefault();$('#bSide').click()}
  else if(mod&&k==='s'){ev.preventDefault();if(cur)download(cur)}
  else if(ev.key==='/'&&!typing){ev.preventDefault();$('#q').focus();$('#q').select()}
  else if(ev.key==='Escape'&&typing){ev.target.blur();if(ev.target.id==='q'){ev.target.value='';filter='';renderList()}}
  else if((ev.key==='ArrowDown'||ev.key==='ArrowUp')&&!typing&&files.length){ev.preventDefault();const vis=visible();if(!vis.length)return;let i=vis.indexOf(cur);i=ev.key==='ArrowDown'?Math.min(vis.length-1,i+1):Math.max(0,i-1);openFile(vis[i])}
  else if(ev.key==='Delete'&&!typing&&cur)removeFile(cur.id);
});
addEventListener('beforeunload',ev=>{if(files.some(f=>f.dirty))ev.preventDefault()});
renderList();showEmpty();
