// 工作台
// import {Text, View, Button} from 'react-native';
// import {useSafeAreaInsets} from 'react-native-safe-area-context';
// export default function Staging({navigation}) {
//   const insets = useSafeAreaInsets();
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'space-between',
//         alignItems: 'center',

//         // Paddings to handle safe area
//         paddingTop: insets.top,
//         paddingBottom: insets.bottom,
//         paddingLeft: insets.left,
//         paddingRight: insets.right,
//       }}>
//       <Text>
//         工作台-测试安全距离
//         <Button
//           title="Go to 登录页"
//           onPress={() => navigation.navigate('Login')}
//         />
//         <Button
//           title="Go to 考勤打卡"
//           onPress={() => navigation.navigate('AattendanceClockInTabs')}
//         />
//       </Text>
//     </View>
//   );
// }


import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import StagItemEdit from '../../homeMaterialTop/StagItemEdit'
import { SafeAreaView } from 'react-native-safe-area-context'

import SpliteLine from '../../component/SpliteLine'

let commonUseList = [
  { img: '\ue70b', title: '测试', bgcolor: 'red',id:'1' },
  { img: '\ue70b', title: '测试', bgcolor: 'red',id:'2' },
  { img: '\ue70b', title: '测试', bgcolor: 'red',id:'3' },
  { img: '\ue70b', title: '测试', bgcolor: 'red',id:'4' },
  { img: '\ue70b', title: '测试', bgcolor: 'red',id:'5' },
]

let allList = [
  {
    title: '党务',
    data: [
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'6' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'7' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'8' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'9' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'10' },
    ]
  },
  {
    title: '德育',
    data: [
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'11' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'12' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'13' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'14' },
      { img: '\ue70b', title: '测试', bgcolor: 'red',id:'15' },
    ]
  },
  {
    title: '教学',
    data: [
    { img: '\ue70b', title: '测试', bgcolor: 'red',id:'16' },
    { img: '\ue70b', title: '测试', bgcolor: 'red',id:'17' },
    { img: '\ue70b', title: '测试', bgcolor: 'red',id:'18' },
    { img: '\ue70b', title: '测试', bgcolor: 'red',id:'19' },
    { img: '\ue70b', title: '测试', bgcolor: 'red',id:'20' },
    ]
  }
]

export default function Staging() {
  const [isEditMange, setIsEditMange] = useState(false)
  const changeManageToggle = () => {
    setIsEditMange(!isEditMange)
  }
  const editType = {
    add:'add',
    subtract:'subtract'
  }
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.commonUseLBox}>
          <Text style={styles.commonUseTitle}>常用</Text>
          <View style={styles.content} >
            <View style={styles.commonUseContent}>
              {
                commonUseList ? commonUseList.map((item, index) => {
                  return (
                    // <View></View>
                    <StagItemEdit key={index} img={item.img} title={item.title} bgcolor={item.bgcolor} isEdit={isEditMange}  editType={editType.subtract} id={item.id}></StagItemEdit>
                  )
                }) : ''
              }
            </View>
          </View>
          <SpliteLine></SpliteLine>
          <View style={styles.manageBox}>
          <TouchableOpacity style={styles.manageControl} onPress={() => changeManageToggle()}>
            <Text style={styles.manageImg} >{'\ue70b'}</Text>
            <Text style={styles.manageTitle} >管理</Text>
          </TouchableOpacity>
          </View>
        </View>


        <View style={[styles.allListBox]} >

          {
            allList ? allList.map((item, index) => {
              return <View key={index}>
                <Text style={styles.stagTitle}>{item.title}</Text>
                <View style={styles.content} >
                  <View style={styles.commonUseContent}>
                    {
                      item.data ? item.data.map((subItem, subIndex) => {
                        return (
                          // <View></View>
                          <StagItemEdit key={subIndex}  img={subItem.img} title={subItem.title} bgcolor={subItem.bgcolor} isEdit={isEditMange} editType={editType.add}  id={item.id}></StagItemEdit>
                        )
                      }) : ''
                    }

                  </View>
                </View>

              </View>
            }) : ''
          }

        </View>
      </ScrollView>
    </SafeAreaView >


  )
}

const styles = StyleSheet.create({
  commonUseLBox: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    paddingTop: 20,
    marginBottom: 10,
    marginTop: 10,
  },
  commonUseTitle: {
    paddingLeft: 20,
    fontSize: 14,
    color: '#000000',
    fontWeight: 'bold'
  },
  manageBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 5,
    paddingBottom: 5
  },
  manageControl:{
    display:'flex',
    alignItems:'center'
  },
  manageImg: {
    fontFamily: "iconfont",
    color: '#000000',
    fontSize: 20,
  },
  manageTitle: {
    color: '#000000',
    fontSize: 14,
  },
  content: {
    minHeight: 120,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
    paddingTop: 10,
    paddingBottom: 10
  },
  commonUseContent: {
    paddingLeft: 10,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  allListBox: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    paddingVertical: 20,
    marginBottom: 10
  },
  stagTitle: {
    paddingLeft: 20,
    fontSize: 14,
    color: '#000000',
    fontWeight: 'bold'
  }
})
