import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, ImageBackground, StyleSheet, View } from "react-native";

export default function Index() {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in: Muncul perlahan
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Tahan splash selama 3 detik baru pindah
    const t = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 1500, // Dipercepat dikit biar nggak kelamaan nunggu transisinya
        useNativeDriver: true,
      }).start(() => {
        router.replace("/(tabs)");
      });
    }, 3000);

    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.animatedWrap, { opacity }]}>
        <ImageBackground
          source={require("../assets/images/splashm.png")}
          style={styles.image}
          // "cover" = Full layar, proporsional (paling pas buat splash)
          // "contain" = Gambar utuh kelihatan semua tapi mungkin ada sisa ruang
          resizeMode="cover" 
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7e8', // Samain sama warna background aplikasi lu biar smooth
  },
  animatedWrap: {
    flex: 1,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});