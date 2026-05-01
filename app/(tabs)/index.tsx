import { View, Text, Image, StyleSheet } from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/Adolf.png")}
        style={styles.profilePic}
      />

      <Text style={styles.name}>Adolf Mulia Simanjuntak</Text>
      <Text style={styles.nim}>NIM: 213303040284</Text>
      <Text style={styles.jurusan}>Sistem Informasi</Text>

      <View style={styles.Card}>
        <Text style={styles.motivation}>
          “The only way to do great work is to love what you do. 
          Stay hungry, stay foolish.” — Steve Jobs
        </Text>
      </View>

      <Text style={styles.bioText}>
        🚀 Currently mastering React Native SDK 50.
        Goal: Build goated apps!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#000000'
  },
  profilePic: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: '#a099ff',
    marginBottom: 15,
    shadowColor: '#00ffff',
    shadowOffset: { width: 5, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 5,
    fontFamily: "Poppins_700Bold",
  },
  nim: {
    fontSize: 14,
    color: '#a099ff',
    marginBottom: 20,
    letterSpacing: 2,
    fontFamily: "Poppins_700Bold",
  },
  jurusan: {
    fontSize: 20,
    color: '#c6c6c6',
    marginBottom: 20,
    letterSpacing: 2,
    fontFamily: "Poppins_700Bold",
    textShadowColor: '#ffffff',
    textShadowOffset: { width: 0.5, height: 1 },
    textShadowRadius: 9,
  },
  motivation: {
    fontSize: 12,
    color: '#ffffff',
    letterSpacing: 1,
    fontFamily: "Poppins_700Bold",
    textAlign: 'center', 
    width: '70%',
  },
  Card: {
    backgroundColor: '#111',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
    width: '50%',
    marginBottom: 15,
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    display: 'flex',
    alignItems: 'center', 
    justifyContent: 'center',
  },
  bioText: {
    color: '#ccc',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});