import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef,forwardRef,useImperativeHandle,useEffect } from 'react'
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
    const [dictList, setDictList] = useState([]);

    useEffect(() => {
      if(props.route.params.data){
        const orgDetail = props.route.params.data.selectedOrg;
        if(orgDetail){
          setOrgInfo(orgDetail)
          setFormValue({...formValue,type:orgDetail.type, activityId: orgDetail.id, activeDate:orgDetail.activeDate,topic:orgDetail.topic})
        }
      }
    }, [props.route.params]);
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
        </ScrollView>
        )
  } else{
    return (
        <ScrollView style={styles.container}>
            <View>
                <View style={styles.empty} />
                <View>
                    <FormSelectItem
                      data={formValue.type}
                      items={dictWithLabel(dictList['partyLeaveType'])}
                      label="活动类型"
                      type="select"
                      require={true}
                      onChangeText={text => {
                          setFormValue({...formValue, type: text});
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
                <View style={styles.empty} />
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

