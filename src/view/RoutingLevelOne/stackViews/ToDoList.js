// 我的代办（待处理、已处理、抄送我）

import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import RNPickerSelect from 'react-native-picker-select';


import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import MyToDoList from '../../toDo/MyToDoList';
import Processed from '../../toDo/Processed';
import SendMe from '../../toDo/SendMe';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchInput from '../../component/SearchInput';

const TopTab = createMaterialTopTabNavigator();

const SearchContext = React.createContext();

// export function MyTabs() {
//   return (
//     <TopTab.Navigator screenOptions={{
//       tabBarScrollEnabled: false,
//       tabBarActiveTintColor: '#007EFF',
//       tabBarInactiveTintColor: "#999",
//     }}>
//       <TopTab.Screen initialParams={{myInputStr:inputStr}} name="待处理"  options={{ title: '待处理' }} component={MyToDoList} />
//       <TopTab.Screen  initialParams={{myInputStr:inputStr}} name="已处理"  options={{ title: '已处理' }} component={Processed} />
//       <TopTab.Screen  initialParams={{myInputStr:inputStr}} name="抄送我"  options={{ title: '抄送我' }} component={SendMe} />
//     </TopTab.Navigator>
//   );
// }

export default function ToDoList({ navigation }) {
  const [currentRoute, setCurrentRoute] = useState('待处理')

  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    // console.log('父页面结果：', inputStr)
    // navigation.navigate('待处理',{inputStr:inputStr})
    // navigation.navigate('已处理',{inputStr:inputStr})
    // navigation.navigate('抄送我',{inputStr:inputStr})
  }

  // useEffect(() => {
  //   toNavSearch()
  // });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <SearchInput  onSubmitEditing={() => {
            toNavSearch(inputStr);
          }}  onChangeText={(inputStr) => { setInputStr(inputStr) }}></SearchInput>
      <SearchContext.Provider value={{ inputStr, setInputStr }}>
        <TopTab.Navigator screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: "#999",
        }}>
          <TopTab.Screen initialParams={{SearchContext }} name="待处理" options={{ title: '待处理' }} component={MyToDoList} />
          <TopTab.Screen initialParams={{ SearchContext }} name="已处理" options={{ title: '已处理' }} component={Processed} />
          <TopTab.Screen initialParams={{ SearchContext}} name="抄送我" options={{ title: '抄送我' }} component={SendMe} />
        </TopTab.Navigator>
      </SearchContext.Provider>
    </SafeAreaView>
  )
}





const styles = StyleSheet.create({});


