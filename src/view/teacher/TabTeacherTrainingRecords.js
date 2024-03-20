import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';

import SpliteLine from '../component/SpliteLine';
import { apiGet } from '../../request/http';
import Toast from 'react-native-toast-hybrid';

// 教师培训记录

const TabTeacherTrainingRecords = ({ route, navigation }) => {
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    example: {applicantId:route.params.id,flowStatus:'2'},
    query: []
  })
  const renderItem = ({ item }) => (
    <View style={{ backgroundColor: 'white', padding: 20 }}>
      <Text style={styles.title}>{item.title}</Text>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15 }}>
        <Text style={styles.typeFont}>培训类型：{item.type}</Text>
        <Text style={styles.typeFont}>{item.date}</Text>
      </View>
      <SpliteLine></SpliteLine>
      <View style={{ flexDirection: "row", alignItems: 'center', justifyContent: 'space-around', paddingTop: 15 }}>
        <TouchableOpacity onPress={() => {
          console.log(item)
          navigation.navigate('TecherTrainingRecordsDetial', { item });
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 5 }} >{'\ue77d'}</Text><Text style={styles.btnFont}>培训内容</Text></View>
        </TouchableOpacity>
          <TouchableOpacity onPress={() => {
            // console.log(item)
            if(item.reportId){
            apiGet(Api.teacher.trainingReportDetail + item.reportId).then(res => {
              if (res.data.success) {
                console.log(res.data)
                navigation.navigate("TrainingReportDetail", { item: res.data.data });
              }

            });
          }else{
            Toast.error('该记录无培训报告！');
          }
          }} >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 20, paddingRight: 5 }} >{'\ue77b'}</Text><Text style={styles.btnFont}>培训报告</Text></View>
          </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, paddingTop: 10 }} >
      <MyListView
        style={{ marginBottom: 80, flex: 1 }}
        renderItem={renderItem}
        separatorStyle={styles.separator}
        requsetUrl={Api.teacher.trainingApplyList}
        param={param}
        setParam={setParam}
      ></MyListView>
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