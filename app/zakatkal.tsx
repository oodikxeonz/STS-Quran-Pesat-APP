import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
} from 'react-native';
import { ChevronLeft, Calculator } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ZakatCalculatorScreen() {
  const router = useRouter();
  
  const [totalHarta, setTotalHarta] = useState('');
  const [nisab, setNisab] = useState(''); 
  const [estimasi, setEstimasi] = useState(0);

  // Logika: Hitung langsung jika nisab kosong, 
  // atau cek syarat jika nisab diisi.
  useEffect(() => {
    const harta = parseFloat(totalHarta) || 0;
    const batasNisab = parseFloat(nisab) || 0;

    if (harta > 0) {
      if (batasNisab > 0) {
        // Jika ada nisab, harus lebih besar atau sama dengan nisab
        if (harta >= batasNisab) {
          setEstimasi(harta * 0.025);
        } else {
          setEstimasi(0);
        }
      } else {
        // Jika nisab kosong, langsung hitung 2.5%
        setEstimasi(harta * 0.025);
      }
    } else {
      setEstimasi(0);
    }
  }, [totalHarta, nisab]);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(val).replace('IDR', 'Rp');
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Zakat Calculator</Text>
          <View style={{ width: 40 }} /> 
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>
                <Calculator size={22} color="#9ca3af" />
              </View>
              <View>
                <Text style={styles.cardTitleText}>Hitung Zakat Mal</Text>
                <Text style={styles.cardSubtitleText}>Masukkan total harta dan nisab (opsional).</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Total Harta (IDR)</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 15000000"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={totalHarta}
                onChangeText={setTotalHarta}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nisab (IDR) - opsional</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 85000000"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={nisab}
                onChangeText={setNisab}
              />
            </View>

            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Estimasi zakat (2.5%)</Text>
              <Text style={styles.resultValue}>{formatRupiah(estimasi)}</Text>
              <Text style={styles.resultNote}>
                {totalHarta === '' 
                  ? "Belum ada data harta." 
                  : (parseFloat(nisab) > 0 && (parseFloat(totalHarta) < parseFloat(nisab))
                      ? "Belum memenuhi nisab." 
                      : "Estimasi kewajiban zakat kamu.")}
              </Text>
            </View>

            <Text style={styles.footerNote}>
              Catatan: Nisab mengikuti harga emas 85 gram. Masukkan nisab sesuai harga emas hari ini untuk hasil lebih akurat.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 25,
  },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#333' },
  scrollContent: { paddingHorizontal: 15, paddingTop: 10 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#efefef',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#f1f1f1',
  },
  cardTitleText: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  cardSubtitleText: { fontSize: 12, color: '#888' },
  inputGroup: { marginBottom: 15 },
  inputLabel: { fontSize: 12, color: '#888', marginBottom: 8, fontWeight: '500' },
  input: {
    backgroundColor: '#f6f3e9', 
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#333',
  },
  resultBox: {
    backgroundColor: '#f1f5f3', 
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
    marginBottom: 15,
  },
  resultLabel: { fontSize: 13, color: '#555', marginBottom: 5 },
  resultValue: { fontSize: 22, fontWeight: '800', color: '#2d4a4a', marginBottom: 5 },
  resultNote: { fontSize: 12, color: '#888' },
  footerNote: {
    fontSize: 12,
    color: '#888',
    lineHeight: 18,
    borderTopWidth: 1,
    borderTopColor: '#f1f1f1',
    paddingTop: 15,
  },
});