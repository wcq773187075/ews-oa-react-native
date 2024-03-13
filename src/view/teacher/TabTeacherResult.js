import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';
import NoData from '../component/NoData';
import SpliteLine from '../component/SpliteLine';

// 教师培训记录

const TabTeacherResult = ({navigation}) => {
  const [param, setParam] = useState({
    page: 1,
    size: 2,
    example: {},
    query: []
  })
  const [data, setData] = useState([{ id: '22', title: "2024年第一学期语文科目培训申请", type: 'sssssss', time: "20221-11-22" }, { id: '2442', title: "222222", type: 'sssssss', time: "20221-11-22" }, { id: '2244', title: "2024年第一学期语文科目培训申请", type: 'sssssss', time: "20221-11-22" },])
  const renderItem = ({ item }) => (
    <TouchableOpacity style={{ backgroundColor: 'white', padding: 20 }} onPress={()=>{navigation.navigate('TeacherResultDetail',{id:item.id})}}>
      <Text style={styles.title}>{item.title}</Text>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-between', paddingTop:15 }}>
        <Text style={styles.typeFont}>类型：{item.type}</Text>
        <Text style={styles.typeFont}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, paddingTop: 10 }} >
      {/* <MyListView
     style={{ marginBottom: 80,flex:1 }}
     renderItem={renderItem}
     separatorStyle={styles.separator}
     requsetUrl={Api.moralEdu.clubList}
     param={param}
     setParam={setParam}
     ></MyListView> */}
      <FlatList
        style={{ marginBottom: 80, flex: 1 }}
        data={data}
        renderItem={renderItem}
        keyExtractor={item =>item.id}
        ItemSeparatorComponent={() => {
          return <View style={styles.separator}></View>
        }}
      />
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