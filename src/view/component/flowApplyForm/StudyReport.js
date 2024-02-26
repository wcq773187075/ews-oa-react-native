import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState, useRef, forwardRef,useImperativeHandle } from 'react'
import { getDictValueList, dictWithLabel, getDictName } from '../../../request/api/dict';
import FormSelectItem from '../FormSelectItem';
import DetailItem from '../DetailItem';
import Storage from '../../../Storage';

const StudyReport = forwardRef((props, ref) => {
    const [formValue, setFormValue] = useState({
        fileList: [],//文件列表
        title:'',//上报标题
        type: undefined, //学习类型
        duration: '', //学习时长
        integral: '',//获得积分
        note: '', //备注说明
      });
    const [pageType, setPageType] = useState('add');
    const [dictList, setDictList] = useState([]);
    /**
     * 该方法是必须暴露出来
     * @param formData 流程中的processVars中的数据
     * @param pageType 页面状态
     */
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
    const hourr = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    
    const newtime = year + '/' + month + '/' + day + " " + hourr + ":" + minute + ":" + second 
    formData.createTime = newtime   
    setFormValue((old)=>{old = formData; return old;})
  };
    useEffect(()=>{
        getDict();
    },[])
    const getDict = async () => {
        const dicts = await getDictValueList(['partyStudyType'])
        setDictList(dicts);
      }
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
    if (!formValue.title) {
      Alert.alert('请填写上报标题');
      return false;
    }
    // 开始时间
    if (!formValue.type) {
      Alert.alert('请选择学习类型');
      return false;
    }
    //学习时长
    if (!formValue.duration) {
      Alert.alert('请填写学习时长');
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
          <DetailItem title='学习类型' detail={getDictName(dictList['partyStudyType'], formValue.type)}></DetailItem>
          <DetailItem title='学习时长' detail={formValue.duration}></DetailItem>
          <DetailItem title='获得积分' detail={formValue.integral}></DetailItem>
        </ScrollView>
        )
  } else{
    return (
        <ScrollView style={styles.container}>
            <View style={styles.empty} />
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>上报标题</Text><Text style={{ color: "red" }}>*</Text></View>
                <TextInput style={styles.input} 
                    placeholder='请填写' placeholderTextColor={"#9EA0A4"}
                    onChangeText={text => {
                        setFormValue({...formValue, title: text});
                    }}
                ></TextInput>
            </View>
            <View style={styles.empty} />
            <View>
                <FormSelectItem
                    data={formValue.type}
                    items={dictWithLabel(dictList['partyStudyType'])}
                    label="学习类型"
                    type="select"
                    require={true}
                    spliteLine={true}
                    onChangeText={text => {
                        setFormValue({...formValue, type: text});
                    }}
                />
                <FormSelectItem
                    data={undefined}
                    items={{}}
                    label="学习时长"
                    rightLabel="分钟"
                    type="num"
                    spliteLine={true}
                    require={true}
                    onChangeText={text => {
                        setFormValue({...formValue, duration: text});
                    }}
                    />
                <FormSelectItem
                    data={undefined}
                    items={{}}
                    label="获得积分"
                    rightLabel="分"
                    type="num"
                    require={false}
                    onChangeText={text => {
                        setFormValue({...formValue, integral: text});
                    }}
                />      
            </View>
            <View style={styles.empty} />
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>备注说明</Text></View>
                <TextInput style={styles.inputArea} placeholderTextColor={"#9EA0A4"} 
                    placeholder='请填写' multiline={true}  
                    onChangeText={text => {
                        setFormValue({...formValue, note: text});
                    }}
                >
                </TextInput>
            </View>
            <View style={styles.empty} />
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
  
export default StudyReport;

