import React, { Component } from 'react'
import { SafeAreaView, View, FlatList, StyleSheet, Text, StatusBar, Button,Alert, TextInput, ScrollView, Dimensions, Pressable } from 'react-native';

const Data = {
    title:"活动主题",
    port:"活动地点",
    type:"活动类型",
    startTime:"开始时间",
    endTime:"结束时间",
    activityInfo:"活动详情活动详情",
    signPerson:"签到人员",
}

const ActivityItem = (info)=>{
    console.log(JSON.stringify(info))
    return (
        <View>
            <View style={styles.container}>
                <View style={styles.item}>
                    <Text style={styles.texts}>活动主题</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.title}</Text></View>
                </View>
                <View style={styles.itemBottom}>
                    <Text style={styles.texts}>活动地点</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.port}</Text></View>
                </View>
            </View>
            <View style={styles.container}>
                <View style={styles.item}>
                    <Text style={styles.texts}>活动类型</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.type}</Text></View>
                </View>
                <View style={styles.item}>
                    <Text style={styles.texts}>开始时间</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.startTime}</Text></View>
                </View>
                <View style={styles.itemBottom}>
                    <Text style={styles.texts}>结束时间</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.endTime}</Text></View>
                </View>
            </View>
            <View style={styles.container}>
                <View style={styles.itemBottom}>
                    <Text style={styles.texts}>活动详情</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.activityInfo}</Text></View>
                </View>
            </View>
            
            <Text style={styles.title}>活动设置</Text>

            <View style={styles.container}>
                <View style={styles.item}>
                    <Text style={styles.texts}>签到人員</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.signPerson}</Text></View>
                </View>
                <View style={styles.item}>
                    <Text style={styles.texts}>请假人员</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.startTime}</Text></View>
                </View>
                <View style={styles.item}>
                    <Text style={styles.texts}>签到时间</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.endTime}</Text></View>
                </View>
                <View style={styles.itemBottom}>
                    <Text style={styles.texts}>签到地点</Text>
                    <View style={styles.view2}><Text style={styles.texts}>{info.name.endTime}</Text></View>
                </View>
            </View>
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

const ActivityInfo =()=>{
  const clickM = () =>{
    Alert.alert('Simple Button pressed');
  };
  const toSearch = (keyword)=>{
    Alert.alert(keyword);
  };
  return(
    <View><ActivityItem name={Data}></ActivityItem></View>
  )
    
  
}

const styles = StyleSheet.create({
    item:{
        height:45,
        flexDirection:'row',     
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        alignItems:'center',
    },
    itemBottom:{
        height:45,
        flexDirection:'row',     
        alignItems:'center',
    },
    texts:{
        height:22,
        fontSize:18,
    },
    view2:{
        marginLeft:30,
        fontFamily:'bold'
    },
    container:{
        padding:10,
        backgroundColor: 'white',
        margin:7
    },
    title:{
        fontSize:18,
        marginLeft:20
    },
    buttons:{
        flexDirection:'row',
        justifyContent:'center'
    },
    but:{
        height:50,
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