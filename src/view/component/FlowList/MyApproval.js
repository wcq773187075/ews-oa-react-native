// 我的代办（待处理、已处理、抄送我）

import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';


import { SafeAreaView } from 'react-native-safe-area-context';
import NoonBreakApproval from './Approval';
import SearchInput from '../SearchInput';
import Approval from './Approval';

const TopTab = createMaterialTopTabNavigator();

export const MyApprovalSearchContext = React.createContext();


export default function MyApproval({route}) {
  const [typeCode,setTypeCode]=useState(route.params.typeCode)
  const [typeName,setTypeName]=useState(route.params.typeName)
  const [dictName,setDictName]=useState(route.params.dictName)
  const [seachFiled,setSearchFiled]=useState(route.params.seachFiled)
  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    console.log('父页面结果：', inputStr)
  }
 
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <SearchInput  onSubmitEditing={() => {
            toNavSearch(inputStr);
          }}
          onChangeText={(inputStr) => { setInputStr(inputStr) }}></SearchInput>
      <MyApprovalSearchContext.Provider value={{ inputStr, setInputStr }}>
        <TopTab.Navigator screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: "#999",
        }}>
          <TopTab.Screen initialParams={{"title":"待处理",typeCode,typeName,dictName,seachFiled}} name="待处理" options={{ title: '待处理' }} component={Approval} />
          <TopTab.Screen initialParams={{ "title":"已处理",typeCode,typeName,dictName,seachFiled}} name="已处理" options={{ title: '已处理' }} component={Approval} />
          <TopTab.Screen initialParams={{ "title":"抄送我",typeCode,typeName,dictName,seachFiled}} name="抄送我" options={{ title: '抄送我' }} component={Approval} />
        </TopTab.Navigator>
      </MyApprovalSearchContext.Provider>
    </SafeAreaView>
  )
}





const styles = StyleSheet.create({
  // 修改
  searchBox: {
    height: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10
  },
});


