import React, { useState, useEffect, useCallback } from 'react'
import { View, StyleSheet, Text, ScrollView, Dimensions, TouchableOpacity, RefreshControl } from 'react-native';
import HTML from 'react-native-render-html';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-hybrid';
import { useToast } from 'react-native-toast-hybrid';
import Storage from '../../../../../Storage';
import { getPosition } from '../../../../../request/api/position';
import Api from '../../../../../request/api/Api';
import SpliteLine from '../../../../component/SpliteLine';
import DetailItem from '../../../../component/DetailItem';
import { apiGet } from '../../../../../request/http';
import CreateQRCode from '../../../../component/qrCode/createQRCode';
import MyHtml from '../../../../component/MyHtml';
import { useFocusEffect } from '@react-navigation/native';

const TechActivityDetail = (props) => {
  const [ifShow, setIfShow] = useState(false);
  const [resultData, setResultData] = useState({})
  const [activityId, setActivityId] = useState(props.route.params.id)
  const navigation = props.navigation;
  const [userInfo, setUserInfo] = useState({})

  const toast = useToast();



  useEffect(() => {
    if (props.route.params && props.route.params.data && props.route.params.data.value) {
      qrCodeSign(props.route.params.data.value);
    }
  }, [props.route])
  // 扫码签到
  const qrCodeSign = async (id) => {
    // console.log('id----------',id);
    // console.log('activityId--------',activityId);
    // console.log('resultData.id--------',resultData.id);
    /*if (id != resultData.id) {
      Toast.error("非该活动")
      return;
    }*/
    await getUserInfo()
    // 拿到用户id
    let myUserInfo = await Storage.get('userInfo')
    let myUserId = myUserInfo.id

    apiGet(Api.edu.qrSign + "?id=" + id + "&userId=" + myUserId).then(res => {
      // console.log('扫描二维码签到结果：----',res);
      if (res.data.success) {
        setIfShow(false)
        props.route.params.data = null;
        Toast.info("签到成功")
      } else {
        Toast.info(res.data.msg)
      }
    })
  }
  const getUserInfo = async () => {
    let myUserInfo = await Storage.get('userInfo')
    // 用于判断发起人是否是用户，控制二维码显隐
    setUserInfo(myUserInfo)
    requestInfo(myUserInfo.id);
  }

  useFocusEffect(
    React.useCallback(() => {
      getUserInfo();
    }, []),
  );


  useEffect(() => {
    getUserInfo();
  }, [ifShow])

  const requestInfo = async (id) => {
    toast.loading('数据加载中');
    const url = Api.edu.activityDetail;
    // 获取所有签到类型
    apiGet(Api.edu.signType).then(result => {
      if (result.data.success) {
        // 获取本次活动详情
        apiGet(url + activityId).then((res) => {
          if (res.data.success) {
            const obj = res.data.data;
            let users = [];
            users = obj.persons;
            let signs = users.filter(user => '1' === user.signResult)
            obj.signs = signs;
            const currentDate = new Date();
            const signEndTime = new Date(obj.signEndTime)
            if (currentDate < signEndTime) {
              let signed = signs.filter(user => id === user.personId);
              if (signed.length == 0) {
                setIfShow(true)
              }
            }
            if (obj.signAddress) {
              obj.positionName = JSON.parse(obj.signAddress).positionName
            }
            let signNames = result.data.data.filter(item => item.value == obj.signType);
            if (signNames) {
              obj.signTypeName = signNames[0].name;
            }
            obj.startEnd = obj.signStartTime + '至' + obj.signEndTime
            obj.signPeopleCount = obj.signedCount + "/" + (obj.signedCount + obj.noSignCount) + "人";
            // 页面上显示的数据
            setResultData(obj);
            setTimeout(() => {
              toast.hide();
            }, 1000)
          } else {
            toast.hide();
            Toast.error(res.data.msg);
          }
        })
      } else {
        toast.hide();
        Toast.error(result.data.msg);
      }
    })
  }
  // 传入路由名称，跳转
  const navigationGo = (path) => {
    if (path) {
      if (resultData.signedCount === 0) {
        Toast.error("暂无签到人员")
        return
      }
      props.navigation.navigate(path, { users: resultData.persons, id: activityId });
    }
  };
  // 跳转扫码页面、或者点击签到
  const executeSign = async () => {
    if (resultData.signTypeName === '扫码签到') {
      navigation.replace('ScanScreen', { from: 'TechActivityDetail' });
    } else {
      let position = { latitude: 0, longitude: 0 }
      if (resultData.signTypeName === '围栏签到') {
        toast.loading('获取定位中');
        position = await getPosition();
        // setTimeout(()=>{
        //   toast.hide()
        // },1000)

      }
      console.log(position);

      apiGet(Api.edu.activitySign + "?id=" + resultData.id + "&lat=" + position.latitude + "&lng=" + position.longitude).then((res) => {
        toast.hide()
        if (res.data.success) {
          toast.info("完成签到")
          setTimeout(()=>{
            toast.hide()
            setIfShow(false)
          },500)
          
        } else {
          Toast.error(res.data.msg)
        }
      })
    }
  }

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getUserInfo();
    wait(2000).then(() => {
      setRefreshing(false)
    });
  }, []);

  const wait = (timeout) => {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, marginBottom: 10, padding: 10 }} refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
        <View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          <DetailItem title='活动主题' detail={resultData.title}></DetailItem>
          <SpliteLine />
          <DetailItem title='活动地点' detail={resultData.address}></DetailItem>
          <SpliteLine />
          <DetailItem title='开始时间' detail={resultData.activeDate}></DetailItem>
        </View>
        {/*<View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          <DetailItem title='活动类型' detail={resultData.typeName}></DetailItem>
          <SpliteLine />
          <DetailItem title='开始时间' detail={resultData.activeDate}></DetailItem>
        </View>*/}
        <View style={[styles.container, { paddingRight: 10, paddingLeft: 10 }]}>
          <Text style={styles.texts}>活动详情</Text>
          <SpliteLine />
          <ScrollView style={{ paddingVertical: 10 }}>
            <View style={styles.detail}>
              <MyHtml data={resultData.activityContent ? resultData.activityContent : ''} height={0}></MyHtml>
              {/* {resultData.activityContent && <HTML contentWidth={Dimensions.get('window').width} source={{ html: resultData.activityContent }}/>} */}
            </View>
          </ScrollView>
        </View>

        <Text style={styles.title}>活动设置</Text>

        <View style={[styles.container, { paddingLeft: 10, paddingRight: 10 }]}>
          {resultData.signedCount == 0 ? (<View style={styles.studentBox}>
            <DetailItem title='签到人员' detail={resultData.signPeopleCount} ></DetailItem>

          </View>) : (<TouchableOpacity style={styles.studentBox} onPress={() => { navigationGo('TechActivityPeople') }}>
            <DetailItem title='签到人员' detail={resultData.signPeopleCount} ></DetailItem>
            <Text style={{ fontFamily: "iconfont" }} >{'\ue6ea'}</Text>
          </TouchableOpacity>)}
          <SpliteLine />
          <View><DetailItem title='签到类型' detail={resultData.signTypeName}></DetailItem></View>
          <SpliteLine />
          <View><DetailItem title='签到起止' detail={resultData.startEnd}></DetailItem></View>
          <SpliteLine />
          {resultData.signTypeName === '围栏签到' && (<View><DetailItem title='签到地点' detail={resultData.positionName}></DetailItem></View>)}
        </View>

        {
          (resultData.signTypeName == '扫码签到' && resultData.creator == userInfo.username) ? <View style={{ marginBottom: 20 }}>
            <Text style={styles.title}>签到二维码</Text>
            <View style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', paddingVertical: 10 }}>
              <CreateQRCode value={activityId} size={150}></CreateQRCode>
            </View>
          </View> : null
        }

      </ScrollView>
      {ifShow && (<SafeAreaView style={styleSubmitButton.container} edges={['bottom']}>
        <TouchableOpacity style={styleSubmitButton.button} onPress={() => { executeSign(); }}>
          <Text style={styleSubmitButton.buttonText}>{resultData.signTypeName == '扫码签到' ? '扫码签到' : '签到'}</Text>
        </TouchableOpacity>
      </SafeAreaView>)}
    </View>
  )
}

const styles = StyleSheet.create({
  texts: {
    fontSize: 16,
    color: '#666666',
    paddingTop: 8,
    paddingBottom: 8
  },
  container: {
    backgroundColor: 'white',
    marginBottom: 8,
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
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingRight: 10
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
export default TechActivityDetail;
