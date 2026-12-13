import React, { useState } from 'react';
import { StatusBar, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen';
import AssistantScreen from './screens/AssistantScreen';
import LearnScreen from './screens/LearnScreen';
import MyLearningScreen from './screens/MyLearningScreen';
import RemindersScreen from './screens/RemindersScreen';
import { NavigationContext, SaarthiRoute } from './navigation';

export default function App() {
  const [route, setRoute] = useState<SaarthiRoute>('Home');
  const Screen = route === 'Assistant' ? AssistantScreen : route === 'Learn' ? LearnScreen : route === 'MyLearning' ? MyLearningScreen : route === 'Reminders' ? RemindersScreen : HomeScreen;
  return <SafeAreaProvider><SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: '#FAF8F3' }}><StatusBar barStyle="dark-content" /><View style={{ flex: 1 }}><NavigationContext.Provider value={{ route, navigate: setRoute }}><Screen /></NavigationContext.Provider></View></SafeAreaView></SafeAreaProvider>;
}

