// 请假申请

import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import {Button} from 'react-native-paper';
import {useState, useRef, useEffect,lazy} from 'react';
import ApprovalProcess from '../../component/ApprovalProcess';

import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
} from '../../../request/api/approvalProcess';
// import LeaveApplicationCompoent from '../../component/flowApplyForm/LeaveApplication';
// 引入动态表单start
const LeaveApplicationCompoent = lazy(() => import('../../component/flowApplyForm/LeaveApplication'));
// 引入动态表单end

// 动态组件
function DynamicComponentLoader({ address }) {
  console.log('地址',address);
  switch (address) {
    case 'LeaveApplication':
      return <LeaveApplicationCompoent/>;
    default:
      return null;
  }

  return 
}

// 页面主体
export default function ApplyAdd({navigation, route}) {


/**
   * 动态表单start
   */
const [componentUrl, setComponentUrl] = useState(null); //动态表单名称
const test = ()=>{
  if(componentUrl){
    setComponentUrl(null)
  }else{
    setComponentUrl('LeaveApplication')
  }

  console.log(componentUrl);
}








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
      const {id, processDefKey, deployId, category, processDefId} =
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
        form: {...formStateForm},
      });

      // 获取审批流
      if (process.data.data.id) {
        fetchProcessDefRecord(process.data.data.id);
      }
    } else {
      Alert.alert('提示', process.data.msg, [
        {
          text: '确定',
          onPress: () => {},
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
          onPress: () => {},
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

    // 校验审批流程
    let dynamicComponentForm = true;
    try {
      validateProcess();
    } catch (e) {
      Alert.alert('提示', e.message || '请检查数据！', [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
      dynamicComponentForm = false;
    }
    // 校验审批流程
    //校验动态表单的数据
    if (!dynamicComponentForm) {
      pageState.loading = false;
      return;
    }

    const {category, urgencyDegree} = formState.form;
    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        category,
        urgencyDegree: '2',
      },
      defRecord: processDefRecord,
      urgencyDegree: '2',
    };
    console.log(req);
    let res = await initiateProcess(req);

    if (res.data.success) {
      Alert.alert('提示', '操作成功！', [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    } else {
      Alert.alert('提示', res.data.msg, [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    }
  };

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const init = async () => {
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';
    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({title});
    if (route.params.category) {
      // 获取详情
      await fetchProcess(route.params.category);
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

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    if (route.params.from == 'SelectPersonnelCommon') {
      console.log('路由参数变化了', route.params);
      handleSelectUser(route.params.data.userList);
    } else {
      // 页面初始化
      init();
    }
  }, [route.params]);



  


  return (
    <View>
      <ScrollView style={(flex = 1)}>
        {/* 表单start */}
        <View style={{paddingBottom: 100}}>
          {/* 动态组件 */}
          {/* <LeaveApplicationCompoent /> */}
          <DynamicComponentLoader address={componentUrl} />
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
      <View style={styleSubmitButton.container} >
        {/* <TouchableOpacity style={styleSubmitButton.button} onPress={() => handleSubmit()}> */}
        <TouchableOpacity style={styleSubmitButton.button} onPress={() => test()}>
          <Text style={styleSubmitButton.buttonText}>提交</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'pink',
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
