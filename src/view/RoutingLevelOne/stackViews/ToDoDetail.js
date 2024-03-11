// 代办事项-详情
import React, { useState,useRef,useEffect,forwardRef,useImperativeHandle, } from 'react'
import { StyleSheet, Text, View, Button, ScrollView, TouchableOpacity, Modal, TextInput,Dimensions,Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailItem from '../../component/DetailItem';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import Api from '../../../request/api/Api';
import { apiGet,apiPost } from '../../../request/http';
// 动态表单
import DynamicComponentLoader from '../../component/flowApplyForm/index';
import ApplyFlowDetail from '../../component/ApplyFlowDetail';


export default function ToDoDetail({ navigation, route }) {
  const [dictList, setDictList] = useState([]);
  const [detail,setDetail] = useState({})
  const [nameOne,setNameOne] = useState('')
  // const 
  const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
  }
  const getDict = async () => {    
    const dicts = await getDictValueList(["flowType","urgencyDegree","flowStatus"])
    setDictList(dicts);
  }

    /**
   * 动态表单start
   */
    const DynamicComponentRef = useRef(null);
    const [componentUrl, setComponentUrl] = useState(null); //动态表单名称

  useEffect(()=>{
    let id = route.params.id
    let taskId = route.params.taskId
    console.log(id)
    console.log(taskId)
    getDict()
    let url = Api.todo.detail+id
    console.log(url)
    apiGet(url,{'taskId':taskId}).then(res=>{
      if(res.data.success){
        console.log(res.data.data)
        let detail = res.data.data
        setDetail((old)=>{return detail})
        setNameOne(getSurname(detail.initiatorName))
        
      }


      // if(){}
    })

    console.log(id)
  },[])

  // 对表单展示组件，进行赋值
  const setFormData = async()=>{
    await DynamicComponentRef.current.setInfoData({
      fileList: [],
      duration: '', //请假时长
      startTime: undefined, //开始时间
      endTime: undefined, //结束时间
      leaveType: undefined, //请假类型
      reason: '', //请假事由
    })
  }

  const [applyInfo, setApplyInfo] = useState({
    name: '张可欣',

  })
  const [nameTip, setNameTip] = useState('')

  const [detailList, setDetailList] = useState([
    { title: '事项编号', detail: '测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试' },
    { title: '提交时间', detail: '' },
    { title: '所在部门', detail: '' },
    { title: '请假类型', detail: '' },
    { title: '开始时间', detail: '' },
    { title: '结束时间', detail: '' },
    { title: '请假时长', detail: '' },
    { title: '请假事由', detail: '' }
  ])

  const [modalPassVisible, setModalPassVisible] = useState(false);
  const [modalCancelVisible, setModalCancelVisible] = useState(false);
  const MaskBox = () => {
    return (
      modalPassVisible || modalCancelVisible ? <View style={styles.mask}></View> : ''
    )
  }
  // 拒绝意见
  const [cancelOpinion, setCancelOpinion] = useState('');
  const [cancelOpinionTip, setCancelOpinionTip] = useState(false)
  // 同意意见
  const [passOpinion, setPassOpinion] = useState('');
  // 关闭弹窗
  const closeModal = () => {
    setModalPassVisible(false)
    setModalCancelVisible(false)
    setCancelOpinion('')
  }
  //拒绝----------------
  // 拒绝推荐词
  const [cancelTextArr, setCancelTextArr] = useState([
    '拒绝', '不同意', '取消', '作废', '重复提交', '未解决', '请核实', '请补充材料', '时间不对'
  ])
  const CancelTextView = () => {
    let optionListViews = cancelTextArr ? cancelTextArr.map((item, index) => {
      let str = JSON.stringify(item).split('"').join("");
      return <TouchableOpacity key={index} onPress={(item) => { addCancelOption(str) }}>
        <Text style={styles.opinionItem} >{item}</Text>
      </TouchableOpacity>
    }) : ''
    return optionListViews
  }
  // 添加拒绝词汇
  const addCancelOption = (item) => {
    let str = cancelOpinion + item
    setCancelOpinion(str)
    if (cancelOpinion) {
      setCancelOpinionTip(false)
    }
  }
  //确认拒绝 
  const cancelApply = () => {
    if (cancelOpinion) {
      setCancelOpinionTip(false)
      setModalCancelVisible(false)
    } else {
      setCancelOpinionTip(true)
    }
  }
  const CancelTipView = () => {
    console.log('cancelOpinionTip', cancelOpinionTip);
    return cancelOpinionTip ? <Text style={{ color: 'red' }}>请输入拒绝意见！</Text> : ''
  }

  // 同意--------------------------
  // 同意推荐词
  const [passTextArr, setPassTextArr] = useState([
    '已阅', '已核对', '同意', '收到', '情况属实', '知道了', '辛苦了'
  ])
  const PassTextView = () => {
    let optionListViews = passTextArr ? passTextArr.map((item, index) => {
      let str = JSON.stringify(item).split('"').join("");
      return <TouchableOpacity key={index} onPress={(item) => { addPassOption(str) }}>
        <Text style={styles.opinionItem}>{item}</Text>
      </TouchableOpacity>
    }) : ''
    return optionListViews
  }
  // 添加同意词汇
  const addPassOption = (item) => {
    let str = passOpinion + item
    setPassOpinion(str)
  }
  //确认同意
  const passApply = () => {
    setModalPassVisible(false)
  }


  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView style={[styles.contentBox]}>
        < View style={styles.topBox}>
          <Text style={styles.surname}>{nameOne}</Text>
          <View style={styles.tipBox}>
            <Text style={styles.applyTitle} >{detail.itemTitle}</Text>
            <Text style={styles.progessState}>{getDictName(dictList['flowStatus'], detail.instanceStatus)}</Text>
          </View>
        </View>
        <View style={styles.detailBox}>

          {/* 动态组件 */}
          {/* <LeaveApplication/> */}
          <DynamicComponentLoader ref={DynamicComponentRef} route={route} address={componentUrl}/>

          {/* {
            detailList ? detailList.map((item, index) => {
              return (<DetailItem title={item.title} detail={item.detail} key={index}></DetailItem>)
            }) : ''
          }
          <View style={styles.detailItem}>
            <Text style={styles.detailTitle}>说明附件</Text>
            <Text style={styles.detailContent}></Text>
          </View> */}
        </View>

        <View style={styles.applyFlow}>
          <Text style={styles.applyFlowTitle}>审批流程</Text>

          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail></ApplyFlowDetail>
          <ApplyFlowDetail isLast='false'></ApplyFlowDetail>

        </View>
      </ScrollView>
      <View style={styles.editBtnTouch}>
        <TouchableOpacity onPress={() => { setModalPassVisible(false); setModalCancelVisible(true) }}>
          <Text style={styles.editBtnFontNo}>拒绝</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setModalPassVisible(true); setModalCancelVisible(false) }}>
          <Text style={styles.editBtnFont}>同意</Text>
        </TouchableOpacity>
      </View>

      {/*拒绝  */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalCancelVisible}
        onRequestClose={() => {
          // Alert.alert("Modal has been closed.");
          setModalPassVisible(!modalCancelVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity onPress={() => closeModal()} style={styles.modalCloseBox}>
                <Text style={styles.modalClose} >{'\ue70b'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认拒绝</Text>
            </View>
            <View style={{ width: '100%', padding: 5 }}>
              <TextInput
                multiline={true}
                onChangeText={text => {
                  setCancelOpinion(text); if (text) { setCancelOpinionTip(false) } else {
                    setCancelOpinionTip(true)
                  }
                }}
                value={cancelOpinion}
                placeholder="请输入意见"
                style={{ flex: 1, minHeight: 150, borderBottomWidth: 1, borderBottomColor: '#eeeeee' }}

              />
              <CancelTipView></CancelTipView>
              <View style={styles.opinionTextBox}>
                <CancelTextView></CancelTextView>
              </View>

              <View style={styles.controlBox}>
                <Button title='确认拒绝' onPress={() => { cancelApply() }}></Button>
              </View>
            </View>
          </View>
        </View>
      </Modal>
      {/* 同意 */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalPassVisible}
        onRequestClose={() => {
          // Alert.alert("Modal has been closed.");
          setModalPassVisible(!modalPassVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity onPress={() => closeModal()} style={styles.modalCloseBox}>
                <Text style={styles.modalClose} >{'\ue70b'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认同意</Text>
            </View>
            <View style={{ width: '100%', padding: 5 }}>
              <TextInput
                multiline={true}
                onChangeText={text => setPassOpinion(text)}
                value={passOpinion}
                placeholder="请输入意见"
                style={{ flex: 1, minHeight: 150, borderBottomWidth: 1, borderBottomColor: '#eeeeee' }}

              />
              <View style={styles.opinionTextBox}>
                <PassTextView></PassTextView>
              </View>
              <View style={styles.controlBox}>
                <Button title='确认同意' onPress={() => { passApply() }}></Button>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* 遮罩 */}
      <MaskBox></MaskBox>




    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    marginBottom: 10,
    flex: 1
  },
  topBox: {
    minHeight: 80,
    paddingVertical: 12,
    paddingHorizontal: 23,
    backgroundColor: '#fff',
    display: 'flex',
    // flex:1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    color: "#fff",
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  tipBox: {
    marginLeft: 10,
    flex: 1,
    justifyContent: 'space-between'
  },
  applyTitle: {
    flex: 1,
    color: '#000000',
    fontSize: 16,
  },
  progessState: {
    fontSize: 14,
    color: '#ff7e00',
    marginTop: 10
  },
  detailBox: {
    backgroundColor: '#fff',
    minHeight: 375,
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginVertical: 10,
  },
  detailTitle: {
    fontSize: 14,
    color: '#333333',
    marginRight: 24
  },
  detailContent: {
    flex: 1,
    fontSize: 14,
    color: '#000'
  },
  applyFlow: {
    minHeight: 200,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 15,
    // marginBottom:80
  },
  applyFlowTitle: {
    fontSize: 14,
    color: '#000',
    marginBottom: 24
  },
  // 底部按钮
  editBtnTouch: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 49,
    backgroundColor: '#fff',
    // borderTopWidth: 1,
    // borderTopColor: '#aaaaaa'
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1
  },
  editBtn: {

  },
  editBtnFontNo: {
    color: '#FF7E00',
    fontSize: 16
  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 16
  },
  // modal---------
  mask: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1
  },
  centeredView: {
    position: 'absolute',
    bottom: 0,
    left: 2,
    right: 2,
    zIndex: 2,
    flex: 1,
  },
  modalView: {
    position: 'relative',
    minHeight: 200,
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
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
    borderBottomColor: '#ccc'
  },
  modalCloseBox: {
    position: 'absolute',
    left: 20,
    top: 15,

  },
  modalClose: {
    fontFamily: "iconfont",
    color: "#000",
    fontSize: 20
  },
  modalTitle: {
    fontSize: 16,
    color: '#000'
  },
  // 推荐回复
  opinionTextBox: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 15,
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
    borderColor: '#AED5FD'
  },
  controlBox: {
    flex: 1,
    padding: 10
  },

})
