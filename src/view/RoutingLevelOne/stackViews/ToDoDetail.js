// 代办事项-详情
import React, { useState } from 'react'
import { StyleSheet,Text, View, Button, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export const getSurname =(str)=>{
  let surname = str.substring(0,1)
  return surname
}


export default function ToDoDetail({ navigation }) {
   
  const [applyInfo,setApplyInfo] = useState({
    name:'张可欣',
    
  })
  const [nameTip,setNameTip] =useState('')

  return (
    <SafeAreaView edges={['bottom']} style={{flex:1}}>
      <ScrollView style={[styles.contentBox]}>
          < View style={styles.topBox}>
            <Text style={styles.surname}>{getSurname('张可欣')}</Text>
            <Text style={styles.applyTitle} >张可欣发起的请假申请张可欣发起的请假申请张可欣发起的请假申请张可欣发起的请假申请</Text>
          </View>
          
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contentBox:{
   paddingVertical:10
  },
  topBox:{
    minHeight:80,
    paddingVertical:12,
    paddingHorizontal:23,
    backgroundColor:'#fff',
    display:'flex',
    // flex:1,
    flexDirection:'row',
    alignItems:'flex-start',
    justifyContent:'flex-start'
  },
  surname:{
    width:30,
    height:30,
    lineHeight:30,
    backgroundColor:'#007BF6',
    color:"#fff",
    borderRadius:4,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    textAlign:'center',
  },
  applyTitle:{
    flex:1,
    color:'#000000',
    fontSize:16,
    marginLeft:10,
  },

})