import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar
} from 'react-native';
import { ChevronLeft, RotateCcw } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function DoaDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Mengambil ID dari navigasi
  const [loading, setLoading] = useState(true);
  const [doa, setDoa] = useState<any>(null);

  const fetchDetailDoa = async () => {
    try {
      setLoading(true);
      const response = await fetch(`https://open-api.my.id/api/doa/${id}`);
      const data = await response.json();
      setDoa(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchDetailDoa();
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#7a8f8f" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* APPBAR */}
      <View style={styles.appBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#7a8f8f" />
        </TouchableOpacity>
        <Text style={styles.titlePage}>Detail Doa</Text>
        <TouchableOpacity onPress={fetchDetailDoa}>
          <RotateCcw size={24} color="#7a8f8f" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.mainCard}>
          {/* NOMOR & JUDUL */}
          <Text style={styles.doaNumber}>Doa #{id}</Text>
          <Text style={styles.judulDoa}>{doa?.judul}</Text>
          
          <View style={styles.divider} />

          {/* SECTION ARAB */}
          <View style={styles.section}>
            <Text style={styles.label}>ARAB</Text>
            <Text style={styles.arabText}>{doa?.arab}</Text>
          </View>

          {/* SECTION LATIN */}
          <View style={styles.section}>
            <Text style={styles.label}>LATIN</Text>
            <Text style={styles.latinText}>{doa?.latin}</Text>
          </View>

          {/* SECTION TERJEMAHAN */}
          <View style={styles.section}>
            <Text style={styles.label}>TERJEMAHAN</Text>
            <Text style={styles.terjemahText}>{doa?.terjemah}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7e8', // Warna krem 100% mirip gambar
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 40,
  },
  titlePage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContent: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    borderWidth: 1,
    borderColor: '#e0d8c8',
    // Shadow halus
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  doaNumber: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    marginBottom: 5,
  },
  judulDoa: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 20,
  },
  section: {
    marginBottom: 25,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#7a8f8f', // Warna abu-hijau sesuai tema
    letterSpacing: 1,
    marginBottom: 10,
  },
  arabText: {
    fontSize: 26,
    textAlign: 'right',
    color: '#333',
    lineHeight: 45,
    fontFamily: 'System', 
  },
  latinText: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  terjemahText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
});