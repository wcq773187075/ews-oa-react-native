import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef, forwardRef,useImperativeHandle,useEffect } from 'react'
import FormSelectItem from '../FormSelectItem';
import { apiGet, apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict';
import DetailItem from '../DetailItem';
import Toast from 'react-native-toast-hybrid';

const SchoolStatusApply = forwardRef((props, ref) => {
    const [formValue, setFormValue] = useState({
        fileList:[],
        applyType:'',
        grade:'',
        classId:'',//申请班级id
        className:'',//申请班级名称
        studentId:'',//学生id
        studentName:'',//学生姓名
        inSchool:'',//转入学校
        inClass:'',//转入班级
        outSchool:'',//转出学校
        outClass:'',//转出班级
        reason:''
    });
    const [pageType, setPageType] = useState('');
    const [gradeList,setGradeList] = useState([])
    const [classList,setClassList] = useState([])
    const [studentList,setStudentList] = useState([])
    const [dictList, setDictList] = useState([]);
    const [applyType,setApplyType]=useState('')
    const initData =  (formData, pageType = 'add') => {
        setPageType(pageType);
        setApplyType(formData.applyType)
        const date = new Date(formData.createTime);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        let hour = date.getHours();
        hour = hour<10?"0"+hour:hour
        let minute = date.getMinutes();
        minute = minute<10?"0"+minute:minute
        let second = date.getSeconds();
        second = second<10?"0"+second:second
        const newtime = year + '/' + month + '/' + day + " " + hour + ":" + minute + ":" + second 
        formData.createTime = newtime
        setFormValue((old)=>{old = formData; return old;})
      };
    const getDict = async () => {
        const dicts = await getDictValueList(['applyType'])
        setDictList(dicts);
      }
      const allGrade =()=>{
        apiGet(Api.moralEdu.noFinishedGrade).then((res)=>{
            if(res.data.success){
                let datas = [];
                datas = res.data.data;
                    datas.map((item)=>{
                        item.name=item.gradeName;
                        item.value = JSON.stringify(item)
                        return item;
                    });
                setGradeList(datas.sort((a,b)=>b.gradeNum-a.gradeNum));
            } else{
              Toast.error("年级信息获取异常")
              
            }
          })  
    }
    const gradeClass =(gradeId)=>{
        if(!gradeId)return;
        
        apiGet(Api.moralEdu.gradeClassById+gradeId).then((res)=>{
            if(res.data.success){
                let datass = [];
                datass = res.data.data;
                    datass.map((item)=>{
                        item.name=item.className;
                        item.value = JSON.stringify(item)
                        return item;
                    });
                
                setClassList(datass.sort((a,b)=>a.className-b.className));
            } else{
              Toast.error("班级信息获取异常")
            }
          })  
    }
    const classStudent=(id)=>{
        if(!id)return;
        const params={
            page:1,
            size:99,
            query:[{
                fieldName:'classId',
                operator:'EQ',
                value:id
            }]
        }
        apiPost(Api.moralEdu.classStudent, params).then((res)=>{
            if(res.data.success) {
                let datasss = [];
                datasss = res.data.data.result;
                    datasss.map((item)=>{
                        item.name=item.name;
                        item.value = JSON.stringify(item)
                        return item;
                    });
                setStudentList(datasss)
            }
        })
    }
    useEffect(()=>{
        getDict();
        allGrade();
    }, [])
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
    if (!formValue.applyType) {
        Toast.error('请填写申请类型');
  
        return false;
      }
    if (!formValue.grade) {
        Toast.error('请选择申请年级');
  
        return false;
      }
    if (!formValue.classId) {
      Toast.error('请选择申请班级');

      return false;
    }
    if (!formValue.studentName) {
      Toast.error('请选择学生姓名');
      return false;
    }
    if (!formValue.reason) {
        Toast.error('请输入转入理由');
        return false;
      }
    return pass;
  };
  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    console.log('2222222222222222222222222222'+JSON.stringify(formValue))
    const classInfo = JSON.parse(formValue.className)
    formValue.className = classInfo.className
    if(applyType==='out'){
      const studentInfo = JSON.parse(formValue.studentName)
      formValue.studentName = studentInfo.name
    }
    let params = {...formValue};
    return params;
  };
  function OutForm(){
    return (
        <View>
          <FormSelectItem
                      data={formValue.grade}
                      items={gradeList}
                      label="选择年级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={(text) => {
                        if(text!=null&&(text!='null')){
                            const obj = JSON.parse(text)
                            setFormValue({...formValue, classId: '', grade:text, studentId:'',className:null,studentName:null});
                            gradeClass(obj.id);
                        }
                      }}
                    />
                    <FormSelectItem
                      data={formValue.className}
                      items={classList}
                      label="选择班级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            const classInfo = JSON.parse(text);
                            setFormValue({...formValue, classId: classInfo.id, className:text, studentId:'',studentName:null});
                            classStudent(classInfo.id);
                        }
                      }}
                    />
                <FormSelectItem
                      data={formValue.studentName}
                      items={studentList}
                      label="学生姓名"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            const obj = JSON.parse(text)
                            setFormValue({...formValue, studentId: obj.id, studentName:text});
                        }
                      }}
                    />
                
        <FormSelectItem
                      data={formValue.inSchool}
                      label="转入学校"
                      type="text"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                            setFormValue({...formValue, inSchool: text});
                      }}
                    />
        <FormSelectItem
                      data={formValue.inClass}
                      label="转入班级"
                      type="text"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            setFormValue({...formValue, inClass: text});
                        }
                      }}
                    />

        
        <View style={[styles.background]}>
            <View style={[styles.label]}><Text style={styles.lableFont}>转出理由</Text><Text style={{ color: "red" }}>*</Text></View>
            <TextInput style={styles.inputArea} value={formValue.reason} placeholderTextColor={"#ccc"} placeholder='请填写' multiline={true}
                onChangeText={text => {
                    setFormValue({...formValue, reason: text});
                }}
            ></TextInput>
        </View>
        </View>
    )
  }
  function InForm(){
    return (
        <View>
<FormSelectItem
                      data={formValue.studentName}
                      label="学生姓名"
                      type="text"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            setFormValue({...formValue, studentName: text});
                        }
                      }}
                    />
<FormSelectItem
                      data={formValue.grade}
                      items={gradeList}
                      label="转入年级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={(text) => {
                        if(text!=null&&(text!='null')){
                            const obj = JSON.parse(text)
                            console.log('333333333333333333333'+text)
                            setFormValue({...formValue, classId: '', grade:text, className:null});
                            gradeClass(obj.id);
                        }
                      }}
                    />
                    <FormSelectItem
                      data={formValue.className}
                      items={classList}
                      label="转入班级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            const classInfo = JSON.parse(text);
                            setFormValue({...formValue, classId: classInfo.id, className:text, });
                            // classStudent(classInfo.id);
                        }
                      }}
                    />
            <FormSelectItem
                      data={formValue.outSchool}
                      label="转出学校"
                      type="text"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            setFormValue({...formValue, outSchool: text});
                        }
                      }}
                    />
                <FormSelectItem
                      data={formValue.outClass}
                      label="转出班级"
                      type="text"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&(text!='null')){
                            setFormValue({...formValue, outClass: text});
                        }
                      }}
                    />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>转入理由</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.inputArea} value={formValue.reason} placeholderTextColor={"#ccc"} placeholder='请填写' multiline={true}
                        onChangeText={text => {
                            setFormValue({...formValue, reason: text});
                        }}
                    ></TextInput>
                </View>

        </View>
    )
  }
  function OutItem(){
    return (
        <View>
        <DetailItem title='申请类型' detail={getDictName(dictList['applyType'], formValue.applyType)}></DetailItem>
                <DetailItem title='选择班级' detail={formValue.className}></DetailItem>
                <DetailItem title='学生姓名' detail={formValue.studentName}></DetailItem>
                <DetailItem title='转入学校' detail={formValue.inSchool}></DetailItem>
                <DetailItem title='转入班级' detail={formValue.inClass}></DetailItem>
                <DetailItem title='转出理由' detail={formValue.reason}></DetailItem>
                </View>
    )
  }
  function InItem(){
    return (
        <View>
            <DetailItem title='申请类型' detail={getDictName(dictList['applyType'], formValue.applyType)}></DetailItem>
            <DetailItem title='转入班级' detail={formValue.className}></DetailItem>
                <DetailItem title='学生姓名' detail={formValue.studentName}></DetailItem>
                <DetailItem title='转出学校' detail={formValue.outSchool}></DetailItem>
                <DetailItem title='转出班级' detail={formValue.outClass}></DetailItem>
                <DetailItem title='转入理由' detail={formValue.reason}></DetailItem>
        </View>
    )
  }
  if(pageType==='detail'){
    return (
        <ScrollView style={{paddingVertical: 10,paddingHorizontal: 15,backgroundColor: '#fff',}}>
          <DetailItem title='事项编号' detail={formValue.itemNo}></DetailItem>
          <DetailItem title='提交时间' detail={formValue.createTime}></DetailItem>
          <DetailItem title='提交人' detail={formValue.initName}></DetailItem>
          <DetailItem title='所在部门' detail={formValue.initDept}></DetailItem>
          
            {applyType==='out'&&<OutItem></OutItem>}
            {applyType==='in'&&<InItem></InItem>}
            
          
        </ScrollView>
        )
  } if(pageType=='add'){
    return (
        <ScrollView style={styles.container}>
            <View style={styles.empty} />
            <View>
              <FormSelectItem
                data={formValue.applyType}
                items={dictWithLabel(dictList['applyType'])}
                label="申请类型"
                type="select"
                require={true}
                spliteLine={true}
                onChangeText={(text) => {
                    setFormValue({...formValue, applyType:text,grade:null,className:null,studentName:null});
                    setApplyType(text)
                }}
              />
                {applyType==='out'&&<OutForm></OutForm>}
                {applyType==='in'&&<InForm></InForm>}
            </View>
            {/* -----------------------------------转出结束 */}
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
    inputText: {
        marginLeft: 47,
        marginRight: 15,
        padding: 0,
        minHeight:20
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
    label: {
        flexDirection: "row", alignItems: 'center', padding: 15, flex: 1,backgroundColor:'white'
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
        fontSize: 16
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
export default SchoolStatusApply;

