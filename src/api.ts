import {File} from 'expo-file-system';
import {Platform} from 'react-native';
import * as SecureStore from 'expo-secure-store';
import {STUDIO_ORIGIN} from './navigation';
let credential = '';
export async function loadCredential(){if(Platform.OS==='web')return '';credential=await SecureStore.getItemAsync('jojo-mobile-session')||'';return credential;}
export async function saveCredential(value:string){credential=value;if(value)await SecureStore.setItemAsync('jojo-mobile-session',value);else await SecureStore.deleteItemAsync('jojo-mobile-session');}
export async function api(path:string,method='GET',body?:unknown,token=credential){
 const response=await fetch(STUDIO_ORIGIN+path,{method,credentials:'omit',headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const text=await response.text();let data:any;try{data=JSON.parse(text);}catch{throw Error('Réponse du serveur non reconnue. Vérifiez la mise à jour des routes mobiles.');}
 if(!response.ok||data.success===false)throw Error(data.error||`Erreur serveur ${response.status}`);
 return data;
}
export const action=(group:string,name:string,args:unknown[]=[])=>api('/api/v1/workspace/actions','POST',{group,action:name,args});

export async function transcribe(projectId:number,uri:string){const file=new File(uri);if(file.size>8*1024*1024)throw Error('Enregistrement trop volumineux (8 Mo maximum).');const audio=await file.arrayBuffer();const type=/\.webm(?:[?#]|$)/i.test(uri)?'audio/webm':'audio/mp4';const response=await fetch(STUDIO_ORIGIN+`/api/projects/${projectId}/transcribe`,{method:'POST',credentials:'omit',headers:{Authorization:'Bearer '+credential,'Content-Type':type},body:audio});const data=await response.json();if(!response.ok||!data.success)throw Error(data.error||'Transcription indisponible.');return data.text as string;}
