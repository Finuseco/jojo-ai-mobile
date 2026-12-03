// Project sources only: no application credential is ever injected into this document.
export function previewDocument(files:any[]) {
 const payload=JSON.stringify(files).replace(/</g,'\\u003c');
 return `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body><script>
 const files=${payload};
 const report=message=>window.ReactNativeWebView.postMessage(JSON.stringify({error:String(message).slice(0,2000)}));
 window.addEventListener('error',e=>report(e.message||'Ressource inaccessible'),true);
 window.addEventListener('unhandledrejection',e=>report(e.reason));
 function resolve(base,ref){try{const u=new URL(ref,'https://project.invalid/'+base);if(u.origin!=='https://project.invalid')return null;return decodeURIComponent(u.pathname.slice(1));}catch{return null;}}
 function find(path){return files.find(f=>f.path===path)||files.find(f=>f.path==='public/'+path);}
 const mime={html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',json:'application/json',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml',webp:'image/webp',gif:'image/gif',ico:'image/x-icon',woff2:'font/woff2'};
 function resource(f){return 'data:'+(mime[f.path.split('.').pop()]||'application/octet-stream')+';base64,'+(f.encoding==='base64'?f.content:btoa(unescape(encodeURIComponent(f.content))));}
 function render(entry){
  const doc=new DOMParser().parseFromString(entry.content,'text/html');
  const meta=doc.createElement('meta');meta.name='viewport';meta.content='width=device-width,initial-scale=1';doc.head.append(meta);
  for(const link of doc.querySelectorAll('link[rel=stylesheet]')){const f=find(resolve(entry.path,link.getAttribute('href')));if(f){const style=doc.createElement('style');style.textContent=f.content.replace(/url\\(['"]?([^)'" ]+)['"]?\\)/g,(all,u)=>{const asset=find(resolve(f.path,u));return asset?'url("'+resource(asset)+'")':all;});link.replaceWith(style);}}
  for(const el of doc.querySelectorAll('[src],link[href]')){const attr=el.hasAttribute('src')?'src':'href';const f=find(resolve(entry.path,el.getAttribute(attr)));if(f)el.setAttribute(attr,resource(f));}
  const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.style='position:fixed;inset:0;width:100%;height:100%;border:0;background:white';
  const bridge=doc.createElement('script');bridge.textContent="window.addEventListener('error',e=>parent.postMessage({error:e.message||'Ressource inaccessible'},'*'),true);window.addEventListener('unhandledrejection',e=>parent.postMessage({error:String(e.reason)},'*'));document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a){e.preventDefault();parent.postMessage({href:a.getAttribute('href')},'*');}});";doc.head.prepend(bridge);
  window.onmessage=e=>{if(e.source!==frame.contentWindow)return;if(e.data.error)report(e.data.error);if(e.data.href){const path=resolve(entry.path,e.data.href);const next=find(path)||find(path+'/index.html')||find(path+'.html');if(next&&next.path.endsWith('.html'))render(next);else report('Page non disponible dans cet aperçu : '+e.data.href);}};
  frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;document.body.replaceChildren(frame);
 }
 const entry=find('index.html');if(entry)render(entry);else report('Aucun index.html. Compilez le projet pour préparer son aperçu.');
 </script></body>`;
}
