import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import NoteTodoList from './NoteTodoList';
import NoteMeetingList from './NoteMeetingList';
import NoteMy from './NoteMy';
const Tab = createBottomTabNavigator();
const Note = () => {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
       <Tab.Navigator screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: "#999",
          tabBarLabelStyle: styles.tabFont,
          headerShown:false
    
        }}>
          <Tab.Screen  name="NoteTodoList" options={{ title: '待办',tabBarIcon: ({ focused }) => (
							<Text
								style={{
									fontFamily: 'iconfont',
									fontSize: 23,
									color: focused ? '#007EFF' : '#ccc',
								}}>
								{'\ue6a2'}
							</Text>
						), }}  component={NoteTodoList} />
          <Tab.Screen  name="NoteMeetingList" options={{ title: '会议',tabBarIcon: ({ focused }) => (
							<Text
								style={{
									fontFamily: 'iconfont',
									fontSize: 23,
									color: focused ? '#007EFF' : '#ccc',
								}}>
								{'\ue697'}
							</Text>
						),}} component={NoteMeetingList} />
          <Tab.Screen name="NoteMy" options={{ title: '我的',tabBarIcon: ({ focused }) => (
							<Text
								style={{
									fontFamily: 'iconfont',
									fontSize: 23,
									color: focused ? '#007EFF' : '#ccc',
								}}>
								{'\ue792'}
							</Text>
						), }} component={NoteMy} />
        </Tab.Navigator>
    </SafeAreaView>
  )
}

export default Note

const styles = StyleSheet.create({
    tabFont: {
		fontSize: 12,
		paddingBottom: 3,
	},
})