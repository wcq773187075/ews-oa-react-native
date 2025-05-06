import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
  Modal,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import SpliteLine from '../../component/SpliteLine';
import Toast, {useToast} from 'react-native-toast-hybrid';
import {Switch} from 'react-native-paper';
import Storage from '../../../Storage';
import DeviceInfo from 'react-native-device-info';
import { apiGet, apiPost } from '../../../request/http';
import { getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';


const windowWidth = Dimensions.get('window').width;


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
    width: 120,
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
    ignoreAttendMsg:false,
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
  const handleMsg= async(value)=>{
    toast.loading('数据提交中');
    const res = await apiGet('oa/mobile/device/ignore/msg?msg='+value)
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
          ignoreAttendMsg:userInfoDetail.ignoreAttendMsg
        }

      })
    });
  }

  const [isRegister,setIsRegister] =useState(false);
  const getDict = async () => {
    //职位、人员类型、性别、 民族、党务职位
    const dicts = await getDictValueList(["sys_config"])
    const registerDict = dicts['sys_config'].filter(e=>e.dictKey=='is_register');

    console.log(registerDict)
    if(registerDict&&registerDict[0].value=='1'){
        setIsRegister(true);
    }

  }
  const [isModalVisible, setModalVisible] = useState(false);
  /**
   * 关闭弹窗
   */
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  /**
   * 删除用户调用
   */
  const handleDeleteUser = async()=>{


    const userInfoDetail =await Storage.get('userInfo')

    let params = {ids:[userInfoDetail.id]}
    toast.loading('数据提交中');
    const res = await apiPost('oa/user/delete',[userInfoDetail.id])
    toast.hide();
    if(res.data.success){
      Storage.clear();
      toggleModal()
      Toast.info('操作成功')
      navigation.navigate('Login')
    }else{
      Toast.error(res.data.msg)
    }
  }


  useEffect(()=>{
    initPage()
    getDict()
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
        <View style={styles.topCard}>
          <DetailItem
            title={'忽略考勤消息'}
            type={'switch'}
            switchValue={info.ignoreAttendMsg}
            onSwitchChange={value => {
              handleMsg(value)
            }}></DetailItem>
        </View>
        {/* 底部 */}
        <View style={styles.bottomCard}>
          <TouchableOpacity onPress={() => {
            navigation.navigate('MyChangePassword', {});
          }}>
            <DetailItem
              title={'修改密码'}
              detail={''}
              rightLabel={true}></DetailItem>
          </TouchableOpacity>
          <SpliteLine></SpliteLine>
          <TouchableOpacity onPress={() => {
            navigation.navigate('MyCommonEquipment', {});
          }}>
            <DetailItem
              title={'常用设备'}
              detail={info.deviceName}
              rightLabel={true}></DetailItem>
          </TouchableOpacity>

          <SpliteLine></SpliteLine>
          <DetailItem title={'版本号'} detail={DeviceInfo.getVersion()}></DetailItem>

          <SpliteLine></SpliteLine>
          <TouchableOpacity onPress={() => {
              navigation.navigate('AppPrivacy')
            }}>
              <DetailItem
                  title={'隐私策略'}
                  detail={''}
                  rightLabel={true}></DetailItem>
            </TouchableOpacity>
        </View>
        {isRegister?(
          <TouchableOpacity onPress={()=>{toggleModal()}} style={styles.outLoginBox}>
          <View style={styles.outLoginText}><Text style={{ color: 'white',fontSize:16 }} >删除账户</Text></View>
        </TouchableOpacity>
        ):null}

        {/* 弹窗 */}
      <Modal
        // animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
              <Text style={{ color: '#F67A00', fontFamily: "iconfont", fontSize: 50 }}>{'\ue7a7'}</Text>
            </View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{ fontSize: 16, color: '#F67A00', lineHeight: 21 }}>
                确认要删除账户吗
              </Text>
            </View>
            <View style={stylesModal.modalContentButtom}>
              <TouchableOpacity
                style={[
                  stylesModal.closeButton,
                  {
                    borderRightWidth: 1,
                    borderColor: '#ECECEC',
                  },
                ]}
                onPress={toggleModal}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  取消
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[stylesModal.closeButton]}
                onPress={()=>{handleDeleteUser()}}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  确认
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  outLoginBox: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  outLoginText: {
    height: 40,
    lineHeight: 32,
    width: '80%',
    color: '#fff',
    backgroundColor: 'red',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 8,
  }
});


const stylesModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    height: 200,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalContentTop: {

    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentMiddle: {
    alignItems: 'center',
    flex: 1
  },
  modalContentButtom: {
    height: 60,
    width: windowWidth * 0.8,
    borderTopColor: '#ECECEC',
    borderTopWidth: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: 60,
  },
});
