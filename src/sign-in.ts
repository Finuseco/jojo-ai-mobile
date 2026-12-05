import * as WebBrowser from 'expo-web-browser';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import {STUDIO_ORIGIN} from './navigation';
import {saveCredential} from './api';
const exchanges=new Map<string,Promise<boolean>>();
export async function acceptSignIn(url:string){
 const parsed=new URL(url);if(parsed.protocol!=='jojoai:'||parsed.hostname!=='auth')return false;
 const code=parsed.searchParams.get('code');if(!code)return false;
 if(exchanges.has(code))return exchanges.get(code)!;
 const task=(async()=>{const verifier=await SecureStore.getItemAsync('jojo-mobile-pkce');if(!verifier)throw Error('Relancez la connexion depuis cette application.');
 const r=await fetch(STUDIO_ORIGIN+'/api/v1/mobile/exchange',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,verifier})});let data:any;try{data=await r.json();}catch{throw Error('Le serveur doit être mis à jour pour la connexion mobile.');}if(!r.ok||!data.token)throw Error(data.error||'Connexion refusée.');await saveCredential(data.token);await SecureStore.deleteItemAsync('jojo-mobile-pkce');return true;})();exchanges.set(code,task);return task;
}
export async function createSignInUrl(provider:string){const verifier=Array.from(await Crypto.getRandomBytesAsync(32),b=>b.toString(16).padStart(2,'0')).join('');await SecureStore.setItemAsync('jojo-mobile-pkce',verifier);
 const challenge=(await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,verifier,{encoding:Crypto.CryptoEncoding.BASE64})).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 return STUDIO_ORIGIN+'/api/v1/mobile/authorize?challenge='+challenge+'&provider='+encodeURIComponent(provider);
}
export async function signIn(provider:string){const url=await createSignInUrl(provider);const result=await WebBrowser.openAuthSessionAsync(url,'jojoai://auth');return result.type==='success'?acceptSignIn(result.url):false;}
