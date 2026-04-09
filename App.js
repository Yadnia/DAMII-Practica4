import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { Button } from 'react-native';

export default function App() {

  const  [numero, setNumero] = useState(0);
  return (
    <View style={styles.container}>
      <Text>El numero es: {numero}</Text>
      <View style={styles.boton}>
         <Button title="Incrementar" onPress={() => setNumero(numero + 1)} />
      </View>
     
      <Button title="Decrementar" onPress={() => setNumero(numero - 1)} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  boton:{
    margin: 10,
    padding: 10,
    

  }
});
