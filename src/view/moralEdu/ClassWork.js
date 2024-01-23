import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MyClass from './MyClass';
import MyWork from './MyWork';
// import Icon from 'react-native-vector-icons/Ionicons'
const Tab = createBottomTabNavigator();
const ClassWork = () => {
  return (
    <View style={{flex:1}}>   
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999' } }>
      <Tab.Screen name="MyClass" component={MyClass} options={{ title: '我的班级', headerShown: false,
      tabBarIcon:({focused})=><Text style={{fontFamily:'iconfont',fontSize:23,color:focused?"#007EFF":"#ccc"}} >{'\ue6f5'}</Text>}} />
      <Tab.Screen name="MyWork" component={MyWork} options={{ title: '我的工作', headerShown: false,
      tabBarIcon:({focused})=><Text style={{fontFamily:'iconfont',fontSize:23,color:focused?"#007EFF":"#ccc"}} >{'\ue72e'}</Text>}} />
    </Tab.Navigator>
    </View>
  )
}

export default ClassWork

const styles = StyleSheet.create({})
