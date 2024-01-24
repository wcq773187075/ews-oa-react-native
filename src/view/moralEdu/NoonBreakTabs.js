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
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999',tabBarLabelStyle:App.styles.tabFont}}>
      <Tab.Screen name="NoonBreak" component={NoonBreak} options={{ title: '我发起的', headerShown: false,
      tabBarIcon:({focused})=><Text style={{fontFamily:'iconfont',fontSize:23,color:focused?"#007EFF":"#ccc"}} >{'\ue6f5'}</Text>}} />
      <Tab.Screen name="NoonBreakAudit" component={NoonBreakAudit} options={{ title: '我审批的', headerShown: false,
      tabBarIcon:({focused})=><Text style={{fontFamily:'iconfont',fontSize:23,color:focused?"#007EFF":"#ccc"}} >{'\ue72e'}</Text> }} />
    </Tab.Navigator>
    </View>
  )
}

export default NoonBreakTabs

const styles = StyleSheet.create({})