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

const TopTab = createMaterialTopTabNavigator();



export function MyTabs() {
  return (
    <TopTab.Navigator screenOptions={{
      tabBarScrollEnabled: false,
      tabBarActiveTintColor: '#007EFF',
      tabBarInactiveTintColor: "#999",
    }}>
      <TopTab.Screen name="待处理" component={MyToDoList} />
      <TopTab.Screen name="已处理" component={Processed} />
      <TopTab.Screen name="抄送我" component={SendMe} />
    </TopTab.Navigator>
  );
}

export default function ToDoList({ navigation }) {

  // useEffect(() => {
  //   navigation.addListener('tabPress', (e) => {
  
  //     console.log('监听tabs:',e);
  //     // Prevent default behavior
  //     // e.preventDefault();
  
  //     // Do something manually
  //     // ...
  //   });
  // });

  // navigation.addListener('tabPress', (e) => {
  
  //   console.log(e);
  //   // Prevent default behavior
  //   // e.preventDefault();

  //   // Do something manually
  //   // ...
  // });


  const [inputStr,setInputStr]=useState('')
  const toNavSearch=(inputStr)=>{
    setInputStr(inputStr)
    navigation.navigate('待处理',{inputStr:inputStr})
    // navigation.navigate('已处理',{inputStr:inputStr})
    // navigation.navigate('抄送我',{inputStr:inputStr})
  }
  
  // useEffect(() => {
  //   toNavSearch()
  // });
  
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <View style={styles.searchBox}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          placeholderTextColor="#999999"
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            toNavSearch();
          }}
          onChangeText={(inputStr) => {toNavSearch(inputStr)}}
        />
      </View>

      <MyTabs></MyTabs>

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
    lineHeight: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10
  },
});


