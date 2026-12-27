/* Native MathML: no network dependency. Original strings remain unchanged in the course data. */
(function(){
const supMap={};
// Explicit mappings avoid reliance on Unicode codepoint ordering.
Object.assign(supMap,{'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','⁼':'=','⁽':'(','⁾':')','ⁿ':'n','ᵏ':'k','ᵃ':'a','ᵇ':'b','ᶜ':'c','ᵈ':'d','ᵉ':'e','ᶠ':'f','ᵍ':'g','ʰ':'h','ⁱ':'i','ʲ':'j','ˡ':'l','ᵐ':'m','ᵒ':'o','ᵖ':'p','ʳ':'r','ˢ':'s','ᵗ':'t','ᵘ':'u','ᵛ':'v','ʷ':'w','ˣ':'x','ʸ':'y','ᶻ':'z','ᴷ':'K','ᴰ':'D','ᴸ':'L','ᵀ':'T','ᵠ':'φ'});
const subMap=Object.fromEntries(Array.from('₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜₓᵤᵥᵦᵧ꜀').map((c,i)=>[c,Array.from('0123456789+−=()aehijklmnoprstxuvβyc')[i]]));
Object.assign(subMap,{'ₐ':'a','ₑ':'e','ₕ':'h','ᵢ':'i','ⱼ':'j','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₒ':'o','ₚ':'p','ᵣ':'r','ₛ':'s','ₜ':'t','ₓ':'x','ᵤ':'u','ᵥ':'v','ᵦ':'b','ᵧ':'y','꜀':'c'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tag=(t,s)=>'<'+t+'>'+s+'</'+t+'>',row=s=>tag('mrow',s),mo=s=>tag('mo',esc(s)),mi=s=>tag('mi',esc(s)),mn=s=>tag('mn',esc(s)),normal=s=>'<mi mathvariant="normal">'+esc(s)+'</mi>';
const isSup=c=>c!==undefined&&Object.hasOwn(supMap,c),isSub=c=>c!==undefined&&Object.hasOwn(subMap,c);
const marker=/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵏᵃᵇᶜᵈᵉᶠᵍⁱˣʸᵗᵐᵖᵛᵀ₀₁₂₃₄₅₆₇₈₉ₐₓᵢⱼₖₙ∫√∑Σ∪∩∈∉⊆⇒⇔∧∨¬→=<>≤≥≠±∞′″/ˆ^]/u;
const functions=/^(arcsin|arccos|arctan|arccot|sin|cos|tan|cot|lim|ln|log|exp|det|adj|rank|dim|max|min|inf|sup|supp|pr|tg|ctg)(?![a-z]{2})/;
const breaks=/^[+−\-=±∓,;:<>≤≥≠≈∼→↔⇒⇔∈∉⊆⊊∧∨∪∩⊕∖]$/u;
function parse(value){
 const a=Array.from(value);let i=0;
 function scripts(map){let s='';while(i<a.length&&Object.hasOwn(map,a[i]))s+=map[a[i++]];return s}
 function sm(s){return row(parse(s))}
 function expr(end){let out=[];while(i<a.length&&a[i]!==end){let c=a[i];if(/\s/u.test(c)){i++;continue}
  if(c==='/'||breaks.test(c)){out.push({kind:c==='/'?'slash':'break',html:mo(c)});i++;continue}
  if(c==='|'&&a.slice(i+1).includes('|')&&a[i+1]!=='|'){i++;let h=expr('|');if(a[i]==='|')i++;out.push({kind:'atom',html:row(mo('|')+h+mo('|'))});continue}
  if(c==='∫'||c==='∑'||c==='Σ'||c==='⋃'||c==='⋁'){i++;let base=mo(c),lo=scripts(subMap),hi=scripts(supMap);
   if(a[i]==='∞'&&lo.endsWith('−'))lo+=a[i++];if(a[i]==='^'){i++;if(a[i]!==undefined)hi+=a[i++]}if(!hi)hi=scripts(supMap);
   let h=lo&&hi?tag(c==='∫'?'msubsup':'munderover',base+sm(lo)+sm(hi)):lo?tag(c==='∫'?'msub':'munder',base+sm(lo)):hi?tag('msup',base+sm(hi)):base;
   out.push({kind:'boundary',html:h});continue}
  if(a.slice(i,i+3).join('')==='lim'){i+=3;let lo=scripts(subMap);if(lo&&a[i]==='→'){lo+=a[i++];while(i<a.length&&(isSub(a[i])||isSup(a[i])||a[i]==='∞'||a[i]==='−'||a[i]==='+')){const v=a[i++];lo+=subMap[v]??supMap[v]??v}}
   out.push({kind:'boundary',html:lo?tag('munder',normal('lim')+sm(lo)):normal('lim')});continue}
  if(c==='√'){i++;if(a[i]==='∑'||a[i]==='Σ'){let st=i;while(i<a.length&&!breaks.test(a[i])&&a[i]!==end)i++;out.push({kind:'atom',html:tag('msqrt',parse(a.slice(st,i).join('')))});continue}let rad=atom();out.push({kind:'atom',html:tag('msqrt',rad?.bare||rad?.html||mi(''))});continue}
  if(isSup(c)){const start=i,n=scripts(supMap);if(a[i]==='√'){i++;let rad=atom();out.push({kind:'atom',html:tag('mroot',(rad?.bare||rad?.html||mi(''))+sm(n))});continue}i=start}
  let t=atom();if(t)out.push(t);else{i++;out.push({kind:'atom',html:mo(c)})}
 }return assemble(out)}
 function atom(){let c=a[i];if(c===undefined)return;let h,bare;
  if(c==='['&&a[i+1]==='['){const mat=a.slice(i).join('').match(/^\[\[([^\[\]]+)\](?:,\[([^\[\]]+)\])+\]/);if(mat){const rows=mat[0].slice(2,-2).split(/\],\[/);h=row(mo('[')+tag('mtable',rows.map(r=>tag('mtr',r.split(',').map(v=>tag('mtd',row(parse(v)))).join(''))).join(''))+mo(']'));i+=Array.from(mat[0]).length}}
  if(h===undefined&& (c==='('||c==='['||c==='{')){const close={'(':')','[':']','{':'}'}[c];i++;bare=expr(close);if(a[i]===close)i++;h=row(mo(c)+bare+mo(close));if(c==='{')bare=undefined}
  else if(h===undefined&&c==='√'){i++;const v=atom();h=tag('msqrt',v?.bare||v?.html||mi(''))}
  else if(h===undefined&&/\d/u.test(c)){let s='';while(i<a.length&&/\d/u.test(a[i]))s+=a[i++];if(a[i]==='.'&&/\d/u.test(a[i+1]||'')){s+=a[i++];while(i<a.length&&/\d/u.test(a[i]))s+=a[i++]}h=mn(s)}
  else if(h===undefined){const rest=a.slice(i).join(''),fn=rest.match(functions);if(fn){h=normal(fn[0]);i+=fn[0].length}else if(/[А-Яа-яЁё]/u.test(c)){let s='';while(i<a.length&&/[А-Яа-яЁё]/u.test(a[i]))s+=a[i++];h=tag('mtext',esc(s))}else{i++;h=/[\p{L}ℕℤℚℝℂ]/u.test(c)&&!isSup(c)&&!isSub(c)?mi(c):mo(c)}}
  let lo='',hi='',prime='',hiMarkup='';while(a[i]==='′'||a[i]==='″'||a[i]==="'")prime+=a[i++];if(prime){h=tag('msup',h+mo(prime));bare=undefined}
  while(isSub(a[i])||isSup(a[i])){if(isSub(a[i]))lo+=scripts(subMap);else{hi+=scripts(supMap);if(a[i]==='/'&&isSup(a[i+1])){i++;hiMarkup=tag('mfrac',sm(hi)+sm(scripts(supMap)));hi=''}}}
  if(a[i]==='^'){i++;if(a[i]==='('){i++;hiMarkup=row(expr(')'));if(a[i]===')')i++}else if(a[i]==='|'&&a.slice(i+1).includes('|')){i++;hiMarkup=row(mo('|')+expr('|')+mo('|'));if(a[i]==='|')i++}else if(a[i])hi+=a[i++]}
  if(a[i]==='̄'||a[i]==='̃'){h='<mover accent="true">'+h+mo(a[i++]==='̄'?'¯':'~')+'</mover>';bare=undefined}
  if(lo||hi||hiMarkup){let up=hiMarkup||sm(hi);h=lo&&(hi||hiMarkup)?tag('msubsup',h+sm(lo)+up):lo?tag('msub',h+sm(lo)):tag('msup',h+up);bare=undefined}
  return {kind:'atom',html:h,bare}
 }
 function assemble(t){let result='',part=[];function flush(){if(!part.length)return;let chunks=[[]];for(const x of part){if(x.kind==='slash')chunks.push([]);else chunks.at(-1).push(x)}const make=v=>v.length===1&&v[0].bare!==undefined?row(v[0].bare):row(v.map(x=>x.html).join(''));if(chunks.length>1&&chunks.every(v=>v.length)){let h=make(chunks[0]);for(let k=1;k<chunks.length;k++)h=tag('mfrac',h+make(chunks[k]));result+=h}else result+=part.map(x=>x.html).join('');part=[]}
 for(const x of t){if(x.kind==='break'||x.kind==='boundary'){flush();result+=x.html}else part.push(x)}flush();return result}
 return expr(undefined)
}
function math(s){s=s.trim();if(!s)return '';return '<math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="'+esc(s)+'">'+row(parse(s))+'</math>'}
function splitLines(s){let depth=0,buf='',ret=[];for(let c of s){if('([{'.includes(c))depth++;if(')]}'.includes(c))depth--;if((c===';'||c==='\n')&&depth===0){ret.push(buf);buf=''}else buf+=c}ret.push(buf);return ret.filter(s=>s.trim())}
function renderMixed(s,force=false){if(!/[А-Яа-яЁё]/u.test(s)){return force||marker.test(s)?math(s):esc(s)}
 // Keep Russian explanations as readable text. Format mathematical runs on either side.
 if(/[A-Za-zα-ωΑ-Ω][А-Яа-яЁё]|[А-Яа-яЁё][A-Za-zα-ωΑ-Ω]/u.test(s))return esc(s);
 let chunks=s.split(/([А-Яа-яЁё]+(?:[ \t]+[А-Яа-яЁё]+)*)/u);
 return chunks.map((v,i)=>{if(!v)return '';if(i%2||!marker.test(v))return esc(v);const a=v.match(/^\s*/)[0],b=v.match(/\s*$/)[0];return esc(a)+'<span class="math-inline">'+math(v.trim())+'</span>'+esc(b)}).join('')
}
function format(el,block){if(el.dataset.mathReady||el.querySelector('math')||!el.textContent.trim())return;const s=el.textContent;if(!marker.test(s)&&!block)return;el.dataset.mathReady='1';if(block){el.innerHTML='<div class="math-lines">'+splitLines(s).map(v=>'<div class="math-line">'+renderMixed(v.trim(),true)+'</div>').join('')+'</div>'}else el.innerHTML=renderMixed(s,false)}
function apply(){document.querySelectorAll('.formula,.rule-list>div,.reference-table td,.solution .result strong').forEach(el=>format(el,true));document.querySelectorAll('.example p,.solution-step p,.solution-head h2,.quiz h2,.opt>span,.hint,.feedback:not(:has(strong)),.signcolumn>span,.truth-table th,.matrix th').forEach(el=>format(el,false))}
window.KonspektMath={parse,math};if(typeof document!=='undefined'){apply();const node=document.getElementById('content');if(node)new MutationObserver(()=>apply()).observe(node,{childList:true,subtree:true})}
})();
