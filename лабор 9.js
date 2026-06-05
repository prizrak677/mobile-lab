import * as React from 'react';
import {View} from 'react-native';
export default function App(){
return(
  <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
    <View style={{width: 50, height: 50, backgroundColor: '#ff0000'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#3abad6'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#7d19e0'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#4e1a82'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#1a821d'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#67918a'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#2f0'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#0400ff'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#0ef'}} />
    <View style={{width: 50, height: 50, backgroundColor: '#0ef', position: 'absolute' , top:200 , left: 30 } }/>
  </View>
  
)
}