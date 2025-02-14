// 收款信息页面

import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Processed from './PaymentInformatiComponentPageComponents/PaymentInformationList';
import {SafeAreaView} from 'react-native-safe-area-context';
import SearchInput from '../../../component/SearchInput';

export const PaymentInformatiCononentPageContext = React.createContext();

export default function PaymentInformatiCononentPage({navigation, route}) {

  const [inputStr, setInputStr] = useState('');
 

  return (
    <SafeAreaView style={{flex: 1}} edges={['bottom']}>
      <SearchInput
        onSubmitEditing={inputStr => {}}
        onChangeText={inputStr => {
          setInputStr(inputStr);
        }}></SearchInput>
      <PaymentInformatiCononentPageContext.Provider value={{inputStr, setInputStr}}>
        <Processed />
      </PaymentInformatiCononentPageContext.Provider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
