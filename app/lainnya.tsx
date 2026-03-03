import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import {
  BookOpen,
  MessageCircle,
  Heart,
  FileText,
  Compass,
  Coins,
  Book,
  Settings,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Calculator,
  PlayCircle,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

// Komponen Reusable untuk Grid Menu atas
const MenuItem = ({ icon, label, onPress }: { icon: any, label: string, onPress: () => void }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.iconCircle}>
      {icon}
    </View>
    <Text style={styles.menuLabel}>{label}</Text>
  </TouchableOpacity>
);

// Komponen Reusable untuk List Menu bawah
const ListMenuItem = ({ icon, title, subtitle, onPress }: { icon: any, title: string, subtitle: string, onPress: () => void }) => (
  <TouchableOpacity style={styles.listCard} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.listIconCircle}>
      {icon}
    </View>
    <View style={styles.listTextContainer}>
      <Text style={styles.listTitle}>{title}</Text>
      <Text style={styles.listSubtitle}>{subtitle}</Text>
    </View>
    <ChevronRight size={20} color="#9ca3af" />
  </TouchableOpacity>
);

export default function LainnyaScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Lainnya</Text>
          <TouchableOpacity onPress={() => router.push('/pengaturan')} style={styles.settingsButton}>
            <Settings size={24} color="#7a8f8f" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* MENU GRID (7 Item) */}
          <View style={styles.menuGrid}>
            <MenuItem 
              icon={<BookOpen color="#7a8f8f" size={24} />} 
              label="Al-Quran" 
              onPress={() => router.push('/alquran')} 
            />
            <MenuItem 
              icon={<MessageCircle color="#7a8f8f" size={24} />} 
              label="Doa Harian" 
              onPress={() => router.push('/doa')}
            />
            <MenuItem 
              icon={<Heart color="#7a8f8f" size={24} />} 
              label="Dzikir Duha" 
              onPress={() => router.push('/dzikir')}
            />
            <MenuItem 
              icon={<FileText color="#7a8f8f" size={24} />} 
              label="Hadits" 
              onPress={() => router.push('/hadist')}
            />
            <MenuItem 
              icon={<Compass color="#7a8f8f" size={24} />} 
              label="Arah Kiblat" 
              onPress={() => router.push('/kiblat')}
            />
            <MenuItem 
              icon={<Coins color="#7a8f8f" size={24} />} 
              label="Donasi" 
              onPress={() => router.push('/donet')}
            />
            <MenuItem 
              icon={<Book color="#7a8f8f" size={24} />} 
              label="Asmaul Husna" 
              onPress={() => router.push('/asmaulhusna')}
            />
            {/* Placeholder kosong agar grid tetap rapi jika perlu 4 kolom */}
            <View style={styles.menuItem} />
          </View>

          <Text style={styles.sectionLabel}>LAINNYA</Text>

          {/* LIST MENU BAWAH */}
          <View style={styles.listContainer}>
            <ListMenuItem 
              icon={<Calendar size={22} color="#7a8f8f" />}
              title="Kalender Hijriah"
              subtitle="Tanggal hijriah hari ini dan info singkat"
              onPress={() => router.push('/kalenderhij')}
            />
            <ListMenuItem 
              icon={<Calculator size={22} color="#7a8f8f" />}
              title="Zakat Calculator"
              subtitle="Hitung zakat mal dengan cepat"
              onPress={() => router.push('/zakatkal')}
            />
            <ListMenuItem 
              icon={<PlayCircle size={22} color="#7a8f8f" />}
              title="Kajian Online"
              subtitle="Akses kajian dari berbagai sumber"
              onPress={() => router.push('/kajianon')}
            />
          </View>

          <View style={styles.footerSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f9f6ee',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 25,
  },
  backButton: { padding: 5 },
  settingsButton: { padding: 5 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingTop: 10,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  menuItem: {
    width: '25%', // 4 kolom
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#eceae0', // Warna lingkaran abu krem soft
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  menuLabel: {
    fontSize: 12,
    color: '#444',
    textAlign: 'center',
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888',
    marginBottom: 12,
    marginLeft: 20,
    letterSpacing: 0.8,
  },
  listContainer: {
    paddingHorizontal: 15,
    gap: 12,
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#efefef',
  },
  listIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  listTextContainer: {
    flex: 1,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  listSubtitle: {
    fontSize: 12,
    color: '#888',
  },
  footerSpacing: {
    height: 40,
  },
});