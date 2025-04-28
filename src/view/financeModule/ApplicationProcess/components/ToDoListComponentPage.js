// 关联审批单页面
import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Processed from './toDoFormDesigner/Processed';
import {SafeAreaView} from 'react-native-safe-area-context';
import SearchInput from '../../../component/SearchInput';
import Toast from 'react-native-toast-hybrid';

export const ToDoListSearchContext = React.createContext();

export default function ToDoListComponentPage({navigation, route}) {

  const [inputStr, setInputStr] = useState('');
  const [category, setCategory] = useState("");

  useEffect(()=>{
    // Toast.info(route.params.fieldsName)
    // setCategory(route.params.category)
  },[]);
 

  return (
    <SafeAreaView style={{flex: 1}} edges={['bottom']}>
      <SearchInput
        onSubmitEditing={inputStr => {}}
        onChangeText={inputStr => {
          setInputStr(inputStr);
        }}></SearchInput>
      <ToDoListSearchContext.Provider value={{inputStr, setInputStr}}>
        <Processed category={route.params.category}/>
      </ToDoListSearchContext.Provider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
