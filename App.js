import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AuthProvider, { AuthContext } from './context/AuthContext';

import AppDrawer from './navigation/AppDrawer';
import LoginScreen from './screens/LoginScreen';

function RootNavigator() {
  const { user } = useContext(AuthContext);

  // 👉 Si pas connecté → login
  // 👉 Si connecté → Drawer
  return user ? <AppDrawer /> : <LoginScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#007AFF' }}>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </AuthProvider>
  );
}
