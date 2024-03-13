import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyListView from '../component/MyListView'
import Api from '../../request/api/Api';
import NoData from '../component/NoData';

// 教师积分

const TabTeacherIntegral = () => {
  const [param,setParam]=useState({
    page:10000,
    size:2,
    example:{},
    query:[]
  })
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>{}}>
      
    </TouchableOpacity>

  );

  return (
    <View style={{flex:1}} >
      <View></View>
      <NoData></NoData>
      {/* <MyListView
     style={{ marginBottom: 80,flex:1 }}
     renderItem={renderItem}
     separatorStyle={styles.separator}
     requsetUrl={Api.moralEdu.clubList}
     param={param}
     setParam={setParam}
     ></MyListView> */}
    </View>
  )
}

export default TabTeacherIntegral

const styles = StyleSheet.create({})