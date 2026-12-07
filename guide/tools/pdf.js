// usage: node pdf.js <guide.md> <out.pdf> <assetsDir>
// Renders the guide with the book's theme (assets/theme.css, Inter fonts) and Mermaid theme.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const {marked}=require('/tmp/mm/node_modules/marked');
const [,,MD,OUT,ASSETS]=process.argv;
const MERMAID_THEME={fontFamily:'Inter, sans-serif',fontSize:'16px',primaryColor:'#EAF0F8',primaryBorderColor:'#1F4E8C',primaryTextColor:'#0B2D5B',
 secondaryColor:'#FDF1E6',secondaryBorderColor:'#E8710A',tertiaryColor:'#F5F8FC',tertiaryBorderColor:'#B8C7DC',lineColor:'#3D5F8C',textColor:'#1D2633',
 mainBkg:'#EAF0F8',nodeBorder:'#1F4E8C',clusterBkg:'#F5F8FC',clusterBorder:'#B8C7DC',titleColor:'#0B2D5B',edgeLabelBackground:'#FFFFFF'};
(async()=>{
 let html=marked.parse(fs.readFileSync(MD,'utf8'));
 html=html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>(\s*<p><em>[\s\S]*?<\/em><\/p>)?/g,(m,c,cap)=>`<div class="mermaid-wrap"><pre class="mermaid">${c}</pre>${cap||''}</div>`);
 const extra=`td:first-child,th:first-child{min-width:20mm;word-break:keep-all;overflow-wrap:normal;hyphens:none}pre.mermaid{font-size:16px !important;line-height:1.5}h2{break-before:auto !important;page-break-before:auto !important}h1{break-before:page}main>h1:first-child{break-before:auto}@page{size:A4;margin:16mm 16mm 16mm 16mm}html{font-size:9.2pt}body{line-height:1.45}h2,h3{break-after:avoid}tr{break-inside:avoid}.mermaid-wrap p{font-size:8.8pt;color:#5B6778;margin-top:2mm}`;
 const page=`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/assets/theme.css"><style>${extra}</style></head><body><main>${html}</main></body></html>`;
 const b=await chromium.launch();const p=await b.newPage();
 await p.route('http://guide.local/**',r=>{const u=new URL(r.request().url());
   if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:page});
   if(u.pathname==='/mermaid.js')return r.fulfill({path:'/tmp/mm/node_modules/mermaid/dist/mermaid.min.js'});
   const f=path.join(ASSETS,u.pathname.replace(/^\/assets\//,''));return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404});});
 await p.goto('http://guide.local/');await p.addScriptTag({url:'http://guide.local/mermaid.js'});
 const res=await p.evaluate(async(theme)=>{await document.fonts.ready;
   mermaid.initialize({startOnLoad:false,theme:'base',themeVariables:theme,flowchart:{htmlLabels:true,useMaxWidth:true}});
   await mermaid.run({querySelector:'pre.mermaid'});
   const COL=Math.round(document.querySelector('main').getBoundingClientRect().width>700?178*96/25.4:document.querySelector('main').clientWidth);const out=[];
   document.querySelectorAll('pre.mermaid svg').forEach(s=>{const vb=s.viewBox.baseVal;const w=Math.min(vb.width,COL);
     s.removeAttribute('width');s.removeAttribute('height');s.style.setProperty('max-width','100%','important');s.style.width=w+'px';s.style.height='auto';
     out.push(`${Math.round(vb.width)}x${Math.round(vb.height)} -> ${Math.round(w)}px wide, text ${(16*w/vb.width).toFixed(1)}px`)});
   return {col:COL,out};},MERMAID_THEME);
 console.log('column',res.col,'px');res.out.forEach((o,i)=>console.log(' diagram',i+1,o));
 await p.pdf({path:OUT,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
   footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#5B6778"><span class="pageNumber"></span></div>'});
 await b.close();})();
