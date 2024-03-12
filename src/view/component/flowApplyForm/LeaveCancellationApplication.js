// 销假申请
import Toast from 'react-native-toast-hybrid';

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
  import {getDictValueList,getDictLabel} from '../../../request/api/dict';
  import {
    useState,
    useRef,
    useEffect,
    forwardRef,
    useImperativeHandle,
  } from 'react';
  import {Icon} from 'react-native-paper';
  import {
    upLoadFile,
    getCameraOrImage,
    getFile,
  } from '../../component/upLoadFile';
  import FormSelectItem from '../../component/FormSelectItem';
import {getDifferenceDay,getFormatTime,getFormatChinese} from '../../../utils'
import DetailItem from '../DetailItem';
import { useNavigation } from '@react-navigation/native';
import SpliteLine from '../SpliteLine';
import { format } from 'date-fns'
  
  export default LeaveCancellationApplication = forwardRef((props, ref) => {
    const [pageType, setPageType] = useState('');// add edit detail 也可自定义
    const [selectedValue, setSelectedValue] = useState(null);
    const [currentSelectKey, setSurrentSelectKey] = useState('');
    const [selecteOption, setSelecteOption] = useState([]);
    const [formValue, setFormValue] = useState({
      fileList: [],
      duration: undefined, //销假时长
      startTime: undefined, //开始时间
      endTime: undefined, //结束时间
      cancelType: undefined, //销假类型
      reason: '', //请假事由
      leaveId:'',//关联申请
      itemTitle:'',
      startTime:'',
      endTime:'',
    });



      // 开始时间或结束时间变化，计算销假时长
  useEffect(()=>{
    console.log('自动计算',formValue.startTime,formValue.endTime);
    if(formValue.startTime && formValue.endTime){
      const totalDays = getDifferenceDay(formValue.startTime,formValue.endTime)
      console.log('totalDays',totalDays);
      setFormValue({...formValue,duration:Number(totalDays)})
    }
  },[formValue.startTime,formValue.endTime])

    // 获取关联申请
    const navigation = useNavigation();
    const navigationGo=()=> {
      navigation.navigate("RelationApplyFor",{from:'ApplyAdd'})
    }


    const pickerRef = useRef();

      // 回显info/编辑edit
  const [infoData, setInfoData] = useState({
    fileList: [],
    duration: '', //请假时长
    startTime: undefined, //开始时间
    endTime: undefined, //结束时间
    leaveType: undefined, //请假类型
    reason: '', //请假事由
  })
  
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
  
    /**
     * 表单校验
     */
    const validateForm = async () => {
      let pass = true;
      // 关联活动
      if (!formValue.leaveId) {
        Toast.error('请选择关联活动');
  
        return false;
      }
      // 请假类型
      if (!formValue.cancelType) {
        Toast.error('请选择销假类型');
  
        return false;
      }
      // 开始时间
      if (!formValue.startTime) {
        Toast.error('请选择开始时间');
  
        return false;
      }
      // 结束时间
      if (!formValue.endTime) {
        Toast.error('请选择结束时间');
  
        return false;
      }
      // 销假时长
      if (!formValue.duration) {
        Toast.error('请填写销假时长');
  
        return false;
      }
  
      return pass;
    };
    /**
     * 获取表单处理后的数据
     */
    const handleFormData = () => {
      let params = {...formValue};
      params.startTime = getFormatTime('startTime',params.startTime)
    params.endTime = getFormatTime('endTime',params.endTime)
      return params;
    };
  
  
    /**
     * 该方法是必须暴露出来，外部组件可以调取该方法获取表单数据
     * @param validate 是否校验表单，默认是true
     */
    const returnData = async (validate = true) => {
      // 如果不校验，直接返回form数据
      if (!validate) {
        return handleFormData();
      }
      const pass = await validateForm();
  
      if (!pass) {
        return false;
      }
      return handleFormData();
    };

    /**
 * 该方法是必须暴露出来
 * @param formData 流程中的processVars中的数据
 * @param pageType 页面状态
 */
  const initData =  (formData, pageType = 'add') => {
    console.log('动态组件接到数据',formData);
    console.log('动态组件接到数据',pageType);
    setPageType(pageType)
    setInfoData(formData)
  };
  
    const [DictOptions, setDictOptions] = useState({
      leaveTypeOptions: [],
      urgencyDegreeDict: [],
    });
  
    /**
     * 初始化页面，根据路由参数请求处理数据
     */
    const initDict = async () => {
      const dictValueList = await getDictValueList(['leaveType','urgencyDegree']);
      dictValueList['leaveType'].forEach(item => {
        item.label = item.name;
      });
      setDictOptions({
        ...DictOptions,
        leaveTypeOptions: dictValueList['leaveType'],
        urgencyDegreeDict:dictValueList['urgencyDegree'],

      });
    };
  
    /**
     * 初始化页面，根据路由参数请求处理数据
     */
    const init = async () => {
      initDict();
    };
  
    /**
     * 选择人员返回页面时，获取人员数据
     */
    useEffect(() => {
      // 页面初始化
      console.log('页面初始化');
      init();
    }, []);
  
    // 暴露的方法
    // 将ref绑定到组件的某个属性上
    useImperativeHandle(ref, () => ({
      returnData,
      initData
    }));


      /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 如果是从选择人员页面返回
    if (props.route.params.from == 'RelationApplyFor') {
      const data = props.route.params.data
      setFormValue(
          {
            ...formValue,
            leaveId:data.id,
            itemTitle:data.itemTitle,
            startTime:getFormatChinese('startTime',data.startTime),
            endTime:getFormatChinese('endTime',data.endTime),
            cancelType:data.leaveType,
          }
      )
    } 
  }, [props.route.params]);

    if (pageType == 'detail') {
      return (
      <ScrollView style={{paddingVertical: 10,paddingHorizontal: 15,backgroundColor: '#fff',}}>
        <DetailItem title='事项编号' detail={infoData.itemNo}></DetailItem>
        <DetailItem title='提交时间' detail={infoData.createTime?format(infoData.createTime,'yyyy-MM-dd HH:mm'):infoData.createTime}></DetailItem>
        <DetailItem title='紧急程度' detail={getDictLabel(
                                              infoData.urgencyDegree,
                                              DictOptions.urgencyDegreeDict,
                                              "name"
                                          )}></DetailItem>
        <DetailItem title='销假类型' detail={getDictLabel(
                                              infoData.cancelType,
                                              DictOptions.leaveTypeOptions,
                                              "name"
                                          )}></DetailItem>
      <DetailItem title='开始时间' detail={getFormatChinese('startTime',infoData.startTime)}></DetailItem>
      <DetailItem title='结束时间' detail={getFormatChinese('endTime',infoData.endTime)}></DetailItem>
        <DetailItem title='销假时长' detail={infoData.duration + '天'}></DetailItem>
        <DetailItem title='销假事由' detail={infoData.reason}></DetailItem>
      </ScrollView>
      )
    }
    if(pageType=='add'){
      return (
        <ScrollView style={(flex = 1)}>
          {/* 表单start */}
          <View style={{flexDirection:'row',backgroundColor:'white'}}>
                    <View style={[formItemStyles.label]}><Text style={formItemStyles.lableFont}>关联活动</Text><Text style={{ color: "red" }}>*</Text></View>
                    <View style={{marginTop:8,marginRight:8}}>
                        <TouchableOpacity onPress={() => {navigationGo();}}
                            style={{ marginRight: 6,marginTop:2,borderWidth:1,borderColor:'#007FFF' }}
                        >
                            <Text style={{ color: '#007EFF',padding:3 }}>关联活动</Text>
                        </TouchableOpacity>
                    </View>
                    
                  </View>  
                  {formValue.leaveId?(<View style={formItemStyles.relationContainer}>
                    <View style={formItemStyles.relationContain}>
                    <Text style={{color:'#222222',fontSize:14}}>{formValue.itemTitle}</Text>
                    <Text style={{fontSize:14,marginTop:4}} >请假时间：{getFormatChinese('startTime',formValue.startTime)+'-'+getFormatChinese('endTime',formValue.endTime)}</Text>

                    </View>
                  </View>):null}
                  <SpliteLine style={formItemStyles.line}></SpliteLine>
          <View>
            {/* 销假类型 */}
            <FormSelectItem
              data={formValue.cancelType}
              items={DictOptions.leaveTypeOptions}
              label="销假类型"
              type="select"
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setFormValue({...formValue, cancelType: text});
              }}
            />
    
            {/* 开始时间 */}
            <FormSelectItem
              data={formValue.startTime}
              items={{}}
              label="开始时间"
              type="dateHalf"
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setFormValue({...formValue, startTime: text});
              }}
            />
    
            {/* 结束时间 */}
            <FormSelectItem
              data={formValue.endTime}
              items={{}}
              label="结束时间"
              type="dateHalf"
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setFormValue({...formValue, endTime: text});
              }}
            />
    
            {/* 销假时长 */}
            <FormSelectItem
              data={formValue.duration}
              items={{}}
              label="销假时长"
              rightLabel="天"
              type="num"
              require={true}
              onChangeText={text => {
                setFormValue({...formValue, duration: text});
              }}
            />
    
            <View style={formItemStyles.empty} />
    
            {/* 销假事由 */}
            <View style={[{backgroundColor: 'white'}]}>
              <View style={[formItemStyles.label]}>
                <Text style={formItemStyles.lableFont}>销假事由</Text>
              </View>
              <TextInput
                style={formItemStyles.inputArea}
                placeholderTextColor={'#ccc'}
                placeholder="请填写"
                onChangeText={text => {
                  setFormValue({...formValue, reason: text});
                }}
                multiline={true}></TextInput>
            </View>
            <View style={formItemStyles.empty} />
    
            {/* 说明附件 */}
            {/* <View style={{backgroundColor: 'white'}}>
              <View style={[formItemStyles.label]}>
                <View style={{marginRight: 30, flexDirection: 'row'}}>
                  <Text style={formItemStyles.lableFont}>附件说明</Text>
                </View>
                <TouchableOpacity
                  style={formItemStyles.picker}
                  onPress={() => onClickSelectButton('upLoad')}>
                  <View style={{flex: 1}}></View>
    
                  <Text
                    style={{
                      fontFamily: 'iconfont',
                      color: '#999999',
                      fontSize: 20,
                    }}>
                    {'\ue6ea'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View> */}
            {/* 附件预览 start*/}
            {/* <View
              style={[
                {backgroundColor: 'white', paddingBottom: 10, marginBottom: 10},
              ]}>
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
            </View> */}
            {/* 附件预览 end*/}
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
        </ScrollView>
      );
    }
  
    
  });
  
  
  const formItemStyles = StyleSheet.create({
    picker: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    empty: {
      height: 10,
    },
    label: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingRight: 10,
      padding: 15,
      flex: 1,
    },
    lableFont: {
      color: '#000000',
      fontSize: 15,
    },
    inputArea: {
      marginLeft: 15,
      marginBottom: 15,
      marginRight: 15,
      minHeight: 100,
      padding: 0,
      textAlignVertical: 'top',
      fontSize:16
    },
    line: {
      paddingLeft: 16,
      paddingRight: 16
    },
    relationContainer:{
      backgroundColor:'white',
    },
    relationContain:{
      minHeight:50,
      padding:14,
      marginHorizontal:14,
      backgroundColor:'#fafafa',
      marginBottom:10,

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
  