import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Button } from 'react-native'
import React, { useState, useRef, forwardRef, useImperativeHandle } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem';
import { Picker } from '@react-native-picker/picker';
import { getCameraOrImage, getFile, getDate } from '../../../component/upLoadFile';
import {Badge, Icon} from 'react-native-paper';

export default function ReportWrite({  }) {
    const sex = [
        { label: '男', value: '男' },
        { label: '女', value: '女' },]
    const [data, setData] = useState({ type: '', date: '2024-01-01 11:11' });

    const handleSubmit = () => {
        Alert.alert("提示", "确认要保存?", [
            { text: '确认', onPress: () => console.log('确认') },
            { text: '取消', onPress: () => console.log('取消') },
        ])
        // console.log(formData);  
        // 在这里处理表单提交逻辑，例如发送请求到服务器  
    };

    // 附件上传-----------
    const [formValue, setFormValue] = useState({
        day: '',
        remark: '',
        fileList: [],
    });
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
                    onPress: () => { },
                    style: 'default',
                },
            ]);
        }
    };
    // 将ref绑定到组件的某个属性上
    // useImperativeHandle(ref, () => ({
    //     returnData,
    // }));

    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.empty} />
                <ClassWorkUploadSelectItem data={data} items={sex} label='汇报形式' type='select' require={true} />
                <View style={styles.empty} />
                <ClassWorkUploadSelectItem data={data} items={sex} label='汇报人员' type='select' require={true} />
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>今日工作总结</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}></TextInput>
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>明日工作计划</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}></TextInput>
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>其它事项</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}></TextInput>
                </View>
                <View style={styles.empty} />
                {/* 附件说明 */}
                <TouchableOpacity
                    style={[styles.formItem]}
                    onPress={() => onClickSelectButton('upLoad')}>
                    <Text style={styles.formItemTitleText}>说明附件</Text>
                    <Text style={styles.formItemValueTextNotHave}>请选择</Text>
                </TouchableOpacity>
                {/* 附件预览 start*/}
                <View style={[{ backgroundColor: 'white', marginBottom: 10 }]}>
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

                {/* 汇报给 */}
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text><Text style={{ color: "red" }}>*</Text></View>
                    <View style={styles.userList}>
                        <View style={stylesPeopleItem.container}>
                            <View style={stylesPeopleItem.icon}>
                                <Text style={stylesPeopleItem.iconContent}>U</Text>
                            </View>
                            <Text
                                style={stylesPeopleItem.name}
                                numberOfLines={1}
                                ellipsizeMode="tail">
                                张三丰
                            </Text>
                            {/* 关闭按钮 */}
                            <TouchableOpacity style={stylesPeopleItem.close} onPress={() => { }}>
                                <Icon source="close" color="#666666" size={16} />
                            </TouchableOpacity>
                        </View>
                    
                        <TouchableOpacity activeOpacity={0.5} style={stylesAddButton.container} onPress={()=>{}}>
                            <Icon source="plus" color="#0079F6" size={20} />
                        </TouchableOpacity>
                    </View>

                </View>

            </ScrollView>



            <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>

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

        </SafeAreaView>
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
        color: '#007EFF',
        elevation: 4,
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
    userList:{
        display:'flex',
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap:'wrap',
        paddingBottom:5
    }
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
        marginBottom:5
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
const stylesPeopleItem = StyleSheet.create({
    container: {
        maxWidth: 200,
        backgroundColor: '#f0f0f0',
        height: 34,
        lineHeight: 34,
        marginTop: 6,
        marginLeft: 6,
        paddingHorizontal:5,
        paddingVertical:2,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
    },
    icon: {
        marginLeft: 4,
        height: 24,
        lineHeight: 24,
        width: 24,
        backgroundColor: '#0079f6',
        borderRadius: 3,
        flexShrink: 0,
    },
    iconContent: {
        fontFamily: 'iconfont',
        height: 24,
        lineHeight: 24,
        color: 'white',
        width: 24,
        textAlign: 'center',
    },
    name: {
        marginLeft: 10,
        marginRight: 10,
        color: '#101010',
        height: 30,
        lineHeight: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 120,
    },
    close: {
        height: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,

    },
});
const stylesAddButton = StyleSheet.create({
    container: {
      height: 34,
      lineHeight: 34,
      width: 34,
      backgroundColor: '#dfefff',
      marginTop: 6,
      marginLeft: 6,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
