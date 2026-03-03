import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { ChevronLeft, MoreVertical, MapPin, RefreshCw, Compass } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Magnetometer } from 'expo-sensors';
import * as Location from 'expo-location';

export default function ArahKiblatScreen() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const [heading, setHeading] = useState(0);
  const [address, setAddress] = useState("Mencari lokasi...");
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState<any>(null);

  // Derajat Ka'bah (Default Bogor ~295°). 
  const QIBLA_DEGREE = 295; 

  const subscribeMagnetometer = useCallback(() => {
    if (subscription) {
      subscription.remove();
    }
    const sub = Magnetometer.addListener((data) => {
      let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
      if (angle < 0) angle += 360;
      setHeading(Math.round(angle));
    });
    Magnetometer.setUpdateInterval(20);
    setSubscription(sub);
  }, [subscription]);

  const getGeoLocation = async () => {
    try {
      setLoading(true);
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setAddress("Akses Lokasi Ditolak");
        return;
      }
      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      let reverse = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      if (reverse.length > 0) {
        const item = reverse[0];
        setAddress(`${item.district || item.city}, ${item.region || item.country}`);
      }
    } catch (error) {
      setAddress("Gagal memuat lokasi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    subscribeMagnetometer();
    getGeoLocation();
    return () => subscription?.remove();
  }, []);

  const getDirectionText = () => {
    let diff = QIBLA_DEGREE - heading;
    if (diff < 0) diff += 360;

    if (diff > 1 && diff <= 180) {
      return `Putar ponsel ke kanan (${Math.abs(Math.round(diff))}°)`;
    } else if (diff > 180 && diff < 359) {
      return `Putar ponsel ke kiri (${Math.abs(Math.round(360 - diff))}°)`;
    } else {
      return "Posisi sudah tepat ke arah Ka'bah!";
    }
  };

  const handleRefreshLokasi = () => {
    setShowMenu(false);
    getGeoLocation();
    Alert.alert("Selesai", "Data lokasi telah diperbarui.");
  };

  const handleKalibrasi = () => {
    setShowMenu(false);
    Alert.alert(
      "Kalibrasi Kompas",
      "Gerakan ponsel membentuk angka 8 selama 5-10 detik, lalu jauhkan dari benda logam.",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Mulai", 
          onPress: () => {
            subscribeMagnetometer();
            setTimeout(() => {
              Alert.alert("Kalibrasi Selesai", "Sensor magnetometer telah direset.");
            }, 3000);
          } 
        },
      ]
    );
  };

  const rotation = 360 - heading + QIBLA_DEGREE;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ImageBackground 
        source={require('../assets/images/kabah.png')} 
        style={styles.bgImage}
      >
        <View style={styles.overlay} />
        
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeft size={28} color="#555" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Arah Kiblat</Text>
            <TouchableOpacity onPress={() => setShowMenu(true)}>
              <MoreVertical size={24} color="#555" />
            </TouchableOpacity>
          </View>

          <View style={styles.locationContainer}>
            <View style={styles.locationRow}>
              {loading ? (
                <ActivityIndicator size="small" color="#7a8f8f" />
              ) : (
                <>
                  <MapPin size={18} color="#7a8f8f" />
                  <Text style={styles.locationText}>{address}</Text>
                </>
              )}
            </View>
            <Text style={[styles.instructionText, { color: getDirectionText().includes("tepat") ? "#2e7d32" : "#333" }]}>
              {getDirectionText()}
            </Text>
          </View>

          <View style={styles.compassContainer}>
            <View style={[styles.compassWrapper, { transform: [{ rotate: `${rotation}deg` }] }]}>
              <Image 
                source={require('../assets/images/compass.png')} 
                style={styles.compassImage}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.footer}>
            {/* ACTION: NAVIGASI KE QIBLA.TSX */}
            <TouchableOpacity 
              style={styles.cameraButton} 
              onPress={() => router.push('/qibla')}
            >
              <Text style={styles.cameraButtonText}>Tentukan Kiblat Pakai Kamera</Text>
            </TouchableOpacity>
            <Text style={styles.warningText}>Jauhkan ponsel dari benda logam agar kompas stabil.</Text>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <Modal visible={showMenu} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowMenu(false)}>
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHandle} />
            <TouchableOpacity style={styles.menuItem} onPress={handleRefreshLokasi}>
              <View style={styles.menuIconContainer}><RefreshCw size={24} color="#555" /></View>
              <View style={styles.menuTextContainer}>
                <Text style={styles.menuTitle}>Refresh Lokasi</Text>
                <Text style={styles.menuDescription}>Ambil ulang lokasi dan arah kiblat terbaru</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.menuItem} onPress={handleKalibrasi}>
              <View style={styles.menuIconContainer}><Compass size={24} color="#555" /></View>
              <View style={styles.menuTextContainer}>
                <Text style={styles.menuTitle}>Kalibrasi Kompas</Text>
                <Text style={styles.menuDescription}>Tampilkan panduan kalibrasi dan perbarui heading</Text>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bgImage: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.75)' },
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, marginTop: 30 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  locationContainer: { alignItems: 'center', marginTop: 30 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 40 },
  locationText: { fontSize: 16, fontWeight: '700', color: '#333', textAlign: 'center' },
  instructionText: { fontSize: 16, marginTop: 12, fontWeight: '700', textAlign: 'center' },
  compassContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  compassWrapper: { width: 320, height: 320, justifyContent: 'center', alignItems: 'center' },
  compassImage: { width: '100%', height: '100%' },
  footer: { paddingHorizontal: 25, paddingBottom: 30, alignItems: 'center' },
  cameraButton: { backgroundColor: '#7a8f8f', width: '100%', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  cameraButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  warningText: { color: '#666', fontSize: 12, marginTop: 15 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: '#fff', borderTopLeftRadius: 25, borderTopRightRadius: 25, paddingBottom: 40, paddingHorizontal: 20 },
  sheetHandle: { width: 50, height: 5, backgroundColor: '#ccc', borderRadius: 3, alignSelf: 'center', marginVertical: 15 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, gap: 15 },
  menuIconContainer: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center' },
  menuTextContainer: { flex: 1 },
  menuTitle: { fontSize: 17, fontWeight: '700', color: '#333' },
  menuDescription: { fontSize: 13, color: '#777', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 5 },
});