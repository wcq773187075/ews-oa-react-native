import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Dimensions, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../../request/http';

import Api from '../../../request/api/Api';
import Storage from '../../../Storage';


export default function MyEdit({ navigation, route }) {


  const [deviceName,setDeviceName] = useState('')
  const [deviceBindTime,setDeviceBindTime] = useState('')


  const initPage = ()=>{
    Storage.get('userInfo').then(userInfoDetail => {
      let userId = userInfoDetail.id
      apiGet(Api.my.myInfo+userId).then(res=>{
        if(res.data.success){
          setDeviceName(res.data.data.deviceName)
          setDeviceBindTime(res.data.data.deviceBindTime)

        }})
    });
  }

  useEffect(()=>{
    initPage()
  },[])

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.contentBody}>
        <Text style={{paddingHorizontal:20,paddingVertical:10,fontSize:12}}>当前限制每人最多可添加[1台打卡常用设备」，使用全新设备打卡可成为常用设备或解绑其他设备后成为打卡常用设备 。</Text>
      
        <View style={styles.equipmentEquipt}>
        <Text style={{fontSize:16,color:'black',marginBottom:6}} >{deviceName}</Text>
        <View style={styles.middleLabel}>
          <Text style={styles.middleLabelLeft}>当前设备</Text>
          {/* <TouchableOpacity  onPress={()=>{
          }}> */}
            <Text style={styles.middleLabelRight}>请联系人事管理员进行解绑</Text>
          {/* </TouchableOpacity> */}
        </View>
        <Text style={{color:'#828282',marginTop:8}} >绑定时间：{deviceBindTime}</Text>

        </View>
      </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10
  },
  equipmentEquipt:{
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    marginTop:0,
    padding:20,
    
  },
  middleLabel:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'
  },
  middleLabelLeft:{
    color:'#007BF6',
    fontSize:12,
    backgroundColor:'#EEF0FE',
    width:60,
    textAlign:'center',
    height:22,
    lineHeight:22,
  },
  middleLabelRight:{
    color:'black',
    // width:80,
    height:30,
    paddingHorizontal:5,
    borderRadius:4,
    backgroundColor:'#f3f5f4',
    textAlign:'center',
    lineHeight:30,
  },

})
