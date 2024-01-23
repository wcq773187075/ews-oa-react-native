// 课程服务详情
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import DetailItem from '../../../component/DetailItem'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function CourseServiceDetails({ navigation }) {
  const [data, setData] = useState([
    { title: '课程名称', detail: '乒乓球兴趣小组' },
    { title: '上课地点', detail: '体育场二楼乒乓球室' },
    { title: '开始时间', detail: '2023-10-01 18:00:00' },
    { title: '结束时间', detail: '2023-10-01 18:40:00' },
    { title: '课程时间', detail: '40分钟' },
  ])
  const [student, setStudent] = useState({
    title: '上课学生', detail: '20人'
  })



  return (

    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.listBox}>
          {
            data ? data.map((item, index) => {
              return <DetailItem title={item.title} detail={item.detail} key={index}></DetailItem>
            }) : ''
          }
        </View>

        <TouchableOpacity style={styles.studentBox} onPress={() => {
          navigation.navigate('CourseServiceStudent', { id: '' })
        }}>
          <DetailItem title={student.title} detail={student.detail} ></DetailItem>
          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
        </TouchableOpacity>
      </ScrollView>
      <TouchableOpacity onPress={() => {navigation.navigate('CourseServicePublish') }} style={styles.controlBox}>
        <Text style={styles.controlText}>编辑</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  listBox: {
    backgroundColor: '#fff',
    marginVertical: 10,
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  studentBox: {
    backgroundColor: '#fff',
    height: 50,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  controlBox: {
    height: 49,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlText:{
    fontSize:16,
    color:'#007EFF'
  }
})
