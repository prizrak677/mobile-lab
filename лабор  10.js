import React, {useState} from 'react';
import { Text, View, TextInput } from 'react-native';

export default function App() {
  const [temp, setTemp] = useState('');

  const handleChangeText = (text) => {
    const filteredText = text.replace(/[^0-9.]/g, '');
    setTemp(filteredText);
  };

  const temperatureCelsius = parseFloat(temp) || 0;
  const temperatureFahrenheit = (temperatureCelsius * 9/5) + 32;
  const temperatureKelvin = temperatureCelsius + 273.15;

  return (
    <View style={{ flex:1, padding: 15, top:15 }}>
      <Text>¬ведите температуру в ÷ельси€х. </Text>
      
      <TextInput
        value={temp}
        style={{ flex: 1, backgroundColor: '#dddddd', marginVertical: 40, padding: 10, marginTop: 20 }}
        keyboardType="numeric"
        onChangeText={handleChangeText}
      />

      <Text style = {{ marginBottom: 10 }}>
        {temp} градусов по ÷ельсию Ч это {temperatureFahrenheit.toFixed(2)} градусов по ‘аренгейту
      </Text>
      <Text style = {{  marginBottom: 500 }}>
        {temp} градусов по ÷ельсию Ч это {temperatureKelvin.toFixed(2)} градусов по  ельвину
      </Text>
    </View>
  );
}