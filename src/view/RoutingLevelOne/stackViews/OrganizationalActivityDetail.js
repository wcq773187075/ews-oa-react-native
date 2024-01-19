import React, { Component, useState, useEffect } from 'react'
import { View, StyleSheet, Text,Alert, ScrollView, Dimensions, Pressable } from 'react-native';
import {apiGet, apiPost} from '../../../request/http';

const Data = {
    title:"2023年第一次党组织生活茶话会",
    port:"南校区二楼会议室",
    type:"会议",
    startTime:"2023-12-20 10:00",
    endTime:"2023-12-20 10:00",
    activityInfo:"2023年第一次党组织生活茶话会",
    signPerson:"30/39人",
    
}

const ActivityItem = (info)=>{
    return (
        <View  >
            <ScrollView style={{marginBottom:50}}>
                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>活动主题</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.topic}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>活动地点</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.address}</Text></View>
                    </View>
                </View>
                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>活动类型</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.type}</Text></View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>开始时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.activeDate}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>结束时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.endDate}</Text></View>
                    </View>
                </View>
                <View style={styles.container}>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>活动详情</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.detail}</Text></View>
                    </View>
                </View>

                <Text style={styles.title}>活动设置</Text>

                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>签到人員</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.signPerson}</Text></View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>请假人员</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.startTime}</Text></View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>签到时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.endTime}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>签到地点</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{info.name.endTime}</Text></View>
                    </View>
                </View>


            </ScrollView>
            <View style={styles.buttons}>
                <Pressable style={styles.button}>
                    <Text style={styles.but}>请假</Text>
                </Pressable>
                <Pressable style={styles.button}>
                    <Text style={styles.but}>签到</Text>
                </Pressable>
            </View>
        </View>
      )
}

const ActivityInfo =(param)=>{
  const [resultData, setResultData] = useState({})
  const activityId = param.route.params.id
  useEffect(()=>{
    apiGet('oa/party/life/detail/' + activityId).then((res)=>{
        console.log(JSON.stringify(res))
        setResultData(res.data.data);
        
      })  
  }, [])
  return(
    <View><ActivityItem name={resultData}></ActivityItem></View>
  )
}

const styles = StyleSheet.create({
    item:{
        height:53,
        flexDirection:'row',     
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        alignItems:'center',
    },
    itemBottom:{
        height:53,
        flexDirection:'row',     
        alignItems:'center',
    },
    texts:{
        fontSize:16,
        color:'#666666',
    },
    textcontent:{
        fontSize:16,
        color:'#101010'
    },
    view2:{
        marginLeft:30,
    },
    container:{
        paddingLeft:20,
        backgroundColor: 'white',
        // marginTop:3,
        marginBottom:8
    },
    title:{
        fontSize:14,
        marginLeft:20,
        color:'#7B7B7B'
    },
    buttons:{
        flexDirection: 'row',
        justifyContent:'flex-end',
        position:'absolute',
        bottom:0
    },
    but:{
        height:30,
        color:'blue',
        fontSize:20
    },
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: 'white',
        width: Dimensions.get('window').width/2,
      }
})

export default ActivityInfo;