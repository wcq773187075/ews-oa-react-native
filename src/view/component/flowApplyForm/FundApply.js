import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, useRef, forwardRef,useImperativeHandle } from 'react'
import SpliteLine from '../SpliteLine';
import ClassWorkUploadSelectItem from '../../moralEdu/component/ClassWorkUploadSelectItem';
import { Picker } from '@react-native-picker/picker';
import { getFile, getCameraOrImage } from '../upLoadFile';

const FundApply = forwardRef((props, ref) => {
    const [formValue, setFormValue] = useState({
        day: '',
        remark: '',
        fileList: [],
    });
    const sex = [
        { label: '男', value: '男' },
        { label: '女', value: '女' },]
    const [testData, setTestData] = useState({ type: '', date: '2024-01-01 11:11' });
    const [selectedValue, setSelectedValue] = useState(null);
    const [selecteOption, setSelecteOption] = useState([]);
    const [currentSelectKey, setSurrentSelectKey] = useState('');
    const pickerRef = useRef();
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
        console.log("rrrrrrrrr")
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
    if (!formValue.leaveType) {
      Alert.alert('请选择请假类型');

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
    // 请假时长
    if (!formValue.duration) {
      Alert.alert('请填写请假时长');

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
    return (
        <ScrollView style={styles.container}>
            <View style={styles.empty} />
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>申请项目</Text><Text style={{ color: "red" }}>*</Text></View>
                <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"}></TextInput>
            </View>
            <View style={styles.empty} />
            <View>
                <ClassWorkUploadSelectItem data={testData} items={sex} label='申请班级' type='select' require={true} />
                <SpliteLine />
                <ClassWorkUploadSelectItem data={testData} items={sex} label='学生姓名' type='select' require={true} />
                <SpliteLine />
                <ClassWorkUploadSelectItem data={testData} items={sex} label='学生性别' type='select' require={true} />
                <SpliteLine />
                <View style={[styles.background]}>
                    <View style={[styles.label]}>
                        <Text style={styles.lableFont}>班级职务</Text>
                        <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#ccc"} multiline={true} ></TextInput>
                    </View>
                </View>
            </View>
            <View style={styles.empty} />
            <View style={[styles.background]}>
                <View style={[styles.label]}><Text style={styles.lableFont}>学生介绍</Text><Text style={{ color: "red" }}>*</Text></View>
                <TextInput style={styles.inputArea} placeholderTextColor={"#9EA0A4"} placeholder='请填写' multiline={true}  ></TextInput>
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
})

const styles = StyleSheet.create({
    empty: {
        height: 10
    },
    input: {
        marginLeft: 15,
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

export default FundApply;

