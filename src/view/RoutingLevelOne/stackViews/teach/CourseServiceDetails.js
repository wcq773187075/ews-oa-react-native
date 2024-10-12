// 课程服务详情
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import DetailItem from '../../../component/DetailItem'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiGet } from '../../../../request/http'
import Api from '../../../../request/api/Api'

export default function CourseServiceDetails({ route, navigation }) {
  const [data, setData] = useState([
    { title: '课程名称', detail: '' },
    { title: '上课地点', detail: '' },
    { title: '开始时间', detail: '' },
    { title: '结束时间', detail: '' },
    { title: '课程时间', detail: '0分钟' },
  ])
  const [studentNum, setStudentNum] = useState({
    title: '上课学生', detail: '0人'
  })
  const [students,setStudents] = useState([])
  const [gradKeys,setGradKeys] = useState()
  const [editId,setEditId] = useState()
  //获取延时服务详情
  const getInfo = () => {
    apiGet(Api.edu.publishDetail + route.params.id).then(res => {
      if (res.data.success) {
        console.log(res.data.data)
        let resData = res.data.data
        setData([
          { title: '课程名称', detail: resData.courseName },
          { title: '上课地点', detail: resData.address },
          { title: '开始时间', detail: resData.startTime },
          { title: '结束时间', detail: resData.endTime },
          { title: '课程时间', detail: resData.workingHours + '分钟' },
        ])
        setStudentNum({
          title: '上课学生', detail: resData.students.length+'人'
        })
        setEditId(resData.id)
        const groupedItems = resData.students.reduce((acc, item) => {
          // 如果累加器（acc）中还没有这个类别，就初始化一个空数组
          if (!acc[item.gradeName]) {
            acc[item.gradeName] = [];
          }
          // 将当前项添加到对应类别的数组中
          acc[item.gradeName].push(item);
          // 返回更新后的累加器
          return acc;
        }, {});
        let gradKeys = Object.keys(groupedItems)
        setGradKeys(gradKeys)
        setStudents(groupedItems)
      }
    })
  }
  useEffect(() => {
    getInfo()
  }, [])



  return (

    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.listBox}>
          {
            data && data.map((item, index) => {
              return <DetailItem title={item.title} detail={item.detail} key={index}></DetailItem>
            })
          }
        </View>
        <View style={styles.studentBox}>
          <DetailItem title={studentNum.title} detail={studentNum.detail} ></DetailItem>
          {/* <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text> */}
        </View>
        <View style={{marginBottom:10}}>
          {gradKeys&&gradKeys.map((item,index)=>{
            return (<View style={styles.studentListBox} key={index}><Text style={styles.gardTitle}>{item}</Text><View style={styles.studentItemBox}>{students[item]&&students[item].map((stuItem,stuKey)=>{
              return <View style={styles.studentItem} key={stuKey}><Text style={styles.studentName}>{stuItem.name}</Text></View>
            })}</View></View>)
          })}
        </View>
      </ScrollView>
      <TouchableOpacity onPress={() => { navigation.navigate('CourseServicePublish',{editId:editId}) }} style={styles.controlBox}>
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
    marginBottom:10
  },
  controlBox: {
    height: 49,
    backgroundColor: '#fff',
    zIndex: 999,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlText: {
    fontSize: 16,
    color: '#007EFF'
  },
  studentListBox:{
    backgroundColor:'#fff',
    padding:10,
  },
  gardTitle:{
    fontSize:15,
    color:'#000',
    marginLeft:10,
    marginVertical:5
  },
  studentItemBox:{
    flex:1,
    flexDirection:'row',
    flexWrap:'wrap'
  },
  studentItem:{
    // borderWidth:1,
    // borderColor:'#ccc',
    paddingVertical:5,
    paddingHorizontal:10,
    margin:7,
    // backgroundColor:'#fafafa',
    backgroundColor:'#e6f3ff',
    borderRadius:5
  },
  studentName:{
    color:'#333',
    fontSize:14
  }

})
