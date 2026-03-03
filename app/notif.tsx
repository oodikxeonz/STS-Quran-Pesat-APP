import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { 
  Bell, 
  BookOpen, 
  Clock, 
  ChevronLeft, 
  Sun, 
  Moon 
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function Notifikasi() {
  const router = useRouter();

  const [waktuSholat, setWaktuSholat] = useState(true);
  const [ayatHarian, setAyatHarian] = useState(true);
  const [pengingatTadarus, setPengingatTadarus] = useState(false);

  const notifications = [
    {
      id: 1,
      icon: Sun,
      title: 'Waktu Dzuhur',
      time: '12:05',
      desc: 'Waktu sholat Dzuhur telah tiba. Jangan lupa untuk menunaikan sholat.',
      unread: true,
    },
    {
      id: 2,
      icon: BookOpen,
      title: 'Ayat Hari Ini',
      time: '06:00',
      desc: '"Dan bersabarlah, sesungguhnya Allah beserta orang-orang yang sabar." - QS. Al-Anfal: 46',
      unread: true,
    },
    {
      id: 3,
      icon: Moon,
      title: 'Waktu Subuh',
      time: '04:30',
      desc: 'Waktu sholat Subuh telah tiba. Bangun dan raih keberkahan pagi.',
      unread: false,
    },
    {
      id: 4,
      icon: Clock,
      title: 'Pengingat Tadarus',
      time: '20:00',
      desc: 'Sudahkah kamu membaca Al-Quran hari ini? Yuk lanjutkan bacaanmu.',
      unread: false,
    },
    {
      id: 5,
      icon: Moon,
      title: 'Waktu Maghrib',
      time: '17:55',
      desc: 'Waktu sholat Maghrib telah tiba. Segera tunaikan sholat.',
      unread: false,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifikasi</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>Pengaturan Notifikasi</Text>
          
          <View style={styles.switchRow}>
            <View style={styles.rowLabel}>
              <Bell size={20} color="#7a8f8f" />
              <Text style={styles.rowText}>Waktu Sholat</Text>
            </View>
            <Switch
              value={waktuSholat}
              onValueChange={setWaktuSholat}
              trackColor={{ false: "#E8E7E0", true: "#7a8f8f" }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.rowLabel}>
              <BookOpen size={20} color="#7a8f8f" />
              <Text style={styles.rowText}>Ayat Harian</Text>
            </View>
            <Switch
              value={ayatHarian}
              onValueChange={setAyatHarian}
              trackColor={{ false: "#E8E7E0", true: "#7a8f8f" }}
              thumbColor="#fff"
            />
          </View>

          <View style={[styles.switchRow, { borderBottomWidth: 0, paddingBottom: 5 }]}>
            <View style={styles.rowLabel}>
              <Clock size={20} color="#7a8f8f" />
              <Text style={styles.rowText}>Pengingat Tadarus</Text>
            </View>
            <Switch
              value={pengingatTadarus}
              onValueChange={setPengingatTadarus}
              trackColor={{ false: "#E8E7E0", true: "#7a8f8f" }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <Text style={styles.listLabel}>Notifikasi Terbaru</Text>

        {notifications.map((item) => (
          <View key={item.id} style={styles.notifCard}>
            <View style={styles.notifHeader}>
              <View style={styles.notifIconContainer}>
                <item.icon size={18} color="#7a8f8f" />
              </View>
              <View style={styles.notifTitleContainer}>
                <Text style={styles.notifTitleText}>{item.title}</Text>
                <View style={styles.timeRow}>
                  <Text style={styles.timeText}>{item.time}</Text>
                  {item.unread && <View style={styles.unreadDot} />}
                </View>
              </View>
            </View>
            <Text style={styles.notifDesc}>
              {item.desc}
            </Text>
          </View>
        ))}
        
        {/* Supaya konten paling bawah tidak mentok */}
        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 10 },
  backButton: { padding: 4, marginLeft: -4 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#333', marginLeft: 10 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  sectionCard: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: 'rgba(215, 213, 202, 0.5)', marginBottom: 25 },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 10 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F5F4F0' },
  rowLabel: { flexDirection: 'row', alignItems: 'center' },
  rowText: { fontSize: 14, color: '#444', marginLeft: 10, fontWeight: '500' },
  listLabel: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 12 },
  notifCard: { backgroundColor: '#FFF', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: 'rgba(215, 213, 202, 0.5)', marginBottom: 10 },
  notifHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  notifIconContainer: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#F9F8F3', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  notifTitleContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  notifTitleText: { fontSize: 14, fontWeight: '600', color: '#333' },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  timeText: { fontSize: 11, color: '#AAA' },
  unreadDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#7a8f8f', marginLeft: 6 },
  notifDesc: { fontSize: 13, color: '#666', lineHeight: 18, paddingLeft: 44 }
});