import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef, forwardRef,useImperativeHandle,useEffect } from 'react'
import { Picker } from '@react-native-picker/picker';
import { getFile, getCameraOrImage,upLoadFile } from '../upLoadFile';
import FormSelectItem from '../FormSelectItem';
import { apiGet, apiPost } from '../../../request/http';
import Api from '../../../request/api/Api';
import { dictWithLabel, getDictValueList,getDictName } from '../../../request/api/dict';
import {Icon} from 'react-native-paper';
import DetailItem from '../DetailItem';
import Storage from '../../../Storage';


const FundApply = forwardRef((props, ref) => {
    const [formValue, setFormValue] = useState({
        fileList:[],
        project:'',//申请项目
        grade:'',//申请年级
        classId:'',//申请班级id
        className:'',//申请班级名称
        studentId:'',//学生id
        studentName:'',//学生姓名
        studentSex:'',//性别
        studentPosition:'',//职务
        studentDesc:''//介绍
    });
    const [pageType, setPageType] = useState('add');
    const [gradeList,setGradeList] = useState([])
    const [classList,setClassList] = useState([])
    const [studentList,setStudentList] = useState([])
    const [selectedValue, setSelectedValue] = useState(null);
    const [selecteOption, setSelecteOption] = useState([]);
    const [currentSelectKey, setSurrentSelectKey] = useState('');
    const [dictList, setDictList] = useState([]);
    const pickerRef = useRef();
    const initData =  (formData, pageType = 'add') => {
        console.log('动态组件接到数据',pageType);
        setPageType(pageType);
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
    const getDict = async () => {
        const dicts = await getDictValueList(['studentPosition', 'sex'])
        setDictList(dicts);
      }
      const allGrade =()=>{
        apiGet(Api.moralEdu.noFinishedGrade).then((res)=>{
            if(res.data.success){
                let datas = [];
                datas = res.data.data;
                    datas.map((item)=>{
                        item.label=item.gradeName;
                        item.value = JSON.stringify(item)
                        return item;
                    });
                setGradeList(datas.sort((a,b)=>b.gradeNum-a.gradeNum));
            } else{
              Alert.alert("年级信息获取异常")
              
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
                        item.label=item.className;
                        item.value = JSON.stringify(item)
                        return item;
                    });
                
                setClassList(datass.sort((a,b)=>a.className-b.className));
            } else{
              Alert.alert("班级信息获取异常")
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
                        item.label=item.name;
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
    // 点击进行选择时，改变展示的可选数据
    const onClickSelectButton = currentSelectKey => {
        console.log('点击了选择按钮');
        // 设置当先进行选择的字段
        setSurrentSelectKey(currentSelectKey);
        // 上传附件
        if (currentSelectKey == 'upLoad') {
            setSelecteOption([
                { label: '选择图库', value: 'imageLibrary' },
                { label: '选择相机', value: 'camera' },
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
        }
    };

    // 相机\选择照片
    const handleImagePicker = async type => {
        const fileData = await getCameraOrImage(type);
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
                    onPress: () => { },
                    style: 'default',
                },
            ]);
        }
    };
    // 暴露的方法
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
    if (!formValue.project) {
        Alert.alert('请填写申请项目');
  
        return false;
      }
    if (!formValue.grade) {
        Alert.alert('请选择申请年级');
  
        return false;
      }
    if (!formValue.classId) {
      Alert.alert('请选择申请班级');

      return false;
    }
    if (!formValue.studentName) {
      Alert.alert('请选择学生姓名');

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
    const studentInfo = JSON.parse(formValue.studentName)
    formValue.studentName = studentInfo.name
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
          <DetailItem title='申请项目' detail={formValue.project}></DetailItem>
          <DetailItem title='申请班级' detail={formValue.className}></DetailItem>
          <DetailItem title='申请学生' detail={formValue.studentName}></DetailItem>
          <DetailItem title='学生性别' detail={getDictName(dictList['sex'], formValue.studentSex)}></DetailItem>
          <DetailItem title='学生职务' detail={getDictName(dictList['studentPosition'],formValue.studentPosition)}></DetailItem>
          <DetailItem title='学生介绍' detail={formValue.studentDesc}></DetailItem>
          <DetailItem title='附件说明' detail=''></DetailItem>
        </ScrollView>
        )
  } else{
    return (
        <ScrollView style={styles.container}>
            <View style={styles.empty} />
            <View>
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>申请项目</Text><Text style={{ color: "red" }}>*</Text></View>
                <TextInput style={styles.input} 
                    placeholder='请填写' placeholderTextColor={"#9EA0A4"}
                    onChangeText={text => {
                        setFormValue({...formValue, project: text});
                    }}
                ></TextInput>
            </View>
            <View style={styles.empty} />
            <FormSelectItem
                      data={formValue.grade}
                      items={gradeList}
                      label="申请年级"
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
                      label="申请班级"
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
                            setFormValue({...formValue, studentId: obj.id, studentName:text, studentSex:obj.sex, studentPosition:obj.position});
                        }
                            
                      }}
                    />
                <FormSelectItem
                      data={getDictName(dictList['sex'],formValue.studentSex)}
                      items={dictWithLabel(dictList['sex'])}
                      label="学生性别"
                      type="show"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                      }}
                    />
                
                <FormSelectItem
                      data={getDictName(dictList['studentPosition'],formValue.studentPosition)}
                      label="班级职务"
                      type="show"
                      require={false}
                      spliteLine={true}
                      onChangeText={text => {
                        if(text!=null){
                        }
                      }}
                    />
            </View>
            <View style={styles.empty} />
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>学生介绍</Text></View>
                <TextInput style={styles.inputArea} placeholderTextColor={"#9EA0A4"} placeholder='请填写' multiline={true}
                    onChangeText={text => {
                        setFormValue({...formValue, studentDesc: text});
                    }}
                ></TextInput>
            </View>

            <TouchableOpacity
                style={[styles.formItem, { marginTop: 10 }]}
                onPress={() => onClickSelectButton('upLoad')}>
                <Text style={styles.formItemTitleText}>说明附件</Text>
                <Text style={styles.formItemValueTextNotHave}>请选择</Text>
            </TouchableOpacity>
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
    inputText: {
        marginLeft: 47,
        marginRight: 15,
        padding: 0,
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
export default FundApply;

