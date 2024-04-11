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
  KeyboardAvoidingView,
  Keyboard 
} from 'react-native';
import { useState, useRef, useEffect, forwardRef, useImperativeHandle, lazy } from 'react';
import {debounce} from '../../../utils';

import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
  getStartForm,
  formLink,
  getProcessBusListener,
  dynamicFromInfo,
} from '../../../request/api/approvalProcess';
import Api from '../../../request/api/Api';
import {apiGet, apiPost} from '../../../request/http';
import { getDictValueList } from '../../../request/api/dict'
// 动态表单
import DynamicComponentLoader from '../../component/flowApplyForm/index';
import FormUse from '../../component/formDesigner/components/FormUse';
// 审批流程
import ApprovalProcess from '../../component/ApprovalProcess';


import FormSelectItem from '../../component/FormSelectItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import UploadFileView from '../../component/UploadFileView';
import { format } from 'date-fns';




// 页面主体
export default function ApplyAdd({ navigation, route }) {
  const [formData,setFormData] = useState({})
  // 完成递交后返回的路由名称
  const [backPath, setBackPath] = useState('');

  const toast =useToast();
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
      files: '',//附件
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
  const fetchFormData = async(processFormDefId,formId,)=>{
    const res = await dynamicFromInfo(processFormDefId,formId);

    if(res && res.data.data){

      setFormData(res.data.data)
    }else{
      Toast.error('请求动态表单数据出错')
    }
   
  }
  // 获取再次发起的动态编导
  const getForm = async(id,taskId) =>{
    let url = taskId ? `${Api.todo.flowForm}?id=${id}&taskId=${taskId}` : `${Api.todo.flowForm}?id=${id}`
    const res = await  apiGet(url)
    return res
}

  /**
   * 请求流程数据
   */
  const fetchProcess = async (category,processDetailId) => {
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
      // getStartForm(process.data.data.id).then(res => {
      //   if (res.data.success) {
      //     setComponentUrl(res.data.data.mobileComponentPath)
      //   } else {
      //     Toast.error(res.data.msg)
      //   }
      // })

      // 获取审批流
      if (process.data.data.id) {
        fetchFormData(process.data.data.processFormDefId)
        fetchProcessDefRecord(process.data.data.id);
        fetchProcessListeners(process.data.data.id);

      }
      // 再次发起相关逻辑
      if(processDetailId){
        const res =await getForm(processDetailId)
         // 拿到processFormId
        const processFormId = res.data.data.processFormId;
        // 通过processFormId拿数据
        fetchFormData(undefined,processFormId)
        // const initiateAgainData =await fetchFormData(undefined,processFormId,'initiateAgain')
        // console.log('initiateAgainData',JSON.stringify(initiateAgainData.data.data));
      }

    } else {
      Toast.error(process.data.msg)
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
      // console.log('流程数据：',JSON.stringify([...processDefRecordRes.data.data]))
      if(processDefRecordRes.data.data.length){
        processDefRecordRes.data.data.forEach(item=>{
          item.selectUsers =item.selectUsers || []
        })
      }
      setProcessDefRecord([...processDefRecordRes.data.data]);
      // 处理审批流程初始化数据
      handleProcess();
    } else {
      Toast.error(processDefRecordRes.data.msg)
    }
  };

  const [processBusListenerMap,setProcessBusListenerMap]=useState({})
  /**
   * 获得流程监听数据
   * @param id
   */
  const fetchProcessListeners = async (id) => {
    const res = await getProcessBusListener(id);
    if (res.data.success) {
      setProcessBusListenerMap(res.data.data)
    }
  };

  /**
   * 校验流程审批
   */
  const validateProcess = () => {
    processDefRecord.forEach(item => {

      if (!item.needChange && formState.assignNull) {
        return
      }
      if (!item.selectUsers || item.selectUsers.length === 0) {
          throw new Error(`请选择${item.name}的审批用户`);
      }
    });
  };



  /**
   * 提交整个表单
   */
  const handleSubmit = async () => {

    // 隐藏键盘
    Keyboard.dismiss(); 
    // 如果不需要填写itemTitle且有returnTitle方法
    handleProcess();
    // 处理异步数据
    let dynamicComponentForm =  DynamicComponentRef.current.returnData()
    // 如果返回的是false
    if (dynamicComponentForm == false) {
      return false
    }


    let form =  DynamicComponentRef.current.returnForm()
    // fields的id和version不要了
    // form.fields.forEach(item=>{
    //   item.id = undefined;
    //   item.version = undefined;
    // })
 


    // 先调取formLink接口拿到formId
  let processFormId;
  toast.loading("数据加载中");
  const formLinkData = await formLink(form);
  toast.hide();
  if (formLinkData.data.success) {
    processFormId = formLinkData.data.data.id;
  } else {
    Toast.error(formLinkData.data.msg)
    return false;
  }

    // 校验审批流程
    let pass = true;
    try {
      validateProcess();
    } catch (e) {
      Toast.error(e.message || '请检查数据！')

      pass = false;
    }




    // 紧急程度必填
    const { category, urgencyDegree } = formState.form;
    // if(!urgencyDegree){
    //   Toast.error('请选择紧急程度！')

    //   pass = false;
    // }

    if (!pass) {
      pageState.loading = false;
      return;
    }

    const req = {
      ...formState.form,
      processVars: {
        ...formState.form.processVars,
        ...dynamicComponentForm,//动态组件数据
        processFormId,
        category,
        files: formState.form.files,
        ...processBusListenerMap,
      },
      defRecord: processDefRecord,
      urgencyDegree:dynamicComponentForm.urgencyDegree,
    };


    toast.loading('数据提交中');
    let res = await initiateProcess(req);
   toast.hide();
    if (res.data.success) {
      Toast.info('操作成功');
      navigation.replace('ApplyInfo', {
        id: res.data.data.id,
        taskId: res.data.data.taskId,
        backPath: 'Home',
        showBtns: ['refuse', 'agree','revoke','urging','initiateAgain'],
        pageType:'detail',
      })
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
  const debounceHandleSubmit = debounce(handleSubmit, 500);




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
            avatar: user.avatar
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
    let category = route.params.category ;
    let processDetailId = route.params.id ;

    setPageState({
      ...pageState,
      title,
      backPath,
    });
    // 动态的设置一下title的展示
    navigation.setOptions({ title });
    if (category) {
      // 获取详情
      await fetchProcess(category,processDetailId);
      // 获取字典
      initDict()
    }



  };


  useEffect(() => {
    // const timerId = setInterval(() => {
    //   let result;
    //   if (
    //     DynamicComponentRef.current &&
    //     DynamicComponentRef.current.toInitData
    //   ) {
    //     result = DynamicComponentRef.current.toInitData(
    //       processDetail.processVars ? processDetail.processVars : { createTime: new Date().getTime(), duration: 0 },
    //       'add',
    //     );

    //     if (result) {
    //       clearInterval(timerId);
    //     }
    //   }
    // }, 10);
    // return () => {
    //   clearInterval(timerId);
    // };
  }, [componentUrl]);

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch') {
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
        {/* 表单start */}
        {/* <KeyboardAvoidingView behavior='padding'  style={{ flex: 1 }}> */}

        <View style={{ paddingBottom: 100, minHeight: Dimensions.get('window').height * 0.8 }}>
          {/* 紧急程度 */}
          {/* <FormSelectItem
            data={formState.form.urgencyDegree}
            items={DictOptions.urgencyDegreeDict}
            label="紧急程度"
            type="select"
            require={true}
            spliteLine={true}
            onChangeText={(text) => { setFormState({ ...formState, form: { ...formState.form, urgencyDegree: text } }) }}

          /> */}
          {/* 动态组件 */}
          {/* <LeaveApplication/> */}
          <FormUse ref={DynamicComponentRef} processVars={processDetail.processVars || {}} formConfig={formData} route={route} address={componentUrl} />
          {/* <DynamicComponentLoader ref={DynamicComponentRef} formConfig={formData} route={route} address={componentUrl} /> */}


          {/* 说明附件 */}

          {/* <UploadFileView onSuccess={(val) => {
            let files = val.map(e => { return e.file });

            setFormState({ ...formState, form: { ...formState.form, files: JSON.stringify(files) } })
          }}></UploadFileView> */}

          {/* 审批流 */}
          <ApprovalProcess
            from={'ApplyAdd'}
            handleAddUser={handleAddUser}
            handleDeleteUser={handleDeleteUser}
            processDefRecord={processDefRecord}></ApprovalProcess>
        </View>
        {/* </KeyboardAvoidingView> */}


        {/* 表单end */}
      </ScrollView>
      {/* 提交按钮 */}
      <SafeAreaView style={{ backgroundColor: 'white' }} edges={['bottom']}>


        <View style={styleSubmitButton.container}>
          <TouchableOpacity
            style={styleSubmitButton.button}
            onPress={() => debounceHandleSubmit()}>
            <Text style={styleSubmitButton.buttonText}>提交</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styleSubmitButton = StyleSheet.create({
  container: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    // shadowColor: 'black',
    // shadowOffset: {
    //   width: 0,
    //   height: 6,
    // },
    shadowOpacity: 0.1,
    // shadowRadius: 5,
    elevation: 5,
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
