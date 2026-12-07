const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const {marked}=require('/tmp/mm/node_modules/marked');
(async()=>{const md=fs.readFileSync(process.argv[2],'utf8');
let html=marked.parse(md).replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,(m,c)=>'<pre class="mermaid">'+c+'</pre>');
const css=`body{font-family:Inter,Segoe UI,Arial,sans-serif;font-size:10.5pt;line-height:1.45;color:#111;max-width:672px;margin:auto}
h1{color:#0b3d91;font-size:22pt}h2{color:#0b3d91;border-bottom:2px solid #f08a24;padding-bottom:3px;margin-top:28px}h3{color:#0b3d91}
table{border-collapse:collapse;width:100%;font-size:9pt;margin:8px 0}td,th{border:1px solid #ccd;padding:4px 6px;vertical-align:top}th{background:#eef2fb}
blockquote{border-left:4px solid #f08a24;background:#fff6ec;margin:10px 0;padding:6px 12px}code{font-size:8.5pt;background:#f3f4f6}pre{background:#f6f8fa;padding:8px;overflow:hidden;white-space:pre-wrap;font-size:8pt}
pre.mermaid{background:#fff;text-align:center}`;
const page=`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`;
const b=await chromium.launch();const p=await b.newPage();await p.setContent(page);
await p.addScriptTag({path:'/tmp/mm/node_modules/mermaid/dist/mermaid.min.js'});
await p.evaluate(async()=>{mermaid.initialize({startOnLoad:false});await mermaid.run({querySelector:'pre.mermaid'});document.querySelectorAll('pre.mermaid svg').forEach(s=>{s.style.maxWidth='100%';s.style.height='auto'})});
await p.pdf({path:process.argv[3],format:'A4',margin:{top:'18mm',bottom:'18mm',left:'16mm',right:'16mm'},displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#888"><span class="pageNumber"></span></div>'});
await b.close();})();
