// 补卡申请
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
import {getReplaceClock} from '../../../request/api/attendanceClockIn'
import { format } from 'date-fns';
import DetailItem from '../DetailItem';


export default CardReplacementApplication = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState('');// add edit detail 也可自定义
  const [selectedValue, setSelectedValue] = useState(null);
  const [currentSelectKey, setSurrentSelectKey] = useState('');
  const [selecteOption, setSelecteOption] = useState([]);
  const [formValue, setFormValue] = useState({
    fileList: [],
    replaceDate: undefined, //补卡日期
    abnormalTime: undefined, //补卡班次
    normalTime: '', //补卡时间
    reason: '', //请假事由
    tempAbnormalTime:undefined,
  });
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
   * 当补卡班次改变，赋值补卡时间
   */
  const onAbnormalTimeChange = async (item,replaceDate = undefined)=>{
    let data = JSON.parse(item)
    if(data){
      if(replaceDate){
        setFormValue({...formValue, abnormalTime: data.clockTime,
          normalTime: data.clockDate.substring(0, 10)+' '+data.clockTime,
          clockType:data.clockType,
          replaceClockId:data.id,
          tempAbnormalTime:item,
          replaceDate:replaceDate
        });
      }else{
        setFormValue({...formValue, abnormalTime: data.clockTime,
          normalTime: data.clockDate.substring(0, 10)+' '+data.clockTime,
          clockType:data.clockType,
          replaceClockId:data.id,
          tempAbnormalTime:item,
        });
      }
    }
    

  }

  /**
   * 当补卡日期改变，调用接口获取补卡班次列表
   */
  const onReplaceDateChange = async (text)=>{
    // 并且要把补卡班次删了
    setFormValue({...formValue, replaceDate: text,
      abnormalTime:undefined,
      normalTime:undefined,
      replaceClockId:undefined,
      tempAbnormalTime:null,
    });
    let date = format(text, 'yyyy-MM-dd')
    const res = await getReplaceClock(date)
    if(res.data.success){
      console.log('获取的补卡班次',res.data.data);
      const clockTypes = {
        in:'上班',
        out:'下班',
        overtime: '加班',
      }

      res.data.data.forEach(item=>{
        item.label = item.realClockTime?(item.realClockTime + clockTypes[item.clockType] + item.replaceClockType+'(应'+item.clockTime+clockTypes[item.clockType]+')'):clockTypes[item.clockType] + item.replaceClockType+'(应'+item.clockTime+clockTypes[item.clockType]+')'
        item.value = JSON.stringify(item)
        item.id = item.label
        item.name = item.label
      })

      setDictOptions({
        ...DictOptions,
        abnormalTimeOptions:[... res.data.data]
      })

    }else{
      Toast.error(res.data.msg)
    }

   
    
  }

  useEffect(()=>{
    console.log('补卡日期变化了',formValue.replaceDate);
  },[formValue.replaceDate])

  /**
   * 来异常处理，根据补卡日期和补卡班次时间，处理补卡班次和补卡时间数据
   */
  const handleException = async (text,time)=>{
    let date = format(text, 'yyyy-MM-dd')
    const res = await getReplaceClock(date)
    if(res.data.success){
      const clockTypes = {
        in:'上班',
        out:'下班',
        overtime: '加班',
      }

      res.data.data.forEach(item=>{
        item.label = item.realClockTime?(item.realClockTime + clockTypes[item.clockType] + item.replaceClockType+'(应'+item.clockTime+clockTypes[item.clockType]+')'):clockTypes[item.clockType] + item.replaceClockType+'(应'+item.clockTime+clockTypes[item.clockType]+')'
        item.value = JSON.stringify(item)
        item.id = item.label
        item.name = item.label
      })

      setDictOptions({
        ...DictOptions,
        abnormalTimeOptions:[... res.data.data]
      })

      // 根据筛选出来符合的当前日期的补卡班次，自动做选择
      const item = res.data.data.find(item=>{
        return item.clockTime == time
      })
      if(item){
        onAbnormalTimeChange(item.value,text)
      }else{
        setFormValue({...formValue, replaceDate: text,
          abnormalTime:undefined,
          normalTime:undefined,
          replaceClockId:undefined,
          tempAbnormalTime:null,
        });
      }



    }else{
      Toast.error(res.data.msg)
    }

   
    
  }


  /**
   * 表单校验
   */
  const validateForm = async () => {
    console.log(JSON.stringify(formValue));
    let pass = true;
    // 补卡事由
    if (!formValue.reason) {
      Toast.error('请填写补卡事由');

      return false;
    }

    // 补卡日期
    if (!formValue.replaceDate) {
      Toast.error('请选择补卡日期');
      console.log(JSON.stringify(formValue));
      return false;
    }

    // 补卡班次
    if (!formValue.abnormalTime) {
      Toast.error('请选择补卡班次');
      return false;
    }
    // 补卡时间
    if (!formValue.normalTime) {
      Toast.error('请选择补卡时间');

      return false;
    }

    return pass;
  };
  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {...formValue};
    console.log(params);
    params.replaceDate = getDate(params.replaceDate);
    params.normalTime = getDate(params.normalTime);
    return params;
  };

  /**
   * 格式化日期
   */
  const getDate = dateString => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const hours = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const seconds = ('0' + date.getSeconds()).slice(-2);

    const formattedDateString = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    return formattedDateString;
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
      setPageType(pageType)
      setInfoData(formData)
      console.log('拿到的数据',JSON.stringify(formData));
    };

  const [DictOptions, setDictOptions] = useState({
    leaveTypeOptions: [],
    abnormalTimeOptions: [],//补卡班次可选值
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
  * 处理异常，携带信息过来
  */
      useEffect(() => {
        // 如果是来处理异常的
        if (props.route.params.type == 'handleExceptions') {
          const data = props.route.params.exceptionData
          console.log('携带的数据',JSON.stringify(data));
          handleException(data.selected,data.clockTime)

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
      <DetailItem title='补卡事由' detail={infoData.reason}></DetailItem>

      <DetailItem title='补卡日期' detail={infoData.replaceDate}></DetailItem>
      <DetailItem title='补卡班次' detail={infoData.abnormalTime}></DetailItem>
      <DetailItem title='补卡时间' detail={infoData.normalTime }></DetailItem>
    </ScrollView>
    )
  }if(pageType=='add'){
  return (
    <ScrollView style={(flex = 1)}>
      {/* 表单start */}
      <View>
        {/* 补卡事由 */}
        <View style={[{backgroundColor: 'white'}]}>
          <View style={[formItemStyles.label]}>
            <Text style={formItemStyles.lableFont}>
              补卡事由<Text style={{color: 'red'}}>*</Text>
            </Text>
          </View>
          <TextInput
            style={formItemStyles.inputArea}
            placeholderTextColor={'#ccc'}
            placeholder="请填写补卡事由"
            onChangeText={text => {
              setFormValue({...formValue, reason: text});
            }}
            multiline={true}></TextInput>
        </View>
        <View style={formItemStyles.empty} />

        {/* 补卡日期 */}
        <FormSelectItem
          data={formValue.replaceDate}
          items={{}}
          label="补卡日期"
          type="date"
          dateMode="date"
          require={true}
          spliteLine={true}
          onChangeText={text => {
            console.log('补卡日期表单改变了',text);
            onReplaceDateChange(text)
          }}
        />
        {/* 补卡班次 */}
        <FormSelectItem
          data={formValue.tempAbnormalTime}
          items={DictOptions.abnormalTimeOptions}
          label="补卡班次"
          type="select"
          require={true}
          spliteLine={true}
          onChangeText={text => {
            onAbnormalTimeChange(text);
          }}
        />
        {/* 补卡时间 */}
        <FormSelectItem
          data={formValue.normalTime}
          items={{}}
          label="补卡时间"
          type="date"
          require={true}
          onChangeText={text => {
            setFormValue({...formValue, normalTime: text});
          }}
        />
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
              <View style={{flex: 1}}>
              </View>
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
    padding: 15,
    paddingRight: 10,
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
    fontSize:16,
    textAlignVertical: 'top',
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
