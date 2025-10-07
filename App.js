import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/store/AuthContext';
import SignInScreen from './src/screens/SignInScreen';
import FeedScreen from './src/screens/FeedScreen';
import ClassMembersScreen from './src/screens/ClassMembersScreen';

function Root() {
  const { user, loading } = useAuth();
  const [route, setRoute] = React.useState('feed'); // 'feed' | 'classMembers'
  const [defaultYear, setDefaultYear] = React.useState(undefined);
  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }
  if (!user) {
    return <SignInScreen />;
  }
  return (
    <View style={{ flex: 1 }}>
      {route === 'feed' ? (
        <FeedScreen
          onOpenClassMembers={(yr) => {
            setDefaultYear(yr);
            setRoute('classMembers');
          }}
        />
      ) : (
        <ClassMembersScreen
          defaultYear={defaultYear}
          onBack={() => setRoute('feed')}
        />
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <AuthProvider>
          <Root />
        </AuthProvider>
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
