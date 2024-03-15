import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';
import NoData from '../component/NoData';
import { format } from 'date-fns';

// 教师积分

const TabTeacherIntegral = ({route}) => {
  const [param,setParam]=useState({
    page:1,
    size:10,
    example:{applicantId:route.params.id},
    query:[]
  })
  const renderItem = ({ item }) => (
    
    <View style={styles.item}>
      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
        <Text style={{fontSize:16,color:'#000',lineHeight:24}}>{item.title}</Text>
        <Text style={{paddingLeft:10,fontSize:16, color:'#F65300'}}>{item.integral}分</Text>
        </View>

        <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:10}}>
        <Text style={{color:'#888',fontSize:14}}>类型：{item.type}</Text>
     
     <Text style={{color:'#888',fontSize:14}}>{format(item.date,'yyyy-MM-dd HH:mm')}</Text>
        </View>
    </View>

  );

  return (
    <View style={{flex:1}} >
      <View></View>
      <MyListView
     style={{ marginBottom: 10,marginTop:10, }}
     renderItem={renderItem}
     separatorStyle={styles.separator}
     requsetUrl={Api.teacher.markList}
     param={param}
     setParam={setParam}
     ></MyListView>
    </View>
  )
}

export default TabTeacherIntegral

const styles = StyleSheet.create({
item:{
  backgroundColor:'white',
  padding:20
},
separator: {
    marginLeft: 20,
    marginRight: 20,
    height:1
},
})