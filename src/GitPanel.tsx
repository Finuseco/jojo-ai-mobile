import React,{useState} from 'react';
import {Alert,Pressable,Text,TextInput,View} from 'react-native';
import {api} from './api';
const buttonStyle={padding:14,backgroundColor:'#302044',borderRadius:12,marginVertical:5};
export function GitPanel({projectId,onChanged}:{projectId:number;onChanged:()=>Promise<void>}){
 const [review,setReview]=useState<any>(null),[repository,setRepository]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const post=async(body:any)=>api(`/api/projects/${projectId}/github`,'POST',body);
 async function perform(work:()=>Promise<void>){setBusy(true);setError('');try{await work();}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 const button=(title:string,press:()=>void)=><Pressable disabled={busy} onPress={press} style={buttonStyle}><Text style={{color:'#e2d4ff'}}>{title}</Text></Pressable>;
 const confirm=(title:string,work:()=>Promise<void>)=>Alert.alert(title,'Les modifications seront appliquées après vérification des versions par le serveur.',[{text:'Annuler',style:'cancel'},{text:'Confirmer',onPress:()=>void perform(work)}]);
 return <View>{!!error&&<Text accessibilityRole="alert" style={{color:'#ffb6c7'}}>{error}</Text>}
 <TextInput accessibilityLabel="Dépôt GitHub à importer" autoCapitalize="none" value={repository} onChangeText={setRepository} placeholder="organisation/depot" placeholderTextColor="#9c91b0" style={{color:'white',padding:12}}/>
 {button('Importer ce dépôt',()=>confirm('Importer dans ce projet ? Sauvegardez vos fichiers avant de continuer.',async()=>{await post({action:'import',repository});setReview(null);await onChanged();}))}
 {button('Comparer GitHub et mes fichiers',()=>void perform(async()=>setReview(await post({action:'review',mode:'merge'}))))}
 {review&&<><Text style={{color:'#e2d4ff'}}>{review.commit?.message} · {review.commit?.date}</Text><Text selectable style={{color:'#aaa'}}>{review.remoteSha}</Text>{(['incoming','outgoing'] as const).map(direction=><View key={direction}><Text style={{color:'#e2d4ff',marginTop:12}}>{direction==='incoming'?'Depuis GitHub':'Modifications locales'}</Text>{(review[direction]||[]).map((f:any)=><Text key={f.path} style={{color:'#bda8d4'}}>{f.status} · {f.path}</Text>)}</View>)}{!!review.conflicts?.length&&<Text style={{color:'#ffb6c7'}}>Conflits : {JSON.stringify(review.conflicts)}</Text>}
 {button('Récupérer et fusionner',()=>confirm('Récupérer les changements comparés ?',async()=>{await post({...review,action:'pull',mode:'merge'});setReview(null);await onChanged();}))}
 <TextInput accessibilityLabel="Message du commit" value={message} onChangeText={setMessage} placeholder="Description du commit" placeholderTextColor="#9c91b0" style={{color:'white',padding:12}}/>
 {button('Pousser mes modifications',()=>confirm('Créer ce commit sur GitHub ?',async()=>{await post({...review,action:'push',message});setReview(null);await onChanged();}))}</>}
 </View>;
}
