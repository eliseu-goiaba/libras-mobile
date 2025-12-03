// App.js
import React from 'react';
import { SafeAreaView, StatusBar, Platform } from 'react-native';
import TextToLibrasMobile from './src/components/TextToLibrasMobile';

export default function App() {
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'#fff', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0}}>
      <TextToLibrasMobile />
    </SafeAreaView>
  );
}
