import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import SpliteLine from '../../../component/SpliteLine'
import Surname from '../../../component/Surname'

export default function ReportDetail() {
  const [data, setData] = useState({
    date: '2024/01/12',
    time: '09:00',
    report: {
      name: '张可欣',
      personType: '个人',
      dateType: '日报',
      nowDay: '1班、2班都在上课。',
      nextDay: '按计划进行上课，全天体育课。',
      files: []
    }
  })
  return (
    <ScrollView style={{ flex: 1 }}>
      <Text style={styles.dateBox}>
        {data.date}
      </Text>
      <SpliteLine color='#eee'></SpliteLine>
      <View style={styles.contentBox}>
        <View style={styles.topBox}>
          <View style={styles.reportUserBox}>
            <Surname name={data.report.name} type={'last'}></Surname>
            <Text style={styles.nameDesc}>{data.report.name}的{data.report.personType}{data.report.dateType}</Text>
          </View>
          <Text>{data.time}</Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>今日工作总结：</Text>
          <Text style={styles.detail}>
            {data.report.nowDay}
          </Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>明日工作计划：</Text>
          <Text style={styles.detail}>
            {data.report.nextDay}
          </Text>
        </View>
        <View style={styles.descItemBox}>
          <Text style={styles.title}>说明附件：</Text>
        </View>
      </View>

      {/* 汇报给 */}
      <View style={[styles.background]}>
        <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text></View>
        <View style={styles.userList}>
          <View style={stylesPeopleItem.container}>
            <View style={stylesPeopleItem.icon}>
              <Text style={stylesPeopleItem.iconContent}>U</Text>
            </View>
            <Text
              style={stylesPeopleItem.name}
              numberOfLines={1}
              ellipsizeMode="tail">
              张三丰
            </Text>
          </View>
        </View>

      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  dateBox: {
    backgroundColor: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    paddingVertical: 15,
    paddingHorizontal: 15
  },
  contentBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom:10
  },
  topBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  reportUserBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  nameDesc: {
    marginLeft: 10,
    fontSize: 14,
    color: '#000'
  },
  descItemBox: {
    marginTop: 20
  },
  title: {
    color: '#666',
    marginBottom: 10
  },
  detail: {
    color: '#000'
  },
  background: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 15,
},

lableFont: {
    color: '#000000',
    fontSize: 15
},
userList:{
    display:'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap:'wrap',
    paddingBottom:5,
    marginTop:10
}
}) 
const stylesPeopleItem = StyleSheet.create({
  container: {
      maxWidth: 200,
      backgroundColor: '#f0f0f0',
      height: 34,
      lineHeight: 34,
      marginTop: 6,
      marginLeft: 6,
      paddingHorizontal:5,
      paddingVertical:2,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
  },
  icon: {
      marginLeft: 4,
      height: 24,
      lineHeight: 24,
      width: 24,
      backgroundColor: '#0079f6',
      borderRadius: 3,
      flexShrink: 0,
  },
  iconContent: {
      fontFamily: 'iconfont',
      height: 24,
      lineHeight: 24,
      color: 'white',
      width: 24,
      textAlign: 'center',
  },
  name: {
      marginLeft: 10,
      marginRight: 10,
      color: '#101010',
      height: 30,
      lineHeight: 30,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      maxWidth: 120,
  },
  close: {
      height: 30,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,

  },
});
