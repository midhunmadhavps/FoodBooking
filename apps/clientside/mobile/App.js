import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LoginScreen from './src/modules/auth/screens/LoginScreen';
import WelcomeScreen from './src/modules/auth/screens/WelcomeScreen';

export default function App() {
  const [screen, setScreen] = useState('welcome');

  return (
    <View style={styles.container}>
      <StatusBar style={screen === 'welcome' ? 'light' : 'dark'} />
      {screen === 'welcome' ? (
        <WelcomeScreen onContinue={() => setScreen('login')} />
      ) : (
        <LoginScreen onBack={() => setScreen('welcome')} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F1',
  },
});
