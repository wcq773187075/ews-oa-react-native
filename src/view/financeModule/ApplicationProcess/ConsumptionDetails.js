import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';



export default function ConsumptionDetails({ navigation, route }) {
    return (
    <View style={{ flex: 1 }}>
         <ScrollView style={styles.contentBody}></ScrollView>
<SafeAreaView edges={['bottom']} style={styles.controlBox}>
        <TouchableOpacity style={styles.control} onPress={() => { navigation.goBack(); }}>
          <Text style={styles.cancel}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.control} onPress={() => { }}>
          <Text style={styles.save}>保存</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
    )
}
const styles = StyleSheet.create({
    contentBody: {
        position: 'relative',
        flex: 1,
        marginBottom: 10
      },
      // 操作按钮
  controlBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50
  },
  cancel: {
    color: '#333',
    fontSize: 15
  },
  save: {
    color: '#007BF6',
    fontSize: 15
  }
})

