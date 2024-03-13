import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MyInitiated from './MyInitiated';
import MyApproval from './MyApproval';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();
const FlowList = ({typeCode,typeName,dictName,seachFiled}) => {
  return (
    <View style={{ flex: 1 }}>
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999', tabBarLabelStyle: styles.tabFont }}>
      <Tab.Screen name="MyInitiated" component={MyInitiated} initialParams={{typeCode,typeName,dictName,seachFiled}} options={{
        title: '我发起的', headerShown: false,
        tabBarIcon: ({ focused }) => <Text style={{ fontFamily: 'iconfont', fontSize: 23, color: focused ? "#007EFF" : "#ccc" }} >{'\ue6f5'}</Text>
      }} />
      <Tab.Screen name="MyApproval" component={MyApproval} initialParams={{typeCode,typeName,dictName,seachFiled}} options={{
        title: '我审批的', headerShown: false,
        tabBarIcon: ({ focused }) => <Text style={{ fontFamily: 'iconfont', fontSize: 23, color: focused ? "#007EFF" : "#ccc" }} >{'\ue72e'}</Text>
      }} />
    </Tab.Navigator>
  </View>
  )
}

export default FlowList

const styles = StyleSheet.create({})