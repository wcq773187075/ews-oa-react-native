// 课程服务发布
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem';
import DetailItem from '../../../component/DetailItem';
import { apiGet } from '../../../../request/http';
import Api from '../../../../request/api/Api';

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
  const [combo,setCombo] = useState()
  const getComboList = () => {
    apiGet(Api.edu.comboList).then(res => {
      if (res.data.success) {
        console.log('获取课程名称列表：',res.data.data)
        
        setCombo([...res.data.data])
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
  useEffect(()=>{
    getComboList()
  },[])


  const sex = [
    { label: '男', value: '男' },
    { label: '女', value: '女' },]
  const [data, setData] = useState({ type: '', date: '2024-01-01 11:11' });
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


  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={styles.container}>
        {/* <ClassWorkUploadSelectItem data={form.combo} items={combo} label='课程名称' type='select' require={true}  onChange={(value) => { console.log('课程名称：',value)}} /> */}
        <View style={[styles.background]}>
          <View style={[styles.label]}>
            <Text style={styles.lableFont}>上课地点</Text>
            <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true} ></TextInput>
          </View>
        </View>
        <View style={styles.empty} />
        <ClassWorkUploadSelectItem data={data.date} items={sex} label='开始时间' type='date' require={true} />
        <ClassWorkUploadSelectItem data={data.date} items={sex} label='结束时间' type='date' require={true} />
        <ClassWorkUploadSelectItem data={data} items={sex} label='课程工时' type='num' require={true} />
        <View style={styles.empty} />

        <TouchableOpacity style={styles.studentBox} onPress={() => {
          navigation.navigate('SelectStudents', { id: '' })
        }}>
          <DetailItem title={student.title} detail={student.detail} titleSize={16} detailSize={16} titleColor={'#000'} detailColor={'#666'}></DetailItem>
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
    padding: 0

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
    fontSize: 15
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
