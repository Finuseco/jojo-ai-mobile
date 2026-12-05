import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import * as SecureStore from 'expo-secure-store';

type Language='fr'|'en';
type Appearance='light'|'dark';
const words={
 fr:{chat:'Discussion',preview:'Aperçu',files:'Fichiers',more:'Plus',menu:'Menu',history:'Historique',account:'Compte et réglages',newChat:'Nouvelle conversation',search:'Rechercher une conversation',yourChats:'Vos conversations',preferences:'Préférences',appearance:'Apparence',light:'Clair',dark:'Sombre',language:'Langue',french:'Français',english:'English',profile:'Profil et compte',providers:'Assistants IA',personalKey:'Ma clé personnelle',sharedCredits:'Crédits JoJo AI',saveKey:'Enregistrer la clé',emptyTitle:'Que souhaitez-vous créer ?',emptyHint:'Décrivez votre idée ou choisissez un point de départ.',welcome:'VOTRE ESPACE DE CRÉATION',hero:'Une idée.\nDes possibilités infinies.',sub:'Imaginez, échangez et construisez avec JoJo AI.',resume:'Reprendre une conversation',historyHint:'Vos projets et échanges vous attendent dans l’historique.'},
 en:{chat:'Chat',preview:'Preview',files:'Files',more:'More',menu:'Menu',history:'History',account:'Account & settings',newChat:'New chat',search:'Search conversations',yourChats:'Your conversations',preferences:'Preferences',appearance:'Appearance',light:'Light',dark:'Dark',language:'Language',french:'Français',english:'English',profile:'Profile & account',providers:'AI assistants',personalKey:'My personal key',sharedCredits:'JoJo AI credits',saveKey:'Save key',emptyTitle:'What would you like to create?',emptyHint:'Describe your idea or choose a place to start.',welcome:'YOUR CREATIVE SPACE',hero:'One idea.\nInfinite possibilities.',sub:'Imagine, explore, and build with JoJo AI.',resume:'Continue a conversation',historyHint:'Your projects and chats are waiting in your history.'}
};
const lightColors={bg:'#f4f6fa',surface:'#ffffff',raised:'#e8eef6',line:'#dce3ee',text:'#142440',muted:'#718097',accent:'#0d1b40',blue:'#486e9d'};
const darkColors={bg:'#10141c',surface:'#191f2a',raised:'#242c39',line:'#303a49',text:'#f1f4f9',muted:'#a0adbd',accent:'#82a9ff',blue:'#9bb8ff'};
const Context=createContext<any>(null);
export function PreferencesProvider({children}:{children:React.ReactNode}){const [language,setLanguage]=useState<Language>('fr'),[appearance,setAppearance]=useState<Appearance>('light'),[loaded,setLoaded]=useState(false);
 useEffect(()=>{void Promise.all([SecureStore.getItemAsync('jojo-language'),SecureStore.getItemAsync('jojo-appearance')]).then(([l,a])=>{if(l==='en'||l==='fr')setLanguage(l);if(a==='light'||a==='dark')setAppearance(a);}).finally(()=>setLoaded(true));},[]);
 const value=useMemo(()=>({language,appearance,loaded,colors:appearance==='dark'?darkColors:lightColors,t:(key:keyof typeof words.fr)=>words[language][key],setLanguage:(v:Language)=>{setLanguage(v);void SecureStore.setItemAsync('jojo-language',v);},setAppearance:(v:Appearance)=>{setAppearance(v);void SecureStore.setItemAsync('jojo-appearance',v);}}),[language,appearance,loaded]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function usePreferences(){return useContext(Context)||{language:'fr',appearance:'light',loaded:true,colors:lightColors,t:(key:keyof typeof words.fr)=>words.fr[key],setLanguage:()=>{},setAppearance:()=>{}};}
