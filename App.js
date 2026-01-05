// App.js - SE-MO Social avec Expo
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import { auth } from './src/services/firebase';

export default function App() {
  const handleTest = () => {
    Alert.alert(
      '🎉 FÉLICITATIONS !',
      'SE-MO Social fonctionne parfaitement !\n\n' +
      'Firebase connecté au projet : se-mo-29cf2'
    );
    console.log('✅ Application SE-MO prête !');
    console.log('Firebase auth:', auth);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SE-MO Social</Text>
        <Text style={styles.headerSubtitle}>Votre réseau social</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.successIcon}>✅</Text>
        <Text style={styles.successText}>Application prête !</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Configuration réussie :</Text>
          <Text style={styles.cardItem}>• Expo SDK 51 ✓</Text>
          <Text style={styles.cardItem}>• Firebase v10 ✓</Text>
          <Text style={styles.cardItem}>• Projet : se-mo-29cf2 ✓</Text>
          <Text style={styles.cardItem}>• Tunnel activé ✓</Text>
        </View>
        
        <Button
          title="Tester maintenant"
          onPress={handleTest}
          color="#4CAF50"
          style={styles.button}
        />
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Prochaine étape : Authentification</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  headerTitle: {
    fontSize: 38,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.9)',
  },
  content: {
    flex: 1,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    fontSize: 70,
    marginBottom: 15,
    color: '#4CAF50',
  },
  successText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 20,
    width: '95%',
    marginBottom: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 20,
    textAlign: 'center',
  },
  cardItem: {
    fontSize: 18,
    color: '#495057',
    marginBottom: 12,
    paddingLeft: 10,
  },
  button: {
    marginTop: 20,
    borderRadius: 12,
    paddingVertical: 15,
    width: '80%',
  },
  footer: {
    backgroundColor: '#343a40',
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
});