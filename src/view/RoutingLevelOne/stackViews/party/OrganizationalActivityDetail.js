import React, { Component, useState, useEffect } from 'react'
import { View, StyleSheet, Text,Alert, ScrollView, Dimensions, Pressable, TouchableOpacity } from 'react-native';
import {apiGet, apiPost} from '../../../../request/http';
import DetailItem from '../../../component/DetailItem';
import SpliteLine from '../../../component/SpliteLine';
import HTML from 'react-native-render-html';

const htmlContent = {

    html: '<h1>Hello, world!</h1>',

};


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
    <View  style={{flex:1}}>
            <ScrollView style={{marginBottom:50,padding:10}}>
                <View style={[styles.container, {paddingLeft:10,paddingRight:10}]}>
                    <DetailItem title='活动主题' detail={resultData.topic}></DetailItem>
                    <SpliteLine/>
                    <DetailItem title='活动地点' detail={resultData.address}></DetailItem>
                </View>
                <View style={[styles.container,{paddingLeft:10, paddingRight:10}]}>
                  <DetailItem title='活动类型' detail={resultData.type}></DetailItem>
                  <SpliteLine />
                  <DetailItem title='开始时间' detail={resultData.activeDate}></DetailItem>
                  <SpliteLine />
                  <DetailItem title='结束时间' detail={resultData.endDate}></DetailItem>
                </View>
                <View style={[styles.container,{paddingRight:10, paddingLeft:10}]}>
                    <Text style={styles.texts}>活动详情</Text>
                    <SpliteLine/>
                    <View style={styles.detail}>
                        <HTML contentWidth={Dimensions.get('window').width} source={htmlContent} />
                    </View>
                </View>

                <Text style={styles.title}>活动设置</Text>

                <View style={[styles.container,{paddingLeft:10,paddingRight:10}]}>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('SignInPeople', resultData.id) }}>
                          <DetailItem title='签到人员' detail='20/39人' ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                      <SpliteLine/>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('LeavePeople', resultData.id) }}>
                          <DetailItem title='请假人员' detail='20/39人' ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                      <SpliteLine/>
                      <View><DetailItem title='签到时间' detail={resultData.endTime}></DetailItem></View>
                      <SpliteLine/>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('SignInPeople', resultData.id) }}>
                          <DetailItem title='签到地点' detail='20/39人' ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                </View>


            </ScrollView>
            <View style={styles.buttons}>
                <TouchableOpacity onPress={() => { setModalPassVisible(false); setModalCancelVisible(true) }}>
                    <Text style={styles.button}>请假</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { setModalPassVisible(true); setModalCancelVisible(false) }}>
                    <Text style={styles.button}>签到</Text>
                </TouchableOpacity>
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
    texts:{
        fontSize:14,
        color:'#666666',
        paddingTop:8,
        paddingBottom:8
    },
    container:{
        backgroundColor: 'white',
        marginBottom:8
    },
    title:{
        fontSize:14,
        marginLeft:10,
        paddingTop: 4,
        paddingBottom: 7,
        color:'#7B7B7B'
    },
    buttons:{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        height: 49,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#aaaaaa'
    },
    button: {
        color: '#007EFF',
        fontSize: 16
      },
      studentBox:{
        backgroundColor:'#fff',
        height:50,
        display:'flex',
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'center',
        // paddingHorizontal:10,
      },
      listBox:{
        backgroundColor:'#fff',
        marginVertical:10,
        paddingHorizontal:20,
        paddingVertical:10
      },
      detail: {
        backgroundColor: 'white',
    },
})

export default ActivityInfo;