import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';

// DATA FULL 12 BULAN HIJRIAH 1447 H
const HIJRIAH_YEAR_DATA = [
  { name: 'Muharram', days: 30, offset: 4, events: [{ d: '١٠', n: 'Hari Asyura' }] },
  { name: 'Safar', days: 29, offset: 0, events: [] },
  { name: 'Rabiul Awwal', days: 30, offset: 1, events: [{ d: '١٢', n: 'Maulid Nabi SAW' }] },
  { name: 'Rabiul Akhir', days: 29, offset: 3, events: [] },
  { name: 'Jumadil Ula', days: 30, offset: 4, events: [] },
  { name: 'Jumadil Akhira', days: 29, offset: 6, events: [] },
  { name: 'Rajab', days: 30, offset: 0, events: [{ d: '٢٧', n: 'Isra Mi\'raj' }] },
  { name: 'Sya\'ban', days: 29, offset: 2, events: [{ d: '١٥', n: 'Nani Sya\'ban' }] },
  { name: 'Ramadan', days: 30, offset: 3, events: [{ d: '١', n: 'Awal Ramadan' }, { d: '١٧', n: 'Nuzulul Quran' }] },
  { name: 'Syawal', days: 29, offset: 5, events: [{ d: '١', n: 'Idul Fitri' }] },
  { name: 'Dzulqa\'dah', days: 30, offset: 6, events: [] },
  { name: 'Dzulhijjah', days: 29, offset: 1, events: [{ d: '١٠', n: 'Idul Adha' }] },
];

const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١', '١٢', '١٣', '١٤', '١٥', '١٦', '١٧', '١٨', '١٩', '٢٠', '٢١', '٢٢', '٢٣', '٢٤', '٢٥', '٢٦', '٢٧', '٢٨', '٢٩', '٣٠'];

export default function KalenderHijriahScreen() {
  const router = useRouter();
  const [monthIndex, setMonthIndex] = useState(8); // Default Ramadan

  const current = HIJRIAH_YEAR_DATA[monthIndex];
  const daysHeader = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  const handlePrev = () => {
    setMonthIndex((prev) => (prev === 0 ? 11 : prev - 1));
  };

  const handleNext = () => {
    setMonthIndex((prev) => (prev === 11 ? 0 : prev + 1));
  };

  const renderDates = () => {
    let cells = [];
    for (let i = 0; i < current.offset; i++) {
      cells.push(<View key={`empty-${i}`} style={styles.dateCell} />);
    }
    for (let i = 1; i <= current.days; i++) {
      const isToday = i === 14 && current.name === 'Ramadan';
      const hasEvent = current.events.some(e => e.d === arabicNumbers[i]);
      
      cells.push(
        <View key={i} style={styles.dateCell}>
          <View style={[styles.dateCircle, isToday && styles.activeDateCircle]}>
            <Text style={[styles.dateText, isToday && styles.activeDateText]}>
              {arabicNumbers[i]}
            </Text>
            {hasEvent && <View style={styles.dotIndicator} />}
          </View>
        </View>
      );
    }
    return cells;
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Kalender Hijriah</Text>
          {/* PERBAIKAN: div diganti View */}
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.cardHeaderInline}>
              <View>
                <Text style={styles.cardTitleText}>Tanggal Hijriah Hari Ini</Text>
                <Text style={styles.cardSubtitleText}>Selasa, 3 Maret 2026</Text>
              </View>
              <View style={styles.iconCircleSmall}>
                <CalendarIcon size={20} color="#9ca3af" />
              </View>
            </View>
            <View style={styles.todayBox}>
              <Text style={styles.todayText}>Selasa, ١٤ Ramadan ١٤٤٧ H</Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.monthHeader}>
              <TouchableOpacity onPress={handlePrev} activeOpacity={0.6}>
                <ChevronLeft size={24} color="#7a8f8f" />
              </TouchableOpacity>
              <View style={styles.monthTitleContainer}>
                <Text style={styles.monthName}>{current.name}</Text>
                <Text style={styles.yearName}>١٤٤٧ هـ</Text>
              </View>
              <TouchableOpacity onPress={handleNext} activeOpacity={0.6}>
                <ChevronRight size={24} color="#7a8f8f" />
              </TouchableOpacity>
            </View>

            <View style={styles.daysRow}>
              {daysHeader.map((d, i) => (
                <Text key={i} style={styles.dayLabel}>{d}</Text>
              ))}
            </View>

            <View style={styles.datesGrid}>
              {renderDates()}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitleText}>Peringatan Bulan Ini</Text>
            <View style={styles.eventList}>
              {current.events.length > 0 ? current.events.map((ev, i) => (
                <View key={i} style={styles.eventItem}>
                  <Text style={styles.eventDate}>{ev.d}</Text>
                  <Text style={styles.eventName}>{ev.n}</Text>
                </View>
              )) : (
                <Text style={styles.noEventText}>Tidak ada peringatan besar bulan ini.</Text>
              )}
            </View>
          </View>
          <View style={{ height: 30 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 10, marginTop: 25 },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#333' },
  scrollContent: { paddingHorizontal: 15, paddingTop: 10 },
  card: { backgroundColor: '#ffffff', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#efefef', marginBottom: 15 },
  cardHeaderInline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  iconCircleSmall: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#f8f9fa', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#f1f1f1' },
  cardTitleText: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  cardSubtitleText: { fontSize: 12, color: '#888' },
  todayBox: { backgroundColor: '#f6f3e9', padding: 15, borderRadius: 12 },
  todayText: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', textAlign: 'center' },
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  monthTitleContainer: { alignItems: 'center' },
  monthName: { fontSize: 18, fontWeight: '800', color: '#1a1a1a' },
  yearName: { fontSize: 13, color: '#888' },
  daysRow: { flexDirection: 'row', marginBottom: 15 },
  dayLabel: { flex: 1, textAlign: 'center', fontSize: 12, color: '#888', fontWeight: '600' },
  datesGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dateCell: { width: '14.28%', height: 45, alignItems: 'center', justifyContent: 'center' },
  dateCircle: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  activeDateCircle: { backgroundColor: '#7a8f8f' },
  dateText: { fontSize: 14, color: '#333' },
  activeDateText: { color: '#ffffff', fontWeight: '700' },
  dotIndicator: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#e67e22', position: 'absolute', bottom: 4 },
  eventList: { marginTop: 15, gap: 12 },
  eventItem: { flexDirection: 'row', alignItems: 'center' },
  eventDate: { fontSize: 14, fontWeight: '700', color: '#1a1a1a', width: 30 },
  eventName: { fontSize: 14, color: '#444' },
  noEventText: { fontSize: 14, color: '#aaa', fontStyle: 'italic' },
});