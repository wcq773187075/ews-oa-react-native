import React, { Component, useState, useEffect } from 'react'
import { View, StyleSheet, Text, Alert, ScrollView, Dimensions, Pressable, TouchableOpacity } from 'react-native';
import { apiGet, apiPost } from '../../../../request/http';
import DetailItem from '../../../component/DetailItem';
import SpliteLine from '../../../component/SpliteLine';
import Api from '../../../../request/api/Api';
import { getDictName, getDictValueList } from '../../../../request/api/dict';
import HTML from 'react-native-render-html';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPosition } from '../../../../request/api/position';
import Toast from 'react-native-toast-hybrid';
import Storage from '../../../../Storage';
import CreateQRCode from '../../../component/qrCode/createQRCode';

const ActivityInfo = (props) => {
  const [ifShow, setIfShow] = useState(false);
  const [resultData, setResultData] = useState({})
  const [dictList, setDictList] = useState([]);
  const [signInfoList, setSignInfoList] = useState([])
  const [leaveInfoList, setLeaveInfoList] = useState([])
  const [activityId, setActivityId] = useState(props.route.params.id)
  const [type, setType] = useState(props.route.params.classify)
  const navigation = props.navigation;
  const [userInfo,setUserInfo] = useState({})
  const [userId,setUserId] = useState('')

  const getDict = async () => {
    const dicts = await getDictValueList(['partyLeaveType', 'party_activity_sign_type'])
    setDictList(dicts);
  }
  // let userId = ''
  const getUserInfo = async () => {
    let myUserInfo = await Storage.get('userInfo')
    setUserInfo(myUserInfo)
    // userId = myUserInfo.id
    setUserId(myUserInfo.id)
    requestInfo(myUserInfo.id);
  }
  useEffect(() => {
    if (props.route.params && props.route.params.data && props.route.params.data.value) {
      qrCodeSign(props.route.params.data.value);
    }
  }, [props.route])
  const qrCodeSign = async (id) => {
    if (id != resultData.id) {
      Toast.error("非该活动")
      return;
    }
    const param = {
      id: resultData.id,
      type: resultData.type,
    }
    apiPost(Api.party.orgSign, param).then((res) => {
      if (res.data.success) {
        setIfShow(false)
        Toast.info("完成签到")
      } else {
        Toast.error(res.data.msg)
      }
    })
  }
  useEffect(() => {
    navigation.setOptions({ title: props.route.params.classify === 'volunteer' ? '志愿服务详情' : '组织活动详情' });
    if(!ifShow){
      getDict();
      getUserInfo();
    }

  }, [ifShow])
  const requestInfo = (userId) => {
    const url = (type === 'volunteer') ? Api.party.volunteerDetail : Api.party.orglifeDetail;
    apiGet(url + activityId).then((res) => {
      const obj = res.data.data;
      if(res.data.success){
      // obj.htmlContent = {
      //     html:JSON.stringify(obj.detail)
      // }
      console.log("====================")
      let users = [];
      users = obj.userIds;
      let leaves = users.filter(user => 'leave' === user.status)
      let signs = users.filter(user => 'sign' === user.status)
      obj.leaves = leaves;
      obj.signs = signs;
      setSignInfoList(signs)
      setLeaveInfoList(leaves)
      const currentDate = new Date();
      const signEndTime = new Date(obj.signEndTime)
      if (currentDate < signEndTime) {
        console.log(signs)
        console.log(userId)
        let leaved = leaves.filter(user => userId === user.userId);
        let signed = signs.filter(user => userId === user.userId);
        console.log(signed)
        if (leaved.length == 0 && signed.length == 0&&users.length>0) {
          setIfShow(true)
        }else{
          setIfShow(false);
        }
      }else{
        setIfShow(false);
      }
      obj.signInfo = signs.length + '/' + users.length + '人'
      obj.leaveInfo = leaves.length + '/' + users.length + '人'
      if (obj.signRange) {
        obj.positionName = JSON.parse(obj.signRange).positionName
      }
      obj.type = type;
      obj.allUsers = users
      if (dictList['party_activity_sign_type']) {
        let signNames = dictList['party_activity_sign_type'].filter(item => item.value == obj.signType);
        if (signNames) {
          obj.signTypeName = signNames[0].name;
        }
      }
      obj.startEnd = obj.signStartTime+"至"+obj.signEndTime;
      setResultData(obj);
    }
    })
  }
  // 传入路由名称，跳转
  const navigationGo = (path, id) => {
    if (path) {
      if (path === 'SignInPeople') {
        if (resultData.signs.length === 0) {
          Toast.error("暂无签到人员")
          return
        }
        props.navigation.navigate(path, { users: resultData.allUsers, signInfo: resultData.signInfo });
      }
      if (path === 'LeavePeople') {
        if (resultData.leaves.length === 0) {
          Toast.error("暂无请假人员")
          return
        }
        props.navigation.navigate(path, { users: resultData.leaves, leaveInfo: resultData.leaveInfo });
      }
    }
  };
  const executeSign = async () => {
    if (resultData.signTypeName === '扫码打卡') {
      navigation.navigate('ScanScreen', { from: 'OrganizationalActivityDetail', });
    } else {
      const position = await getPosition();
      const param = {
        id: resultData.id,
        type: resultData.type,
        latitude: position.latitude,
        longitude: position.longitude
      }
      apiPost(Api.party.orgSign, param).then((res) => {
        if (res.data.success) {
          setIfShow(false)
          Toast.info("完成签到")
        } else {
          Toast.error(res.data.msg)
        }
      })
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ marginBottom: 10, padding: 10 }}>
        {/* <Text>{userId}</Text> */}
        <View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          <DetailItem title='活动主题' detail={resultData.topic}></DetailItem>
          <SpliteLine />
          <DetailItem title='活动地点' detail={resultData.address}></DetailItem>
        </View>
        <View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          <DetailItem title='活动类型' detail={getDictName(dictList['partyLeaveType'], resultData.type)}></DetailItem>
          <SpliteLine />
          <DetailItem title='活动时间' detail={resultData.activeDate}></DetailItem>
        </View>
        <View style={[styles.container, { paddingRight: 10, paddingLeft: 10 }]}>
          <Text style={styles.texts}>活动详情</Text>
          <SpliteLine />
          <ScrollView style={{paddingVertical:10}}>
            <View style={styles.detail}>
              {/* <MyHtml data={resultData.detail}></MyHtml> */}
              {resultData.detail && <HTML contentWidth={Dimensions.get('window').width} source={{ html: resultData.detail }} />}
            </View>
          </ScrollView>
        </View>

        <Text style={styles.title}>活动设置</Text>

        <View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          {signInfoList.length == 0 ? (<View style={styles.studentBox}>
            <DetailItem title='签到人员' detail={resultData.signInfo} ></DetailItem>

          </View>) : (
          <TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('SignInPeople', resultData.id) }}>
            <DetailItem title='签到人员' detail={resultData.signInfo} ></DetailItem>
            <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
          </TouchableOpacity>)}
          <SpliteLine />
          {leaveInfoList.length == 0 ? (<View style={styles.studentBox}>
            <DetailItem title='请假人员' detail={resultData.leaveInfo} ></DetailItem>

          </View>) : (<TouchableOpacity style={styles.studentBox} onPress={() => { console.log('---------',userId); navigationGo('LeavePeople', resultData.id) }}>
            <DetailItem title='请假人员' detail={resultData.leaveInfo} ></DetailItem>
            <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
          </TouchableOpacity>)}
          <SpliteLine />
          <View><DetailItem title='签到类型' detail={getDictName(dictList['party_activity_sign_type'], resultData.signType)}></DetailItem></View>
          <SpliteLine />
          <View><DetailItem title='签到时间' detail={resultData.startEnd}></DetailItem></View>
          <SpliteLine />
          {resultData.signTypeName === '围栏签到' && (<View><DetailItem title='签到地点' detail={resultData.positionName}></DetailItem></View>)}
          {/* <TouchableOpacity style={styles.studentBox} >
                          <DetailItem title='签到地点' detail={resultData.positionName} ></DetailItem>
                      </TouchableOpacity> */}
        </View>

        {
          (resultData.signTypeName == '扫码打卡'&&resultData.creator==userInfo.username) ? <View style={{ marginBottom: 20 }}>
            <Text style={styles.title}>签到二维码</Text>
            <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', paddingVertical: 10 }}>
              <CreateQRCode value={activityId} size={150}></CreateQRCode>
            </View>
          </View> : null
        }
        <View style={{height:50}}></View>
      </ScrollView>

      {ifShow && (<SafeAreaView style={styleSubmitButton.container} edges={['bottom']}>
        <TouchableOpacity style={styleSubmitButton.button} onPress={() => {
          props.navigation.navigate('ApplyAdd', {
            category: 'hdqj',
            title: '党务活动请假申请',
            backPath: type === 'volunteer' ? 'VolunteerTabs' : 'OrganizationalLifeTabs',
            data: {
              selectedOrg: resultData
            }
          });
        }}>
          <Text style={styleSubmitButton.buttonText}>请假</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styleSubmitButton.button} onPress={() => { executeSign(); }}>
          <Text style={styleSubmitButton.buttonText}>{resultData.signTypeName == '扫码打卡' ? '扫码签到' : '签到'}</Text>
        </TouchableOpacity>
      </SafeAreaView>)}
    </View>
  )
}

const styles = StyleSheet.create({
  texts: {
    fontSize: 14,
    color: '#666666',
    paddingTop: 8,
    paddingBottom: 8
  },
  container: {
    backgroundColor: 'white',
    marginBottom: 8
  },
  title: {
    fontSize: 14,
    marginLeft: 10,
    paddingTop: 4,
    paddingBottom: 7,
    color: '#7B7B7B'
  },
  studentBox: {
    backgroundColor: '#fff',
    minHeight: 50,
    paddingRight: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  listBox: {
    backgroundColor: '#fff',
    marginVertical: 10,
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  detail: {
    backgroundColor: 'white',
  },
})

const styleSubmitButton = StyleSheet.create({
  container: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 5,
    display: 'flex',
    flexDirection: 'row',
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 5,
    flex: 1,
  },
  buttonText: {
    color: '#007BF6',
    textAlign: 'center',
    fontSize: 16
  },
});
export default ActivityInfo;
