import React, {useEffect, useRef, useState} from 'react';
import {ActivityIndicator, BackHandler, Image, Linking, Pressable, Share, StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {WebView} from 'react-native-webview';
import {STUDIO_ORIGIN, navigationPolicy} from './src/navigation';

export default function App() { return <SafeAreaProvider><MobileStudio /></SafeAreaProvider>; }
function MobileStudio() {
 const web = useRef<WebView<{}>>(null);
 const currentUrl = useRef(STUDIO_ORIGIN);
 const [initialLoad, setInitialLoad] = useState(true);
 const [loading, setLoading] = useState(true);
 const [progress, setProgress] = useState(0);
 const [error, setError] = useState('');
 const [shareError, setShareError] = useState('');
 const [canGoBack, setCanGoBack] = useState(false);
 useEffect(() => {
  if (!loading) return;
  const timer = setTimeout(() => {setLoading(false); setError('Le chargement prend trop de temps. Vérifiez votre connexion puis réessayez.');}, 30000);
  return () => clearTimeout(timer);
 }, [loading]);
 useEffect(() => {
  const listener = BackHandler.addEventListener('hardwareBackPress', () => {
   if (!canGoBack) return false;
   web.current?.goBack(); return true;
  });
  return () => listener.remove();
 }, [canGoBack]);
 const external = (target: string) => {
  if (navigationPolicy(target) === 'deny') return;
  Linking.openURL(target).catch(() => setShareError('Impossible d’ouvrir ce lien.'));
 };
 const retry = () => {setError(''); web.current?.reload();};
 // Share the public homepage, never a private project URL or an OAuth token.
 const share = async (service: 'whatsapp' | 'telegram' | 'system') => {
  setShareError('');
  try {
   if (service === 'system') await Share.share({message: 'Découvrez JoJo AI : ' + STUDIO_ORIGIN});
   else await Linking.openURL(service === 'whatsapp'
    ? 'https://wa.me/?text=' + encodeURIComponent('Découvrez JoJo AI : ' + STUDIO_ORIGIN)
    : 'https://t.me/share/url?url=' + encodeURIComponent(STUDIO_ORIGIN) + '&text=' + encodeURIComponent('Découvrez JoJo AI'));
  } catch { setShareError('Le partage est indisponible. Réessayez avec le bouton Partager.'); }
 };
 return <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
  <StatusBar style="light" />
  <View style={styles.body}>
   <WebView<{}> ref={web} source={{uri:STUDIO_ORIGIN}} style={styles.web} originWhitelist={['https://*']} javaScriptEnabled domStorageEnabled sharedCookiesEnabled thirdPartyCookiesEnabled allowsBackForwardNavigationGestures allowsInlineMediaPlayback mediaPlaybackRequiresUserAction mixedContentMode="never" allowFileAccess={false} allowFileAccessFromFileURLs={false} allowUniversalAccessFromFileURLs={false} setSupportMultipleWindows onShouldStartLoadWithRequest={request=>{const policy=navigationPolicy(request.url,request.isTopFrame!==false);if(policy==='external')external(request.url);return policy==='internal';}} onOpenWindow={event=>external(event.nativeEvent.targetUrl)} onNavigationStateChange={state=>{setCanGoBack(state.canGoBack);currentUrl.current=state.url;}} onLoadStart={()=>{setLoading(true);setProgress(0);setError('');}} onLoadProgress={event=>setProgress(event.nativeEvent.progress)} onLoadEnd={()=>{setLoading(false);setInitialLoad(false);}} onError={()=>{setLoading(false);setError('Le studio est inaccessible. Vérifiez votre connexion et réessayez.');}} onHttpError={event=>{if(event.nativeEvent.url===currentUrl.current){setLoading(false);setError(`Le serveur a répondu avec l’erreur ${event.nativeEvent.statusCode}.`);}}} onContentProcessDidTerminate={()=>{setLoading(false);setError('Le système a fermé le contenu du studio. Rechargez pour reprendre.');}} onRenderProcessGone={()=>{setLoading(false);setError('Le moteur d’affichage s’est arrêté. Rechargez pour reprendre.');}}/>
   {loading && !error && (initialLoad
    ? <View style={styles.startup} pointerEvents="none"><Image source={require('./assets/jojo-ai.png')} style={styles.logo} /><ActivityIndicator color="#a78bfa" /><Text style={styles.caption}>Ouverture de JoJo AI…</Text></View>
    : <View style={styles.track} pointerEvents="none"><View style={[styles.fill, {width: `${Math.round(progress * 100)}%`}]} /></View>)}
   {!!error && <View style={styles.error}><Text accessibilityRole="alert" style={styles.message}>{error}</Text><Pressable accessibilityRole="button" onPress={retry} style={styles.button}><Text style={styles.label}>Réessayer</Text></Pressable><Pressable accessibilityRole="button" onPress={() => external(STUDIO_ORIGIN)} style={styles.button}><Text style={styles.label}>Ouvrir dans le navigateur</Text></Pressable></View>}
  </View>
  {!!shareError && <Text accessibilityRole="alert" style={styles.notice}>{shareError}</Text>}
  <View style={styles.shortcuts}>
   {([['whatsapp', 'WhatsApp'], ['telegram', 'Telegram'], ['system', 'Partager']] as const).map(([id, label]) => <Pressable key={id} accessibilityRole="button" accessibilityLabel={'Partager JoJo AI — ' + label} style={styles.shortcut} onPress={() => void share(id)}><Text style={styles.label}>{label}</Text></Pressable>)}
  </View>
 </SafeAreaView>;
}
const styles = StyleSheet.create({
 safe: {flex: 1, backgroundColor: '#100c17'},
 body: {flex: 1}, web: {flex: 1, backgroundColor: '#100c17'},
 startup: {position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: '#100c17', justifyContent: 'center', alignItems: 'center', gap: 16},
 logo: {width: 72, height: 72, resizeMode: 'contain'}, caption: {color: '#b9adc9', fontSize: 12},
 track: {position: 'absolute', top: 0, left: 0, right: 0, height: 2, backgroundColor: '#342747'},
 fill: {height: 2, backgroundColor: '#a78bfa'},
 error: {position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: '#100c17', justifyContent: 'center', padding: 24, gap: 16},
 message: {color: '#ede5f8', fontSize: 16, lineHeight: 24},
 button: {padding: 16, borderRadius: 12, backgroundColor: '#302044', alignItems: 'center'},
 shortcuts: {flexDirection: 'row', borderTopWidth: 1, borderColor: '#30243e', paddingHorizontal: 4},
 shortcut: {flex: 1, minHeight: 48, paddingVertical: 12, paddingHorizontal: 4, alignItems: 'center', justifyContent: 'center'},
 label: {color: '#dfcdff', fontWeight: '600', fontSize: 13},
 notice: {color: '#dfcdff', padding: 10, fontSize: 12},
});
