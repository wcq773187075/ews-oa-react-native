import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import SpliteLine from '../../component/SpliteLine';
import Toast, {useToast} from 'react-native-toast-hybrid';
import {Switch} from 'react-native-paper';
import Storage from '../../../Storage';
import DeviceInfo from 'react-native-device-info';
import { apiGet, apiPost } from '../../../request/http';


const DetailItem = props => {
  if (props.type == 'switch') {
    return (
      <View style={[stylesDetail.detailItem]}>
        <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
        <Text style={[stylesDetail.detailContent, {lineHeight: 24}]}>
          <Switch
            color="#00e266"
            onValueChange={props.onSwitchChange}
            value={props.switchValue}
          />
        </Text>
      </View>
    );
  }

  return (
    <View style={[stylesDetail.detailItem]}>
      <Text style={[stylesDetail.detailTitle]}>{props.title}</Text>
      <Text style={[stylesDetail.detailContent]}>{props.detail}</Text>
      {props.rightLabel ? (
        <Text
          style={{
            fontFamily: 'iconfont',
            color: '#333',
            fontSize: 16,
            marginLeft: 10,
          }}>
          {'\ue66b'}
        </Text>
      ) : null}
    </View>
  );
};
const stylesDetail = StyleSheet.create({
  detailItem: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    minHeight:40
  },
  detailTitle: {
    fontSize: 16,
    color: '#666',
    marginRight: 24,
    width: 80,
  },
  detailContent: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    lineHeight: 21,
    textAlign: 'right',
  },
});

export default function MyEdit({navigation, route}) {
  const toast = useToast();
  const [info,setInfo] = useState({
    deviceName:'',
    deviceVersion:'',
    autoClock:false,
  })

  const handleAutoClock = async(value)=>{
    toast.loading('数据提交中');
    const res = await apiGet('oa/mobile/device/auto/clock?auto='+value)
    toast.hide();
    if(res.data.success){
      reInitUserInfo()

    }else{
      Toast.error(res.data.msg)
    }

  }
  const reInitUserInfo = async()=>{
    const userRes = await apiGet(Api.my.myUserInfo, {})
    if (userRes.data.success) {
      let resData = userRes.data.data
      await Storage.set('userInfo',resData.userInfo);
      initPage()
    }else{
      Toast.error(res.data.msg)
    }
  }

  const initPage = ()=>{
    Storage.get('userInfo').then(userInfoDetail => {
      setInfo(pre=>{
        return {
          ...pre,
          deviceName:userInfoDetail.deviceName,
          autoClock:userInfoDetail.autoClock,
        }

      })
    });
  }

  useEffect(()=>{
    initPage()
  },[])


  return (
    <View style={{flex: 1}}>
      <ScrollView style={styles.contentBody}>
        {/* 顶部自动打卡 */}
        <View style={styles.topCard}>
          <DetailItem
            title={'自动打卡'}
            type={'switch'}
            switchValue={info.autoClock}
            onSwitchChange={value => {
              handleAutoClock(value)
            }}></DetailItem>
        </View>
        {/* 底部 */}
        <View style={styles.bottomCard}>
          <TouchableOpacity onPress={() => {
            // navigation.navigate('MyChangePassword', {});
          }}>
            <DetailItem
              title={'修改密码'}
              detail={''}
              rightLabel={true}></DetailItem>
          </TouchableOpacity>
          <SpliteLine></SpliteLine>
          <TouchableOpacity onPress={() => {
            // navigation.navigate('MyCommonEquipment', {});
          }}>
            <DetailItem
              title={'常用设备'}
              detail={info.deviceName}
              rightLabel={true}></DetailItem>
          </TouchableOpacity>

          <SpliteLine></SpliteLine>
          <DetailItem title={'版本号'} detail={DeviceInfo.getVersion()}></DetailItem>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
  },
  topCard: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    marginBottom: 0,
    paddingHorizontal: 10,
  },
  bottomCard: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    paddingHorizontal: 10,
  },
});
