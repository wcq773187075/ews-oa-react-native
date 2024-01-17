import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ClassFormItem from './component/ClassFormItem'

const StudentDetail = () => {
  return (
    <View>
     
      <ClassFormItem label="学生姓名" content="张小花" />
      <ClassFormItem label="学号" content="张小花" />
      <ClassFormItem label="性别" content="张小花" />
      <ClassFormItem label="所属班级" content="张小花" />
      <ClassFormItem label="职务" content="张小花" />
      <ClassFormItem label="家庭住址" content="张小花" />
      <ClassFormItem label="身份证号" content="张小花" />
      <ClassFormItem label="家长姓名" content="张小花" />
      <ClassFormItem label="联系方式" content="张小花" />
    </View>
  )
}

export default StudentDetail

const styles = StyleSheet.create({})