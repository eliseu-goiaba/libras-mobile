// src/components/TextToLibrasMobile.js
import React, { useState, useMemo } from 'react';
import {
  View, Text, TextInput, Image, ScrollView,
  TouchableOpacity, StyleSheet, Dimensions
} from 'react-native';
import { letterToAsset, alphabet } from '../utils/mapping';

const { width } = Dimensions.get('window');

export default function TextToLibrasMobile() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('textToLibras'); // 'textToLibras' | 'librasToText'
  const [constructed, setConstructed] = useState(''); // palavra formada no modo Libras->Texto

  const sequence = useMemo(() => {
    return text.split('').map(ch => ({ ch, asset: letterToAsset(ch) }));
  }, [text]);

  function onAlphabetPress(letter) {
    // modo Libras->Texto: concatena letra
    setConstructed(prev => prev + letter);
  }

  function onBackspaceConstructed() {
    setConstructed(prev => prev.slice(0, -1));
  }

  return (
    <View style={{flex:1, padding:16}}>
      <View style={styles.header}>
        <Text style={styles.title}>Libras — Clube Baluarte</Text>
        <View style={styles.modeRow}>
          <TouchableOpacity
            onPress={() => { setMode('textToLibras'); setConstructed(''); }}
            style={[styles.modeBtn, mode === 'textToLibras' && styles.modeActive]}
          >
            <Text style={styles.modeText}>Texto → Libras</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => { setMode('librasToText'); setText(''); }}
            style={[styles.modeBtn, mode === 'librasToText' && styles.modeActive]}
          >
            <Text style={styles.modeText}>Libras → Texto</Text>
          </TouchableOpacity>
        </View>
      </View>

      {mode === 'textToLibras' ? (
        <>
          <Text style={styles.label}>Digite uma palavra ou frase:</Text>
          <TextInput
            value={text}
            onChangeText={t => setText(t)}
            placeholder="Ex.: olá mundo"
            style={styles.input}
            autoCapitalize="none"
          />

          <ScrollView contentContainerStyle={styles.grid}>
            {sequence.map((s, i) => (
              <View key={i} style={styles.card}>
                {s.asset ? (
                  <Image source={s.asset} style={styles.img} />
                ) : (
                  <View style={[styles.img, styles.placeholder]}>
                    <Text>{s.ch}</Text>
                  </View>
                )}
                <Text style={styles.charLabel}>{s.ch}</Text>
              </View>
            ))}
          </ScrollView>
        </>
      ) : (
        <>
          <Text style={styles.label}>Toque nas mãos para formar uma palavra:</Text>

          <View style={styles.constructedRow}>
            <TextInput
              value={constructed}
              onChangeText={setConstructed}
              placeholder="Palavra formada"
              style={[styles.input, {flex:1}]}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={onBackspaceConstructed} style={styles.backBtn}>
              <Text>⌫</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.grid}>
            {alphabet.map((l) => {
              const asset = letterToAsset(l);
              return (
                <TouchableOpacity
                  key={l}
                  style={styles.card}
                  onPress={() => onAlphabetPress(l)}
                >
                  {asset ? <Image source={asset} style={styles.img} /> :
                    <View style={[styles.img, styles.placeholder]}><Text>{l}</Text></View>}
                  <Text style={styles.charLabel}>{l}</Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom:12 },
  title: { fontSize:20, fontWeight:'700', textAlign:'center' },
  modeRow: { flexDirection:'row', justifyContent:'center', marginTop:8 },
  modeBtn: { padding:8, marginHorizontal:6, borderRadius:8, borderWidth:1, borderColor:'#ccc' },
  modeActive: { backgroundColor:'#ffd70033', borderColor:'#d4af37' },
  modeText: { fontSize:14 },
  label: { marginTop:8, marginBottom:6, fontSize:14 },
  input: { borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:10, marginBottom:10 },
  grid: { flexDirection:'row', flexWrap:'wrap', justifyContent:'flex-start' },
  card: { width: (width - 64) / 5, alignItems:'center', margin:6 },
  img: { width:64, height:64, resizeMode:'contain' },
  placeholder: { alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:'#eee' },
  charLabel: { marginTop:6, textTransform:'uppercase' },
  constructedRow: { flexDirection:'row', alignItems:'center', marginBottom:10 },
  backBtn: { padding:10, marginLeft:8, borderWidth:1, borderColor:'#ccc', borderRadius:8 }
});
