// 我的代办（待处理、已处理、抄送我）

import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import MyToDoList from '../../../toDoFormDesigner/MyToDoList';
import Processed from '../../../toDoFormDesigner/Processed';
import SendMe from '../../../toDoFormDesigner/SendMe';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchInput from '../../../component/SearchInput';

const TopTab = createMaterialTopTabNavigator();

export const ToDoListSearchContext = React.createContext();



export default function ToDoListComponentPage({ navigation,route }) {
  const [currentRoute, setCurrentRoute] = useState('待处理')

  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)

  }

 

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <SearchInput  onSubmitEditing={(inputStr) => {
          }}  onChangeText={(inputStr) => { setInputStr(inputStr) }}></SearchInput>
      <ToDoListSearchContext.Provider value={{ inputStr, setInputStr }}>
        <TopTab.Navigator screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: "#999",
        }}>
          <TopTab.Screen  name="待处理" initialParams={{ route }} options={{ title: '待处理', }} component={MyToDoList} />
          <TopTab.Screen  name="已处理" initialParams={{ route }} options={{ title: '已处理', }} component={Processed} />
          <TopTab.Screen  name="抄送我" initialParams={{ route }} options={{ title: '抄送我', }} component={SendMe} />
        </TopTab.Navigator>
      </ToDoListSearchContext.Provider>
    </SafeAreaView>
  )
}





const styles = StyleSheet.create({});


