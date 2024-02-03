import React, { Component, useState, useEffect } from 'react'
import { View, StyleSheet, Text,Alert, ScrollView, Dimensions, Pressable, TouchableOpacity } from 'react-native';
import {apiGet, apiPost} from '../../../../request/http';
import DetailItem from '../../../component/DetailItem';
import SpliteLine from '../../../component/SpliteLine';
import Api from '../../../../request/api/Api';
import { getDictName,getDictValueList } from '../../../../request/api/dict';
import MyHtml from '../../../component/MyHtml';
import HTML from 'react-native-render-html';


const ActivityInfo =(props)=>{
  const [resultData, setResultData] = useState({})
  const [dictList, setDictList] = useState([]);
  const activityId = props.route.params.id
  const type = props.route.params.classify;
  console.log('111111111111111111111111'+type)
  const getDict = async () => {
    const dicts = await getDictValueList(['partyLeaveType'])
    setDictList(dicts);
  }
  useEffect(()=>{
    getDict();
    const url = (type==='volunteer')?Api.party.volunteerDetail:Api.party.orglifeDetail;
    apiGet(url + activityId).then((res)=>{
        const obj = res.data.data;
        obj.htmlContent = {
            html:JSON.stringify(obj.detail)
        }
        let users = [];
        users = obj.userIds;
        let leaves = users.filter(user => 'leave'===user.status)
        let signs = users.filter(user => 'sign'===user.status) 
        obj.leaves = leaves;
        obj.signs = signs;
        obj.signInfo = signs.length+'/'+users.length+'人'
        obj.leaveInfo = leaves.length+'/'+users.length+'人'
        if(obj.signRange){
            obj.positionName = JSON.parse(obj.signRange).positionName
        }
        obj.type = type;
        setResultData(obj);
      })  
  }, [])
  // 传入路由名称，跳转
  const navigationGo = (path, id) => {
    if (path) {
        if(path==='SignInPeople') {
            if(resultData.signs.length===0){
                Alert.alert("暂无签到人员")
                return
            }
            props.navigation.navigate(path, {users:resultData.signs, signInfo:resultData.signInfo});    
        }
        if(path==='LeavePeople') {
            if(resultData.leaves.length===0){
                Alert.alert("暂无请假人员")
                return
            }
            props.navigation.navigate(path, {users:resultData.leaves, leaveInfo:resultData.leaveInfo});    
        }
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
                  <DetailItem title='活动类型' detail={getDictName(dictList['partyLeaveType'],resultData.type)}></DetailItem>
                  <SpliteLine />
                  <DetailItem title='开始时间' detail={resultData.activeDate}></DetailItem>
                  <SpliteLine />
                  <DetailItem title='结束时间' detail={resultData.endDate}></DetailItem>
                </View>
                <View style={[styles.container,{paddingRight:10, paddingLeft:10}]}>
                    <Text style={styles.texts}>活动详情</Text>
                    <SpliteLine/>
                    <ScrollView>
                    <View style={styles.detail}>
                        {/* <MyHtml data={resultData.detail}></MyHtml> */}
                        <HTML contentWidth={Dimensions.get('window').width} source={{html:resultData.detail}} />
                    </View>
                    </ScrollView>
                </View>

                <Text style={styles.title}>活动设置</Text>

                <View style={[styles.container,{paddingLeft:10,paddingRight:10}]}>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('SignInPeople', resultData.id) }}>
                          <DetailItem title='签到人员' detail={resultData.signInfo} ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                      <SpliteLine/>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('LeavePeople', resultData.id) }}>
                          <DetailItem title='请假人员' detail={resultData.leaveInfo} ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                      <SpliteLine/>
                      <View><DetailItem title='签到时间' detail={resultData.signEndTime}></DetailItem></View>
                      <SpliteLine/>
                      <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('SignInPeople', resultData.id) }}>
                          <DetailItem title='签到地点' detail={resultData.positionName} ></DetailItem>
                          <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
                      </TouchableOpacity>
                </View>


            </ScrollView>
            <View style={styles.buttons}>
                <TouchableOpacity onPress={() => {
                    props.navigation.navigate('ApplyAdd', {
                      category: 'hdqj',
                      title: '党务活动请假申请',
                      backPath: type==='volunteer'?'VolunteerTabs':'OrganizationalLifeTabs',
                      data: {
                        selectedOrg:resultData
                      }
                    });
                  }}>
                    <Text style={styles.button}>请假</Text>
                </TouchableOpacity>
                <TouchableOpacity >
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
        minHeight:50,
        display:'flex',
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'center',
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
