import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef,forwardRef,useImperativeHandle,useEffect } from 'react'
import {Icon} from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { getCameraOrImage, getFile, upLoadFile } from '../upLoadFile';
import { useNavigation } from '@react-navigation/native';
import FormSelectItem from '../FormSelectItem';
import { dictWithLabel,getDictValueList, getDictName } from '../../../request/api/dict';
import DetailItem from '../DetailItem';
import Storage from '../../../Storage';
  const PartyOrgApply = forwardRef((props, ref) => {
    const navigation = useNavigation();
    const navigationGo=()=> {
      navigation.navigate("RelationOrg",{type:formValue.type})
    }
    const [formValue, setFormValue] = useState({
        type:'',//活动类型
        activityId:'',//关联活动
        reason:'',//请假事由
        fileList: [],//文件列表
        activeDate:'',//活动时间
        topic:''//活动名称
    });
    const getDict = async () => {
      const dicts = await getDictValueList(['partyLeaveType'])
      setDictList(dicts);
    }
    const [pageType, setPageType] = useState('add');
    const [orgInfo, setOrgInfo] = useState({id:'',title:'',time:''})
    const [orgApplyType, setOrgApplyType] = useState({type:''});
    const [selectedValue, setSelectedValue] = useState(null);
    const [selecteOption, setSelecteOption] = useState([]);
    const [currentSelectKey, setSurrentSelectKey] = useState('');
    const [dictList, setDictList] = useState([]);

    useEffect(() => {
      if(props.route.params.data){
        const orgDetail = props.route.params.data.selectedOrg;
        if(orgDetail){
          setOrgApplyType((old)=> { old.type = orgDetail.type; return old;})
          setOrgInfo(orgDetail)
          setFormValue({...formValue, activityId: orgDetail.id, activeDate:orgDetail.activeDate,topic:orgDetail.topic})
        }
      }
    }, [props.route]);
    useEffect(()=>{
      getDict();
    },[])
    const initData =  (formData, pageType = 'add') => {
      console.log('动态组件接到数据',pageType);
      setPageType(pageType);
      formData.duration = formData.duration?formData.duration+'分钟':''
      formData.integral = formData.integral?formData.integral+'分':''
      Storage.get('userInfo').then(userInfoDetail=>{
        formData.submitor = userInfoDetail.name;
        formData.department = userInfoDetail.departmentName
       })
      const date = new Date(formData.createTime);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      const hour = date.getHours();
      const minute = date.getMinutes();
      const second = date.getSeconds();
      const ms = date.getMilliseconds();
      const newtime = year + '/' + month + '/' + day + " " + hour + ":" + minute + ":" + second 
      formData.createTime = newtime
      setFormValue((old)=>{old = formData; return old;})
    };
    const pickerRef = useRef();
    // 点击进行选择时，改变展示的可选数据
    const onClickSelectButton = currentSelectKey => {
        // 设置当先进行选择的字段
        setSurrentSelectKey(currentSelectKey);
        // 上传附件
        if (currentSelectKey == 'upLoad') {
            setSelecteOption([
                { label: '选择图库', value: 'imageLibrary' },
                { label: '选择相机', value: 'camera' },
                { label: '选择文件', value: 'file' },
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
    // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    returnData,
    initData
  }));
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
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;
    // 请假类型
    if (!formValue.type) {
      Alert.alert('请选择活动类型');
      return false;
    }
    // 开始时间
    if (!formValue.activityId) {
      Alert.alert('请关联活动');
      return false;
    }
    return pass;
  };
  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {...formValue};
    return params;
  };
  if(pageType==='detail'){
    return (
        <ScrollView style={{paddingVertical: 10,paddingHorizontal: 15,backgroundColor: '#fff',}}>
          <DetailItem title='事项编号' detail={formValue.itemNo}></DetailItem>
          <DetailItem title='提交时间' detail={formValue.createTime}></DetailItem>
          <DetailItem title='提交人' detail={formValue.submitor}></DetailItem>
          <DetailItem title='所在部门' detail={formValue.department}></DetailItem>
          <DetailItem title='活动类型' detail={getDictName(dictList['partyLeaveType'],formValue.type)}></DetailItem>
          <View style={{flex: 1,marginVertical: 10,}}>
            <Text style={{fontSize: 14,color: '#666',marginRight: 24,width:80}}>关联活动</Text>
            <View style={{backgroundColor:'#FAFAFA',marginBottom:15,minHeight:71,marginTop:15}}>
                    <Text style={{paddingLeft:15,paddingTop:12, fontSize:14, color:'#101010'}}>{formValue.topic}</Text>
                    <Text style={{paddingLeft:15,paddingTop:10, fontSize:14, color:'#777777'}}>活动时间：{formValue.activeDate}</Text>
                  </View>  
          </View>
          <DetailItem title='请假事由' detail={formValue.reason}></DetailItem>
          <DetailItem title='附件说明' detail=''></DetailItem>
        </ScrollView>
        )
  } else{
    return (
        <ScrollView style={styles.container}>
            <View>
                <View style={styles.empty} />
                <View>
                    <FormSelectItem
                      data={orgApplyType}
                      items={dictWithLabel(dictList['partyLeaveType'])}
                      label="活动类型"
                      type="select"
                      require={true}
                      onChangeText={text => {
                          setFormValue({...formValue, type: text});
                          setOrgApplyType({type:text})
                      }}
                    />
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                  <View style={{flexDirection:'row'}}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>关联活动</Text><Text style={{ color: "red" }}>*</Text></View>
                    {formValue.type&&(<View style={{marginTop:8,marginRight:8}}>
                        <TouchableOpacity onPress={() => {navigationGo();}}
                            style={{ marginRight: 6,marginTop:2,borderWidth:1,borderColor:'#007FFF' }}
                        >
                            <Text style={{ color: '#007EFF',padding:3 }}>关联活动</Text>
                        </TouchableOpacity>
                    </View>)}
                    
                  </View>  
                  
                  {
                    (orgInfo.topic==''||orgInfo.topic==undefined)?'':
                    <View style={{backgroundColor:'#FAFAFA',marginLeft:15, marginBottom:15,marginRight:15,minHeight:71}}>
                    <Text style={{paddingLeft:15,paddingTop:12, fontSize:14, color:'#101010'}}>{orgInfo.topic}</Text>
                    <Text style={{paddingLeft:15,paddingTop:10, fontSize:14, color:'#777777'}}>活动时间：{orgInfo.activeDate}</Text>
                  </View>  
                  }
                  


                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>请假事由</Text></View>
                    <TextInput style={styles.inputArea} placeholderTextColor={"#9EA0A4"} placeholder='请填写' 
                      multiline={true}  onChangeText={text => {
                        setFormValue({...formValue, reason: text});
                    }}
                    ></TextInput>
                </View>


                {/* 附件说明 */}
                <TouchableOpacity
                    style={[styles.formItem, { marginTop: 10 }]}
                    onPress={() => onClickSelectButton('upLoad')}>
                    <Text style={styles.formItemTitleText}>说明附件</Text>
                    <Text style={styles.formItemValueTextNotHave}>请选择</Text>
                </TouchableOpacity>
                {/* 附件预览 start*/}
                <View style={[{ backgroundColor: 'white', paddingBottom: 10, marginBottom: 10 }]}>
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


            </View>

            {/* 表单end */}

            {/* 选择框，不用管 */}
            <View style={{ opacity: 0, height: 0, position: 'fixed', bottom: 0 }}>
                <Picker
                    ref={pickerRef}
                    onValueChange={itemValue => handleClickSelect(itemValue)}>
                    <Picker.Item
                        label=""
                        value=""
                        enabled={false}
                        style={{ opacity: 0, height: 0, position: 'fixed', bottom: 0 }}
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
                        style={{ opacity: 0, height: 0, position: 'fixed', bottom: 0 }}
                    />
                </Picker>
            </View>

        </ScrollView>

    )
  }
})

const styles = StyleSheet.create({
    empty: {
        height: 10
    },
    input: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        padding: 0

    },
    inputArea: {
        marginLeft: 15,
        marginBottom: 15,
        marginRight: 15,
        minHeight: 100,
        padding: 0,
        textAlignVertical: 'top',

    },
    label: {
        flexDirection: "row", alignItems: 'center', padding: 15, flex: 1
    },
    picker: {
        flexDirection: "row", alignItems: 'center'
    },

    background: {
        backgroundColor: 'white'
    },
    container: {
        flex: 1
    },
    editBtn: {
        height: 50,
        backgroundColor: 'white',
        shadowOpacity: 0.1,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#007EFF'
    },
    editBtnFont: {
        color: '#007EFF',
        fontSize: 15
    },
    lableFont: {
        color: '#000000',
        fontSize: 15
    },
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
})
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
  
export default PartyOrgApply;

