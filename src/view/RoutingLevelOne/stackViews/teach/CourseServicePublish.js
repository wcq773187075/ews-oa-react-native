// 延时服务：课程服务发布
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem';
import DetailItem from '../../../component/DetailItem';
import { apiGet } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import { format } from 'date-fns'
import Toast from 'react-native-toast-hybrid';

export default function CourseServicePublish({ navigation }) {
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
  const [combo, setCombo] = useState([])
  const getComboList = () => {
    apiGet(Api.edu.comboList).then(res => {
      if (res.data.success) {
        console.log('获取课程名称列表：', res.data.data)
        let data = res.data.data;
        let newArr = []
        // data.forEach(item=>{
        //   console.log(item)
        //   let obj = {}
        //   obj.label = item.name
        //   obj.value = item.value    
        //   obj.id = item.value   
        //   console.log('obj数据：',obj)
        //   newArr.push(obj)  
        // })
         console.log('获取到的新数据格式',data)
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


  // const sex = [
  //   { label: '男', value: '男' },
  //   { label: '女', value: '女' },]
  // const [data, setData] = useState({ type: '', date: '2024-01-01 11:11' });
  const [student, setStudent] = useState({
    title: '上课学生', detail: '20人'
  });
  const handleSubmit = () => {
    Alert.alert("提示", "确认要保存?", [
      { text: '确认', onPress: () => console.log('确认') },
      { text: '取消', onPress: () => console.log('取消') },
    ])
    // console.log(formData);
    // 在这里处理表单提交逻辑，例如发送请求到服务器
  };

  // 时间戳差值
  const [startTimeStamp, setStartTimeStamp] = useState()
  const [endTimeStamp, setEndTimeStamp] = useState()
  const setStartTime = (val) => {
    let time = format(val, 'yyyy-MM-dd HH:mm')
    const dateTime = new Date(time).valueOf();
    setForm({ ...form, startTime: time })
    setStartTimeStamp(dateTime)
  }
  const setEndTime = (val) => {
    let time = format(val, 'yyyy-MM-dd HH:mm')
    const dateTime = new Date(time).valueOf();
    setForm({ ...form, endTime: time })
    setEndTimeStamp(dateTime)
  }
  useEffect(() => {
    //  console.log(form)
    //  console.log('startTimeStamp:',startTimeStamp)
    //   console.log('endTimeStamp:',endTimeStamp)
    if (form.startTime && form.endTime) {
      console.log('startTimeStamp:', startTimeStamp)
      console.log('endTimeStamp:', endTimeStamp)
      let timePoor = ((endTimeStamp - startTimeStamp) / 60 / 1000).toFixed(0)
      console.log(timePoor)
      setForm({ ...form, workingHours: timePoor })
      if (startTimeStamp < endTimeStamp) {

      } else {
        Toast.info('结束时间要大于开始时间！')
      }
    }
  }, [form.startTime, form.endTime])


  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      {/* combo.forEach(item=>{
          if(item.id===value){
            // setForm({...form,courseId:value,courseName:item.label})
          }
        }); */}
      <ScrollView style={styles.container}>      
        <ClassWorkUploadSelectItem data={form.courseId} items={combo} label='课程名称' type='select' require={true}  onChange={(value) => {console.log(value) }} />
        <View style={[styles.background]}>
          <View style={[styles.label]}>
            <Text style={styles.lableFont}>上课地点</Text>
            <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true} ></TextInput>
          </View>
        </View>
        <View style={styles.empty} />
        <ClassWorkUploadSelectItem data={form.startTime}  label='开始时间' type='date' require={true} onChange={val => { setStartTime(val) }} />
        <ClassWorkUploadSelectItem data={form.endTime} label='结束时间' type='date' require={true} onChange={val => { setEndTime(val) }} />
        <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: 15, backgroundColor: '#fff', paddingVertical: 10 }}>
          <View style={{ flexDirection: 'row', width: 80, marginRight: 24 }}><Text style={{ fontSize: 16, color: '#333' }}>课程工时</Text><Text style={{ color: '#ff0000' }}>*</Text></View>
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10 }}><Text style={{ fontSize: 16, color: '#101010', textAlign: 'left', flex: 1 }}>{form.workingHours}</Text><Text style={{ fontSize: 16 }}>分钟</Text></View>
        </View>

        <View style={styles.empty} />

        <TouchableOpacity style={styles.studentBox} onPress={() => {
          navigation.navigate('SelectStudents', { id: '' })
        }}>
          <DetailItem title={student.title} detail={student.detail} titleSize={16} detailSize={16} titleColor={'#333'} detailColor={'#101010'}></DetailItem>
          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
        </TouchableOpacity>




      </ScrollView>



      {/* <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>提交</Text>
        </View>
      </TouchableOpacity> */}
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
    flex:1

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
    width:80,
    marginRight:15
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
