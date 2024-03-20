import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';

// 教师培训记录

const TabTeacherResult = ({navigation,route}) => {
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    example: {applicantId:route.params.id,flowStatus:'2'},
    query: []
  })
  const renderItem = ({ item }) => (
    <TouchableOpacity style={{ backgroundColor: 'white', padding: 20 }} onPress={()=>{navigation.navigate('TeacherResultDetail',item)}}>
      <Text style={styles.title}>{item.title}</Text>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-between', paddingTop:15 }}>
        <Text style={styles.typeFont}>类型：{item.type}</Text>
        <Text style={styles.typeFont}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, paddingTop: 10 }} >
    <MyListView
     style={{ marginBottom: 80,flex:1 }}
     renderItem={renderItem}
     separatorStyle={styles.separator}
     requsetUrl={Api.teacher.reusltRecords}
     param={param}
     setParam={setParam}
     ></MyListView>
    </View>
  )
}

export default TabTeacherResult

const styles = StyleSheet.create({
  btnFont: {
    fontSize: 16,
    color: '#007EFF'
  },
  typeFont: {
    fontSize: 14,
    color: '#888'
  },
  title: {
    fontSize: 16,
    color: '#000'
  },
  separator: {
    height: 1
  },
})