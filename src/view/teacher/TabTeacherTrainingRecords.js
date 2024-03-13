import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';
import NoData from '../component/NoData';
import SpliteLine from '../component/SpliteLine';

// 教师培训记录

const TabTeacherTrainingRecords = () => {
  const [param, setParam] = useState({
    page: 1,
    size: 2,
    example: {},
    query: []
  })
  const [data, setData] = useState([{ id: '22', title: "2024年第一学期语文科目培训申请", type: 'sssssss', time: "20221-11-22" }, { id: '2442', title: "222222", type: 'sssssss', time: "20221-11-22" }, { id: '2244', title: "2024年第一学期语文科目培训申请", type: 'sssssss', time: "20221-11-22" },])
  const renderItem = ({ item }) => (
    <View style={{ backgroundColor: 'white', padding: 20 }}>
      <Text style={styles.title}>{item.title}</Text>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15 }}>
        <Text style={styles.typeFont}>培训类型：{item.type}</Text>
        <Text style={styles.typeFont}>{item.time}</Text>
      </View>
      <SpliteLine></SpliteLine>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-around', paddingTop: 15 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 5 }} >{'\ue77d'}</Text><Text style={styles.btnFont}>培训内容</Text></View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 5 }} >{'\ue77b'}</Text><Text style={styles.btnFont}>培训报告</Text></View>

      </View>
    </View>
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
        keyExtractor={(item) => { JSON.stringify(item) }}
        ItemSeparatorComponent={() => {
          return <View style={styles.separator}></View>
        }}
      />
    </View>
  )
}

export default TabTeacherTrainingRecords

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
    height: 10
  },
})