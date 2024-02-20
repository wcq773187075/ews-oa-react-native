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

  // useEffect(() => {
  //   navigation.addListener('tabPress', (e) => {
  //     e.preventDefault();
  //     // console.log('监听tabs:',JSON.stringify(e));
  //     // console.log('e.target:-----',e.target)

  //     // Prevent default behavior
  //     // e.preventDefault();

  //     // Do something manually
  //     // ...
  //   });
  // },[]);

  // navigation.addListener('tabPress', (e) => {

  //   console.log(e);
  //   // Prevent default behavior
  //   // e.preventDefault();

  //   // Do something manually
  //   // ...
  // });


  const [inputStr, setInputStr] = useState('')
  const toNavSearch = (inputStr) => {
    setInputStr(inputStr)
    console.log('父页面结果：', inputStr)
    // navigation.navigate('待处理',{inputStr:inputStr})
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
          <TopTab.Screen initialParams={{SearchContext }} name="待处理" options={{ title: '待处理' }} component={MyToDoList} />
          <TopTab.Screen initialParams={{ SearchContext }} name="已处理" options={{ title: '已处理' }} component={Processed} />
          <TopTab.Screen initialParams={{ SearchContext}} name="抄送我" options={{ title: '抄送我' }} component={SendMe} />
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


