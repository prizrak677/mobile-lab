import React, {useState} from 'react';
import { NativeModules, LayoutAnimation, Text, Button, StyleSheet, View } from 'react-native';
import {Animated} from 'react-native';

export default function App(){
  const [square, setSquare] = useState({w: 100, h: 100});
  const onResizePress = () => {
    LayoutAnimation.spring();
    setSquare({w: square.w + 30, h: square.h + 30})
  }
  const onResizeMin = () => {
    LayoutAnimation.easeInEaseOut();
    setSquare({w: square.w - 20, h: square.h - 20})
  }
  const animatedValue = new Animated.Value(0);
  const interpolateColor = animatedValue.interpolate({inputRange: [0, 150], outputRange: ['#F8E71C','#7ED321']});
  const startAnimation = () => {
    Animated.timing(animatedValue, {
      toValue: 150,
      duration: 3000
    }).start();
  }
    const startAnimation2 = () => {
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 5000
    }).start();
  }
  return(
    <View>
      <Animated.View style={{backgroundColor:interpolateColor, width: square.w, height: square.h}} />
      <Button title='Расти' onPress={onResizePress}/>
      <Button title='Уменьшайся' onPress={onResizeMin}/>
      <Button title='Зеленей' onPress={startAnimation} />
      <Button title='Желтей' onPress={startAnimation2} />
    </View>
  )
}