import React, { useState, useEffect } from 'react'
import { TouchableOpacity, View, Modal, Text, StyleSheet, ScrollView, KeyboardAvoidingView, TextInput, Keyboard, BackHandler, Alert, Dimensions } from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiGet, apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import { useToast } from 'react-native-toast-hybrid';
import Button from '../../component/Button';
import { getDictValueList } from '../../../request/api/dict';
import { debounce } from '../../../utils';
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native';



const HouseInfo = ({ navigation, route }) => {
  const toast = useToast();
  const [modalRevokeVisible, setModalRevokeVisible] = useState(false);
  const [revokeOpinion, setRevokeOpinion] = useState('');
  const [modalPassVisible, setModalPassVisible] = useState(false);
  const [modalCancelVisible, setModalCancelVisible] = useState(false);
  const [dictList, setDictList] = useState([]);
  const [cancelOpinion, setCancelOpinion] = useState('');
  const [hourInfo, setHourInfo] = useState({})
  const type = route.params.type;
  const MaskBox = () => {
    return modalPassVisible || modalCancelVisible || modalRevokeVisible ? (
      <View style={styles.mask}></View>
    ) : (
      ''
    );
  };
  // 确认撤销
  const toRevoke = async () => {
    if (!revokeOpinion) {
      toast.error('请输入意见');
      return false;
    }
    if (revokeOpinion) {
      hourInfo.reason = revokeOpinion;
      toast.loading('数据提交中');
      apiPost(Api.hour.reject, hourInfo).then(res => {
        toast.hide();
        if (res.data.success) {
          setModalRevokeVisible(false);
          toast.info('操作成功');
          // navigation.navigate('HourMyReceived')
          setRefresh(true)
          console.log(route.params.data.length)
          if (route.params.data) {
            console.log(1, route.params.item)
            // let data  = route.params.data.map(e=>{
            //   if(e.id==route.params.item){
            //     e.status="1"
            //     e.statusName="驳回"
            //     console.log("123123",e)
            //   }

            //   return e;
            // });
            // console.log(2)
            // console.log("aaa",data)
            let data = route.params.data.filter(e => e.id != route.params.item);
            route.params.setData([...data]);
          }
        } else {
          toast.error('操作失败')
        }
      });
    }
  };

  const callBack = () => {
    // navigation.setParams({id:"dd"})
    navigation.goBack();
  }
  const getInfo = () => {
    const hourId = route.params.item;
    apiGet(Api.hour.info + '?id=' + hourId).then(res => {
      if (res.data.success) {
        let result = res.data.data
        const totalQuantity = res.data.data.workHours.reduce((total, item) => {
          return total + parseFloat(item.workTime);
        }, 0);
        result.totalTime = totalQuantity;
        setHourInfo(result)
      } else {
        toast.error("获取详情信息异常")
      }
    })
  }
  const [refresh, setRefresh] = useState(false)
  useEffect(() => {
    getInfo();
    getDict();
  }, []);
  useEffect(() => {
    getInfo();
    getDict();
  }, [refresh]);
  // 获取字典
  const getDict = async () => {
    const dicts = await getDictValueList([
      'flowType',
      'urgencyDegree',
      'flowStatus',
      'flowMultiType',
      'flowTaskStatus',
      'rejectComment',
      'agreeComment',
      'cancelComment',
      'rejectComment',
    ]);
    // cancelComment暂不使用
    setDictList(dicts);
  };
  const hourEdit = () => {
    navigation.replace('HourReport', {
      hourId: hourInfo.id
    })
  }
  const RevokeTextView = () => {
    let listData = dictList['rejectComment'];
    let optionListViews = listData
      ? listData.map((item, index) => {
        return (
          <TouchableOpacity
            key={index}
            onPress={() => {
              addRevokeOption(item.name);
            }}>
            <Text style={styles.opinionItem}>{item.name}</Text>
          </TouchableOpacity>
        );
      })
      : '';
    return optionListViews;
  };
  // 添加同意词汇
  const addRevokeOption = item => {
    let str = revokeOpinion + item;
    setRevokeOpinion(str);
  };
  // 关闭弹窗
  const closeModal = () => {
    setModalPassVisible(false);
    setModalCancelVisible(false);
    setModalRevokeVisible(false);
    setCancelOpinion('');
  };
  const hourPassed = async (id) => {
    await apiGet(Api.hour.pass + id).then((res) => {
      if (res.data.success) {
        toast.info("通过")
        setRefresh(true)
        if (route.params.setData) {
          // let data  = route.params.data.map(e=>{
          //   if(e.id==id){
          //      e.status="2"
          //       e.statusName="已通过"
          //   }
          //   return e;
          // });
          let data = route.params.data.filter(e => e.id != id);
          route.params.setData([...data]);
        }
      } else {
        toast.error(res.data.msg)
      }
    })
  }
  const debounceToRevoke = debounce(toRevoke, 500);
  let degreeBgColor = "";
  let degreeColor = "";
  let borderColor = "";
  if (hourInfo.statusName === '待审批') {
    degreeColor = '#007EFF'
    degreeBgColor = '#E4F1FF'
    borderColor = '#C2E0FF'
  } else if (hourInfo.statusName === '已通过') {
    degreeColor = '#06B02B'
    degreeBgColor = '#EEFFF2'
    borderColor = '#B3DEBC'
  } else {
    degreeColor = '#E83B3B'
    degreeBgColor = '#FFF4F4'
    borderColor = '#F9D0D0'
  }
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('beforeRemove', (e) => {
  //     // e.preventDefault();
  //     console.log("dddd")
  //      navigation.setParams({ myParam: 'Hello World' });
  //     // 在当前屏幕设置参数并返回
  //    // 提交数据给前一个屏幕
  //   //   const resetAction = StackActions.replace('HourMyReceived');
  //   // navigation.dispatch(resetAction);
  //     // navigation.navigate('HourMyReceived')
  //   });

  //   // 组件卸载时取消监听
  //   return unsubscribe;
  // }, [navigation]);

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, marginBottom: 10 }}>
        <View style={{ backgroundColor: 'white' }}>
          <View style={{ paddingTop: 15, borderBottomWidth: 1, borderColor: '#EAEAEA' }}>
            <View style={{ flexDirection: 'row', paddingLeft: 20, paddingRight: 20 }}>
              <Text style={{ fontSize: 16, color: '#101010', fontWeight: 'bold' }} numberOfLines={1} ellipsizeMode='tail'>{hourInfo.title} </Text>
              <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15, borderWidth: 1, borderColor: borderColor }]}>
                <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{hourInfo.statusName}</Text>
              </View>
            </View>
            <Text style={{ fontSize: 14, paddingTop: 5, paddingLeft: 20, paddingRight: 20, paddingBottom: 10, color: '#7B7B7B' }}>{hourInfo.created}</Text>
          </View>


          <View style={{ paddingTop: 10, paddingLeft: 20, paddingRight: 20 }}>
            {
              hourInfo.workHours ? hourInfo.workHours.map((item, index) => {
                if (index == 0) {
                  return <View key={index}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ width: 10, height: 10, backgroundColor: '#007EFF', borderRadius: 20 }} />
                      <Text style={{ fontSize: 15, color: "#101010" }} numberOfLines={1} ellipsizeMode='tail'> {item.projectName}</Text>
                    </View>
                    <Text style={{ paddingTop: 5, color: '#7B7B7B' }}>时间：{hourInfo.workHours[0].startTime}-{item.endTime}（{item.workTime}h)</Text>
                    <Text style={{ paddingTop: 5, paddingBottom: 8, color: '#7B7B7B' }}>{item.jobContent}</Text>
                  </View>
                } else {
                  return <View key={index}><SpliteLine></SpliteLine>
                    <View style={{ paddingTop: 10 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{ width: 10, height: 10, backgroundColor: '#007EFF', borderRadius: 20 }} />
                        <Text style={{ fontSize: 15, color: "#101010" }} numberOfLines={1} ellipsizeMode='tail'> {item.projectName}</Text>
                      </View>
                      <Text style={{ paddingTop: 5, color: '#7B7B7B' }}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
                      <Text style={{ paddingTop: 5, paddingBottom: 8, color: '#7B7B7B' }}>{item.jobContent}</Text>
                    </View>
                  </View>
                }
              }) : ''
            }
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#007EFF', paddingTop: 10, paddingBottom: 10 }}>今日工时总长：{hourInfo.totalTime}h</Text>
          </View>
          <View style={{ borderTopWidth: 1, borderColor: '#EAEAEA', paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10 }}>
            <Text style={{ fontSize: 15, color: '#101010' }}>已汇报给：{hourInfo.auditorName}</Text>
          </View>
        </View>
        {hourInfo.statusName != '待审批' &&
          <View style={{ backgroundColor: 'white', marginTop: 10, minHeight: 50 }}>
            {hourInfo.statusName == '已通过' && <View style={{ flexDirection: 'row', paddingLeft: 20, paddingRight: 20, paddingTop: 15, alignItems: 'center', paddingBottom: 12, justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                <View style={{ width: 10, height: 10, backgroundColor: '#06B02B', borderRadius: 20 }} />
                <Text style={{ fontSize: 15, color: '#101010' }}> {hourInfo.auditorName} </Text><Text style={{ fontSize: 15, color: '#9D9D9D' }}>通过</Text>
              </View>
              <Text style={{ color: '#9D9D9D' }}>{hourInfo.updated}</Text>
            </View>
            }
            {hourInfo.statusName == '驳回' && hourInfo.rejectReason && <View><View style={{ flexDirection: 'row', paddingLeft: 20, paddingRight: 20, paddingTop: 15, alignItems: 'center', paddingBottom: 12, justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                <View style={{ width: 10, height: 10, backgroundColor: '#FF9900', borderRadius: 20 }} />
                <Text style={{ fontSize: 15, color: '#101010' }}> {hourInfo.auditorName} </Text><Text style={{ fontSize: 15, color: '#9D9D9D' }}>驳回</Text>
              </View>
              <Text style={{ color: '#9D9D9D' }}>{hourInfo.updated}</Text>
            </View>
              <Text style={{ paddingLeft: 33, paddingTop: 5, fontSize: 15, color: '#101010', paddingBottom: 12 }}>原因：{hourInfo.rejectReason == 'null' ? '' : hourInfo.rejectReason}</Text></View>}
          </View>
        }
      </ScrollView>
      <View>
        {type == 'init' && (hourInfo.statusName == '待审批' || hourInfo.statusName == '驳回') && <View style={styles.controlBoxx}>

          <TouchableOpacity style={{ backgroundColor: 'white', width: 140, height: 40, borderColor: '#BBBBBB', borderWidth: 1, borderRadius: 4, marginLeft: 20, justifyContent: 'center' }}
            onPress={() => { callBack(); }}>
            <Text style={{ color: '#999999', fontSize: 16, textAlign: 'center' }}>返回</Text></TouchableOpacity>
          <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 140, height: 40, borderRadius: 4, marginRight: 20, justifyContent: 'center' }} onPress={() => { hourEdit() }}>
            <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>修改</Text></TouchableOpacity>
        </View>
        }
        {type == 'receive' && (hourInfo.statusName == '待审批') && <View style={styles.controlBoxx}>
          <TouchableOpacity style={{ backgroundColor: 'white', width: 140, height: 40, borderColor: '#FF9900', borderWidth: 1, borderRadius: 4, marginLeft: 20, justifyContent: 'center' }}
            onPress={() => {
              setModalPassVisible(false);
              setModalRevokeVisible(true);
              setModalCancelVisible(false);
            }}>
            <Text style={{ color: '#FF9900', fontSize: 16, textAlign: 'center' }}>驳回</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 140, height: 40, borderRadius: 4, marginRight: 20, justifyContent: 'center', alignItems: 'center' }} onPress={() => { hourPassed(hourInfo.id) }}>
            <Text style={{ color: 'white', fontSize: 16, textAlign: 'center', }}>通过</Text>
          </TouchableOpacity>
        </View>
        }
        {
          type == 'init' && (hourInfo.statusName == '已通过') && <View style={styles.controlBoxx}>
            <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 250, height: 40, borderRadius: 4, justifyContent: 'center' }} onPress={() => { callBack(); }}>
              <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>返回</Text></TouchableOpacity>
          </View>
        }
        {
          type == 'receive' && (hourInfo.statusName == '已通过' || hourInfo.statusName == '驳回') && <View style={styles.controlBoxx}>
            <TouchableOpacity style={{ backgroundColor: '#007EFF', width: 250, height: 40, borderRadius: 4, justifyContent: 'center' }} onPress={() => { callBack(); }}>
              <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>返回</Text></TouchableOpacity>
          </View>
        }
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalRevokeVisible}
        onRequestClose={() => {
          setModalRevokeVisible(!modalRevokeVisible);
        }}>
        <View style={styles.centeredView}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
            }}
            style={{ flex: 1 }}>
            <View style={{ flex: 1 }}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView behavior="padding" style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity
                onPress={() => closeModal()}
                style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认驳回</Text>
            </View>
            <View style={{ width: '100%', padding: 5 }}>
              <TextInput
                multiline={true}
                onChangeText={text => setRevokeOpinion(text)}
                value={revokeOpinion}
                placeholder="请输入意见"
                style={{
                  color:'#101010',
                  flex: 1,
                  minHeight: 150,
                  borderBottomWidth: 1,
                  borderBottomColor: '#eeeeee',
                }}
              />
              <View style={styles.opinionTextBox}>
                <RevokeTextView></RevokeTextView>
              </View>
              <View style={styles.controlBox}>
                <Button
                style={{ width: Dimensions.get("screen").width * 0.8, paddingVertical: 10 }}
                  text="确认驳回"
                  onPress={() => {
                    debounceToRevoke();
                  }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
      {/* 遮罩 */}
      <MaskBox></MaskBox>
    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
  title: {
    marginLeft: 15,
    marginTop: 20,
    fontSize: 16,
    color: '#101010'
  },
  container: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: 'white'
  },
  direction: {
    marginLeft: 15,
    marginTop: 8,
    marginBottom: 10,
    flexDirection: 'row',
  },
  directionfont: {
    fontSize: 12,
    marginRight: 10,
    color: '#B0B0B0'
  },
  controlBoxx: {
    backgroundColor: '#fff',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  centeredView: {
    flex: 1,
  },
  modalView: {
    flex: 0.3,
    position: 'relative',
    minHeight: 200,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalTitleBox: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 49,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  modalCloseBox: {
    position: 'absolute',
    left: 20,
    top: 15,
  },
  modalClose: {
    fontFamily: 'iconfont',
    color: '#000',
    fontSize: 20,
  },
  modalTitle: {
    fontSize: 16,
    color: '#000',
  },
  // 推荐回复
  opinionTextBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 15,
    paddingHorizontal: 23,
  },
  opinionItem: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: '#E6F3FF',
    fontSize: 14,
    color: '#1E79D5',
    marginRight: 10,
    marginBottom: 15,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#AED5FD',
  },
  controlBox: {
    padding: 10,
    paddingHorizontal: 40
  },
  mask: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1,
  },
})
export default HouseInfo;
