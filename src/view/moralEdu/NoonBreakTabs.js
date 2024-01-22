import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons'
import NoonBreak from './NoonBreak';
import NoonBreakAudit from './NoonBreakAudit';
const Tab = createBottomTabNavigator();
const NoonBreakTabs = () => {
  return (
    <View style={{flex:1}}>
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999' }}>
      <Tab.Screen name="NoonBreak" component={NoonBreak} options={{ title: '我发起的', headerShown: false,
      tabBarIcon:({tintColor})=><Text style={[{fontFamily:'iconfont',fontSize:23,color:'#007EFF'}]} >{'\ue6c8'}</Text>}} />
      <Tab.Screen name="NoonBreakAudit" component={NoonBreakAudit} options={{ title: '我审批的', headerShown: false,tabBarIcon: ({ color, size }) => <Icon name="add" size={size} color={color} /> }} />
    </Tab.Navigator>
    </View>
  )
}

export default NoonBreakTabs

const styles = StyleSheet.create({})