export const STUDIO_ORIGIN='https://ai.cashpay-all.com';
const trusted=new Set([STUDIO_ORIGIN,'https://developer.cashpay-all.com']);
export function navigationPolicy(raw:string,isTopFrame=true):'internal'|'external'|'deny'{
 if(!isTopFrame)return 'internal';
 try{const url=new URL(raw);if(url.protocol!=='https:'||url.username||url.password)return 'deny';
 if(trusted.has(url.origin))return 'internal';
 // GitHub OAuth must return to the same WebView cookie jar.
 if(url.origin==='https://github.com'&&/^\/(login(?:\/|$)|session(?:s)?(?:\/|$))/.test(url.pathname))return 'internal';
 return 'external';}catch{return 'deny';}
}
