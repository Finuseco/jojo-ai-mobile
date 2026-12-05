import React from 'react';
import {ActivityIndicator,Image,Pressable,ScrollView,StyleSheet,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {NavigationBar} from 'expo-navigation-bar';
import {Icon} from './Icon';
export function LoginScreen({onLogin,busy,error}:{onLogin:(provider:string)=>void;busy:boolean;error:string}){
 const insets=useSafeAreaInsets();
 return <View style={s.page}><StatusBar style="dark"/><NavigationBar style="light"/><ScrollView bounces={false} contentInsetAdjustmentBehavior="never" contentContainerStyle={[s.content,{paddingTop:16+insets.top,paddingBottom:20+insets.bottom,paddingLeft:24+insets.left,paddingRight:24+insets.right}]}>
 <View style={s.brand}><Image source={require('../assets/jojo-ai.png')} style={s.logo}/><Text style={s.brandName}>JoJo AI</Text></View>
 <View style={s.main}><Text style={s.title}>Vos idées prennent vie.</Text><Text style={s.subtitle}>Discutez, créez et retrouvez vos projets.{ '\n'}Un seul compte, partout avec vous.</Text>
 {!!error&&<View style={s.error}><Text accessibilityRole="alert" style={s.errorText}>{error}</Text></View>}
 <View style={s.providers}>{['cashpay','google','github','facebook'].map(id=><Pressable accessibilityRole="button" disabled={busy} onPress={()=>onLogin(id)} key={id} style={({pressed})=>[s.button,(pressed||busy)&&{opacity:.6}]}>
 <View style={s.icon}>{id==='cashpay'?<Image source={require('../assets/cashpay.png')} style={{width:28,height:28}}/>:id==='github'?<Icon name="github" color="#202123" size={25}/>:<Text style={[s.social,id==='facebook'&&{color:'#1877f2'}]}>{id==='google'?'G':'f'}</Text>}</View><Text style={s.buttonLabel}>Continuer avec {({cashpay:'CashPay',google:'Google',github:'GitHub',facebook:'Facebook'} as any)[id]}</Text>
 </Pressable>)}</View>{busy&&<ActivityIndicator color="#202123" style={{marginTop:18}}/>}
 <View style={s.note}><Icon name="shield" color="#747474" size={17}/><Text style={s.noteText}>Connexion sécurisée. Vérifiez votre compte, puis revenez automatiquement dans l’application.</Text></View></View>
 <Text style={s.footer}>Votre espace de création personnel</Text>
 </ScrollView></View>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},content:{flexGrow:1},brand:{flexDirection:'row',alignItems:'center',gap:10},logo:{width:34,height:34,borderRadius:9},brandName:{fontSize:20,fontWeight:'700',color:'#202123'},main:{flex:1,justifyContent:'center',paddingVertical:34,maxWidth:440,width:'100%',alignSelf:'center'},title:{fontSize:33,lineHeight:40,letterSpacing:-1,fontWeight:'700',color:'#202123',textAlign:'center'},subtitle:{fontSize:15,lineHeight:23,color:'#6b6b6b',textAlign:'center',marginTop:15,marginBottom:32},providers:{gap:12},button:{minHeight:58,borderWidth:1,borderColor:'#d9d9d9',backgroundColor:'#fff',borderRadius:29,flexDirection:'row',alignItems:'center',paddingHorizontal:22,gap:16},icon:{width:28,alignItems:'center',justifyContent:'center'},buttonLabel:{fontSize:15,fontWeight:'600',color:'#202123',flex:1},social:{fontSize:25,fontWeight:'700',color:'#4285f4'},note:{flexDirection:'row',gap:9,marginTop:25,paddingHorizontal:9},noteText:{flex:1,fontSize:12,lineHeight:18,color:'#747474'},footer:{textAlign:'center',fontSize:12,color:'#8a8a8a'},error:{backgroundColor:'#fff0f0',borderRadius:12,padding:13,marginBottom:18},errorText:{color:'#9b3030',fontSize:13,lineHeight:20}});
