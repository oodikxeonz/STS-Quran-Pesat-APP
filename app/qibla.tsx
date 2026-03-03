import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  Platform 
} from 'react-native';
import { WebView } from 'react-native-webview';
import { ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function QiblaScreen() {
  const router = useRouter();
  const webViewRef = useRef(null);

  // URL Qibla Finder Google (Mode AR)
  const qiblaUrl = "https://qiblafinder.withgoogle.com/intl/id/finder/ar";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F5F1" />
      
      <SafeAreaView style={styles.safeArea}>
        {/* HEADER CUSTOM: Identik dengan desain PesatMuslim */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <ChevronLeft size={26} color="#555" strokeWidth={2.5} />
          </TouchableOpacity>
          
          <View style={styles.titleContainer}>
            <Text style={styles.headerTitle}>Kiblat via Kamera</Text>
          </View>
          
          <View style={{ width: 40 }} />
        </View>

        {/* WEBVIEW: Dengan perbaikan Izin Hardware */}
        <WebView
          ref={webViewRef}
          source={{ uri: qiblaUrl }}
          style={styles.webview}
          
          // Konfigurasi wajib agar fitur AR/Kamera/Sensor jalan
          originWhitelist={['*']}
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          
          // FIX: Memberikan izin kamera/audio langsung saat diminta web
          onPermissionRequest={(event: any) => {
            event.grant(event.resources);
          }}

          // FIX: Izinkan lokasi agar Google tahu posisi user
          geolocationEnabled={true}
          
          // User Agent khusus agar Google mengaktifkan fitur sensor gerak
          userAgent={
            Platform.OS === 'android' 
              ? 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36' 
              : 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
          }
          
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loadingOverlay}>
              <Text style={styles.loadingText}>Menyiapkan Kamera...</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F5F1',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#F9F5F1',
    zIndex: 10,
    marginTop: 25,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: -0.5,
  },
  webview: {
    flex: 1,
    backgroundColor: '#F9F5F1',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F5F1',
  },
  loadingText: {
    marginTop: 10,
    color: '#7a8f8f',
    fontWeight: '600',
  }
});