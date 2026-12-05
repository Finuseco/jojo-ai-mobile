import {ChatComposer,Attachment} from './ChatComposer';
import {Icon} from './Icon';
import {usePreferences} from './preferences';
import React,{useState} from 'react';
import {Alert,Image,Pressable,ScrollView,StyleSheet,Text,TextInput,View} from 'react-native';
const suggestions=[
 {icon:'⌘',title:'Application mobile',detail:'Android & iOS',template:'react-native',mode:'build',prompt:'Je souhaite créer une application mobile React Native pour '},
 {icon:'◇',title:'Site professionnel',detail:'Web & commerce',template:'web',mode:'build',prompt:'Je souhaite créer un site professionnel pour '},
 {icon:'✧',title:'Assistant intelligent',detail:'Chatbot & outils',template:'react',mode:'build',prompt:'Je souhaite créer un assistant intelligent qui '},
 {icon:'▧',title:'Image & photo',detail:'Une idée, un visuel',template:'empty',mode:'image',prompt:'Crée une image représentant '},
 {icon:'◈',title:'Logo de marque',detail:'Votre identité',template:'empty',mode:'logo',prompt:'Crée un logo pour '},
 {icon:'↗',title:'Visuel publicitaire',detail:'Campagnes & produits',template:'empty',mode:'image',prompt:'Crée un visuel publicitaire pour '},
];
export function ChatHome({busy,imagesAvailable,onStart,onHistory,attachments,onAttachments,onError,onTranscribe}:{busy:boolean;imagesAvailable:boolean;onStart:(prompt:string,template:string,mode:string)=>void;onHistory:()=>void;attachments:Attachment[];onAttachments:(a:Attachment[])=>void;onError:(s:string)=>void;onTranscribe:(uri:string)=>Promise<string>}){
 const {t,colors:c}=usePreferences();
 const [prompt,setPrompt]=useState(''),[template,setTemplate]=useState('empty'),[mode,setMode]=useState('build');
 return <View style={{flex:1}}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
 <View style={{alignItems:'center',marginTop:12,marginBottom:4}}><Image source={require('../assets/jojo-ai.png')} style={{width:60,height:60,opacity:.25,tintColor:c.muted}}/></View><Text style={[s.kicker,{color:c.muted,textAlign:'center'}]}>{t('welcome')}</Text><Text style={[s.hero,{color:c.text,textAlign:'center'}]}>{t('hero')}</Text><Text style={[s.sub,{color:c.muted,textAlign:'center'}]}>{t('sub')}</Text>
 <View style={s.grid}>{suggestions.map(item=><Pressable key={item.title} accessibilityRole="button" style={[s.card,mode===item.mode&&template===item.template&&s.selected]} onPress={()=>{if(item.mode!=='build'&&!imagesAvailable){Alert.alert('Images indisponibles','Activez la génération d’images dans votre configuration JoJo AI ou ajoutez une clé compatible.');return;}setMode(item.mode);setTemplate(item.template);setPrompt(item.prompt);}}><View style={{marginBottom:14}}><Icon name={item.mode==='build'?'code':'image'} color="#486e9d" size={27}/></View><Text style={s.label}>{item.title}</Text><Text style={s.detail}>{item.detail}{item.mode!=='build'&&!imagesAvailable?' · à configurer':''}</Text></Pressable>)}</View>
 <Pressable accessibilityRole="button" onPress={onHistory} style={s.history}><Text style={[s.label,{color:c.text}]}>↶ {t('resume')}</Text><Text style={[s.detail,{color:c.muted}]}>{t('historyHint')}</Text></Pressable>
 </ScrollView><ChatComposer value={prompt} onChange={setPrompt} onSend={()=>onStart(prompt,template,mode)} busy={busy} attachments={attachments} onAttachments={onAttachments} onError={onError} onTranscribe={onTranscribe}/></View>;
}
const s=StyleSheet.create({content:{padding:24,gap:18,paddingBottom:20},kicker:{fontSize:10,fontWeight:'700',letterSpacing:2.5,color:'#142440'},hero:{fontSize:35,lineHeight:42,fontWeight:'800',color:'#142440'},sub:{fontSize:15,lineHeight:23,color:'#718097'},grid:{flexDirection:'row',flexWrap:'wrap',gap:10,marginTop:12},card:{width:'48%',backgroundColor:'#ffffff',padding:16,borderRadius:18,borderWidth:1,borderColor:'#dce3ee',minHeight:125},selected:{borderColor:'#486e9d'},icon:{fontSize:27,color:'#86daef',marginBottom:14},label:{fontSize:14,fontWeight:'600',color:'#233652'},detail:{fontSize:12,lineHeight:19,color:'#718097',marginTop:5},future:{borderRadius:16,padding:16,backgroundColor:'#191321'},history:{paddingVertical:14},composer:{margin:12,padding:14,borderRadius:22,backgroundColor:'#251b32',borderWidth:1,borderColor:'#51386a'},input:{color:'#f4eaff',fontSize:16,minHeight:55,maxHeight:130,textAlignVertical:'top'},sendRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},send:{backgroundColor:'#9866de',width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'},sendText:{fontSize:25,color:'#fff',fontWeight:'700'}});
