// 付款信息页面

import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Processed from './ReceiveInformatiComponentPageComponents/ReceiveInformationList';
import {SafeAreaView} from 'react-native-safe-area-context';
import SearchInput from '../../../component/SearchInput';

export const ToDoListSearchContext = React.createContext();

export default function ReceiveInformatiCononentPage({navigation, route}) {

  const [inputStr, setInputStr] = useState('');
 

  return (
    <SafeAreaView style={{flex: 1,}} edges={['bottom']}>
      {/* <SearchInput
        onSubmitEditing={inputStr => {}}
        onChangeText={inputStr => {
          setInputStr(inputStr);
        }}></SearchInput> */}
      <ToDoListSearchContext.Provider value={{inputStr, setInputStr}}>
        <Processed />
      </ToDoListSearchContext.Provider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
