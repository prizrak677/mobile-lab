import React, {useState} from 'react';
import { Text, View, Button, ScrollView } from 'react-native';
import moment from 'moment';
import {Timer} from './Timer';

export default function App(){
  const [fullStart, setFullStart] = useState(0);
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [laps, setLaps] = useState([]);
  
  const intervalTimerRef = React.useRef(null);
  
  const timer = now - start;

  let fastestIndex = -1;
  let slowestIndex = -1;
  
  if (laps.length > 1) {
    let minTime = Infinity;
    let maxTime = 0;
    
    laps.forEach((lap, index) => {
      if (lap > 0 && lap < minTime) {
        minTime = lap;
        fastestIndex = index;
      }
      if (lap > maxTime) {
        maxTime = lap;
        slowestIndex = index;
      }
    });
  }

  const onStart = () => {
    const currentTime = new Date().getTime();
    setFullStart(currentTime);
    setStart(currentTime);
    setNow(currentTime);
    setLaps([0]);
    
    if (intervalTimerRef.current) {
      clearInterval(intervalTimerRef.current);
    }
    
    intervalTimerRef.current = setInterval(() => {
      setNow(new Date().getTime());
    }, 90);
  };

  const onStop = () => {
    if (intervalTimerRef.current) {
      clearInterval(intervalTimerRef.current);
      intervalTimerRef.current = null;
    }
    
    if (laps.length > 0) {
      const [firstLap, ...others] = laps;
      setLaps([firstLap + timer, ...others]);
    }
    
    setStart(0);
    setNow(0);
    setFullStart(0);
  };

  const onReset = () => {
    if (intervalTimerRef.current) {
      clearInterval(intervalTimerRef.current);
      intervalTimerRef.current = null;
    }
    setStart(0);
    setNow(0);
    setFullStart(0);
    setLaps([]);
  };

  const onLap = () => {
    const timeStamp = new Date().getTime();
    const [firstLap, ...others] = laps;
    
    setStart(timeStamp);
    setNow(timeStamp);
    setLaps([0, firstLap + timer, ...others]);
  };

  return(
    <View style={{backgroundColor:'#E5E4E2' ,padding: 20}}>
      <Timer interval={now - fullStart} />
      {laps.length === 0 && (
        <View style={{flexDirection: 'row', justifyContent: 'space-around', margin: 10}}>
          <Button title='Старт' onPress={onStart} color='green'/>
          <Button title='Стоп' onPress={onStop} color='red'/>
        </View>
      )}
      
      {start > 0 && laps.length > 0 && (
        <View style={{flexDirection: 'row', justifyContent: 'space-around', margin: 10}}>
          <Button title='Круг' onPress={onLap} color='#CECF00'/>
          <Button title='Стоп' onPress={onStop} color='red'/>
        </View>
      )}
      
      {laps.length > 0 && start === 0 && (
        <View style={{flexDirection: 'row', justifyContent: 'space-around', margin: 10}}>
          <Button title='Сброс' onPress={onReset} color='#CECF00'/>
          <Button title='Старт' onPress={onStart} color='red'/>
        </View>
      )}
      
      <ScrollView style={{alignSelf: 'stretch', marginTop: 20}}>
        {laps.map((lap, index) => (
          <View key={index} style={{flexDirection: 'row', justifyContent: 'space-between', padding: 10}}>
            <Text style={{
              color: index === fastestIndex ? 'green' : 
                     index === slowestIndex ? 'red' : 'black',
              fontWeight: (index === fastestIndex || index === slowestIndex) ? 'bold' : 'normal'
            }}>
              Круг № {laps.length - index}
            </Text>
            <Timer interval={index === 0 ? timer + lap : lap} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}




import React from 'react';
import { Text, View} from 'react-native';
import moment from 'moment';
export function Timer({interval}) {
  const pad = (n) => n < 10 ? '0' + n : n;
  const duration = moment.duration(interval);
  const centiseconds = Math.floor(duration.milliseconds() / 10);
  return (
    <View style={{flexDirection: 'row', justifyContent:'center'}}>
      <Text>{pad(duration.minutes())}:</Text>
      <Text>{pad(duration.seconds())},</Text>
      <Text>{pad(centiseconds)}</Text>
    </View>
    )
}






"moment": "2.29.1"