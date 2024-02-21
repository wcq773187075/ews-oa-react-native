// 我的代办（待处理、已处理、抄送我）

import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';


import { SafeAreaView } from 'react-native-safe-area-context';
import SchoolStatusApproval from './SchoolStatusApproval';

const TopTab = createMaterialTopTabNavigator();

const SearchContext = React.createContext();


export default function SchoolStatusMyApproval({ navigation }) {
  const [currentRoute, setCurrentRoute] = useState('待处理')

  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    console.log('父页面结果：', inputStr)
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <View style={styles.searchBox}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={false}
          clearButtonMode='while-editing'
          returnKeyType='search'
          placeholderTextColor="#999999"
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            toNavSearch(inputStr);
          }}
          onChangeText={(inputStr) => { setInputStr(inputStr) }}
        />
      </View>
      <SearchContext.Provider value={{ inputStr, setInputStr }}>
        <TopTab.Navigator screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: "#999",
        }}>
          <TopTab.Screen initialParams={{"SearchContext":SearchContext,"title":"待处理" }} name="待处理" options={{ title: '待处理' }} component={SchoolStatusApproval} />
          <TopTab.Screen initialParams={{ "SearchContext":SearchContext,"title":"已处理" }} name="已处理" options={{ title: '已处理' }} component={SchoolStatusApproval} />
          <TopTab.Screen initialParams={{ "SearchContext":SearchContext,"title":"抄送我"}} name="抄送我" options={{ title: '抄送我' }} component={SchoolStatusApproval} />
        </TopTab.Navigator>
      </SearchContext.Provider>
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


