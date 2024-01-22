import React, { Component, useState, useEffect } from 'react'
import { View, StyleSheet, Text,Alert, ScrollView, Dimensions, Pressable, TouchableOpacity } from 'react-native';
import {apiGet, apiPost} from '../../../../request/http';


const ActivityInfo =(props)=>{
  const [resultData, setResultData] = useState({})
  const activityId = props.route.params.id
  useEffect(()=>{
    apiGet('oa/party/life/detail/' + activityId).then((res)=>{
        setResultData(res.data.data);
      })  
  }, [])
  // 传入路由名称，跳转
  const navigationGo = (path, id) => {
    if (path) {
      props.navigation.navigate(path, {id:id});
    }
  };
  return(
    <View  >
            <ScrollView style={{marginBottom:50}}>
                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>活动主题</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.topic}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>活动地点</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.address}</Text></View>
                    </View>
                </View>
                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>活动类型</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.type}</Text></View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>开始时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.activeDate}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>结束时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.endDate}</Text></View>
                    </View>
                </View>
                <View style={styles.container}>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>活动详情</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.detail}</Text></View>
                    </View>
                </View>

                <Text style={styles.title}>活动设置</Text>

                <View style={styles.container}>
                    <View style={styles.item}>
                        <Text style={styles.texts}>签到人员</Text>
                        <View style={styles.view2}>
                            <TouchableOpacity onPress={()=>{navigationGo('SignInPeople', resultData.id)}}>
                                <View style={{flexDirection:'row',alignItems:'center'}}>
                                    <View style={{width:Dimensions.get('window').width*0.65}}><Text style={[styles.textcontent,{flex:1}]}>{resultData.signPerson}</Text></View>
                                    <View style={{paddingRight:20}}><Text style={{fontFamily: "iconfont"}}>{'\ue6ea'}</Text></View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>请假人员</Text>
                        <View style={styles.view2}>
                            <TouchableOpacity onPress={()=>{navigationGo('LeavePeople', resultData.id)}}>
                                <View style={{flexDirection:'row',alignItems:'center'}}>
                                    <View style={{width:Dimensions.get('window').width*0.65}}><Text style={[styles.textcontent,{flex:1}]}>{resultData.signPerson}</Text></View>
                                    <View style={{paddingRight:20}}><Text style={{fontFamily: "iconfont",}}>{'\ue6ea'}</Text></View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.item}>
                        <Text style={styles.texts}>签到时间</Text>
                        <View style={styles.view2}><Text style={styles.textcontent}>{resultData.endTime}</Text></View>
                    </View>
                    <View style={styles.itemBottom}>
                        <Text style={styles.texts}>签到地点</Text>
                        <View style={styles.view2}>
                            <TouchableOpacity onPress={()=>{navigationGo('LeavePeople', resultData.id)}}>
                                <View style={{flexDirection:'row',alignItems:'center'}}>
                                    <View style={{width:Dimensions.get('window').width*0.65}}><Text style={[styles.textcontent,{flex:1}]}>{resultData.signPerson}</Text></View>
                                    <View style={{paddingRight:20}}><Text style={{fontFamily: "iconfont",}}>{'\ue6ea'}</Text></View>
                                </View>
                            </TouchableOpacity>
                        </View>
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
        marginTop: 5,
        marginBottom: 7,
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