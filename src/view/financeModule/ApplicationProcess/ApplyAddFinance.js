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
  getProcessBusListener,
  getFinanceMobilePath,
} from '../../../request/api/approvalProcess';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
// 审批流程
import ApprovalProcess from '../../component/ApprovalProcess';
import { SafeAreaView } from 'react-native-safe-area-context';

// 引入财务组件
import DynamicFinanceComponentLoader from './ApplyFinanceComponents/index';
// 随手记编辑
import { updatePersonalCostNotices } from '../../../request/api/financeModule/componentApi';

// 页面主体
export default function ApplyAddFinance({ navigation, route }) {
  const [formData, setFormData] = useState({});

  const toast = useToast();
  /**
   * 动态表单start
   */
  const DynamicComponentRef = useRef(null);
  const intervalRef = useRef(null);
  useEffect(() => {
    toast.loading('数据加载中');

    if (DynamicComponentRef.current && DynamicComponentRef.current.toInitData) {
      intervalRef.current = setInterval(() => {
        // 当表单初始化完成、且表单路径有了、且表单数据有了  则加载表单
        if (DynamicComponentRef.current&&DynamicComponentRef.current.toInitData) {
          const isRight = DynamicComponentRef.current.toInitData(formData, 'add');
          if (isRight) {
            toast.hide();
            clearInterval(intervalRef.current);
          }
        }
      }, 400);

      // 在组件卸载或者依赖发生变化时清除定时器
      return () => {
        clearInterval(intervalRef.current);
      };
    }
  }, [DynamicComponentRef, formData]);
  // 静态表单路径
  const [dynamicComponentPath, setDynamicComponentPath] = useState(null);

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

  const [processFormDefId, setProcessFormDefId] = useState('');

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

  // 获取再次发起的动态编导
  const getForm = async (id, taskId) => {
    let url = taskId
      ? `${Api.todo.flowForm}?id=${id}&taskId=${taskId}`
      : `${Api.todo.flowForm}?id=${id}`;
    const res = await apiGet(url);
    return res;
  };

  /**
   * 根据processFormDefId，获取静态表单路径
   */
  const fetchMobilePathInfo = async processFormDefId => {
    const res = await getFinanceMobilePath(processFormDefId);
    if (res.data.success) {
      setDynamicComponentPath(res.data.data.mobileComponentPath);
    } else {
      Toast.error(res.data.msg);
    }
  };

  /**
   * 请求流程数据
   */
  const fetchProcess = async (category, processDetailId) => {
    const process = await getProcess(category);
    if (process.data.success) {
      console.log('请求回来的数据', JSON.stringify(process.data.data));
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
      // 获取动态表单路径
      if (process.data.data.staticForm == true) {
        // 把processFormDefId存起来，提交的时候，放到processVars的processDefId里
        setProcessFormDefId(process.data.data.processFormDefId);
        fetchMobilePathInfo(process.data.data.processFormDefId);
      }

      // 获取审批流
      if (process.data.data.id) {
        fetchProcessDefRecord(process.data.data.id);
        fetchProcessListeners(process.data.data.id);
      }
      // 再次发起相关逻辑
      if (processDetailId) {
        const res = await getForm(processDetailId);
        setFormData(res.data.data.processVars);
        // 拿到processFormId
        const processFormId = res.data.data.processFormId;
        // 通过processFormId拿数据
        // fetchFormData(undefined, processFormId);
      } else {
        // 如果不是再次发起，再请求正常的流程，防止再次发起时，调用两次fetchFormData
        // fetchFormData(process.data.data.processFormDefId);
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
  let canSubmit = true;
  /**
   * 提交整个表单
   */
  const handleSubmit = async () => {
    canSubmit = false;
    // 隐藏键盘
    Keyboard.dismiss();
    // 如果不需要填写itemTitle且有returnTitle方法
    handleProcess();
    // 处理异步数据
    let dynamicComponentForm =
      await DynamicComponentRef.current.getRuturnData();
    // 如果返回的是false
    if (dynamicComponentForm == false) {
      canSubmit = true;
      return false;
    }

    console.log('表单数据', JSON.stringify(dynamicComponentForm));

    // 校验审批流程
    let pass = true;
    try {
      validateProcess();
    } catch (e) {
      Toast.error(e.message || '请检查数据！');

      pass = false;
    }

    if (!pass) {
      pageState.loading = false;
      canSubmit = true;
      return;
    }
    // 把amount单独拿出来
    let amount = 0

    let consumptionDetailsInfo = dynamicComponentForm.consumptionDetailsInfo
    if (consumptionDetailsInfo && consumptionDetailsInfo.length) {
      consumptionDetailsInfo.forEach(item => {
        amount += parseFloat(item.formData.amount)
      })
    }

    // 借款申请的amont不是从consumptionDetailsInfo里拿
    if (dynamicComponentForm.amount && !consumptionDetailsInfo) {
      amount = parseFloat(dynamicComponentForm.amount)
    }
    amount = parseFloat(amount.toFixed(2))

    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        ...dynamicComponentForm, //动态组件数据
        ...processBusListenerMap,
        processFormId: processFormDefId,
        amount: amount
      },
      defRecord: processDefRecord,
      urgencyDegree: dynamicComponentForm.urgencyDegree,
    };

    console.log('请求参数', JSON.stringify(req));
    toast.loading('数据提交中');
    let res = await initiateProcess(req);
    toast.hide();
    if (res.data.success) {
      if (PersonalCostNoticeListData.length) {
        handlePersonalCostNoticeListData(
          res.data.data.id,
          res.data.data.taskId,
        );
      } else {
        Toast.info('操作成功');
        navigation.replace('ApplyInfoFinance', {
          id: res.data.data.id,
          taskId: res.data.data.taskId,
          backPath: 'Home',
          showBtns: ['refuse', 'agree', 'revoke'],
          pageType: 'detail',
        });
      }
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => { },
          style: 'default',
        },
      ]);
    }
    canSubmit = true;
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

  const [initiateAgain, setInitiateAgain] = useState('false');

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const init = async () => {
    console.log(' route.params', JSON.stringify(route.params));
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';
    let category = route.params.category;
    let processDetailId = route.params.id;
    setInitiateAgain(route.params.initiateAgain || 'false');

    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({ title });
    if (category) {
      // 获取详情
      await fetchProcess(category, processDetailId);
    }
    toast.hide();
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params) {
      if (
        route.params.from == 'SelectPersonnelCommon' ||
        route.params.from == 'SelectPersonnelCommonSearch'
      ) {
        if (!route.params.fieldName) {
          handleSelectUser(route.params.data.userList);
        }
      }
    }

    // 如果是从随手记页面进入费用申请页面后进入流程页面，则把选择的费用明细拿过来,在流程提交后，把带过来的数据走编辑接口置为失效状态（随手记列表就搜不出来了）
    if (route.params && route.params.pageFrom == 'PersonalCostNoticeList') {
      if (route.params.PersonalCostNoticeListData) {
        setPersonalCostNoticeListData(route.params.PersonalCostNoticeListData);
      }
    }
  }, [route.params]);

  // 随手记消费明细逻辑start
  // 从随手记拿过来的消费明细，在提交流程结束后，要编辑为禁用状态
  const [PersonalCostNoticeListData, setPersonalCostNoticeListData] = useState(
    [],
  );
  const handlePersonalCostNoticeListData = async (id, taskId) => {
    let params = PersonalCostNoticeListData.map(item => {
      item.invalidStatus = false;
      return item;
    });
    const res = await updatePersonalCostNotices(params);
    if (res.data.success) {
      Toast.info('操作成功');
      navigation.replace('ApplyInfoFinance', {
        id: id,
        taskId: taskId,
        backPath: 'Home',
        showBtns: ['refuse', 'agree', 'revoke'],
        pageType: 'detail',
      });
    } else {
      Toast.error(res.data.msg);
    }
  };

  // 随手记消费明细逻辑end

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
          {/* 财务模块组件start */}
          <DynamicFinanceComponentLoader
            ref={DynamicComponentRef}
            relateMobileFormPath={dynamicComponentPath}
          />
          {/* 财务模块组件end */}

          <View style={{ marginTop: 10 }}></View>

          {/* 审批流 */}
          <ApprovalProcess
            from={'ApplyAddFinance'}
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
                debounceHandleSubmit();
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
