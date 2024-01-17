import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import ClassFormItem from './component/ClassFormItem'
import RewardsItem from './component/RewardsItem'
import EvaluateExtents from './component/EvaluateExtents'
import { SafeAreaView } from 'react-native-safe-area-context'

const StudentDetail = ({navigation}) => {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={styles.container}>
        <ClassFormItem label="学生姓名" content="张小花" />
        <ClassFormItem label="学号" content="张小花" />
        <ClassFormItem label="性别" content="张小花" />
        <ClassFormItem label="所属班级" content="张小花" />
        <ClassFormItem label="职务" content="张小花" />
        <ClassFormItem label="家庭住址" content="张小花" />
        <ClassFormItem label="身份证号" content="张小花" />
        <ClassFormItem label="家长姓名" content="张小花" />
        <ClassFormItem label="联系方式" content="张小花" />
        <Text style={[styles.title]}>奖励表彰</Text>
        <RewardsItem date='2023-12' content='市级三好学生' />
        <RewardsItem date='2022-12' content='校级优秀学生' />
        <Text style={[styles.title]}>综合素质评价</Text>
        <EvaluateExtents year={'2023-11'} />
        <EvaluateExtents year={'2022-11'} />
        <EvaluateExtents year={'2021-11'} />
      </ScrollView>

      <TouchableOpacity style={styles.editBtnTouch} onPress={() =>navigation.navigate('StudentEdit')}>
        <View style={styles.editBtn}>
          <Text style={styles.editBtnFont}>修改</Text>
        </View>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

export default StudentDetail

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
