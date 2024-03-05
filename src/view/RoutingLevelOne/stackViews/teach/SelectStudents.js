import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import StudentCheckbox from '../../../component/StudentCheckbox'
import { SafeAreaView } from 'react-native-safe-area-context';
import SpliteLine from '../../../component/SpliteLine';

export default function SelectStudents(props) {
  const [data,setData] = useState(props.route.params.students)
  const [selectedItems, setSelectedItems] = useState([]); // 用于存储多选结果的状态变量
  //全选状态
  const [allCheck, setAllCheck] = useState(false)
  // 判断是否是”全选“触发事件
  const [isAllCheckEvent, setIsAllCheckEvent] = useState(false)
  // 选中人
  const [checkData, setCheckData] = useState([])

  const getAllChangeData = () => {
    // ”全选“触发事件true
    setIsAllCheckEvent(true)
    // 全选状态，取反
    if (allCheck) {
      setAllCheck(false)
    } else {
      setAllCheck(true)
    }
  }
  useEffect(() => {
    // 判断是否是”全选“触发事件，避免单个Check全选后触发取反事件
    if (isAllCheckEvent) {
      let newData = [...data]

      let checkList = newData.map((item, index) => {
        if (allCheck) {
          item.isChecked = true
        } else {
          item.isChecked = false
        }
        return item
      })
      setData(checkList)
      if (allCheck) {
        setCheckData(checkList)
      } else {
        setCheckData([])
      }
    }
    // 关闭”全选“触发事件：false
    setIsAllCheckEvent(false)
  }, [allCheck])

  // 监听数据，触发‘全选’、‘非全选’状态
  useEffect(() => {
    let newData = [...data]
    let isAllToggle = true
    let checkList = newData.map((item, index) => {
      if (!item.isChecked) {
        isAllToggle = false
      }
      // if( item.isChecked){
      //   return item
      // }else{
      //   return null
      // }

    })

    if (isAllToggle) {
      setAllCheck(true)
    } else {
      setAllCheck(false)
    }

    // 选中的数据
    let newCheckList = data.filter((item) => item.isChecked === true)
    setCheckData(newCheckList)
  }, [data])

  const getChangeData = (index) => {
    let newData = [...data]
    newData[index].isChecked = !newData[index].isChecked
    setData(newData)
  }

  const confirm = () => {
    //校验是否存在选中
    let selectedStudent = data.filter(item=>{
      return item.isChecked == true
    })
    if(!selectedStudent){
      Toast.error('请选择学生');
      return false
    }
    props.navigation.navigate('ApplyAdd', {
      category: 'wxwc',
      title: '午休午餐申请',
      backPath: 'NoonBreak',
      data:{
        selectedStudent
      },
    });
  }
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View>
        <TouchableOpacity onPress={() => getAllChangeData()} style={styles.allChecked}>
          <StudentCheckbox label="全选" isChecked={allCheck} isSurname={false} />
        </TouchableOpacity>
        <ScrollView style={styles.scrollBox}>

          <View style={styles.studentList}>
            {
              data ? data.map((item, index) => {
                return <TouchableOpacity onPress={() => getChangeData(index)} style={{ backgroundColor: '#fff' }} key={item.id} >
                  <StudentCheckbox label={item.name} isChecked={item.isChecked} isSurname={true} />
                  <SpliteLine color='#eee'></SpliteLine>
                </TouchableOpacity>
              }) : ''
            }
          </View>

        </ScrollView>
        <View style={styles.submitBox}>
          <Text style={styles.checkNum}>已选择{checkData.length}人</Text>
          <TouchableOpacity onPress={() => confirm()} style={styles.okTextBox}>
            <Text style={styles.okText}>确定</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between'
  },
  scrollBox: {
    position: 'relative',
    marginBottom: 55,
    height: Dimensions.get('window').height - 140
  },
  allChecked: {
    marginBottom: 10,
    backgroundColor: '#fff',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999
  },
  studentList: {
    marginTop: 60,
    backgroundColor: '#fff',

  },
  submitBox: {
    height: 49,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 32,
    paddingRight: 20
  },
  checkNum: {
    color: '#007EFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  okTextBox: {
    backgroundColor: '#007EFF',
    width: 80,
    height: 30,
    borderRadius: 4,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  okText: {
    color: '#fff',
  }

})
