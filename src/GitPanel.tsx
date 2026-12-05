import React,{useState} from 'react';
import {Alert,Linking,Pressable,Text,TextInput,View} from 'react-native';
import {api} from './api';
import {STUDIO_ORIGIN} from './navigation';
const buttonStyle={padding:14,backgroundColor:'#e8eef6',borderRadius:12,marginVertical:5};
export function GitPanel({projectId,onChanged}:{projectId:number;onChanged:()=>Promise<void>}){
 const [repos,setRepos]=useState<any[]>([]),[page,setPage]=useState(0),[hasMore,setHasMore]=useState(true);
 const [review,setReview]=useState<any>(null),[repository,setRepository]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const post=async(body:any)=>api(`/api/projects/${projectId}/github`,'POST',body);
 async function perform(work:()=>Promise<void>){setBusy(true);setError('');try{await work();}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 const button=(title:string,press:()=>void)=><Pressable disabled={busy} onPress={press} style={buttonStyle}><Text style={{color:'#142440'}}>{title}</Text></Pressable>;
 const confirm=(title:string,work:()=>Promise<void>)=>Alert.alert(title,'Les modifications seront appliquées après vérification des versions par le serveur.',[{text:'Annuler',style:'cancel'},{text:'Confirmer',onPress:()=>void perform(work)}]);
 return <View>{!!error&&<Text accessibilityRole="alert" style={{color:'#a52b35'}}>{error}</Text>}
 {button('Connecter GitHub dans le navigateur',()=>void perform(async()=>{await Linking.openURL(STUDIO_ORIGIN+'/mobile/github');}))}
 <Text style={{color:'#747474'}}>Connectez le même compte JoJo AI sur le web et sur ce téléphone.</Text>
 {button(page?'Actualiser mes dépôts':'Parcourir mes dépôts',()=>void perform(async()=>{const d=await api('/api/integrations/github/repositories?page=1');setRepos(d.repositories);setPage(1);setHasMore(d.hasMore);}))}
 {repos.map(r=><Pressable key={r.name} style={buttonStyle} onPress={()=>setRepository(r.name)}><Text style={{color:'#142440'}}>{r.name}</Text><Text style={{color:'#747474'}}>{r.branch} · {r.private?'Privé':'Public'} · {r.canPush?'Écriture':'Lecture seule'}</Text></Pressable>)}
 {page>0&&hasMore&&button('Autres dépôts',()=>void perform(async()=>{const d=await api('/api/integrations/github/repositories?page='+(page+1));setRepos(old=>[...old,...d.repositories]);setPage(page+1);setHasMore(d.hasMore);}))}
 <TextInput accessibilityLabel="Dépôt GitHub à importer" autoCapitalize="none" value={repository} onChangeText={setRepository} placeholder="organisation/depot" placeholderTextColor="#747474" style={{color:'white',padding:12}}/>
 {button('Importer ce dépôt',()=>confirm('Importer dans ce projet ? Sauvegardez vos fichiers avant de continuer.',async()=>{await post({action:'import',repository});setReview(null);await onChanged();}))}
 {button('Comparer GitHub et mes fichiers',()=>void perform(async()=>setReview(await post({action:'review',mode:'merge'}))))}
 {review&&<><Text style={{color:'#142440'}}>{review.commit?.message} · {review.commit?.date}</Text><Text selectable style={{color:'#747474'}}>{review.remoteSha}</Text>{(['incoming','outgoing'] as const).map(direction=><View key={direction}><Text style={{color:'#142440',marginTop:12}}>{direction==='incoming'?'Depuis GitHub':'Modifications locales'}</Text>{(review[direction]||[]).map((f:any)=><Text key={f.path} style={{color:'#718097'}}>{f.status} · {f.path}</Text>)}</View>)}{!!review.conflicts?.length&&<Text style={{color:'#a52b35'}}>Conflits : {JSON.stringify(review.conflicts)}</Text>}
 {button('Récupérer et fusionner',()=>confirm('Récupérer les changements comparés ?',async()=>{await post({...review,action:'pull',mode:'merge'});setReview(null);await onChanged();}))}
 <TextInput accessibilityLabel="Message du commit" value={message} onChangeText={setMessage} placeholder="Description du commit" placeholderTextColor="#747474" style={{color:'white',padding:12}}/>
 {button('Pousser mes modifications',()=>confirm('Créer ce commit sur GitHub ?',async()=>{await post({...review,action:'push',message});setReview(null);await onChanged();}))}</>}
 </View>;
}
