// 通用流程申请详情
import Toast, {useToast} from 'react-native-toast-hybrid';

import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';
import {useState, useRef, useEffect} from 'react';
import {getDictName, getDictValueList} from '../../../request/api/dict';
import ApplyFlowDetail from '../../component/ApplyFlowDetail';
import Api from '../../../request/api/Api';
import {apiGet, apiPost} from '../../../request/http';
import Storage from '../../../Storage';
import {dynamicFromInfo} from '../../../request/api/approvalProcess';
// 动态表单
import {SafeAreaView} from 'react-native-safe-area-context';
import {Image} from 'react-native-animatable';
import {debounce} from '../../../utils';
import FormDetail from '../../component/formDesigner/components/FormDetail';
import FormUse from '../../component/formDesigner/components/FormUse';
import {formLink} from '../../../request/api/approvalProcess';
import DetailItem from '../../component/formDesigner/components/DetailItem';
import SpliteLine from '../../component/SpliteLine';
import Button from '../../component/Button';
import {
  getFinanceMobilePath,
  getPayAccountList,
} from '../../../request/api/approvalProcess';
import {getPayRecords} from '../../../request/api/financeModule/componentApi';

// 引入财务组件
import DynamicFinanceComponentLoader from './ApplyFinanceComponents/index';
import Surname from "../../component/Surname";

// 姓
export const getSurname = str => {
  let surname = str.substring(0, 1);
  return surname;
};
let initPageRouteParamsData = {};

// 页面主体
export default function ApplyInfoFinance({navigation, route}) {
  // 页面初始route.params里的信息

  // 展示的按钮
  // 打印print 拒绝refuse 同意agree 再次发起initiateAgain 撤销revoke 催办urging
  const [showBtns, setShowBtns] = useState([]);

  const toast = useToast();
  // 用户ID
  // 获取用户信息
  Storage.get('userInfo').then(userInfoDetail => {
    setUserId(userInfoDetail.id);
  });
  const [userId, setUserId] = useState('');
  //顶部模块信息
  const [dictList, setDictList] = useState([]);
  const [detail, setDetail] = useState({initiatorName: '', instanceStatus: ''});
  const [nameOne, setNameOne] = useState('');
  const [applyFlowData, setApplyFlowData] = useState([]);
  const [id, setId] = useState('');
  const [taskId, setTaskId] = useState('');
  // 完成递交后返回的路由名称
  const [backPath, setBackPath] = useState('');
  let initName = '';
  let initDept = '';

  // 支付记录start
  const [payRecords, setPayRecords] = useState([]);
  const handlePayRecords = async id => {
    let params = {
      page: 1,
      size: 99,
      example: {
        processInstanceId: id,
      },
    };
    const res = await getPayRecords(params);
    if (res.data.success) {
      setPayRecords(res.data.data.result);
    } else {
      Toast.error(res.data.msg);
    }
  };
  // 支付记录end

  /**
   * 控制按钮的显示隐藏
   * @param type 按钮种类
   */
  const customBtnsVisible = type => {
    let visible = false;
    //1.先判断showBtns中是否有该按钮
    //2.再根据detail.instanceStatus再判断
    /**
     * draft("草稿","-1"),
     * submit("待提交","0"),
     * approval("待审批","1"),
     * pass("已完成","2"),
     * cancel("已取消","3"),
     * reject("已拒绝","4"),
     * returnTask("已退回","5"),
     */

    switch (type) {
      case 'print':
        // 打印
        visible = showBtns.includes(type);
        break;
      // case 'refuse':
      //   // 拒绝显示规则:showBtns必须有拒绝且状态必须是待审批且发起人不是当前登录用户
      //   const refuseStatus = ['1'];
      //   visible =
      //     showBtns.includes(type) &&
      //     refuseStatus.includes(detail.instanceStatus);
      //   break;
      // case 'agree':
      //   // before-该规则弃用，只做记录使用：同意显示规则:showBtns必须有同意且状态必须是待审批且发起人不是当前登录用户
      //   // after：同意显示规则:showBtns必须有同意且状态必须是待审批
      //   const agreeStatus = ['0', '1'];
      //   // if (detail.instanceStatus === '0') {
      //   //   visible =
      //   //     showBtns.includes(type) &&
      //   //     agreeStatus.includes(detail.instanceStatus) &&
      //   //     userId === detail.initiatorId;
      //   // }
      //   // const isInitiator = currentStepInfo.assigneeId === detail.initiatorId;
		// 	const isInitiator = currentNodeAuditors.some((item)=>item.assigneeId == detail.initiatorId)
      //
      //   if (isInitiator && detail.instanceStatus === '1') {
      //     // 如果是审批人是发起人
      //     // 1、先判断流程是否跳过发起人审批的节点
      //     if (!!processDetail?.processVars?.skipNextIsInitiator) {
      //       // 如果跳过。发起人自己不能审批
      //       visible =
      //         showBtns.includes(type) &&
      //         agreeStatus.includes(detail.instanceStatus) &&
      //         userId !== detail.initiatorId;
      //     } else if (!processDetail?.processVars?.skipNextIsInitiator) {
      //       // 如果不跳过。发起人能审批
      //       visible =
      //         showBtns.includes(type) &&
      //         agreeStatus.includes(detail.instanceStatus);
      //     }
      //   } else if (!isInitiator && detail.instanceStatus === '1') {
      //     // 如果是审批人不是发起人
      //     visible =
      //       showBtns.includes(type) &&
      //       agreeStatus.includes(detail.instanceStatus) &&
      //       userId !== detail.initiatorId;
      //   }
      //
      //   // else if (detail.instanceStatus === '1') {
      //   //   visible =
      //   //     showBtns.includes(type) &&
      //   //     agreeStatus.includes(detail.instanceStatus) &&
      //   //     userId !== detail.initiatorId;
      //   // }
      //
      //   break;
      case 'initiateAgain':
        // 再次提交显示规则:showBtns必须有再次提交且状态必须是已完成，已取消，已拒绝或已退回且发起人必须是当前登录用户
        const initiateAgainStatus = ['2', '3', '4', '5'];
        visible =
          showBtns.includes(type) &&
          initiateAgainStatus.includes(detail.instanceStatus) &&
          userId === detail.initiatorId;
        break;
      case 'revoke':
        //撤销显示规则：showBtns必须有撤销且状态必须是待审批（审批中）或待提交且发起人必须是当前登录用户
        const revokeStatus = ['0', '1', '7'];
        visible =
          showBtns.includes(type) &&
          revokeStatus.includes(detail.instanceStatus) &&
          userId === detail.initiatorId;
        // 移动端独有的逻辑(如果不是从我发起的页面来的),判断当前流程状态是不是已退回，如果是，就展示出来
        if (!showBtns.includes('myInitiated')) {
          if (detail.instanceStatus == '0') {
            visible =
              showBtns.includes(type) &&
              revokeStatus.includes(detail.instanceStatus) &&
              userId === detail.initiatorId;
          } else {
            visible = false;
          }
        }

        break;
      case 'urging':
        // 催办显示规则：showBtns必须有催办且状态必须是待审批（审批中）且发起人必须是当前登录用户
        const urgingStatus = ['1'];
        visible =
          showBtns.includes(type) &&
          urgingStatus.includes(detail.instanceStatus) &&
          userId === detail.initiatorId;
        break;
      case 'pay':
        // 支付显示规则：1、必须当前的审批状态时待支付。2、支付人必须是当前用户。
        visible = isShowPayButton();
        break;
      default:
        visible = false;
        break;
    }
    return visible;
  };
  /**
   * 判断支付按钮显示
   */
  const isShowPayButtonByUser=()=>{
    // 判断支付按钮显示开始-------------
    let isShowPayButtonByUser = false
    let paymentList = []
    paymentList = applyFlowData.filter((item) => {
      //'14'待支付
      return item.status == '14'
    })
    let payings = []
    if (paymentList.length > 0) {
      console.log(paymentList);
      paymentList.forEach((listItem) => {
        let auditingsItemArr = listItem.approvalList.filter((item) => {
          return item.status == '14'
        })
        payings = [...payings, ...auditingsItemArr]
      })
    }
    let payingUserIds = []
    if(payings.length>0){
      console.log(payings);
      payings.forEach((item,index)=>{
        if(item.status=='14'){
          payingUserIds.push(item.assigneeId)
        }
      })
      if(payingUserIds.length>0){
        if(payingUserIds.includes(userId)){
          isShowPayButtonByUser = true
        }
      }
    }
    return isShowPayButtonByUser
  };

  /**
   * 1、获取流程数据
   * 2、遍历流程数据
   * 3、approvalItem?.taskComment是否为null，不为null就说明是“转办”、“加签”。
   * 4、如果是“转办”、“加签”,"退回再次提交待审核"，判断approvalItem?.taskComment?.type=='5'转办||'4'加签未完成||'-1'
   */

  const isShowAssignOrAddSign = (type) => {
    let isShowAssignOrAddSign = false;
    let isShowAudit = false

    // 默认不显示‘同意’、‘拒绝’、'转办'、'加签'
    // let isShowAssignOrAddSign = false
    // let isShowAudit = false

    let auditList = applyFlowData.filter((item) => {
      return item.status == '-1' || item.status == '4' || item.status == '5' || item.status == '3'
    })

    // 筛选出当前节点中，所有的approvalItem.status=='-1'即处在审核中的所有人员,4加签,5转办
    let auditings = []
    auditList.forEach((listItem) => {
      let auditingsItemArr = listItem.approvalList.filter((item) => {
        return item.status == '-1' || item.status == '4' || item.status == '5'
      })
      auditings = [...auditings, ...auditingsItemArr]
    })
    // 正常审核中的列表
    let normalAuditingList = auditings.filter((item) => {
      return item.status == '-1'
    })
    // 正常审核中,审核人的id
    let normalAuditingIds = []
    normalAuditingList.forEach((item) => {
      normalAuditingIds.push(item.assigneeId)
    })
    // 加签、转办，审核中的列表
    let auditingList = auditings.filter((item) => {
      return ((item.status == '4' || item.status == '5') && (item.taskComment?.type == '4' || item.taskComment?.type == '5'))
    })
    // 加签、转办，审核中,审核人的id，即被委派、被转办人的id
    let auditingAssigneeIds = []
    auditingList.forEach((item) => {
      auditingAssigneeIds.push(item.assigneeId)
    })
    //  加签、转办，审核完成的列表
    let auditedList = auditings.filter((item) => {
      return (item.status == '4' && item.taskComment?.type == '1') || (item.status == '1' && item.taskComment?.type == '1')
    })
    // 加签、转办,审核完成,委派人和转办人的id
    let auditedAssigneeIds = []
    auditedList.forEach((item) => {
      if (item.status == '4') {
        auditedAssigneeIds.push(item.preDelegateAssignee)
      }
      if (item.status == '1') {
        auditedAssigneeIds.push(item.preAssignee)
      }
    })

    if (normalAuditingIds.includes(userId)) {
      isShowAssignOrAddSign = true
      isShowAudit = true
    } else if (auditedAssigneeIds.includes(userId)) {
      isShowAssignOrAddSign = true
      isShowAudit = true
    } else if (auditingAssigneeIds.includes(userId)) {
      isShowAssignOrAddSign = false
      isShowAudit = true
    }


    isShowAssignOrAddSign = isShowAssignOrAddSign && multiType !== 'or'
    isShowAudit = isShowAudit

    if (type == 'isShowAudit') {
      return isShowAudit;
    } else {
      return isShowAssignOrAddSign;
    }
  };
  // 获取自己的银行账户（第一个默认为付款账户）
  const getPayAccount = async () => {
    const res = await getPayAccountList({query:[],page:1,size:10});
    if (res.data.success) {
      if (res.data.data.length) {
        setModalpayData(pre => {
          return {
            ...pre,
            payAccount: res.data.data[0],
          };
        });
      }
    } else {
      Toast.error(res.data.msg);
    }
  };

  // 获取字典
  const getDict = async () => {
    getPayAccount();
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
      'payWay',
    ]);
    // cancelComment暂不使用
    setDictList(dicts);
  };
  // 获取流程展示
  const getFlowList = id => {
    let url = Api.applyFlow.flowList + id;
    toast.loading('数据加载中');
    apiGet(url).then(res => {
      toast.hide();
      if (res.data.success) {
        let data = res.data.data;

        let currentNode = data.filter(item => {
          return item.taskStatus == '-1' || item.taskStatus == '4' || item.taskStatus == '5'
        });
        if (currentNode && currentNode.length > 0) {

          let currentType = currentNode[0].multiType
          if (!currentType) {
            currentType = 'sequence'
          }
          setMultiType(currentType);
        }

        setApplyFlowData(old => {
          return data;
        });
      }
    });
  };
// 转办弹窗start
  const [switchModalType, setSwitchModalType] = useState('转办'); //加签
  const [multiType, setMultiType] = useState(undefined);
  const [modalSwitchVisible, setModalSwitchVisible] = useState(false);
  const [switchForm, setModalSwitchForm] = useState({
    assignComment: '',
    userId: '', //只能选一个人
    userName: '', //只能选一个人
    multiType: '', //当前审核方式（会签、顺序签、、、）
    taskId: '',
  });
  // 确认转办
  const submitSwitchTask = async () => {
    // if(!switchForm.assignComment){
    //   Toast.error('请输入转办意见')
    //   return false
    // }
    if (!switchForm.userId) {
      Toast.error('请选择' + switchModalType + '人');
      return false;
    }

    // if(!switchForm.multiType){
    //   Toast.error('请传递multiType')
    //   return false
    // }

    let params = JSON.parse(JSON.stringify(switchForm));
    params.taskId = taskId;
    params.multiType = detail.multiType?detail.multiType:"sequence";
    params.instanceId = detail.instanceId;
    let url;
    if (switchModalType == '转办') {
      url = Api.applyFlow.swtichTask;
    } else {
      params.delegateComment = params.assignComment;
      url = Api.applyFlow.delegateTask;
    }

    const res = await apiPost(url, params);
    if (res.data.success) {
      Toast.info('操作成功');
      setModalSwitchVisible(false);
      navigation.goBack();
    } else {
      Toast.error('操作失败');
    }
  };
  const debounceToSwitchTask = debounce(submitSwitchTask, 500);

  // 选转办人
  const toSelectPersonnel = () => {
    setModalSwitchVisible(false);

    navigation.navigate('SelectPersonnelCommon', {
      from: 'ApplyInfoFinance',
    });
  };

  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params) {
      if (
          route.params.from == 'SelectPersonnelCommon' ||
          route.params.from == 'SelectPersonnelCommonSearch'
      ) {
        if (route.params.data.userList.length) {
          let selectedPerson = route.params.data.userList[0];
          // 不能选自己
          if (selectedPerson.id == userId) {
            Toast.error('不能选自己')
            return false
          }
          setModalSwitchForm(pre => {
            return {
              ...pre,
              userId: selectedPerson.id,
              userName: selectedPerson.title,
              userAvatar: selectedPerson.avatar,
            };
          });
          setModalSwitchVisible(true);
          setOffsetHight(240);
        }
      }
    }
  }, [route.params]);
  // 转办弹窗end

  const [modalPassVisible, setModalPassVisible] = useState(false);
  const [modalCancelVisible, setModalCancelVisible] = useState(false);
  const MaskBox = () => {
    return modalPassVisible ||
    modalCancelVisible ||
    modalRevokeVisible ||
    modalpayVisible||
    modalSwitchVisible ? (
        <View style={styles.mask}></View>
    ) : (
        ''
    );
  };
  // 拒绝意见
  const [cancelOpinion, setCancelOpinion] = useState('');
  const [cancelOpinionTip, setCancelOpinionTip] = useState(false);
  // 同意意见
  const [passOpinion, setPassOpinion] = useState('');
  // 撤销意见
  const [modalRevokeVisible, setModalRevokeVisible] = useState(false);
  const [revokeOpinion, setRevokeOpinion] = useState('');
  // 关闭弹窗
  const closeModal = () => {
    setModalPassVisible(false);
    setModalCancelVisible(false);
    setModalRevokeVisible(false);
    setModalSwitchVisible(false);
    setCancelOpinion('');
  };
  //拒绝----------------
  // 拒绝推荐词
  // const [cancelTextArr, setCancelTextArr] = useState([
  //   '拒绝', '不同意', '取消', '作废', '重复提交', '未解决', '请核实', '请补充材料', '时间不对'
  // ])
  const CancelTextView = () => {
    let listData = dictList['rejectComment'];
    let optionListViews = listData
      ? listData.map((item, index) => {
          // let str = JSON.stringify(item).split('"').join("");
          return (
            <TouchableOpacity
              key={index}
              onPress={() => {
                addCancelOption(item.name);
              }}>
              <Text style={styles.opinionItem}>{item.name}</Text>
            </TouchableOpacity>
          );
        })
      : '';
    return optionListViews;
  };
  // 添加拒绝词汇
  const addCancelOption = item => {
    let str = cancelOpinion + item;
    setCancelOpinion(str);
    if (cancelOpinion) {
      setCancelOpinionTip(false);
    }
  };
  //拒绝意见提示
  const CancelTipView = () => {
    return cancelOpinionTip ? (
      <Text style={{color: 'red'}}>请输入拒绝意见！</Text>
    ) : (
      ''
    );
  };

  // 同意--------------------------
  // // 同意推荐词
  // const [passTextArr, setPassTextArr] = useState([
  //   // '已阅', '已核对', '同意', '收到', '情况属实', '知道了', '辛苦了'
  // ])
  const PassTextView = () => {
    let listData = dictList['agreeComment'];
    let optionListViews = listData
      ? listData.map((item, index) => {
          return (
            <TouchableOpacity
              key={index}
              onPress={() => {
                addPassOption(item.name);
              }}>
              <Text style={styles.opinionItem}>{item.name}</Text>
            </TouchableOpacity>
          );
        })
      : '';
    return optionListViews;
  };
  // 添加同意词汇
  const addPassOption = item => {
    let str = passOpinion + item;
    setPassOpinion(str);
  };

  // 撤销
  const RevokeTextView = () => {
    let listData = dictList['cancelComment'];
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

  // 支付
  const [modalpayVisible, setModalPayVisible] = useState(false);
  const [modalpayData, setModalpayData] = useState({
    documents: 0,
    money: 0,
    payAccount: {},
  });

  // 切换账户
  const handleToSwichCount = () => {
    setModalPayVisible(false);
    navigation.navigate('ReceiveInformatiCononentPage', {
      backPath: 'ApplyInfoFinance',
    });
  };

  useEffect(() => {
    if (route.params.type == 'ReceiveInformation') {
      setModalPayVisible(true);

      setModalpayData(pre => {
        return {
          ...pre,
          payAccount: {
            ...route.params.selectedItems[0],
          },
        };
      });
    }
  }, [route.params]);

  // 判断当前是否显示支付按钮,展示逻辑和同意按钮的大部分相同，但最后判断仅instanceStatus为7时才展示
  const isShowPayButton = () => {
    // 先判断当前是否显示支付按钮
    let visible = false;

    // 最后判断仅instanceStatus为7时才展示
    if (detail.instanceStatus == '7' && showBtns.includes('pay')&&isShowPayButtonByUser()) {
      visible = true;
    }

    return visible;
  };
  // 处理支付按钮弹窗展示所需要的数据,
  const handlePayModalData = () => {
    let visible = isShowPayButton();



    if(dynamicComponentData){

    if (dynamicComponentData.consumptionDetailsInfo) {
      let consumptionDetailsInfo = JSON.parse(
        JSON.stringify(dynamicComponentData),
      ).consumptionDetailsInfo;
      let documents = consumptionDetailsInfo.length;
      let money = consumptionDetailsInfo.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.formData.amount;
      }, 0);

      setModalpayData(pre => {
        return {
          ...pre,
          documents,
          money,
        };
      });
    }
    // 个人借款的时候没有费用明细，只有借款金额
    if (
      !dynamicComponentData.consumptionDetailsInfo &&
      dynamicComponentData.amount
    ) {
      console.log('---------------------------',dynamicComponentData)
      setModalpayData(pre => {
        return {
          ...pre,
          money: dynamicComponentData.amount,
        };
      });
    }
  }
  };
  // 确认支付
  const toPay = async () => {
    let params = await getParams();
    if (params == false) {
      return false;
    }

    // 添加支付相关字段start
    // 没有付款账户不能支付
    if (!modalpayData.payAccount.id) {
      Toast.error('请添加付款账户！');
      return false;
    }

    params.variables.payAmount = modalpayData.money;
    params.variables.payCurrency = '人民币';
    params.variables.payAccountId = modalpayData.payAccount.id;
    params.variables.payWay = dictList['payWay'][0].value; //先默认第一个，手动支付
    // 支付意见写死
    params.comment = '支付完成！';
    // 添加支付相关字段end

    toast.loading('数据提交中');
    apiPost(Api.applyFlow.complate + `?flowStatus=8&taskStatus=15`, [
      params,
    ]).then(res => {
      toast.hide();
      if (res.data.success) {
        Toast.info('操作成功');
        setModalPayVisible(false);
        initPage();
      } else {
        Alert.alert('提示', '提交失败！', [
          {
            text: '确定',
            onPress: () => {},
            style: 'default',
          },
        ]);
      }
    });
  };
  const debounceToPay = debounce(toPay, 500);

  // 展示支付弹窗
  const handleShowPayModal = () => {
    setModalPayVisible(true);
  };

  // 同意、拒绝、撤销前，如果有第二个表单，则处理逻辑(撤销的时候不需要校验)
  const handleFormTwo = async (isValidate = true) => {
    // 页面的新增
    let formData = {}; //表单一
    let taskFormId; //表单二
    let formDataTask; //表单二

    // 处理表单二
    if (DynamicFormComponentRef.current) {
      formDataTask = await DynamicFormComponentRef.current.returnData(
        isValidate,
      );
      if (!formDataTask) {
        formDataTask = false;
      } else {
        const form = await DynamicFormComponentRef.current.returnForm();

        const formLinkData = await formLink(form);
        if (formLinkData.data.success) {
          taskFormId = formLinkData.data.data.id;
        } else {
          Toast.error(formLinkData.data.msg);
          return false;
        }
      }
    }

    return {formData, taskFormId, formDataTask};
  };

  // 同意、拒绝、撤销前，如果有第一个表单，则处理逻辑(撤销的时候不需要校验)
  const handleFormOne = async (isValidate = true) => {
    // 页面的新增
    let formData; //表单一
    let processFormId; //表单一
    let formDataTask; //表单二
    let formchangeMessage = '';

    // 处理表单
    if (DynamicComponentRef.current) {
      formData = await DynamicComponentRef.current.returnData(isValidate);

      if (!formData) {
        formData = false;
      } else {
        const form = await DynamicComponentRef.current.returnForm();

        formchangeMessage = getFormchangeItem(
          originDynamicComponentData.fields,
          form.fields,
        );
        if (!!formchangeMessage) {
          // 如果有数据发生变更，删除id等数据
          const newForm = JSON.parse(JSON.stringify(form));
          delete newForm.id;
          delete newForm.version;
          /**
           * 遍历树形结构数组并删除每个节点的 id 和 version 属性
           * @param {Array} tree - 树形结构的数组
           * @returns {Array} - 处理后的树形结构数组
           */
          function removeIdAndVersion(tree) {
            return tree.map(node => {
              // 创建节点的副本，避免直接修改原始数据
              const {id, version, children, ...rest} = node;

              // 如果有子节点，递归处理
              if (children && children.length > 0) {
                rest.children = removeIdAndVersion(children);
              }

              return rest;
            });
          }
          newForm.fields = removeIdAndVersion(newForm.fields);
          // 先调取formLink接口拿到formId
          const formLinkData = await formLink(newForm);
          if (formLinkData.data.success) {
            processFormId = formLinkData.data.data.id;
          } else {
            Toast.error(formLinkData.data.msg);

            return;
          }
        } else {
          const formLinkData = await formLink(form);
          if (formLinkData.data.success) {
            processFormId = formLinkData.data.data.id;
          } else {
            Toast.error(formLinkData.data.msg);
            return false;
          }
        }
      }
    }

    return {formData, processFormId, formDataTask, formchangeMessage};
  };

  function treeToMap(fields, map = new Map()) {
    for (const node of fields) {
      map.set(node.fieldDef.id, node);
      if (node.children && node.children.length > 0) {
        treeToMap(node.children, map);
      }
    }
    return map;
  }

  // 对比动态表单在审批的时候，审批人是否修改了表单内容
  const getFormchangeItem = (oldData, newData) => {
    const oldDataMap = treeToMap(JSON.parse(JSON.stringify(oldData)));
    const newDataMap = treeToMap(JSON.parse(JSON.stringify(newData)));
    let changeMessage = '';
    newDataMap.forEach((item, key) => {
      const old = oldDataMap.get(key);
      if (old.value === item.value) {
        return;
      } else {
        if (item.fieldDef.fieldType.type === 'RangePicker') {
          // 如果是日期区间
          const newRangePickerValue = JSON.parse(item.value);
          const oldRangePickerValue = JSON.parse(old.value);
          /**
           * 比较两个对象并找出值不同的键
           * @param {Object} newRangePickerValue - 第一个对象
           * @param {Object} oldRangePickerValue - 第二个对象
           * @returns {Array} - 值不同的键数组
           */
          function findDifferentKeys(newRangePickerValue, oldRangePickerValue) {
            const diffKeys = [];

            // 获取两个对象的所有键
            const keys = new Set([
              ...Object.keys(newRangePickerValue),
              ...Object.keys(oldRangePickerValue),
            ]);

            for (const key of keys) {
              if (newRangePickerValue[key] !== oldRangePickerValue[key]) {
                diffKeys.push(key);
              }
            }

            return diffKeys;
          }
          const diffKeys = findDifferentKeys(
            newRangePickerValue,
            oldRangePickerValue,
          );
          const key4NameMap = {
            startTime: '开始时间日期',
            endTime: '结束时间日期',
            duration: '时长',
            startHalf: '开始时间',
            endHalf: '结束时间',
          };
          if (diffKeys && diffKeys.length > 0) {
            diffKeys.forEach(key => {
              changeMessage =
                changeMessage +
                '"' +
                item.fieldDef.title +
                key4NameMap[key] +
                '"、';
            });
          }
        } else {
          changeMessage = changeMessage + '"' + item.fieldDef.title + '"、';
        }
      }
    });
    return !!changeMessage ? '修改了' + changeMessage.slice(0, -1) : '';
  };

  const getParams = async () => {
    let formData = {};
    let formDataTask = {};
    let processFormId = processDetail.processFormId;
    let taskFormId = processDetail.taskFormId;
    let formchangeMessage = '';

    // 处理第二个动态表单的逻辑
    if (dynamicComponentDataTwo && pageType === 'add') {
      const data = await handleFormTwo();
      formData = data.formData;
      taskFormId = data.taskFormId;
      formDataTask = data.formDataTask;
      if (!formDataTask) {
        return false;
      }
    }

    // 处理第一个动态表单
    if (dynamicComponentData && pageTypeOne === 'add') {
      const data = await handleFormOne();
      formData = data.formData;
      processFormId = data.processFormId;
      formchangeMessage = data.formchangeMessage;
      if (!formData) {
        return false;
      }
    }

    let params = {
      comment: passOpinion, //默认是同意的
      taskId: taskId || undefined,
      variables: {
        ...processDetail.processVars,
        ...formData,
        processFormId,
      },
      taskVariables: {
        ...formDataTask,
        taskFormId: taskFormId,
        changeFormRecord: formchangeMessage,
      },
    };

    return params;
  };

  // 确认同意
  const toAgree = async () => {
    // if (!passOpinion && pageTypeOne == 'detail') {
    //   Toast.error('请输入意见');
    //   return false;
    // }

    let params = await getParams();
    if (params == false) {
      return false;
    }

    toast.loading('数据提交中');
    apiPost(Api.applyFlow.complate, [params]).then(res => {
      toast.hide();
      if (res.data.success) {
        Toast.info('操作成功');
        if (Platform.OS == 'android') {
          setModalPassVisible(false);
          // navigation.navigate(backPath, {time: new Date().getTime()});
          initPage();
        } else {
          setTimeout(() => {
            setModalPassVisible(false);
            // navigation.navigate(backPath, {time: new Date().getTime()});
            initPage();
          }, 500);
        }
      } else {
        Alert.alert('提示', '提交失败！', [
          {
            text: '确定',
            onPress: () => {},
            style: 'default',
          },
        ]);
      }
    });
  };
  const debounceToAgree = debounce(toAgree, 500);

  // 确认拒绝
  const toReject = async () => {
    // if (!cancelOpinion) {
    //   Toast.error('请输入意见');
    //   return false;
    // }
    setCancelOpinionTip(false);

    let params = await getParams();
    if (params == false) {
      return false;
    }
    params.comment = cancelOpinion;

    toast.loading('数据提交中');
    apiPost(Api.applyFlow.reject, [params]).then(res => {
      toast.hide();
      if (res.data.success) {
        Toast.info('操作成功');
        setModalCancelVisible(false);
        // navigation.navigate(backPath, {time: new Date().getTime()});
        initPage();
      } else {
        Alert.alert('提示', '提交失败！', [
          {
            text: '确定',
            onPress: () => {},
            style: 'default',
          },
        ]);
      }
    });
  };
  const debounceToReject = debounce(toReject, 500);

  // 确认撤销
  const toRevoke = async () => {
    if (!revokeOpinion) {
      Toast.error('请输入意见');
      return false;
    }
    if (revokeOpinion) {
      // 处理第二个表单的逻辑
      const {formData, taskFormId} = await handleFormTwo(false);
      if (!formData) {
        return false;
      }

      let params = await getParams();
      if (params == false) {
        return false;
      }
      params.taskId = undefined;
      params.instanceId = detail.instanceId;
      params.comment = revokeOpinion;

      toast.loading('数据提交中');
      apiPost(Api.applyFlow.revoke, params).then(res => {
        toast.hide();
        if (res.data.success) {
          setModalRevokeVisible(false);

          Toast.info('操作成功');
          // navigation.navigate(backPath);

          initPage();
        } else {
          Alert.alert('提示', '提交失败！', [
            {
              text: '确定',
              onPress: () => {},
              style: 'default',
            },
          ]);
        }
      });
    } else {
      setCancelOpinionTip(true);
    }
  };
  const debounceToRevoke = debounce(toRevoke, 500);

  // 再次发起

  const handleInitiateAgain = async () => {
    const {id, category} = detail;
    const {itemTitleVisible, backPath, pageTitle} = processDetail.processVars;
    // 打开发起申请页面
    navigation.navigate('ApplyAddFinance', {
      id: id,
      category: category,
      title: pageTitle,
      itemTitleVisible: itemTitleVisible ? 'true' : 'false',
      backPath: backPath,
      initiateAgain: 'true',
    });
  };
  const debounceHandleInitiateAgain = debounce(handleInitiateAgain, 500);

  // 催办
  const handleUrging = async () => {
    toast.loading('数据提交中');
    const res = await apiGet('flow/processInstance/urgentTask/' + id);
    toast.hide();
    if (res.data.success) {
      Toast.info('操作成功');
      // navigation.navigate(backPath);
    } else {
      Alert.alert('提示', '提交失败！', [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    }
  };
  const debounceHandleUrging = debounce(handleUrging, 500);

  /**
   * 动态表单start
   */
  const DynamicComponentRef = useRef(null);
  const [dynamicComponentPath, setDynamicComponentPath] = useState(null); // 第一个静态表单路径
  const intervalRef = useRef(null);
  useEffect(() => {
    // 等待动态组件加载完成后执行组件里的方法初始化
    intervalRef.current = setInterval(() => {
      // 当表单初始化完成、且表单路径有了、且表单数据有了  则加载表单
      if (
        DynamicComponentRef.current &&
        dynamicComponentPath &&
        dynamicComponentData
      ) {
        const isRight = DynamicComponentRef.current.toInitData(
          dynamicComponentData,
          pageTypeOne,
        );
        if (isRight) {
          clearInterval(intervalRef.current);
        }
      }
    }, 500);

    // 在组件卸载或者依赖发生变化时清除定时器
    return () => {
      clearInterval(intervalRef.current);
    };
  }, [dynamicComponentPath, dynamicComponentData]);
  const [dynamicComponentData, setDynamicComponentData] = useState(null); //第一个动态表单的数据
  useEffect(() => {
    // 处理支付按钮弹窗展示所需要的数据
    handlePayModalData();
  }, [dynamicComponentData]);
  const [originDynamicComponentData, setOriginDynamicComponentData] =
    useState(null); //第一个动态表单可编辑时原始数据，用于对照审批者是否修改提交的表单数据，如果修改了，则重新走一遍接口
  useEffect(() => {
    // TODO 当第一个表单可编辑的时候，这里会变成add，要重新调用表单初始化方法
  }, [pageTypeOne]);
  const [canEditSubmitForm, setCanEditSubmitForm] = useState('detail'); //设置第一个动态表单是展示新增还是详情
  const [pageTypeOne, setPageTypeOne] = useState('detail'); //设置第一个动态表单是展示新增还是详情（再次发起）
  useEffect(() => {
    // TODO 当第一个表单可编辑的时候，这里会变成add，要重新调用表单初始化方法
  }, [pageTypeOne]);

  const DynamicFormComponentRef = useRef(null);
  const [formComponentUrl, setFormComponentUrl] = useState(null); //第二个动态表单名称
  const [dynamicComponentDataTwo, setDynamicComponentDataTwo] = useState(null); //第二个动态表单的数据
  let [pageType, setPageType] = useState('add'); //设置第二个动态表单是展示新增还是详情

  const [processDetail, setProcessDetail] = useState({}); //表单详情

  /**
   * 获取流程表单
   */
  const getProcessForm = async (id, taskId, detail, pageType) => {
    let url;
    if (taskId) {
      url = Api.todo.flowForm + '?id=' + id + '&&taskId=' + taskId;
    } else {
      url = Api.todo.flowForm + '?id=' + id;
    }
    let res = await apiGet(url);
    if (res.data.success) {
      let processDetail = res.data.data;

      console.log('00000000op000000000',typeof(processDetail.processVars.files))

      processDetail.processVars.initName = initName;
      processDetail.processVars.initDept = initDept;
      try {
        processDetail.processVars.files = JSON.parse(
          processDetail.processVars.files,
        );
      } catch (error) {
        console.log('fileerror',error)
        // processDetail.processVars.files =processDetail.processVars.files;
      }
      setProcessDetail({...processDetail});
      // 第一个表单的详情数据，存起来
      setDynamicComponentData(processDetail.processVars);
      setOriginDynamicComponentData(
        JSON.parse(JSON.stringify(processDetail.processVars)),
      );

      //   如果拿到了processFormId，则渲染并展示详情  第一个表单
      const processFormId = processDetail.processFormId;
      if (processFormId) {
        const formInfoData = await getFinanceMobilePath(processFormId);
        if (formInfoData.data.success) {
          setDynamicComponentPath(formInfoData.data.data.mobileComponentPath);

          // 可以编辑时渲染formuse组件，否则展示详情（再次发起）
          // let oneFormStatus = 'detail';
          // if (pageType === 'add' || detail.canEditSubmitForm) {
          //   oneFormStatus = 'add';
          //   if (!!processDetail.formOperators) {
          //     const allReadOnly = processDetail.formOperators.every(
          //       item => item.readOnly,
          //     );
          //     if (allReadOnly) {
          //       oneFormStatus = 'detail';
          //     }
          //   }
          // } else {
          //   oneFormStatus = 'detail';
          // }

          // setPageTypeOne(oneFormStatus);
        } else {
          Toast.error(formInfoData.data.msg);
        }
      }

      // 展示第二个表单
      const {taskFormId, taskFormDefId} = processDetail;
      if (taskFormId || taskFormDefId) {
        try {
          const taskFormInfoData = await dynamicFromInfo(
            taskFormDefId,
            taskFormId,
          );

          if (taskFormInfoData.data.success) {
            setDynamicComponentDataTwo(taskFormInfoData.data.data);
            // 可以编辑时渲染formuse组件，否则展示详情(第二个动态表单展示add/detail的逻辑放在这里)
          } else {
            Toast.error(taskFormInfoData.data.msg);
          }
        } catch (error) {
          Toast.error('流程表单获取失败！请联系管理员');
        }
      }
    } else {
      Toast.error(res.data.msg);
    }
  };

  // 获取当前审批节点信息
  const [currentStepInfo, setCurrentStepInfo] = useState({});
  const [currentNodeAuditors,setCurrentNodeAuditors] = useState([])
  const [offsetHight, setOffsetHight] = useState(240);
  const getFlowRecord = async () => {
    toast.loading('数据加载中');
    apiGet(Api.todo.flowRecord + initPageRouteParamsData.id).then(async res => {
      toast.hide();

      if (res.data.success) {
        if (res.data.data.length) {
          setCurrentStepInfo(pre => {
            return {...res.data.data[0]};
          });
        } else {
          setCurrentStepInfo(pre => {
            return {
              assigneeId: '',
              taskName: '',
              createTime: '',
              finishTime: '',
              assigneeName: '',
              taskStatus: '',
              comment: {
                comment: '',
                type: '',
              },
            };
          });
        }
      } else {
        Toast.error(res.data.msg);
      }
    });
  };
  const getFlowRecords = async()=>{
    apiGet(Api.todo.flowRecords+route.params.id).then(async res => {

      if (res.data.success) {
        let resData =  res.data.data.filter((item)=>{
          return item.taskStatus=='-1'
        })
        setCurrentNodeAuditors(resData)
      }else{
        Toast.error(res.data.msg);
      }
    })

  }

  // 初始化页面
  const initPage = async () => {
    // 请求详情接口
    let routeId = initPageRouteParamsData.id;
    let routeTaskId = initPageRouteParamsData.taskId;
    let routeBackPath = initPageRouteParamsData.backPath;

    let thePageType = initPageRouteParamsData.pageType || 'add';
    // pageType = thePageType
    setPageType(thePageType);

    setId(routeId);
    setTaskId(routeTaskId);
    setBackPath(routeBackPath);
    if (initPageRouteParamsData.showBtns) {
      setShowBtns(initPageRouteParamsData.showBtns);
    }

    getDict();
    let url = Api.todo.detail + routeId;
    // 获取详情数据
    toast.loading('数据加载中');
    let res = await apiGet(url, {taskId: routeTaskId || undefined});
    // toast.hide();

    if (res.data.success) {
      let info = res.data.data;
      if (info.initiatorName) {
        initName = info.initiatorName;
      }
      if (info.departmentName) {
        initDept = info.departmentName;
      }
      // 获取支付记录
      handlePayRecords(info.id);
      setDetail(old => {
        return info;
      });

      // 处理第一个表单是否为编辑状态（因为是异步更新，所以放到下边的getProcessForm里处理）
      // let canEditSubmitForm = res.data.data.canEditSubmitForm
      //   ? 'add'
      //   : 'detail';
      // setCanEditSubmitForm(canEditSubmitForm);

      // 获取流程表单
      // 把info放进来，防止setDetail异步更新拿不到数据
      await getProcessForm(routeId, routeTaskId, info, thePageType);
    }
    toast.hide();
    // });
    getFlowList(routeId);
    // 获取当前审批节点信息
    getFlowRecord();
  };

  // 存储页面初始route.params里的信息，防止切换账户支付完成后，刷新页面route.params里没初始数据
  const storeInformation = () => {
    initPageRouteParamsData = JSON.parse(JSON.stringify(route.params));
  };

  //回显详情 -----------------------------------------------------------------
  useEffect(() => {
    // 存储页面初始route.params里的信息，防止切换账户支付完成后，刷新页面route.params里没初始数据
    storeInformation();
    initPage();
  }, []);
  useEffect(() => {
    setNameOne(getSurname(detail.initiatorName));
  }, [detail]);

  const HistoryTaskFormCom = ({historyTaskForm, processVars}) => {
    const [formInfoHandle, setFormInfoHandle] = useState({
      infoData: {},
      isShow: false,
    });

    const [handleUser, setHandleUser] = useState('');

    const getInfoData = async () => {
      if (historyTaskForm) {
        setHandleUser(
          historyTaskForm.assignee.user.name +
            '(' +
            historyTaskForm.handlingTime +
            ')',
        );
      }
      const res = await dynamicFromInfo(undefined, historyTaskForm.taskFormId);
      if (res.data.success) {
        setFormInfoHandle({
          ...formInfoHandle,
          infoData: res.data.data,
          isShow: true,
        });
      } else {
        Toast.error(res.data.msg);

        setFormInfoHandle({
          ...formInfoHandle,
          isShow: false,
        });
      }
    };
    useEffect(() => {
      getInfoData();
    }, [historyTaskForm]);

    return (
      <View>
        {/* 处理人 */}
        <View
          style={{
            paddingHorizontal: 15,
            backgroundColor: '#fff',
          }}>
          <DetailItem
            detailSize={15}
            style={{marginVertical: 8}}
            otherTitleStyle={{marginRight: 18, fontSize: 15, color: '#888'}}
            title={'处理人'}
            detail={String(handleUser)}></DetailItem>
        </View>
        {/* 内容 */}
        {formInfoHandle.isShow ? (
          <View>
            <FormDetail
              formConfig={formInfoHandle.infoData}
              processVars={processVars}></FormDetail>
            <SpliteLine></SpliteLine>
          </View>
        ) : null}
      </View>
    );
  };
  // useEffect(()=>{
  //   toast.loading('数据加载中');
  //   setTimeout(() => {
  //     toast.hide();
  //   }, 1500);
  // },[]);
  return (
    <View style={{flex: 1}}>
      <ScrollView style={(flex = 1)}>
        {/* <TouchableOpacity
          onPress={() => {
            console.log(JSON.stringify(modalpayData));
          }}>
          <Text>测试</Text>
        </TouchableOpacity> */}
        <View>
          <View style={styles.topBox}>
            {detail.initiatorAvatar ? (
              <Image
                source={{uri: detail.initiatorAvatar}}
                style={{width: 30, height: 30, borderRadius: 3}}
              />
            ) : (
              <View style={styles.surname}>
                <Text style={{color: '#fff'}}>
                  {getSurname(detail.initiatorName)}
                </Text>
              </View>
            )}
            <View style={styles.tipBox}>
              <Text style={styles.applyTitle}>{detail.itemTitle}</Text>
              <Text style={styles.progessState}>
                {getDictName(dictList['flowStatus'], detail.instanceStatus)}
              </Text>
            </View>
          </View>
          <View style={styles.detailBox}>
            {/* 动态组件 */}

            {/* 第一个动态组件——改为动态引入静态表单 */}

            {dynamicComponentData ? (
              <View>
                {/* {pageTypeOne === 'add' ? (
                  <FormUse
                    ref={DynamicComponentRef}
                    formConfig={dynamicComponentData}
                    processVars={processDetail.processVars}
                    formOperators={processDetail.formOperators || []}
                  />
                ) : (
                  <FormDetail
                    formConfig={dynamicComponentData}
                    processVars={processDetail.processVars}></FormDetail>
                )} */}

                {/* 财务模块组件start */}
                <DynamicFinanceComponentLoader
                  ref={DynamicComponentRef}
                  relateMobileFormPath={dynamicComponentPath}
                />
                {/* 财务模块组件end */}
              </View>
            ) : null}
            <View
              style={{
                height: 10,
                backgroundColor: '#f2f2f2',
              }}></View>
            {/* 处理记录 */}
            <View style={{backgroundColor: 'white'}}>
              {processDetail.historyTaskForms &&
              processDetail.historyTaskForms.length ? (
                <View>
                  <Text style={{color: 'black', fontSize: 16, padding: 10}}>
                    处理记录
                  </Text>
                  <SpliteLine></SpliteLine>
                  {processDetail.historyTaskForms.map(
                    (historyTaskForm, idx) => {
                      return (
                        <HistoryTaskFormCom
                          key={idx}
                          historyTaskForm={historyTaskForm}
                          processVars={
                            processDetail.processVars
                          }></HistoryTaskFormCom>
                      );
                    },
                  )}
                  <View style={{height: 10, backgroundColor: '#f1f1f1'}}></View>
                </View>
              ) : null}
            </View>

            {/* 第二个动态组件 */}
            {dynamicComponentDataTwo ? (
              <View style={{marginBottom: 10}}>
                {pageType === 'add' ? (
                  <FormUse
                    ref={DynamicFormComponentRef}
                    formConfig={dynamicComponentDataTwo}
                  />
                ) : (
                  <FormDetail
                    formConfig={dynamicComponentDataTwo}
                    processVars={processDetail.processVars}></FormDetail>
                )}
              </View>
            ) : null}

            {/* 财务的支付记录，以后可能多次支付，目前仅一次支付 */}
            {payRecords.length ? (
              <View style={stylePayRecords.container}>
                <Text style={{color: 'black', fontSize: 16, padding: 10}}>
                  支付记录
                </Text>
                <SpliteLine></SpliteLine>
                {payRecords.map((item, index) => {
                  return (
                    <View style={stylePayRecords.itemContain} key={item.id}>
                      <Text style={{lineHeight: 30}}>
                        支付时间：{item.created}
                      </Text>
                      <Text style={{lineHeight: 30}}>
                        支付账户：{item.payAccountName}
                      </Text>
                      <Text style={{marginBottom: 10, lineHeight: 30}}>
                        支付金额：{item.payAmount + item.payCurrency}
                      </Text>
                      {index == payRecords.length - 1 ? null : (
                        <SpliteLine></SpliteLine>
                      )}
                    </View>
                  );
                })}
              </View>
            ) : null}
          </View>
          <View style={styles.applyFlow}>
            <Text style={styles.applyFlowTitle}>审批流程</Text>

            <ApplyFlowDetail
              data={applyFlowData}
              dictList={dictList}></ApplyFlowDetail>
          </View>

          {/* 撤销时，给个撤销意见 */}
          {detail.cancelTime ? (
            <View
              style={{
                padding: 10,
                marginTop: 10,
                marginBottom: 50,
                backgroundColor: 'white',
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={{color: 'red'}}>取消意见：</Text>

                <Text style={{color: 'red', flex: 1}}>
                  {detail.cancelReason}
                </Text>
              </View>
              <Text style={{marginTop: 5}}>取消时间：{detail.cancelTime}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
      <SafeAreaView style={styleSubmitButton.container} edges={['bottom']}>
        {/* <View style={styleSubmitButton.container}> */}
        {/* 转办 */}
        {
          processDetail.canApproval &&
          isShowAssignOrAddSign() ? (
              <TouchableOpacity
                  style={[styleSubmitButton.button]}
                  onPress={() => {
                    setSwitchModalType('转办');
                    setModalSwitchVisible(true);
                    setOffsetHight(240);
                  }}>
                <Text style={styleSubmitButton.buttonText}>转办</Text>
              </TouchableOpacity>
          ) : null}

        {/* 加签 */}
        {
          processDetail.canApproval &&
          isShowAssignOrAddSign() ? (
              <TouchableOpacity
                  style={[styleSubmitButton.button]}
                  onPress={() => {
                    setSwitchModalType('加签');
                    setModalSwitchVisible(true);
                  }}>
                <Text style={styleSubmitButton.buttonText}>加签</Text>
              </TouchableOpacity>
          ) : null}

        {/* 拒绝 <!--普通审批环节显示退回||显示支付按钮时也可退回-->*/}
        {/*customBtnsVisible('pay') == true && processDetail.canApproval*/}
        { (isShowAssignOrAddSign('isShowAudit')||customBtnsVisible('pay') == true) && processDetail.canApproval ? (
            <TouchableOpacity
                style={styleSubmitButton.button}
                onPress={() => {
                  setModalPassVisible(false);
                  setModalRevokeVisible(false);
                  setModalCancelVisible(true);
                }}>
              <Text style={[styleSubmitButton.buttonText, { color: '#FF7E00' }]}>
                拒绝
              </Text>
            </TouchableOpacity>
        ) : null}

        {/* 打印 */}
        {/* {customBtnsVisible('print') == true ? (
          <TouchableOpacity style={styleSubmitButton.button}>
            <Text style={[styleSubmitButton.buttonText, { color: '#929292' }]}>
              打印
            </Text>
          </TouchableOpacity>
        ) : null} */}

        {/* 同意 */}
        {isShowAssignOrAddSign('isShowAudit') && processDetail.canApproval ? (
            <TouchableOpacity
                style={[styleSubmitButton.button]}
                onPress={() => {
                  // 提交直接调接口
                  if (detail.instanceStatus == '0') {
                    debounceToAgree();
                  } else {
                    setModalRevokeVisible(false);
                    setModalCancelVisible(false);
                    setModalPassVisible(true);
                  }
                  // 改了，同意的时候不需要已将
                  // debounceToAgree();
                }}>
              <Text style={styleSubmitButton.buttonText}>
                {detail.instanceStatus == '0' ? '提交' : '同意'}
              </Text>
            </TouchableOpacity>
        ) : null}

        {/* 撤销 */}
        {customBtnsVisible('revoke') == true ? (
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              setModalPassVisible(false);
              setModalRevokeVisible(true);
              setModalCancelVisible(false);
            }}>
            <Text style={[styleSubmitButton.buttonText, {color: '#FF7E00'}]}>
              撤销
            </Text>
          </TouchableOpacity>
        ) : null}
        {/* 再次提交 */}
        {customBtnsVisible('initiateAgain') == true && false ? (
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              debounceHandleInitiateAgain();
            }}>
            <Text style={[styleSubmitButton.buttonText]}>再次发起</Text>
          </TouchableOpacity>
        ) : null}
        {/* 催办 */}
        {customBtnsVisible('urging') == true ? (
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              debounceHandleUrging();
            }}>
            <Text style={[styleSubmitButton.buttonText]}>催办</Text>
          </TouchableOpacity>
        ) : null}
        {/* 支付 */}
        {customBtnsVisible('pay') == true && processDetail.canApproval ? (
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              handleShowPayModal();
            }}>
            <Text style={[styleSubmitButton.buttonText]}>支付</Text>
          </TouchableOpacity>
        ) : null}
      </SafeAreaView>

      {/*拒绝  */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalCancelVisible}
        onRequestClose={() => {
          setModalPassVisible(!modalCancelVisible);
        }}>
        <View style={styles.centeredView}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
            }}
            style={{flex: 1}}>
            <View style={{flex: 1}}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView behavior="padding" style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity
                onPress={() => closeModal()}
                style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认拒绝</Text>
            </View>
            <View style={{width: '100%', padding: 5}}>
              <TextInput
                multiline={true}
                onChangeText={text => {
                  setCancelOpinion(text);
                  if (text) {
                    setCancelOpinionTip(false);
                  } else {
                    setCancelOpinionTip(true);
                  }
                }}
                value={cancelOpinion}
                placeholder="请输入意见"
                style={{
                  flex: 1,
                  color:'#101010',
                  minHeight: 150,
                  marginHorizontal: 10,
                  borderBottomWidth: 1,
                  borderBottomColor: '#eeeeee',
                }}
              />
              <CancelTipView></CancelTipView>
              <View style={styles.opinionTextBox}>
                <CancelTextView></CancelTextView>
              </View>

              <View style={styles.controlBox}>
                <Button
                  text="确认拒绝"
                  bgColor="#FF7E00"
                  style={{paddingVertical:10}}
                  onPress={() => {
                    debounceToReject();
                  }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
      {/* 同意 */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalPassVisible}
        onRequestClose={() => {
          setModalPassVisible(!modalPassVisible);
        }}>
        <SafeAreaView style={{flex: 1}} edges={['bottom']}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
            }}
            style={{flex: 1}}>
            <View style={{flex: 1}}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView behavior="padding" style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity
                onPress={() => closeModal()}
                style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认同意</Text>
            </View>
            <View style={{width: '100%', padding: 5}}>
              <TextInput
                multiline={true}
                onChangeText={text => setPassOpinion(text)}
                value={passOpinion}
                placeholder="请输入意见"
                style={{
                  color:'#101010',
                  flex: 1,
                  minHeight: 120,
                  marginHorizontal: 10,
                  borderBottomWidth: 1,
                  borderBottomColor: '#eeeeee',
                }}
              />
              <View style={styles.opinionTextBox}>
                <PassTextView></PassTextView>
              </View>
              <View style={styles.controlBox}>
                <Button
                  text="确认同意"
                  onPress={() => {
                    debounceToAgree();
                  }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>

      {/* 转办/加签 */}
      <Modal
          animationType="slide"
          transparent={true}
          visible={modalSwitchVisible}
          onRequestClose={() => {
            setModalSwitchVisible(!modalSwitchVisible);
          }}>
        <View style={{ flex: 1 }} edges={['bottom']}>
          <TouchableOpacity
              onPress={() => {
                Keyboard.dismiss();
                // Toast.info(Platform.OS);
                // if(Platform.OS=='ios'){
                setOffsetHight(0);
                // }

              }}
              style={{ flex: 1 }}>
            <View style={{ flex: 1 }}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView
              behavior={Platform.OS == 'ios' ? 'padding' : 'postion'}
              keyboardVerticalOffset={Platform.OS == 'ios' ? offsetHight : 0}
              style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity
                  onPress={() => closeModal()}
                  style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>

              <Text style={styles.modalTitle}>确认{switchModalType}</Text>
            </View>
            <View style={{ width: '100%', padding: 5 }}>
              <View style={styles.opinionTextBox}>
                <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss();
                    }}>
                  <View style={{ flexDirection: 'row' }}>
                    <Text style={{ color: '#101010' }}>{switchModalType}人</Text>
                    <Text style={{ color: 'red' }}>*</Text>
                    <Text style={{ color: '#101010' }}>：</Text>
                  </View>

                  <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                    {switchForm.userId && (
                        <View
                            style={{
                              flexDirection: 'row',
                              backgroundColor: '#dfefff',
                              borderRadius: 1,
                              marginTop: 5,
                              justifyContent: 'center',
                              alignItems: 'center',
                              padding: 3,
                            }}>
                          <Surname
                              width={29}
                              borderRadius={4}
                              height={29}
                              fontSize={16}
                              type={'first'}
                              name={switchForm.userName}
                              avatarUrl={switchForm.userAvatar}></Surname>
                          <Text style={{ color: '#101010', paddingLeft: 5 }}>
                            {switchForm.userName}
                          </Text>
                          <TouchableOpacity
                              onPress={() => {
                                setModalSwitchForm({
                                  ...switchForm,
                                  userId: '',
                                  userName: '',
                                });
                              }}>
                            <Text
                                style={{
                                  fontFamily: 'iconfont',
                                  color: '#666666',
                                  fontSize: 16,
                                  textAlign: 'center',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  padding: 5,
                                }}>
                              {'\ue678'}
                            </Text>
                          </TouchableOpacity>
                        </View>
                    )}
                    {!switchForm.userId && (
                        <TouchableOpacity
                            activeOpacity={0.5}
                            style={stylesAddButton.container}
                            onPress={() => {
                              toSelectPersonnel();
                            }}>
                          <Text
                              style={{
                                fontFamily: 'iconfont',
                                color: '#0079F6',
                                fontSize: 22,
                                textAlign: 'center',
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                            {'\ue664'}
                          </Text>
                        </TouchableOpacity>
                    )}
                  </View>
                </TouchableOpacity>
              </View>
              <TextInput
                  multiline={true}
                  onFocus={() => {
                    setOffsetHight(240);
                  }}
                  onChangeText={text =>
                      setModalSwitchForm(pre => {
                        return { ...pre, assignComment: text };
                      })
                  }
                  value={switchForm.assignComment}
                  placeholder="请输入意见（选填）"
                  style={{
                    color: '#101010',
                    flex: 1,
                    minHeight: 110,
                    marginHorizontal: 10,
                    borderBottomWidth: 1,
                    borderTopWidth: 1,
                    borderColor: '#eeeeee',
                    marginTop: 10,
                  }}
              />

              <View style={styles.controlBox}>
                <Button
                    text={'确认' + switchModalType}
                    style={{ paddingVertical: 10 }}
                    onPress={() => {
                      debounceToSwitchTask();
                    }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/* 撤销 */}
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
            style={{flex: 1}}>
            <View style={{flex: 1}}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView behavior="padding" style={styles.modalView}>
            <View style={styles.modalTitleBox}>
              <TouchableOpacity
                onPress={() => closeModal()}
                style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>确认撤销</Text>
            </View>
            <View style={{width: '100%', padding: 5}}>
              <TextInput
                multiline={true}
                onChangeText={text => setRevokeOpinion(text)}
                value={revokeOpinion}
                placeholder="请输入意见"
                style={{
                  flex: 1,
                  color:'#101010',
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
                  text="确认撤销"
                  onPress={() => {
                    debounceToRevoke();
                  }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/*支付  */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalpayVisible}
        onRequestClose={() => {
          setModalPayVisible(!modalpayVisible);
        }}>
        <View style={styles.centeredView}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
            }}
            style={{flex: 1}}>
            <View style={{flex: 1}}></View>
          </TouchableOpacity>

          <KeyboardAvoidingView
            behavior="padding"
            style={[styles.modalView, {minHeight: 300}]}>
            <View style={[styles.modalTitleBox, {borderBottomWidth: 0}]}>
              <TouchableOpacity
                onPress={() => setModalPayVisible(false)}
                style={styles.modalCloseBox}>
                <Text style={styles.modalClose}>{'\ue678'}</Text>
              </TouchableOpacity>
              <Text style={[styles.modalTitle, {fontWeight: 700}]}>
                支付确认
              </Text>
            </View>
            <View style={{width: '100%', padding: 5}}>
              {/* 支付金额 */}
              <View style={{height: 120}}>
                {/* 支付卡片 */}
                <View
                  style={{
                    height: 120,
                    display: 'flex',
                    justifyContent: 'center',
                    marginHorizontal: 10,
                    borderRadius: 4,
                    borderWidth: 1,
                    borderColor: '#ededed',
                  }}>
                  <Text
                    style={{
                      color: '#132436',
                      fontSize: 28,
                      fontWeight: 600,
                      textAlign: 'center',
                    }}>
                    {parseFloat(modalpayData.money).toFixed(2)+"元"}
                  </Text>
                   {/* 共{modalpayData.documents}张单据 */}
                  <Text style={{color: '#101010', textAlign: 'center'}}>
                   需支付金额
                  </Text>
                </View>
              </View>
              {/* 付款账户 */}
              <View>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginVertical: 10,
                    marginHorizontal: 20,
                  }}>
                  <Text style={{color: '#151f2a'}}>付款账户</Text>
                  <TouchableOpacity
                    onPress={() => {
                      handleToSwichCount();
                    }}>
                    <Text style={{color: '#3251e3'}}>修改</Text>
                  </TouchableOpacity>
                </View>
                <View style={{height: 120}}>
                  {/* 支付卡片 */}
                  {modalpayData.payAccount.id ? (
                    <TouchableOpacity
                      onPress={() => {
                        handleToSwichCount();
                      }}
                      style={{
                        height: 120,
                        display: 'flex',
                        justifyContent: 'center',
                        marginHorizontal: 10,
                        borderRadius: 6,
                        borderWidth: 1,
                        borderColor: '#ededed',
                      }}>
                      <Text
                        style={{
                          color: '#132436',
                          fontSize: 28,
                          fontWeight: 600,
                          textAlign: 'center',
                        }}>
                        {modalpayData.payAccount.accountForm}
                      </Text>
                      <Text style={{color: '#101010', textAlign: 'center'}}>
                        {modalpayData.payAccount.account}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        handleToSwichCount();
                      }}
                      style={{
                        height: 120,
                        display: 'flex',
                        justifyContent: 'center',
                        marginHorizontal: 10,
                        borderRadius: 6,
                        borderWidth: 1,
                        borderColor: '#ededed',
                      }}>
                      <Text
                        style={{
                          color: '#132436',
                          fontSize: 28,
                          fontWeight: 600,
                          textAlign: 'center',
                        }}>
                        点击添加账户
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              <View style={styles.controlBox}>
                <Button
                  text="确认"
                  bgColor="#2655fb"
                  onPress={() => {
                    debounceToPay();
                  }}></Button>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/* 遮罩 */}
      <MaskBox></MaskBox>
    </View>
  );
}

const styles = StyleSheet.create({
  contentBox: {
    paddingVertical: 10,
    marginBottom: 10,
    flex: 1,
  },
  topBox: {
    minHeight: 80,
    paddingVertical: 12,
    paddingHorizontal: 23,
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  surname: {
    width: 30,
    height: 30,
    lineHeight: 30,
    backgroundColor: '#007BF6',
    borderRadius: 4,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    overflow: 'hidden',
  },
  tipBox: {
    marginLeft: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  applyTitle: {
    flex: 1,
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progessState: {
    fontSize: 14,
    color: '#ff7e00',
    marginTop: 10,
  },
  detailBox: {},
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
    marginRight: 24,
  },
  detailContent: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  applyFlow: {
    minHeight: 200,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 15,
  },
  applyFlowTitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: 'bold',
    marginBottom: 24,
  },
  // 底部按钮
  editBtnTouch: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 49,
    backgroundColor: '#fff',
    elevation: 5,
    shadowOffset: -1,
    shadowOpacity: 0.1,
  },
  editBtn: {},
  editBtnFontNo: {
    color: '#FF7E00',
    fontSize: 16,
  },
  editBtnFont: {
    color: '#007EFF',
    fontSize: 16,
  },
  // modal---------
  mask: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1,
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
    paddingHorizontal: 40,
  },
});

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
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});

const stylesAddButton = StyleSheet.create({
  container: {
    height: 34,
    lineHeight: 34,
    width: 34,
    backgroundColor: '#dfefff',
    marginTop: 6,
    marginLeft: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
});

const stylePayRecords = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    marginBottom: 10,
    paddingVertical: 10,
  },
  itemContain: {
    padding: 10,
    paddingBottom: 0,
  },
});
