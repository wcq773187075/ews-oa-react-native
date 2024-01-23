import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,Button } from 'react-native'
import React, { useState, useRef } from 'react'
import {Badge, Icon} from 'react-native-paper';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem'
import { Picker } from '@react-native-picker/picker';
import {
    upLoadFile,
    getCameraOrImage,
    getFile,
} from '../../../component/upLoadFile';

const PartyOrgApply = ({navigation}) => {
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
    
    return (
        <ScrollView style={styles.container}>
            <View>
                <View style={styles.empty} />
                <View>
                    <ClassWorkUploadSelectItem data={testData} items={sex} label='活动类型' type='select' require={true} />
                </View>
                <View style={styles.empty} />
                <View style={[styles.background,{flexDirection:'row'}]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>关联活动</Text><Text style={{ color: "red" }}>*</Text></View>
                    <View style={{marginTop:8,marginRight:8}}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate("Home")}
                            style={{ marginRight: 6,marginTop:3,borderWidth:1,borderColor:'#007FFF' }}
                        >
                            <Text style={{ color: '#007EFF',padding:5 }}>关联活动</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>请假事由</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.inputArea} placeholderTextColor={"#9EA0A4"} placeholder='请填写' multiline={true}  ></TextInput>
                </View>
                <View style={styles.empty} />
                <ClassWorkUploadSelectItem data={testData} items={sex} label='紧急程度' type='select' require={true} />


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

