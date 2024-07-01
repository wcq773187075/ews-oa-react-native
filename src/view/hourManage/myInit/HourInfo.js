import React, { useState,useEffect } from 'react'
import {TouchableOpacity, View, Text, StyleSheet, ScrollView} from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import { SafeAreaView } from 'react-native-safe-area-context'

const HouseInfo = ({navigation,route})=>{
    const hourInfo = route.params.item;
    const totalQuantity = hourInfo.workHours.reduce((total, item) => {  
        return total + parseFloat(item.workTime);  
      }, 0); 
    hourInfo.totalTime = totalQuantity;
    const callBack = ()=>{
        navigation.goBack();
    }
    let degreeBgColor="";
    let degreeColor="";
    if (hourInfo.statusName === '待审批') {
        degreeColor = '#007EFF'
        degreeBgColor = '#E4F1FF'
      } else if(hourInfo.statusName === '已拒绝'){
        degreeColor = '#06B02B'
        degreeBgColor = '#EEFFF2'
      } else{
        degreeColor = '#E83B3B'
        degreeBgColor = '#FFF4F4'
      }
    return (
        <SafeAreaView edges={['bottom']}  style={{ flex: 1 }}>
        <ScrollView style={{flex:1,marginBottom:10}}>
        <View style={{backgroundColor:'white'}}>
            <View style={{paddingTop:15,borderBottomWidth:1,borderColor:'#EAEAEA'}}>
                <View style={{flexDirection:'row',paddingLeft:20,paddingRight:20}}>
                    <Text style={{fontSize:16,color:'#101010',fontWeight:'bold'}} numberOfLines={1} ellipsizeMode='tail'>{hourInfo.title} </Text>
                    <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
                        <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{hourInfo.statusName}</Text>
                    </View>
                </View>
                <Text style={{fontSize:14,paddingTop:5,paddingLeft:20,paddingRight:20,paddingBottom:10}}>{hourInfo.workDate}</Text>
            </View>


            <View style={{paddingTop:10,paddingLeft:20,paddingRight:20}}>
                {
                    hourInfo.workHours ? hourInfo.workHours.map((item, index) => {
                        if(index==0){
                        return <View>
                            <View style={{flexDirection:'row',alignItems:'center'}}>
                                <View style={{width:10,height:10,backgroundColor: '#007EFF',borderRadius: 20}}/>
                            <Text style={{fontSize:15,color:"#101010"}} numberOfLines={1} ellipsizeMode='tail'> {item.projectName}</Text>
                            </View>
                        <Text style={{paddingTop:5}}>时间：{hourInfo.workHours[0].startTime}-{item.endTime}（{item.workTime}h)</Text>
                        <Text style={{paddingTop:5,paddingBottom:8}}>{item.jobContent}</Text>
                    </View>
                        } else{
                        return <View><SpliteLine></SpliteLine>
                            <View style={{paddingTop:10}}>
                                <View style={{flexDirection:'row',alignItems:'center'}}>
                                    <View style={{width:10,height:10,backgroundColor: '#007EFF',borderRadius: 20}}/>
                                <Text style={{fontSize:15,color:"#101010"}} numberOfLines={1} ellipsizeMode='tail'> {item.projectName}</Text>
                                </View>
                                <Text style={{paddingTop:5}}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
                                <Text style={{paddingTop:5,paddingBottom:8}}>{item.jobContent}</Text>
                            </View>
                        </View> 
                        }
                    }) : ''
                }
                <Text style={{fontSize:15,fontWeight:'bold',color:'#007EFF',paddingTop:10,paddingBottom:10}}>今日工时总长：{hourInfo.totalTime}h</Text>
            </View>
            <View style={{borderTopWidth:1,borderColor:'#EAEAEA',paddingLeft:20,paddingRight:20,paddingTop:10,paddingBottom:10}}>
                <Text style={{fontSize:15,color:'#101010'}}>已汇报给：{hourInfo.auditorName}</Text>
            </View>
            
        </View>
    </ScrollView>
    <View>
        {   (hourInfo.statusName=='待审批'||hourInfo.statusName=='驳回')&&<View  style={styles.controlBox}>
            <TouchableOpacity style={{backgroundColor:'#007EFF',width:140,height:40,borderRadius:4,marginLeft:20}} onPress={() => { toSubmit() }}>
                <Text style={{color: 'white',fontSize: 16,textAlign: 'center',paddingTop:8}}>修改</Text></TouchableOpacity>
            <TouchableOpacity style={{backgroundColor:'white',width:140,height:40,borderColor:'#BBBBBB',borderWidth:1,borderRadius:4,marginRight:20}} 
            onPress={() => { callBack(); }}>
                <Text style={{color: '#999999',fontSize: 16,textAlign: 'center',paddingTop:8}}>返回</Text></TouchableOpacity></View>
        }
        {
            (hourInfo.statusName=='已通过')&&<View  style={styles.controlBox}>
            <TouchableOpacity style={{backgroundColor:'#007EFF',width:250,height:40,borderRadius:4}} onPress={() => { callBack(); }}>
                <Text style={{color: 'white',fontSize: 16,textAlign: 'center',paddingTop:8}}>返回</Text></TouchableOpacity>
            </View>
        }
  </View>
  </SafeAreaView>      
    )
}

const styles = StyleSheet.create({
    title:{
      marginLeft:15,
      marginTop:20,
      fontSize:16,
      color:'#101010'
    },
    container:{
        borderBottomWidth:1,
        borderBottomColor: '#F0F0F0',
        backgroundColor:'white'
    },
    direction:{
        marginLeft:15,
        marginTop:8,
        marginBottom:10,
        flexDirection:'row',
    },
    directionfont:{
        fontSize:12,
        marginRight:10,
        color:'#B0B0B0'
    },
    controlBox: {
        backgroundColor: '#fff',
        height: 60,
        flexDirection: 'row',
        justifyContent:'space-evenly',
        alignItems: 'center'
      },
})
export default HouseInfo;
