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
import {Picker} from '@react-native-picker/picker';
import {Button} from 'react-native-paper';
import {useState, useRef, useEffect} from 'react';
import {Badge, Icon} from 'react-native-paper';
import SpliteLine from '../../component/SpliteLine';
import ApprovalProcess from '../../component/ApprovalProcess';
import {
  upLoadFile,
  getCameraOrImage,
  getFile,
} from '../../component/upLoadFile';
import {
  getProcessDefRecord,
  getProcess,
  initiateProcess,
} from '../../../request/api/approvalProcess';

export default function LeaveApplication({ route}) {
  const [selectedValue, setSelectedValue] = useState(null);
  const [currentSelectKey, setSurrentSelectKey] = useState('');
  const [selecteOption, setSelecteOption] = useState([]);
  const [formValue, setFormValue] = useState({
    day: '',
    remark: '',
    fileList: [],
  });
  const pickerRef = useRef();

  // 移除文件
  const removeFile = file => {
    let resultFileList = formValue.fileList.filter(item => {
      return item.file != file.file;
    });
    setFormValue({
      ...formValue,
      fileList: [...resultFileList],
    });
  };

  // 选择文件
  const pickDocument = async () => {
    const fileData = await getFile();
    if (fileData.status == 'success') {
      fileUploadHandle(fileData.result.formData, fileData.result.fileInfo);
    }
  };

  // 上传文件
  const fileUploadHandle = async (formData, file) => {
    const data = await upLoadFile(formData);
    if (data.status == 'success') {
      setFormValue({
        ...formValue,
        fileList: [
          ...formValue.fileList,
          {
            ...file,
            path: data.result.path,
            file: data.result.file,
          },
        ],
      });
    } else {
      Alert.alert('提示', '上传失败', [
        {
          text: '确定',
          onPress: () => {},
          style: 'default',
        },
      ]);
    }
  };

  const test = value => {
    // pickerRef.current.focus();
    // pickDocument();
  };

  // 点击进行选择时，改变展示的可选数据
  const onClickSelectButton = currentSelectKey => {
    // 设置当先进行选择的字段
    setSurrentSelectKey(currentSelectKey);
    // 上传附件
    if (currentSelectKey == 'upLoad') {
      setSelecteOption([
        {label: '选择图库', value: 'imageLibrary'},
        {label: '选择相机', value: 'camera'},
        {label: '选择文件', value: 'file'},
      ]);
    }

    pickerRef.current.focus();
  };

  // 完成选择时，根据不同的结果做不同的处理
  const handleClickSelect = value => {
    setSelectedValue(value);
    // 上传附件
    if (currentSelectKey == 'upLoad') {
      handleSelectUploadFile(value);
    }
  };

  // 处理选择上传附件后的逻辑
  const handleSelectUploadFile = value => {
    if (value == 'camera') {
      handleImagePicker('camera');
    } else if (value == 'imageLibrary') {
      handleImagePicker('imageLibrary');
    } else if (value == 'file') {
      pickDocument();
    }
  };

  // 相机\选择照片
  const handleImagePicker = async type => {
    const fileData = await getCameraOrImage(type);
    if (fileData.status == 'success') {
      fileUploadHandle(fileData.result.formData, fileData.result.fileInfo);
    }
  };

  const [processDetail, setProcessDetail] = useState({});
  const [processDefRecord, setProcessDefRecord] = useState([]);

  const [pageState, setPageState] = useState({
    title: '新增申请',
    backPath: '-1',
    draftVisible: false,
    draftId: '',
    loading: false,
    spinning: false,
    itemTitleVisible: true,
  });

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
  let processData = JSON.parse(JSON.stringify(processDefRecord))

  const defRecord = processData.find((item) => item.nodeKey == nodeKey)
  defRecord.selectUsers = defRecord.selectUsers.filter((item) => item.id !== id)

  setProcessDefRecord([...processData])
}

  // 请求流程数据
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

  // 请求审批流程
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

  // 提交整个表单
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
        urgencyDegree:'2',
      },
      defRecord: processDefRecord,
      urgencyDegree:'2',
    };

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

  // 初始化页面
  const init = async () => {
    let title = route.params.title || '新增申请';
    let backPath = route.params.backPath || '-1';
    setPageState({
      ...pageState,
      title,
      backPath,
    });
    if (route.params.category) {
      // 获取详情
      await fetchProcess(route.params.category);
    }
  };

  // useEffect(() => {
  //   init();
  // }, []);
  const [nodeKey, setNodeKey] = useState('');

  const handleAddUser = (nodeKey)=>{
    setNodeKey(nodeKey)
  }

  // 选择回来的人员数据进行处理
  const handleSelectUser =(userList)=>{
    const defRecord = processDefRecord.find(item => item.nodeKey == nodeKey)
    userList.forEach(user => {
      // 去重
      if(!defRecord.selectUsers.find(item=>{return item.id == user.id})){
        defRecord.selectUsers.push({
            id: user.id,
            user: {
                name: user.title,
                id: user.id
            }
        })
      }
        
    })
    // 动态更新上选择的用户
    setProcessDefRecord([...processDefRecord.map(item=>{
      if(item.nodeKey == nodeKey){
        return {
          ...defRecord
        }
      }else{
        return item
      }
    })])

    // 如果有assigneeKey，则需要放到流程变量里
    if (defRecord.assigneeKey) {
        if (defRecord.multiApprovals) {
            formState.form.processVars[defRecord.assigneeKey] = defRecord.selectUsers.map((user) => user.id)
        } else {
            formState.form.processVars[defRecord.assigneeKey] = defRecord.selectUsers.map((user) => user.id)[0] || ''
        }
    }
  }

    // 选择人员返回页面时，获取人员数据
    useEffect(() => {

      if(route.params.from =='SelectPersonnelCommon'){
        console.log('路由参数变化了',route.params);
        handleSelectUser(route.params.data.userList)
      }else {
        // 页面初始化
        init();
      }
   
    }, [route.params]);

  return (
    <ScrollView style={(flex = 1)}>
      {/* 表单start */}
      <View style={{paddingBottom: 100}}>
        {/* 请假类型 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>请假类型</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 开始时间 */}
        <TouchableOpacity
          style={[styles.formItem, {marginTop: 10}]}
          onPress={() => test()}>
          <Text style={styles.formItemTitleText}>开始时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        <SpliteLine
          lineStyle={{width: '90%'}}
          contentStyle={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
          }}></SpliteLine>

        {/* 结束时间 */}
        <TouchableOpacity style={styles.formItem} onPress={() => test()}>
          <Text style={styles.formItemTitleText}>结束时间</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 请假时长 */}
        <View style={styles.formItem}>
          <Text style={styles.formItemTitleText}>请假时长</Text>
          <View style={styles.formItemTitleText}>
            <TextInput
              style={{
                height: 40,
                width: 60,
                borderColor: '#888888',
                borderWidth: 1,
              }}
              placeholder="请输入"
              onChangeText={text =>
                setFormValue({...formValue, day: text.replace(/[^0-9]/g, '')})
              }
            />
            <Text>天</Text>
          </View>
        </View>
        {/* 请假事由 */}
        <View style={{backgroundColor: 'white', padding: 20, marginTop: 10}}>
          <Text style={styles.formItemTitleText}>请假事由</Text>
          <TextInput
            style={{
              height: 60,
              borderColor: '#888888',
              borderWidth: 1,
              marginTop: 10,
            }}
            placeholder="请输入请假事由"
            onChangeText={text => setFormValue({...formValue, remark: text})}
          />
        </View>
        {/* 附件说明 */}
        <TouchableOpacity
          style={[styles.formItem, {marginTop: 10}]}
          onPress={() => onClickSelectButton('upLoad')}>
          <Text style={styles.formItemTitleText}>附件说明</Text>
          <Text style={styles.formItemValueTextNotHave}>请选择</Text>
        </TouchableOpacity>
        {/* 附件预览 start*/}
        <View style={[{backgroundColor: 'white', paddingBottom: 10,marginBottom:10}]}>
          {formValue.fileList.length
            ? formValue.fileList.map(item => {
                return (
                  <View style={stylesFile.fileItem} key={item.path}>
                    <View style={stylesFile.fileItemLeft}>
                      <Icon source="file" size={60} />
                    </View>
                    <View style={stylesFile.fileItemMiddle}>
                      <Text
                        style={stylesFile.fileItemMiddleTop}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        {item.name}
                      </Text>
                      <Text style={stylesFile.fileItemMiddleBottom}>
                        {item.size}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={stylesFile.fileItemRight}
                      onPress={() => removeFile(item)}>
                      <Icon source="close" size={30} />
                    </TouchableOpacity>
                  </View>
                );
              })
            : ''}
        </View>
        {/* 附件预览 end*/}

        {/* 审批流 */}
        <ApprovalProcess from={'LeaveApplication'} handleAddUser={handleAddUser}  handleDeleteUser={handleDeleteUser} processDefRecord={processDefRecord}></ApprovalProcess>

        <Button onPress={() => handleSubmit()}>发送</Button>
      </View>

      {/* 表单end */}

      {/* 选择框，不用管 */}
      <View style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}>
        <Picker
          ref={pickerRef}
          onValueChange={itemValue => handleClickSelect(itemValue)}>
          <Picker.Item
            label=""
            value=""
            enabled={false}
            style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}
          />

          {selecteOption.map(item => {
            return (
              <Picker.Item
                label={item.label}
                value={item.value}
                key={item.value}
              />
            );
          })}
          <Picker.Item
            label=""
            value=""
            enabled={false}
            style={{opacity: 0, height: 0, position: 'fixed', bottom: 0}}
          />
        </Picker>
      </View>

      {/* <Picker
  onValueChange={(itemValue, itemIndex) =>
    {test(itemValue)}
  }>
  <Picker.Item label="Java" value="java" />
  <Picker.Item label="JavaScript" value="js" />
</Picker> */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  formItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 54,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
  },
  formItemTitleText: {
    color: '#101010',
    fontSize: 16,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  formItemValueTextNotHave: {
    color: '#888888',
    fontSize: 16,
  },
});
// 文件上传
const stylesFile = StyleSheet.create({
  fileItem: {
    height: 60,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  fileItemLeft: {
    width: 60,
    height: 60,
  },
  fileItemMiddle: {
    height: 60,
    flex: 1,
  },
  fileItemMiddleTop: {
    height: 30,
    lineHeight: 30,
    color: '#282828',
  },
  fileItemMiddleBottom: {
    height: 30,
    lineHeight: 30,
    color: '#a5a5a5',
  },
  fileItemRight: {
    width: 40,
    height: 60,
    lineHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
