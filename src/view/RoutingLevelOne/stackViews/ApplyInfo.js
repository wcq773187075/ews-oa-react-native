// 请假申请详情
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
  Modal,
  TextInput,
  Button
} from 'react-native';
import { useState, useRef, useEffect, forwardRef, useImperativeHandle, lazy } from 'react';
import { getDictName, getDictValueList } from '../../../request/api/dict';
import ApplyFlowDetail from '../../component/ApplyFlowDetail';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
  getStartForm,
} from '../../../request/api/approvalProcess';

// 动态表单
import DynamicComponentLoader from '../../component/flowApplyForm/index';
// 审批流程
import ApprovalProcess from '../../component/ApprovalProcess';


import FormSelectItem from '../../component/FormSelectItem';



// 页面主体
export default function ApplyInfo({ navigation, route }) {
  //顶部模块信息
  const [dictList, setDictList] = useState([]);
  const [detail, setDetail] = useState({})
  const [nameOne, setNameOne] = useState('')
  const [applyFlowData, setApplyFlowData] = useState([])
  const [id,setId]=useState('')
  const [taskId,setTaskId] = useState('')
   // 完成递交后返回的路由名称
   const [backPath, setBackPath] = useState('');
  // 姓
  const getSurname = (str) => {
    let surname = str.substring(0, 1)
    return surname
  }
  // 获取字典
  const getDict = async () => {
    const dicts = await getDictValueList(["flowType", "urgencyDegree", "flowStatus", "flowMultiType", "flowTaskStatus", "rejectComment",
      "agreeComment", "cancelComment", "rejectComment"])
    // cancelComment暂不使用
    setDictList(dicts);
  }
  // 获取流程展示
  const getFlowList = (id) => {
    let url = Api.applyFlow.flowList + id
    apiGet(url).then(res => {
      if (res.data.success) {
        console.log('流程数据', JSON.stringify(res.data.data))
        let data = res.data.data
        setApplyFlowData((old) => { return data })
      }
    })
  }
  //回显详情 -----------------------------------------------------------------
  useEffect(() => {
    let routeId = route.params.id
    let routeTaskId = route.params.taskId
    let routeBackPath =route.params.backPath
    
    setId(routeId)
    setTaskId(routeTaskId)
    setBackPath(routeBackPath)
    
    console.log(routeId)
    console.log(routeTaskId)
    getDict()
    let url = Api.todo.detail + routeId
    apiGet(url, { 'taskId': routeTaskId }).then(res => {
      if (res.data.success) {
        console.log(res.data.data)
        let detail = res.data.data
        setDetail((old) => { return detail })
        setNameOne(getSurname(detail.initiatorName))
      }
    })
    getFlowList(routeId)
  }, [])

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
  // const [cancelTextArr, setCancelTextArr] = useState([
  //   '拒绝', '不同意', '取消', '作废', '重复提交', '未解决', '请核实', '请补充材料', '时间不对'
  // ])
  const CancelTextView = () => {
    console.log('拒绝字典', dictList['rejectComment'])
    let listData = dictList['rejectComment']
    let optionListViews = listData ? listData.map((item, index) => {
      // let str = JSON.stringify(item).split('"').join("");
      return <TouchableOpacity key={index} onPress={() => { addCancelOption(item.name) }}>
        <Text style={styles.opinionItem} >{item.name}</Text>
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
  //拒绝意见提示 
  const CancelTipView = () => {
    console.log('cancelOpinionTip', cancelOpinionTip);
    return cancelOpinionTip ? <Text style={{ color: 'red' }}>请输入拒绝意见！</Text> : ''
  }

  // 同意--------------------------
  // // 同意推荐词
  // const [passTextArr, setPassTextArr] = useState([
  //   // '已阅', '已核对', '同意', '收到', '情况属实', '知道了', '辛苦了'
  // ])
  const PassTextView = () => {
    // console.log('同意字典：',dictList['agreeComment'])
    let listData = dictList['agreeComment']
    let optionListViews = listData ? listData.map((item, index) => {
      // let str = JSON.stringify(item).split('"').join("");
      return <TouchableOpacity key={index} onPress={() => { addPassOption(item.name) }}>
        <Text style={styles.opinionItem}>{item.name}</Text>
      </TouchableOpacity>
    }) : ''
    return optionListViews
  }
  // 添加同意词汇
  const addPassOption = (item) => {
    let str = passOpinion + item
    setPassOpinion(str)
  }

  // 确认同意
  const toAgree = () => {
    let params = {
      comment: passOpinion,
      taskId: taskId,
      variables: {}
    }
    console.log('同意参数：',params)
    apiPost(Api.applyFlow.complate, params).then(res => {
      if (res.data.success) {
        setModalPassVisible(false)
        Alert.alert('提示', '操作成功！', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);
        console.log(backPath);
        navigation.navigate(backPath)
      } else {

        Alert.alert('提示', '提交失败！', [
          {
            text: '确定',
            onPress: () => { },
            style: 'default',
          },
        ]);
      }
    })
  }
  // 确认拒绝
  const toReject = () => {
    if (cancelOpinion) {
      setCancelOpinionTip(false)
      let params = {
        comment: cancelOpinion,
        taskId: taskId,
        variables: {}
      }
      console.log('params',params)
      apiPost(Api.applyFlow.reject, params).then(res => {
        if (res.data.success) {
          setModalCancelVisible(false)
          Alert.alert('提示', '操作成功！', [
            {
              text: '确定',
              onPress: () => { },
              style: 'default',
            },
          ]);
          console.log(backPath);
          navigation.navigate(backPath)
        } else {
          Alert.alert('提示', '提交失败！', [
            {
              text: '确定',
              onPress: () => { },
              style: 'default',
            },
          ]);
        }
      })
    } else {
      setCancelOpinionTip(true)
    }
    
  }

 

  /**
   * 动态表单start
   */
  const DynamicComponentRef = useRef(null);
  const [componentUrl, setComponentUrl] = useState(null); //动态表单名称


  const [processDetail, setProcessDetail] = useState({}); //表单详情
  const [processDefRecord, setProcessDefRecord] = useState([]); //审批流
  const [pageState, setPageState] = useState({
    title: '新增申请',
    backPath: '-1',
    draftVisible: false,
    draftId: '',
    loading: false,
    spinning: false,
    itemTitleVisible: true,
  }); //进入页面时的数据

  // 提交表单数据
  const [formState, setFormState] = useState({
    form: {
      processId: '',
      processDefKey: '',
      deployId: '',
      itemTitle: '',
      category: '',
      urgencyDegree: undefined,
      processDefId: '',
      processVars: {},
    },
    defRecord: [],
  });

  /**
   * 删除审批用户
   */
  const handleDeleteUser = (nodeKey, id) => {
    let processData = JSON.parse(JSON.stringify(processDefRecord));

    const defRecord = processData.find(item => item.nodeKey == nodeKey);
    defRecord.selectUsers = defRecord.selectUsers.filter(
      item => item.id !== id,
    );

    setProcessDefRecord([...processData]);
  };

  /**
   * 请求流程数据
   */
  const fetchProcess = async category => {
    const process = await getProcess(category);
    if (process.data.success) {
      setProcessDetail(process.data.data);
      const { id, processDefKey, deployId, category, processDefId } =
        process.data.data;
      let formStateForm = {
        ...formState.form,
        processId: id,
        processDefKey,
        deployId,
        category,
        processDefId,
      };
      setFormState({
        ...formState,
        form: { ...formStateForm },
      });

      // 获取异步组件名称
      getStartForm(process.data.data.id).then(res => {
        if (res.data.success) {
          setComponentUrl(res.data.data.mobileComponentPath)
        } else {
          Alert.alert(res.data.msg)
        }
      })

      // 获取审批流
      if (process.data.data.id) {
        fetchProcessDefRecord(process.data.data.id);
      }
    } else {
      Alert.alert('提示', process.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
  };

  /**
   * 拿到流程时处理数据
   */
  const handleProcess = () => {
    processDefRecord.forEach(item => {
      if (item.assigneeKey && item.selectUsers && item.selectUsers.length > 0) {
        // 如果有assigneeKey，则需要放到流程变量里（不需要动态渲染，所以不用setFormState）
        if (item.multiApprovals) {
          formState.form.processVars[item.assigneeKey] = item.selectUsers.map(
            user => user.id,
          );
        } else {
          formState.form.processVars[item.assigneeKey] =
            item.selectUsers.map(user => user.id)[0] || '';
        }
      }
    });
  };

  /**
   * 请求审批流程
   */
  const fetchProcessDefRecord = async id => {
    const processDefRecordRes = await getProcessDefRecord(id);
    if (processDefRecordRes.data.success) {
      setProcessDefRecord([...processDefRecordRes.data.data]);
      // 处理审批流程初始化数据
      handleProcess();
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
  };

  /**
   * 校验流程审批
   */
  const validateProcess = () => {
    processDefRecord.forEach(item => {
      if (!item.selectUsers || item.selectUsers.length === 0) {
        throw new Error(`请选择${item.name}的审批用户`);
      }
    });
  };

  /**
   * 提交整个表单
   */
  const handleSubmit = async () => {
    // 如果不需要填写itemTitle且有returnTitle方法
    handleProcess();
    // 处理异步数据
    let dynamicComponentForm = await DynamicComponentRef.current.getRuturnData()
    // 如果返回的是false
    console.log('拿到的数据', dynamicComponentForm);
    if (dynamicComponentForm == false) {
      return false
    }

    // 校验审批流程
    let pass = true;
    try {
      validateProcess();
    } catch (e) {
      Alert.alert('提示', e.message || '请检查数据！', [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
      pass = false;
    }
    // 校验审批流程
    if (!pass) {
      pageState.loading = false;
      return;
    }

    const { category, urgencyDegree } = formState.form;
    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        ...dynamicComponentForm,//动态组件数据
        category,
        urgencyDegree,
      },
      defRecord: processDefRecord,
      urgencyDegree,
    };
    console.log(req);
    let res = await initiateProcess(req);

    if (res.data.success) {
      Alert.alert('提示', '操作成功！', [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
      console.log(backPath);
      navigation.navigate(backPath)
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
  };



  // 当前点击新增用户时，这一级的nodeKey，用于选择用户回来方便查找
  const [nodeKey, setNodeKey] = useState('');
  /**
   * 点击新增用户按钮时，设置当前的nodeKey
   */
  const handleAddUser = nodeKey => {
    setNodeKey(nodeKey);
  };

  /**
   * 选择回来的人员数据进行处理
   */
  const handleSelectUser = userList => {
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey);
    userList.forEach(user => {
      // 可能不是数组
      if (!defRecord.selectUsers) {
        defRecord.selectUsers = []
      }
      // 去重
      if (
        !defRecord.selectUsers.find(item => {
          return item.id == user.id;
        })
      ) {
        defRecord.selectUsers.push({
          id: user.id,
          user: {
            name: user.title,
            id: user.id,
          },
        });
      }
    });
    // 动态更新上选择的用户
    setProcessDefRecord([
      ...processDefRecord.map(item => {
        if (item.nodeKey == nodeKey) {
          return {
            ...defRecord,
          };
        } else {
          return item;
        }
      }),
    ]);

    // 如果有assigneeKey，则需要放到流程变量里
    if (defRecord.assigneeKey) {
      if (defRecord.multiApprovals) {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id);
      } else {
        formState.form.processVars[defRecord.assigneeKey] =
          defRecord.selectUsers.map(user => user.id)[0] || '';
      }
    }
  };

  // 字典
  const [DictOptions, setDictOptions] = useState({
    urgencyDegreeDict: [

    ],
  });

  /**
* 初始化页面，根据路由参数请求处理数据
*/
  const initDict = async () => {
    const dictValueList = await getDictValueList(['urgencyDegree'])
    dictValueList['urgencyDegree'].forEach(item => {
      item.label = item.name
    })
    setDictOptions({
      ...DictOptions,
      urgencyDegreeDict: dictValueList['urgencyDegree']
    })
  }

  /**
 * 初始化页面，根据路由参数请求处理数据
 */
  const init = async () => {
    setBackPath(route.params.backPath)
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';

    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({ title });
    if (route.params.category) {
      // 获取详情
      await fetchProcess(route.params.category);
      // 获取字典
      initDict()
    }
  };


  



  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params.from == 'SelectPersonnelCommon') {
      handleSelectUser(route.params.data.userList);
    } else {
      // 页面初始化
      init();
    }
  }, [route.params]);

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
          <DynamicComponentLoader ref={DynamicComponentRef} route={route} address={componentUrl} type='info' />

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

          <ApplyFlowDetail data={applyFlowData} dictList={dictList}></ApplyFlowDetail>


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
          Alert.alert("Modal has been closed.");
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
                <Button title='确认拒绝' onPress={() => { toReject() }}></Button>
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
          Alert.alert("Modal has been closed.");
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
                <Button title='确认同意' onPress={() => { toAgree() }}></Button>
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

