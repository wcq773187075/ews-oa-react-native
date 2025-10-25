// 流程申请通用
import Toast, { useToast } from 'react-native-toast-hybrid';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
  Keyboard,
} from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { debounce } from '../../../utils';
import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
  formLink,
  getProcessBusListener,
  dynamicFromInfo,
} from '../../../request/api/approvalProcess';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import { getDictValueList } from '../../../request/api/dict';
// 动态表单
import FormUse from '../../component/formDesigner/components/FormUse';
// 审批流程
import ApprovalProcess from '../../component/ApprovalProcess';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeaderTitle from '../../component/CustomHeaderTitle';

// 页面主体
export default function ApplyAdd({ navigation, route }) {
  const [formData, setFormData] = useState({});

  const toast = useToast();
  /**
   * 动态表单start
   */
  const DynamicComponentRef = useRef(null);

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
      files: '', //附件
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

  // 根据processFormDefId获取form相关数据, 可能为再次发起
  const fetchFormData = async (processFormDefId, formId) => {
    const res = await dynamicFromInfo(processFormDefId, formId);

    if (res && res.data.data) {
      if (formId) {
        console.log('当前是再次发起');
        res.data.data.fields.forEach(item => {
          item.isInitiateAgain = true
        })
      } else {
        console.log('当前是第一次发起');
      }
      setFormData(res.data.data);
    } else {
      Toast.error('请求动态表单数据出错');
    }
  };
  // 获取再次发起的动态编导
  const getForm = async (id, taskId) => {
    let url = taskId
      ? `${Api.todo.flowForm}?id=${id}&taskId=${taskId}`
      : `${Api.todo.flowForm}?id=${id}`;
    const res = await apiGet(url);
    return res;
  };

  /**
   * 请求流程数据
   */
  const fetchProcess = async (category, processDetailId) => {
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

      // 获取审批流
      if (process.data.data.id) {
        fetchProcessDefRecord(process.data.data.id);
        fetchProcessListeners(process.data.data.id);
      }
      // 再次发起相关逻辑
      if (processDetailId) {
        const res = await getForm(processDetailId);
        // 拿到processFormId
        const processFormId = res.data.data.processFormId;
        // 通过processFormId拿数据
        fetchFormData(undefined, processFormId);
      } else {
        // 如果不是再次发起，再请求正常的流程，防止再次发起时，调用两次fetchFormData
        fetchFormData(process.data.data.processFormDefId);
      }
    } else {
      Toast.error(process.data.msg);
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
      if (processDefRecordRes.data.data.length) {
        processDefRecordRes.data.data.forEach(item => {
          item.selectUsers = item.selectUsers || [];
        });
      }
      setProcessDefRecord([...processDefRecordRes.data.data]);
      // 处理审批流程初始化数据
      handleProcess();
    } else {
      Toast.error(processDefRecordRes.data.msg);
    }
  };

  const [processBusListenerMap, setProcessBusListenerMap] = useState({});
  /**
   * 获得流程监听数据
   * @param id
   */
  const fetchProcessListeners = async id => {
    const res = await getProcessBusListener(id);
    if (res.data.success) {
      setProcessBusListenerMap(res.data.data);
    }
  };

  /**
   * 校验流程审批
   */
  const validateProcess = () => {
    processDefRecord.forEach(item => {
      if (!item.needChange && formState.assignNull) {
        return;
      }
      if (!item.selectUsers || item.selectUsers.length === 0) {
        throw new Error(`请选择${item.name}的审批用户`);
      }
    });
  };
  let canSubmit = true
  /**
   * 提交整个表单
   */
  const handleSubmit = async () => {
    canSubmit = false
    // 隐藏键盘
    Keyboard.dismiss();
    // 如果不需要填写itemTitle且有returnTitle方法
    handleProcess();
    // 处理异步数据
    let dynamicComponentForm = DynamicComponentRef.current.returnData();
    // 如果返回的是false
    if (dynamicComponentForm == false) {
      canSubmit = true
      return false;
    }

    let form = DynamicComponentRef.current.returnForm();
    // 如果再次发起的时候，清空id和formId
    if (initiateAgain == 'true') {
      form.id = undefined
      form.version = undefined
      form.fields.forEach(item => {
        item.id = undefined
        item.version = undefined
      })
    }

    // return false

    // 先调取formLink接口拿到formId
    let processFormId;
    toast.loading('数据加载中');
    console.log('form', JSON.stringify(form));
    // return false
    const formLinkData = await formLink(form);
    toast.hide();
    if (formLinkData.data.success) {
      processFormId = formLinkData.data.data.id;
    } else {
      Toast.error(formLinkData.data.msg);
      canSubmit = true
      return false;
    }

    // 校验审批流程
    let pass = true;
    try {
      validateProcess();
    } catch (e) {
      Toast.error(e.message || '请检查数据！');

      pass = false;
    }

    // 紧急程度必填
    const { category } = formState.form;

    if (!pass) {
      pageState.loading = false;
      canSubmit = true
      return;
    }

    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        ...dynamicComponentForm, //动态组件数据
        processFormId,
        category,
        files: formState.form.files,
        ...processBusListenerMap,
      },
      defRecord: processDefRecord,
      urgencyDegree: dynamicComponentForm.urgencyDegree,
    };
    console.log('请求参数', JSON.stringify(req));
    toast.loading('数据提交中');
    let res = await initiateProcess(req);
    toast.hide();
    if (res.data.success) {
      Toast.info('操作成功');
      navigation.replace('ApplyInfo', {
        id: res.data.data.id,
        taskId: res.data.data.taskId,
        backPath: 'Home',
        showBtns: ['refuse', 'agree', 'revoke'],
        pageType: 'detail',
      });
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
    canSubmit = true

  };
  const debounceHandleSubmit = debounce(handleSubmit, 1000);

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
        defRecord.selectUsers = [];
      }
      // 去重
      if (
        !defRecord.selectUsers.find(item => {
          return item.id == user.id;
        })
      ) {
        defRecord.selectUsers.push({
          id: user.id,
          staffStatus: user.staffStatus,
          user: {
            name: user.title,
            id: user.id,
            avatar: user.avatar,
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
    urgencyDegreeDict: [],
  });

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const initDict = async () => {
    const dictValueList = await getDictValueList(['urgencyDegree']);
    dictValueList['urgencyDegree'].forEach(item => {
      item.label = item.name;
    });
    setDictOptions({
      ...DictOptions,
      urgencyDegreeDict: dictValueList['urgencyDegree'],
    });
  };

  const [initiateAgain, setInitiateAgain] = useState('false');

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const init = async () => {
    toast.loading('数据加载中');
    console.log("title", route.params.title)
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';
    let category = route.params.category;
    let processDetailId = route.params.id;
    setInitiateAgain(route.params.initiateAgain || 'false')

    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({
      headerTitle: () => <CustomHeaderTitle title={title} />,
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            let title = route.params.title;
            // if (['请假流程', '销假申请', '补卡', '出差', '外出', '加班申请', '请假', '销假', '补卡', '出差', '外出', '加班'].includes(title)) {
            if (route.params && route.params.category) {
              navigation.navigate('InitiatedFlowAll', { category: route.params.category })
            } else if (title === '采购申请') {
              navigation.navigate('AssetPurchaseTabs')
            } else if (title === '资产处置') {
              navigation.navigate('AssetsDisposalTabs')
            } else if (title === '物品领用') {
              navigation.navigate('GoodSrecieveTabs')
            } else if (title === '报修申请') {
              navigation.navigate('AssetRepairTabs')
            } else {
              navigation.goBack()
            }
            // navigation.goBack()
          }}
          style={{ marginRight: 15 }}>
          <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 25 }}>&#xe796;</Text>
        </TouchableOpacity>
      ),
      // headerTitle: () => <CustomHeaderTitle title={'录用初始化页面，根据路由参数请求处理数据初始化页面，根据路由参数请求处理数据'} /> 
    });
    if (category) {
      // 获取详情
      await fetchProcess(category, processDetailId);
      // 获取字典
      initDict();
    }
    toast.hide();
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (
      route.params.from == 'SelectPersonnelCommon' ||
      route.params.from == 'SelectPersonnelCommonSearch'
    ) {
      handleSelectUser(route.params.data.userList);
    }
  }, [route.params]);

  useEffect(() => {
    // 页面初始化
    init();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={(flex = 1)}>
        {/* <TouchableOpacity
        onPress={() => {
          // console.log(JSON.stringify(formConfig.fields));
          // console.log(JSON.stringify(formData));
          // console.log(JSON.stringify(optionsConfigs));
          navigation.navigate('ToDoListComponentPage', {
            fieldsName:'fieldName1'
          });
        }}>
        <Text>关联申请</Text>
      </TouchableOpacity> */}
        {/* 表单start */}

        <View
          style={{
            paddingBottom: 100,
            minHeight: Dimensions.get('window').height * 0.8,
          }}>
          {/* 动态组件 */}
          <FormUse
            ref={DynamicComponentRef}
            processVars={processDetail.processVars || {}}
            formConfig={formData}
            route={route}
          />

          <View style={{ marginTop: 10 }}></View>

          {/* 审批流 */}
          <ApprovalProcess
            from={'ApplyAdd'}
            handleAddUser={handleAddUser}
            handleDeleteUser={handleDeleteUser}
            processDefRecord={processDefRecord}></ApprovalProcess>
        </View>

        {/* 表单end */}
      </ScrollView>
      {/* 提交按钮 */}
      <SafeAreaView style={{ backgroundColor: 'white' }} edges={['bottom']}>
        <View style={styleSubmitButton.container}>
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => {
              if (canSubmit) {
                debounceHandleSubmit()
              }
            }}>
            <Text style={styleSubmitButton.buttonText}>提交</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    elevation: 5,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
