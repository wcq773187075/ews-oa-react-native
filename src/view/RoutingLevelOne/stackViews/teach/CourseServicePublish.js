// 延时服务：课程服务发布
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem';
import DetailItem from '../../../component/DetailItem';
import { apiGet, apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import { format } from 'date-fns'
import Toast from 'react-native-toast-hybrid';
import { el } from 'date-fns/locale';

export default function CourseServicePublish({ route, navigation }) {
  const [form, setForm] = useState({
    "startTime": "",//"2024-02-26 17:32",
    "endTime": "",//"2024-02-27 17:32",
    "workingHours": 0,//1440,
    "courseId": "",//"0d902707-a5d3-4104-8214-5621951bf99f",
    "courseName": "",//"作业辅导",
    "address": "",//"2号楼",
    "students": [
      // {
      //   "studentId": "293c2613-70ba-416a-9ea8-2f3263df80fc"
      // },
    ]
  })
  // 课程
  const [combo, setCombo] = useState([])
  // 上课学生
  const [student, setStudent] = useState({
    title: '上课学生', detail: '0人'
  });
  // 时间戳差值
  const [startTimeStamp, setStartTimeStamp] = useState()
  const [endTimeStamp, setEndTimeStamp] = useState()
  // 校验提示
  const [isCourseTip, setIsCourseTip] = useState(false)
  const [isStartTimeTip, setIsStartTimeTip] = useState(false)
  const [isEndTimeTip, setIsEndTimeTip] = useState(false)
  const [isTimeOkTip, setIsTimeOkTip] = useState(false)
  useEffect(() => {
    setIsCourseTip(false)
  }, [form.courseName])
  useEffect(() => {
    setIsStartTimeTip(false)
  }, [form.startTime])
  useEffect(() => {
    setIsEndTimeTip(false)
  }, [form.endTime])


  useEffect(() => {
    if (form.startTime && form.endTime) {
      console.log('startTimeStamp:', startTimeStamp)
      console.log('endTimeStamp:', endTimeStamp)
      let timePoor = ((endTimeStamp - startTimeStamp) / 60 / 1000).toFixed(0)
      console.log('timePoor',timePoor)
      setForm({ ...form, workingHours: timePoor })
      if (startTimeStamp > endTimeStamp || startTimeStamp == endTimeStamp) {
        // Toast.error('结束时间要大于开始时间！')
        setIsTimeOkTip(true)
      } else {
        setIsTimeOkTip(false)
      }
    }
  }, [form.startTime, form.endTime])

  // 开始时间转换时间戳
  const setStartTime = (val) => {
    let time = format(val, 'yyyy-MM-dd HH:mm')
    const dateTime = new Date(time).valueOf();
    setForm({ ...form, startTime: time })
    setStartTimeStamp(dateTime)
  }
  // 结束时间转换时间戳
  const setEndTime = (val) => {
    let time = format(val, 'yyyy-MM-dd HH:mm')
    const dateTime = new Date(time).valueOf();
    setForm({ ...form, endTime: time })
    setEndTimeStamp(dateTime)
  }
  // 获取所有课程
  const getComboList = () => {
    apiGet(Api.edu.comboList).then(res => {
      if (res.data.success) {
        console.log('获取课程名称列表：', res.data.data)
        let data = res.data.data;
        console.log('获取到的新数据格式', data)
        setCombo([...data])
        console.log(combo)
      } else {
        Alert.alert('提示', '获取数据异常', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);

      }
    })
  }
  useEffect(() => {
    getComboList()
  }, [])

  //用于接收 StudentSelecter传回的studentList
  const [studentObjs, setStudentObjs] = useState([])
  useEffect(() => {
    if (route.params && route.params.editId) {
      console.log('editId:', route.params.editId)
      apiGet(Api.edu.publishDetail + route.params.editId).then(res => {
        if (res.data.success) {
          let resData = res.data.data
          const startDateTime = new Date(resData.startTime).valueOf();
          const endDateTime = new Date(resData.endTime).valueOf();
          setStartTimeStamp(startDateTime)
          setEndTimeStamp(endDateTime)
          // 设置回显的学生、提交时的students数据格式
          let studentList = [...resData.students]
          setStudentObjs([...studentList])
          setStudent({ ...student, detail: studentList.length + '人' })
          let studentsIdsArr = studentList.map(item => { return { studentId: item.id } })
          console.log('提交的student：', studentsIdsArr)
          setForm({ ...form,
            students: studentsIdsArr,
            startTime:resData.startTime,
            endTime:resData.endTime,
            // workingHours:resData.workingHours,
            courseName:resData.courseName,
            courseId:resData.courseId,
            address:resData.address ,
            // ------------
            id:resData.id,
            courseType:resData.courseType,
            teacherId:resData.teacherId,
            teacherName:resData.teacherName,
          })
        }
      })
    }
    if (route.params && route.params.data) {
      let data = [...route.params.data.studentList]
      setStudentObjs([...data])
      setStudent({ ...student, detail: data.length + '人' })
      let studentsIdsArr = data.map(item => { return { studentId: item.id } })
      console.log('提交的student：', studentsIdsArr)
      setForm({ ...form, students: studentsIdsArr})
    }
  }, [route.params])

  // 提交数据
  const handleSubmit = () => {
    if (!form.courseName) {
      setIsCourseTip(true)
    } else {
      setIsCourseTip(false)
    }
    if (!form.startTime) {
      setIsStartTimeTip(true)
    } else {
      setIsStartTimeTip(false)
    }
    if (!form.endTime) {
      setIsEndTimeTip(true)
    } else {
      setIsEndTimeTip(false)
    }
    if (startTimeStamp > endTimeStamp || startTimeStamp == endTimeStamp) {
      setIsTimeOkTip(true)
    } else {
      setIsTimeOkTip(false)
    }
    if (form.courseName && form.startTime && form.endTime && !isTimeOkTip) {
      Alert.alert("提示", "确认要保存?", [
        { text: '取消', onPress: () => { } },
        {
          text: '确认', onPress: () => {
            // console.log('form数据:', form)
            apiPost(Api.edu.publish, form).then(res => {
              if (res.data.success) {
                Toast.info('提交成功')
                navigation.navigate('DelayService')
              } else {
                Toast.error(res.data.msg)
              }
            })
          }
        },
      
      ])
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>

      <ScrollView style={styles.container}>
        <ClassWorkUploadSelectItem data={form.courseId} items={combo} label='课程名称' type='select' require={true} onChange={(value) => {
          console.log(value)
          combo.forEach(item => {
            if (item.value === value) {
              console.log(item.name)
              setForm({ ...form, courseId: value, courseName: item.name })
            }
          });
        }} />
        {isCourseTip && <Text style={{ color: 'red', backgroundColor: '#fff', paddingHorizontal: 10 }}>请选择课程名称</Text>}
        <View style={[styles.background]}>
          <View style={[styles.label]}>
            <Text style={styles.lableFont}>上课地点</Text>
            <TextInput style={styles.input} value={form.address} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} onChangeText={(val) => {
              setForm({ ...form, address: val })
            }} ></TextInput>
          </View>
        </View>
        <View style={styles.empty} />
        <ClassWorkUploadSelectItem data={form.startTime} label='开始时间' type='date' require={true} onChange={val => { setStartTime(val) }} />
        {isStartTimeTip && <Text style={{ color: 'red', backgroundColor: '#fff', paddingHorizontal: 10 }}>请选择开始时间</Text>}
        <ClassWorkUploadSelectItem data={form.endTime} label='结束时间' type='date' require={true} onChange={val => { setEndTime(val) }} />
        {isEndTimeTip && <Text style={{ color: 'red', backgroundColor: '#fff', paddingHorizontal: 10 }}>请选择结束时间</Text>}
        <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: 15, backgroundColor: '#fff', paddingVertical: 10 }}>
          <View style={{ flexDirection: 'row', width: 80, marginRight: 24 }}><Text style={{ fontSize: 16, color: '#333' }}>课程工时</Text><Text style={{ color: '#ff0000' }}>*</Text></View>
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10 }}><Text style={{ fontSize: 16, color: '#101010', textAlign: 'left', flex: 1 }}>{form.workingHours}</Text><Text style={{ fontSize: 16 }}>分钟</Text></View>
        </View>
        {isTimeOkTip && <Text style={{ color: 'red', backgroundColor: '#fff', paddingHorizontal: 10 }}>结束时间要大于开始时间</Text>}

        <View style={styles.empty} />

        <TouchableOpacity style={styles.studentBox} onPress={() => {
          navigation.navigate('StudentSelecter', { data: studentObjs })

        }}>
          <DetailItem title={student.title} detail={student.detail} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>
          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
        </TouchableOpacity>

      </ScrollView>

      <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>提交</Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  empty: {
    height: 10
  },
  input: {
    marginLeft: 15,
    marginRight: 15,
    padding: 0,
    flex: 1,
    fontSize:16

  },
  inputArea: {
    marginLeft: 15,
    marginBottom: 15,
    marginRight: 15,
    minHeight: 100,
    padding: 0,
    textAlignVertical: 'top',

  },
  label: {
    flexDirection: "row", alignItems: 'center', padding: 15, flex: 1
  },
  picker: {
    flexDirection: "row", alignItems: 'center'
  },

  background: {
    backgroundColor: 'white'
  },
  container: {
    flex: 1
  },
  editBtn: {
    height: 50,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#007EFF'
  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 15
  },
  lableFont: {
    color: '#000000',
    fontSize: 15,
    width: 80,
    marginRight: 15
  },
  studentBox: {
    backgroundColor: '#fff',
    height: 50,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
  }
})
