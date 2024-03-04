import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef, forwardRef,useImperativeHandle,useEffect, useReducer } from 'react'
import FormSelectItem from '../FormSelectItem';
import { apiGet, apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import { useNavigation } from '@react-navigation/native';
import DetailItem from '../../component/DetailItem';
import SpliteLine from '../SpliteLine';
import Toast from 'react-native-toast-hybrid';
const LaunchBreakApply = forwardRef((props, ref) => {
    const [formValue, setFormValue] = useState({
        fileList:[],
        grade:'',//申请年级
        classId:'',//申请班级id
        className:'',//申请班级名称
        studentIds:'',//学生id
        studentNames:'',//学生姓名
        applyDate:undefined,
    });
    const [gradeList,setGradeList] = useState([])
    const [pageType, setPageType] = useState('');
    const [classList,setClassList] = useState([])
    const [studentList,setStudentList] = useState([])
    const [selectedStudent, setSelectedStudent] = useState([])
    const [selectedName, setSelectedName] = useState('')
    const navigation = useNavigation();
    const studentNavigationGo=()=> {
        navigation.navigate("NoonBreakStudent",{students:studentList})
      }
    const initData =  (formData, pageType = 'add') => {
        setPageType(pageType);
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
    // const getDict = async () => {
    //     const dicts = await getDictValueList(['studentPosition', 'sex'])
    //     setDictList(dicts);
    //   }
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
        if(props.route.params.data){
            const students = props.route.params.data.selectedStudent;
            if(students) {
              setSelectedStudent(students);  
              setSelectedName((old)=>{
                  old = students.map((obj)=>{return obj.name}).join(",");
                  const name = old+""
                  return name;
              })
              setFormValue({...formValue, studentNames:students.map((obj)=>{return obj.name}).join(","), 
                  studentIds:students.map(obj=>{return obj.id}).join(",")
              });
            }
        }
        //getDict();
        allGrade();
    }, [props.route])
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
    if (!formValue.grade) {
        Toast.error('请选择申请年级');
  
        return false;
      }
    if (!formValue.classId) {
      Toast.error('请选择申请班级');

      return false;
    }
    if (!formValue.studentIds) {
      Toast.error('请选择学生姓名');

      return false;
    }
    
    return pass;
  };
  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    const classInfo = JSON.parse(formValue.className)
    formValue.className = classInfo.className
    let params = {...formValue};
    return params;
  };
  const navigationGo=()=> {
    navigation.navigate("NoonBreakPeople",{users:formValue.studentNames.split(",")})
  }
  if(pageType==='detail'){
    return (
        <ScrollView style={{paddingVertical: 10,paddingHorizontal: 15,backgroundColor: '#fff',}}>
          <DetailItem title='事项编号' detail={formValue.itemNo}></DetailItem>
          <DetailItem title='提交时间' detail={formValue.createTime}></DetailItem>
          <DetailItem title='提交人' detail={formValue.initName}></DetailItem>
          <DetailItem title='所在部门' detail={formValue.initDept}></DetailItem>
          <DetailItem title='申请班级' detail={formValue.className}></DetailItem>
          
          <View style={{flex: 1,flexDirection: 'row',justifyContent: 'flex-start',alignItems: 'flex-start',marginVertical: 10}}>
            <Text style={{fontSize: 14,color: '#666',marginRight: 24,width:80,fontSize:14,color:'#666'}}>申请学生</Text>
            <View style={{flexDirection:'row',alignItems:'center'}}>
                <Text style={{fontSize: 14,color: '#000',lineHeight:21,fontSize:14,color:'#000'}}>{formValue.studentNames.split(",").length+'个'}</Text>
                <TouchableOpacity onPress={()=>{navigationGo()}}>
                    <Text style={{color:'#007FFF',fontSize:14}}>  名单</Text>
                </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        )
  } if(pageType=='add'){
    return (
        <ScrollView style={styles.container}>
            <View style={styles.empty} />
            <View>  
                <FormSelectItem
                      data={formValue.grade}
                      items={gradeList}
                      label="申请年级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={(text) => {
                        if(text!=null&&text!='null'){
                            const obj = JSON.parse(text)
                            setFormValue({...formValue, classId: '', grade:text, studentId:'',className:null,studentNames:'',selectedName:null});
                            gradeClass(obj.id);
                            setSelectedStudent([]);
                        }
                      }}
                    />
                    <FormSelectItem
                      data={formValue.className}
                      items={classList}
                      label="申请班级"
                      type="select"
                      require={true}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null&&text!='null'){
                            const classInfo = JSON.parse(text);
                            setFormValue({...formValue, classId: classInfo.id, className:text, studentId:'',studentNames:'',selectedName:null});
                            classStudent(classInfo.id);
                            setSelectedStudent([]);
                        }
                      }}
                    />
                <View style={{flexDirection: "row", alignItems: 'center', paddingLeft:15, flex: 1,backgroundColor:'white',minHeight:50}}>
                    <View style={{ marginRight: 30, flexDirection: "row", }}>
                        <Text style={styles.lableFont}>申请学生</Text><Text style={{ color: "red" }}>{require ? '*' : ''}</Text>
                    </View>
                    {selectedStudent.length==0&&(<View style={{flexDirection: "row", alignItems: 'center', flex: 1,minHeight:30}}>
                            <TouchableOpacity style={{ padding: Platform.OS=='ios'?15:10,flex:1,fontSize:15, color:'black'}}
                                onPress={()=>{studentNavigationGo()}}>
                                <Text style={{color:'#ccc',paddingLeft:4}}>请选择</Text>
                            </TouchableOpacity>
                        {/* <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text> */}
                    </View>)}
                    {selectedStudent.length>0&&(<View style={{flexDirection: "row", alignItems: 'center', flex: 1,minHeight:30}}>
                        <TextInput editable={false} style={{color:'black',paddingLeft:15}} value={selectedName}></TextInput>
                    </View>)}
                    
                </View>
                <SpliteLine style={{paddingLeft: 16,paddingRight: 16}}></SpliteLine>
                <FormSelectItem
                    data={undefined}
                    items={{}}
                    label="申请日期"
                    type="date"
                    format='yyyy-MM-dd'
                    dateMode='date'
                    require={true}
                    spliteLine={true}
                    onChangeText={text => {
                      let date = new Date();
                      date = text;
                      setFormValue({...formValue, applyDate: date.toLocaleDateString()});
                    }}
                />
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
        marginLeft: 46,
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
export default LaunchBreakApply;

