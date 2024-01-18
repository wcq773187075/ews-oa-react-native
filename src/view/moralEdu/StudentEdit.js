import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import StudentEditItem from './component/StudentEditItem'

const StudentEdit = () => {
  const [form, setForm] = useState({name:"任祥虎",sex:"男",job:''});
  const sex = [
    { label: '男', value: '男' },
    { label: '女', value: '女' },
  ];
  const job = [
    { label: '主任', value: '2' },
    { label: '教师', value: '1' },
  ];
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={styles.container}>
        {/* <Text>{JSON.stringify(form)}</Text> */}
        <StudentEditItem label="学生姓名" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="学号" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="性别" content={form.sex} onChangeText={(text) => setForm({ ...form,sex: text })} placeholder="请选择" list={sex} />
        <StudentEditItem label="所属班级" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="职务" content={form.job} onChangeText={(text) => setForm({ ...form,job: text })} placeholder="请选择" list={job} />
        <StudentEditItem label="家庭住址" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="身份证号" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="家长姓名" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
        <StudentEditItem label="联系方式" content={form.name} onChangeText={(text) => setForm({ ...form,name: text })} />
      </ScrollView>

      <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>保存</Text>
        </View>
      </TouchableOpacity>

    </SafeAreaView>
  )
}
const handleSubmit = () => { 
  Alert.alert("提示","确认要保存?", [  
    { text: '确认', onPress: () => console.log('确认') },  
    { text: '取消', onPress: () => console.log('取消') },  
  ]  )
 // console.log(formData);  
  // 在这里处理表单提交逻辑，例如发送请求到服务器  
};  


export default StudentEdit

const styles = StyleSheet.create({
  title: {
    paddingLeft: 20,
    paddingBottom: 5,
    paddingTop: 5,
    fontSize: 12,
    color: '#909091'
  },
  container: {
    flex: 1
  },
  editBtn: {
    height: 50,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  editBtnTouch: {


  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 16
  }
})