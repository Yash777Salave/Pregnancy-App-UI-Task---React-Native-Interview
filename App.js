import { View, StatusBar } from 'react-native';
import React from 'react';
import TrialDashboard from './src/screens/TrialDashboard';
const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF8F8" />
      <TrialDashboard />
    </View>
  );
};

export default App;
