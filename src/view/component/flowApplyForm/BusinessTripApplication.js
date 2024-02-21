// 出差申请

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
  import {getDictValueList} from '../../../request/api/dict';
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
  
  export default BusinessTripApplication = forwardRef((props, ref) => {
    const [selectedValue, setSelectedValue] = useState(null);
    const [currentSelectKey, setSurrentSelectKey] = useState('');
    const [selecteOption, setSelecteOption] = useState([]);
    const [formValue, setFormValue] = useState({
      fileList: [],
      reason: '', //出差事由
      location: '', //出差地点
      startTime: undefined, //开始时间
      endTime: undefined, //结束时间
      duration: '', //出差时长
      hotel: '', //预订酒店
      transportation: '', //出差交通工具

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
      // 出差事由
      if (!formValue.reason) {
        Alert.alert('请填写出差事由');
        return false;
      }
      // 出差地点
      if (!formValue.location) {
        Alert.alert('请填写出差地点');
        return false;
      }
      // 开始时间
      if (!formValue.startTime) {
        Alert.alert('请选择开始时间');
  
        return false;
      }
      // 结束时间
      if (!formValue.endTime) {
        Alert.alert('请选择结束时间');
  
        return false;
      }
      // 出差时长
      if (!formValue.duration) {
        Alert.alert('请填写出差时长');
        return false;
      }
  
      return pass;
    };
    /**
     * 获取表单处理后的数据
     */
    const handleFormData = () => {
      let params = {...formValue};
      params.startTime = getDate(params.startTime)
      params.endTime = getDate(params.endTime)
      return params;
    };
  
  /**
     * 格式化日期
     */
    const getDate = (dateString)=>{
      const date = new Date(dateString);
  
  const year = date.getFullYear();
  const month = ("0" + (date.getMonth() + 1)).slice(-2);
  const day = ("0" + date.getDate()).slice(-2);
  const hours = ("0" + date.getHours()).slice(-2);
  const minutes = ("0" + date.getMinutes()).slice(-2);
  const seconds = ("0" + date.getSeconds()).slice(-2);
  
  const formattedDateString = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  return formattedDateString
    }
  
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
      console.log('请求参数',handleFormData());
      return handleFormData();
    };
  
    const [DictOptions, setDictOptions] = useState({
      leaveTypeOptions: [],
    });
  
    /**
     * 初始化页面，根据路由参数请求处理数据
     */
    const initDict = async () => {
      const dictValueList = await getDictValueList(['leaveType']);
      dictValueList['leaveType'].forEach(item => {
        item.label = item.name;
      });
      setDictOptions({
        ...DictOptions,
        leaveTypeOptions: dictValueList['leaveType'],
      });
    };
  
    /**
     * 初始化页面，根据路由参数请求处理数据
     */
    const init = async () => {
      // initDict();
    };
  
    /**
     * 选择人员返回页面时，获取人员数据
     */
    useEffect(() => {
      // 页面初始化
      init();
    }, []);
  
    // 暴露的方法
    // 将ref绑定到组件的某个属性上
    useImperativeHandle(ref, () => ({
      returnData,
    }));
  
    return (
      <ScrollView style={(flex = 1)}>
        {/* 表单start */}
        <View>
          {/* 出差事由 */}
          <View style={[{backgroundColor: 'white'}]}>
            <View style={[formItemStyles.label]}>
              <Text style={formItemStyles.lableFont}>出差事由<Text style={{ color: "red" }}>*</Text></Text>
            </View>
            <TextInput
              style={formItemStyles.inputArea}
              placeholderTextColor={'#9EA0A4'}
              placeholder="请填写出差事由"
              onChangeText={text => {
                setFormValue({...formValue, reason: text});
              }}
              multiline={true}></TextInput>
          </View>
          <View style={formItemStyles.empty} />
          {/* 出差地点 */}
          <FormSelectItem
            data={undefined}
            items={{}}
            label="出差地点"
            rightLabel=" "
            type="text"
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, location: text});
            }}
          />
  
          {/* 开始时间 */}
          <FormSelectItem
            data={undefined}
            items={{}}
            label="开始时间"
            type="date"
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, startTime: text});
            }}
          />
  
          {/* 结束时间 */}
          <FormSelectItem
            data={undefined}
            items={{}}
            label="结束时间"
            type="date"
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, endTime: text});
            }}
          />
          {/* 出差时长 */}
          <FormSelectItem
            data={undefined}
            items={{}}
            label="出差时长"
            rightLabel="天"
            type="num"
            require={true}
            onChangeText={text => {
              setFormValue({...formValue, duration: text});
            }}
          />
  
          <View style={formItemStyles.empty} />
          {/* 预订酒店 */}
          <FormSelectItem
            data={null}
            items={{}}
            label="预订酒店"
            rightLabel=" "
            type="text"
            placeholder={'请填写酒店名称、房型'}
            onChangeText={text => {
              setFormValue({...formValue, hotel: text});
            }}
          />
  
          <View style={formItemStyles.empty} />
  
          {/* 出差交通工具 */}
          <View style={[{backgroundColor: 'white'}]}>
            <View style={[formItemStyles.label]}>
              <Text style={formItemStyles.lableFont}>出差交通工具</Text>
            </View>
            <TextInput
              style={formItemStyles.inputArea}
              placeholderTextColor={'#9EA0A4'}
              placeholder="航班或列车、客车班次、自驾里程等"
              onChangeText={text => {
                setFormValue({...formValue, transportation: text});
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
  