(() => {

'use strict';
const $=id=>document.getElementById(id);
const tools=[
['Search preview','Google SERP preview','See how your title and description could look on desktop and mobile.','Search result','This is a visual approximation, not a live search or a ranking test. The preview clips lines according to the space available. Actual titles, snippets, line breaks and visible URLs can differ. Character counts include spaces.'],
['Readability','Readability analyser','Check how easily an English draft reads and find sentences worth revisiting.','Flesch reading ease','The estimate is 206.835 − 1.015 × words per sentence − 84.6 × syllables per word. Syllables are estimated from vowel groups. Names, abbreviations and numbers can skew results. Scores can fall outside 0–100. Headings count as text. Review long sentences in context.'],
['Keyword density','Keyword density checker','Count a word or phrase and see where it appears in your article.','Phrase analysis','Density is the number of non-overlapping matches divided by all words, multiplied by 100. Matching ignores case and punctuation between words. Phrases stay within a line. This is a descriptive count, not a target. The ranked word list excludes short words and common English filler words.'],
['Headings','Heading structure analyser','Paste HTML or Markdown to check the order of H1–H6 headings.','Document outline','Use HTML headings or Markdown lines starting with one to six # signs followed by a space. Plain text cannot preserve visual heading styles. The checks flag missing or repeated H1s, skipped levels, duplicate labels and blank headings for editorial review.'],
['UTM links','UTM link builder','Tag a destination with a campaign source, medium and name.','Campaign URL','Use a complete HTTP or HTTPS URL. Existing utm_source, utm_medium, utm_campaign, utm_term and utm_content values are replaced, including clearing blank optional tags. Other query parameters and fragments are retained. Avoid putting personal information in a URL.'],
['Reading time','Reading time calculator','Adjust the reading speed to estimate how long your article will take.','Estimated reading time','Time equals word count divided by your selected speed. The default is 200 words per minute. The short label rounds up to whole minutes. Images, videos, embedded tools and breaks are not timed.']
];
const articleExample=`# Should you clear your browser cache?

A browser cache stores local copies of files that websites use. The next time you visit a page, the browser can reuse some of those files. That can save time on a slow connection.

## When an old file gets in the way

If a website still shows an old logo after a redesign, your browser might be using an earlier copy. Before you clear your browser cache and make every site download its files again, open the page in a private window and compare the two versions.

### Try a fresh visit

Reload the affected page. If the logo changes in one window but stays the same in the other, you have a useful clue.

## What clearing the cache won’t do

Clearing cached files does not fix a broken link. Check the address first. Sometimes the culprit is a single mistyped letter.`;
const examples={url:'https://example.com/guides/browser-cache',title:'Should You Clear Your Browser Cache?',description:'See when clearing your browser cache helps, what it changes and how to check whether an old file is causing a problem.',draft:articleExample,phrase:'browser cache',speed:'200',dest:'https://powellphurailatpam.github.io/draftwell/#demo',source:'newsletter',medium:'email',campaignName:'draftwell_launch',term:'',content:'demo_button'};
const groups=[['url','title','description'],['draft','phrase','speed'],['dest','source','medium','campaignName','term','content']];
const value=k=>$(k).value.trim();
const group=()=>active===0?0:active===4?2:1;
let active=0,phone=false,report='',snapshot=null;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function add(tag,text,cls){const n=el(tag,text,cls);$('output').append(n);return n}
const note=t=>add('p',t,'seo-note');
const big=t=>add('div',t,'big');
function row(label,v){const r=add('div',undefined,'data');r.append(el('span',label),el('b',v))}
function parseURL(s){
 if(!/^https?:\/\//i.test(s)||/[\s\\]/.test(s))return null;
 try{const u=new URL(s);return u.hostname&&!u.username&&!u.password?u:null}catch{return null}
}
function tagURL(raw,tags){
 const url=parseURL(raw);
 if(!url||!tags[0]||!tags[1]||!tags[2])return '';
 const keys=['source','medium','campaign','term','content'].map(s=>'utm_'+s);
 const keep=url.search.slice(1).split('&').filter(p=>p&&!keys.includes((new URLSearchParams(p).keys().next().value||'').toLowerCase()));
 const params=new URLSearchParams();
 tags.forEach((v,i)=>{if(v)params.set(keys[i],v)});
 url.search=[...keep,params.toString()].join('&');return url.href
}
function preview(){
 const u=parseURL(value('url')),title=value('title'),desc=value('description');
 $('titleLength').textContent=Array.from($('title').value).length+' characters';
 $('descLength').textContent=Array.from($('description').value).length+' characters';
 const box=add('div',undefined,phone?'result phone':'result'),top=el('div',undefined,'source');
 const host=u?u.hostname:'example.com',id=el('div');id.append(el('strong',host),el('span',u?u.origin+u.pathname.split('/').filter(Boolean).map(s=>' › '+s).join(''):'https://example.com'));
 top.append(el('i',host[0].toUpperCase()),id);
 const heading=el('b',title||'Your page title'),snippet=el('p',desc||'Your description will appear here.');
 box.append(top,heading,snippet);
 if(!u)add('p','Enter a full web address starting with https:// or http://.','warn');
 if(!title||!desc)note('Fill in the title and description to copy both fields.');
 const clipped=[heading,snippet].filter(n=>n.scrollHeight>n.clientHeight+1);
 if(clipped.length)note('Some text may be cut off in this preview. Try moving the most useful details earlier.');
 note('Illustrative preview. Search results may use different wording.');
 if(title&&desc&&u)report=[title,u.href,desc].join('\n')
}
function campaign(){
 const raw=value('dest'),url=tagURL(raw,groups[2].slice(1).map(value));
 if(!url){note(!parseURL(raw)?'Enter an HTTP or HTTPS address without spaces or login details.':'Fill in the source, medium and campaign name.');return}
 report=url;add('div',url,'outlink');note('Copy this address into your campaign. The link has '+url.length+' characters.');
 const original=parseURL(raw);if([...original.searchParams.keys()].some(k=>/^utm_(source|medium|campaign|term|content)$/i.test(k)))note('Existing values for the five supported UTM tags were replaced.');
 if(original.hash)note('The original page fragment is preserved at the end of the link.')
}
function extract(raw){
 const heads=[],lines=[];
 if(/<\/?(?:h[1-6]|html|body|div|article|section|p|br|ul|ol|li|main|span|a|strong|em|script|style|img|header|nav|footer|table)\b[^>]*>/i.test(raw)){
  const holder=document.createElement('template');holder.innerHTML=raw;
  const frag=holder.content;
  frag.querySelectorAll('style,script,noscript,template,svg,iframe,title,head,[hidden]').forEach(n=>n.remove());
  frag.querySelectorAll('br').forEach(n=>n.replaceWith('\n'));
  frag.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(n=>heads.push([Number(n.tagName[1]),n.textContent.trim().replace(/\s+/g,' ')]));
  frag.querySelectorAll('p,div,article,main,li,tr,td,th,h1,h2,h3,h4,h5,h6,section,header,footer,blockquote').forEach(n=>{n.before('\n');n.after('\n')});
  lines.push(...frag.textContent.split(/\n+/))
 }else{
  let fence='';
  for(let line of raw.split(/\r?\n/)){
   const code=line.match(/^ {0,3}(```+|~~~+)/);
   if(code){if(!fence)fence=code[1];else if(code[1].startsWith(fence))fence='';continue}
   if(fence)continue;
   const match=line.match(/^ {0,3}(#{1,6})(?:[ \t]+(.*)|$)/);
   if(match)line=(match[2]||'').replace(/\s+#+\s*$/,'').trim();
   line=line.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*_`~]/g,'');
   if(match)heads.push([match[1].length,line]);
   lines.push(line)
  }
 }
 return {heads,lines:lines.map(l=>l.trim()).filter(Boolean)}
}
const words=s=>s.toLowerCase().replace(/’/g,"'").match(/[\p{L}\p{N}\p{M}]+(?:'[\p{L}\p{M}]+)*/gu)||[];
function hits(tokens,needle){
 if(!needle.length)return 0;let n=0;
 for(let i=0;i<=tokens.length-needle.length;i++)if(tokens[i]===needle[0]&&needle.every((v,j)=>v===tokens[i+j])){n++;i+=needle.length-1}
 return n
}
function outline(heads){
 const issues=[],seen=new Set(),h1=heads.filter(h=>h[0]===1).length;
 if(!h1)issues.push('No H1 found. Check whether your site adds the page title automatically.');
 if(h1>1)issues.push('Found '+h1+' H1 headings. Check which one names the page.');
 heads.forEach(([level,label],i)=>{
  const key=label.toLowerCase(),prefix='Heading '+(i+1)+' · ';
  if(!label)issues.push(prefix+'Add a descriptive label.');
  else if(seen.has(key))issues.push(prefix+'Repeated text “'+label+'”.');
  if(i&&level>heads[i-1][0]+1)issues.push(prefix+'Skipped from H'+heads[i-1][0]+' to H'+level+'.');
  seen.add(key)
 });return issues
}
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('en',{granularity:'sentence'}):null;
function readability(lines,tokens){
 const sentences=lines.flatMap(l=>segmenter?Array.from(segmenter.segment(l),s=>s.segment):l.split(/(?<=[.!?])\s+/)).filter(l=>words(l).length);
 const syllables=tokens.reduce((n,w)=>{
  const clean=w.replace(/[^a-z]/g,'');
  if(clean.length<4)return n+1;
  const stem=clean.replace(/([^aeiouytd])ed$/,'$1').replace(/([^aeiouysxzch])es$/,'$1').replace(/([^aeiouyl])e$/,'$1');
  return n+Math.max(1,(stem.match(/[aeiouy]+/g)||[]).length)
 },0);
 const score=tokens.length>=20&&sentences.length?206.835-1.015*tokens.length/sentences.length-84.6*syllables/tokens.length:null;
 return {score,sentences}
}
function analyze(){
 const {heads,lines}=extract($('draft').value);
 const tokenLines=lines.map(words),tokens=tokenLines.flat(),n=tokens.length;
 $('count').textContent=n+' words';$('wpm').textContent=value('speed')+' wpm';
 if(active===3){
  const issues=outline(heads);big(heads.length+' heading'+(heads.length===1?'':'s'));
  if(!heads.length)note('Paste HTML or use Markdown headings such as # Page title and ## Section title.');
  const tree=add('div',undefined,'outline');
  for(const [level,name] of heads){const item=el('div');item.style.paddingLeft=(level-1)*12+'px';item.append(el('b','H'+level),el('span',name||'(empty)'));tree.append(item)}
  if(heads.length){add('h3',issues.length?'Things to review':'No structural flags');const list=add('ol',undefined,'long');issues.forEach(i=>list.append(el('li',i)))}
 }else if(!n){note('Paste some text or load the example to see your results.');return}
 else if(active===1){
  const {score,sentences}=readability(lines,tokens);
  big(score===null?'Short sample':score.toFixed(1));
  note(score===null?'Add enough text to reach 20 words.':score>=80?'Easy to read':score>=60?'Standard reading level':score>=50?'Fairly difficult to read':'Difficult to read');
  row('Words',n);row('Sentences & standalone lines',sentences.length);row('Words per sentence',(n/sentences.length).toFixed(1));
  const long=sentences.filter(s=>words(s).length>25);
  add('h3','Long sentences ('+long.length+')');if(long.length){const list=add('ol',undefined,'long');long.slice(0,5).forEach(s=>list.append(el('li',s)));note('Showing up to five sentences over 25 words. Check whether each makes one clear point.')}else note('No sentences over 25 words.');
  note('English estimate. Headings are included. Higher scores indicate easier reading.')
 }else if(active===2){
  const term=words(value('phrase')),count=tokenLines.reduce((total,t)=>total+hits(t,term),0);
  if(term.length){
   big((100*count/n).toFixed(2)+'%');note('“'+value('phrase')+'”');row('Matches',count);row('Total words',n);
   row('Headings containing phrase',heads.filter(h=>hits(words(h[1]),term)).length);
  }else note('Enter a keyword or phrase to see its frequency.');
  const freq=new Map(),skip=new Set('the and but that this with into for your you have has was are some can may from will its how not when they more than their out which who our one these'.split(' '));
  for(const w of tokens)if(w.length>2&&!skip.has(w))freq.set(w,(freq.get(w)||0)+1);
  add('h3','Common words');for(const [word,f] of [...freq].sort((a,b)=>b[1]-a[1]).slice(0,6))row(word,f+' ×');
  note('Use this to spot repetition. There is no target percentage here.')
 }else{
  const wpm=Number(value('speed')),seconds=Math.ceil(n*60/wpm);
  big(Math.floor(seconds/60)+' min '+seconds%60+' sec');row('Words',n);row('Reading speed',wpm+' wpm');row('Article label',Math.ceil(n/wpm)+' min read');
  note('Move the slider to compare slower and faster reading speeds.')
 }
 report=tools[active][1]+'\n\n'+$('output').innerText
}
function update(){
 report='';$('output').replaceChildren();$('status').textContent='';$('fallback').hidden=true;
 if(active===0)preview();else if(active===4)campaign();else analyze();
 $('seo-copy').disabled=$('save').disabled=!report;
 $('seo-copy').textContent=active===4?'Copy URL':active===0?'Copy metadata':'Copy results'
}
function select(i){
 active=i;
 navs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 ['heading','desc','eyebrow','method'].forEach((k,j)=>$(k).textContent=tools[i][j+1]);
 $('devices').hidden=$('metadata').hidden=i!==0;
 $('shared').hidden=group()!==1;$('campaign').hidden=i!==4;
 $('focusLabel').hidden=i!==2;$('speedLabel').hidden=i!==5;
 $('undo').hidden=!snapshot;update()
}
const navs=tools.map(([name],i)=>{const b=el('button',name);b.onclick=()=>select(i);document.querySelector('.seo-kit .tools').append(b);return b});
function setGroup(useSample){
 const keys=groups[group()];
 if(group()===1&&value('draft')){snapshot=keys.map(k=>$(k).value);$('undo').hidden=false}
 if(group()!==1&&keys.some(k=>value(k)&&value(k)!==examples[k])&&!confirm('Replace the current fields?'))return;
 keys.forEach(k=>$(k).value=useSample||k==='speed'?examples[k]:'');update()
}
$('example').onclick=()=>setGroup(true);$('clear').onclick=()=>setGroup(false);
$('undo').onclick=()=>{if(snapshot)groups[1].forEach((k,i)=>$(k).value=snapshot[i]);snapshot=null;$('undo').hidden=true;update()};
for(const k in examples){$(k).value=examples[k];$(k).oninput=update}
for(const device of ['desktop','mobile'])$(device).onclick=()=>{phone=device==='mobile';$('mobile').setAttribute('aria-pressed',phone);$('desktop').setAttribute('aria-pressed',!phone);update()};
$('seo-copy').onclick=async()=>{try{await navigator.clipboard.writeText(report);$('status').textContent='Copied.'}catch{$('fallback').hidden=false;$('fallback').value=report;$('fallback').select();$('status').textContent='Copy the selected text below.'}};
$('save').onclick=()=>{const a=el('a');a.download=tools[active][0].toLowerCase().replaceAll(' ','-')+'.txt';a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
select(0);
window.addEventListener('resize',()=>{if(active===0)update()});


})();
