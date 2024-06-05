import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import MyDatePicker from '../../component/MyDatePicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGet, apiPost } from '../../../request/http';

import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';
import EditInput from '../../component/picker/EditInput';
import EditPicker from '../../component/picker/EditPicker';
import NoEditLine from '../../component/picker/NoEditLine';
import SpliteLine from '../../component/SpliteLine';
import Toast from 'react-native-toast-hybrid';


export default function MyEdit({ navigation, route }) {


  




  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.contentBody}>
        <Text>常用设备</Text>
      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10
  },

})
