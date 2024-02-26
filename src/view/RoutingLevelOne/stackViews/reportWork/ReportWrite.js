import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Button } from 'react-native'
import React, { useState, useRef, forwardRef, useImperativeHandle, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ClassWorkUploadSelectItem from '../../../moralEdu/component/ClassWorkUploadSelectItem';
import { Picker } from '@react-native-picker/picker';
import { getCameraOrImage, getFile, getDate } from '../../../component/upLoadFile';
import { Badge, Icon } from 'react-native-paper';

import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { apiGet, apiPost } from '../../../../request/http';
import EditPicker from '../../../component/picker/EditPicker';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../../request/api/Api';
import UploadFileView from '../../../component/UploadFileView';

export default function ReportWrite({ navigation, route }) {

    // 字典
    const [dictList, setDictList] = useState([]);
    const getDict = async () => {
        const dicts = await getDictValueList(["reportWay", "reportTemplate"])
        setDictList(dicts);
    }
    useEffect(() => {
        getDict()
        getApplyUser()
    }, [])
    // 获取汇报形式对应的汇报人员或组织
    const [applyUser, setApplyUser] = useState({})
    const getApplyUser = () => {
        apiGet(Api.report.reportUser).then(res => {
            if (res.data.success) {
                console.log(res.data.data.data)
                let data = res.data.data.data
                setApplyUser(data)
            } else {
                Alert.alert('提示', '获取信息失败', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);

            }
        })
    }
    // 
    const [form, setForm] = useState({
        attachments: [], otherItem: '', receiverIds: [], reportTemplate: '', reportway: '',
        reporterId: '', reporterName: '', workPlan: '', workSummary: ''
    })

    useEffect(() => {
        console.log('获取到用户部门信息：', applyUser)
        if (form.reportWay === '0') {
            // 个人
            console.log('汇报形式变化', form.reportWay)
            setForm({ ...form, reporterName: applyUser.userInfo.name, reporterId: applyUser.userInfo.id })
        } else if (form.reportWay === '1') {
            // 部门
            console.log('汇报形式变化', form.reportWay)
            setForm({ ...form, reporterName: applyUser.userInfo.departmentName, reporterId: applyUser.userInfo.departmentId })
        }
    }, [form.reportWay])

    // 记录必填项，给提示
    const [isReportWay, setIsReportWay] = useState(false)
    const [isReporterName, setIsReporterName] = useState(false)
    const [isWorkSummary, setIsWorkSummary] = useState(false)
    const [isUserList, setIsUserList] = useState(false)
    // 工作模板类型（今日/明日、本周/下周、本月/下月）
    const [nowTemplateName, setNowTemplateName] = useState('')
    const [nextTemplateName, setNextTemplateName] = useState('')
    // 选择人员后进行人员展示
    const [userList, setUserList] = useState([])
    const [reportTemplate, setReportTemplate] = useState()
    useEffect(() => {
        if (reportTemplate === '0') {
            setNowTemplateName('今日')
            setNextTemplateName('明日')
        } else if (reportTemplate === '1') {
            setNowTemplateName('本周')
            setNextTemplateName('下周')
        } else if (reportTemplate === '2') {
            setNowTemplateName('本月')
            setNextTemplateName('下月')
        }
        setForm({ ...form, reportTemplate: reportTemplate })
    }, [reportTemplate])
    /**
    * 选择人员返回页面时，获取人员数据
    */
    useEffect(() => {
        // 从多模块页面选择
        if (route.params.from == 'ReportTag') {
            console.log('收到的reportTemplate：', route.params.reportTemplate)
            setReportTemplate(route.params.reportTemplate)
        }

        // 如果是从选择人员页面返回
        if (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch') {
            console.log('传回的数据：', route.params.data.userList);
            let data = [...route.params.data.userList]
            // setUserList(data)
            console.log('原来的userList:', userList)
            console.log('userList长度：', userList.length)
            if (userList.length === 0) {
                let newAddUserList = []
                newAddUserList.push(data[0])
                setUserList([...newAddUserList])
            } else {

                // 合并数组并去重  
                // 使用 Set 来存储唯一的 id  
                const uniqueIds = new Set();
                let oldData = [...userList]
                const mergedArray = oldData.concat(data).filter(obj => {
                    // 如果对象的 id 不在 Set 中，则添加到 Set 并返回 true，表示保留该对象  
                    if (!uniqueIds.has(obj.id)) {
                        uniqueIds.add(obj.id);
                        return true;
                    }
                    // 如果对象的 id 已经在 Set 中，则返回 false，表示去除该对象  
                    return false;
                });
                console.log(mergedArray);
                setUserList([...mergedArray])
            }
        }
    }, [route.params]);
    useEffect(() => {
        console.log('userList:', userList)
        // form.receiverIds
        let data = [...userList]
        let ids = [...new Set(data.map(obj => { return obj.id }))]
        console.log('汇报给ids：', ids)
        setForm({ ...form, receiverIds: ids })
    }, [userList])
    // 删除汇报用户
    const removeUser = (data) => {
        // 使用 filter() 方法移除指定 id 的对象  
        let oldData = [...userList]
        const updatedArray = oldData.filter(obj => obj.id !== data.id);
        setUserList([...updatedArray])
    }
    // 提交
    const handleSubmit = () => {
        if (!form.reportWay) { setIsReportWay(true) } else { setIsReportWay(false) }
        if (!form.reporterName) { setIsReporterName(true) } else { setIsReporterName(false) }
        if (!form.workSummary) { setIsWorkSummary(true) } else { setIsWorkSummary(false) }
        if (userList.length == 0) { setIsUserList(true) } else { setIsUserList(false) }

        if (form.reportWay && form.reporterName && form.workSummary && userList.length > 0) {
            // 在这里处理表单提交逻辑，例如发送请求到服务器  
            Alert.alert("提示", "确认要保存?", [
                {
                    text: '确认', onPress: () => {
                        console.log('确认')
                        console.log('提交的数据：', form)
                        // apiPost(Api.report.reportSubmit, form).then(res => {
                        //     if (res.data.success) {
                        //         // 跳转详情页
                        //         console.log('提交成功')
                        //         navigation.navigate('ReportTag')
                        //     } else {
                        //         Alert.alert("提示", "提交失败?", [
                        //             {
                        //                 text: '确认', onPress: () => { }
                        //             }
                        //         ])
                        //     }
                        // })
                    }
                },
                { text: '取消', onPress: () => console.log('取消') },
            ])
        }
        // console.log('提交的数据', form);
        // console.log('汇报类型：',reportTemplate)

    };



    // // 附件上传-----------
    // const [formValue, setFormValue] = useState({
    //     day: '',
    //     remark: '',
    //     fileList: [],
    // });
    // const [selectedValue, setSelectedValue] = useState(null);
    // const [selecteOption, setSelecteOption] = useState([]);
    // const [currentSelectKey, setSurrentSelectKey] = useState('');
    // const pickerRef = useRef();
    // // 点击进行选择时，改变展示的可选数据
    // const onClickSelectButton = currentSelectKey => {
    //     // 设置当先进行选择的字段
    //     setSurrentSelectKey(currentSelectKey);
    //     // 上传附件
    //     if (currentSelectKey == 'upLoad') {
    //         setSelecteOption([
    //             { label: '选择图库', value: 'imageLibrary' },
    //             { label: '选择相机', value: 'camera' },
    //             { label: '选择文件', value: 'file' },
    //         ]);
    //     }

    //     pickerRef.current.focus();
    // };
    // // 完成选择时，根据不同的结果做不同的处理
    // const handleClickSelect = value => {
    //     setSelectedValue(value);
    //     // 上传附件
    //     if (currentSelectKey == 'upLoad') {
    //         handleSelectUploadFile(value);
    //     }
    // };

    // // 处理选择上传附件后的逻辑
    // const handleSelectUploadFile = value => {
    //     if (value == 'camera') {
    //         handleImagePicker('camera');
    //     } else if (value == 'imageLibrary') {
    //         handleImagePicker('imageLibrary');
    //     } else if (value == 'file') {
    //         pickDocument();
    //     }
    // };

    // // 相机\选择照片
    // const handleImagePicker = async type => {
    //     const fileData = await getCameraOrImage(type);
    //     if (fileData.status == 'success') {
    //         fileUploadHandle(fileData.result.formData, fileData.result.fileInfo);
    //     }
    // };
    // // 移除文件
    // const removeFile = file => {
    //     let resultFileList = formValue.fileList.filter(item => {
    //         return item.file != file.file;
    //     });
    //     setFormValue({
    //         ...formValue,
    //         fileList: [...resultFileList],
    //     });
    // };
    // // 选择文件
    // const pickDocument = async () => {
    //     const fileData = await getFile();
    //     if (fileData.status == 'success') {
    //         fileUploadHandle(fileData.result.formData, fileData.result.fileInfo);
    //     }
    // };

    // // 上传文件
    // const fileUploadHandle = async (formData, file) => {
    //     const data = await upLoadFile(formData);
    //     if (data.status == 'success') {
    //         setFormValue({
    //             ...formValue,
    //             fileList: [
    //                 ...formValue.fileList,
    //                 {
    //                     ...file,
    //                     path: data.result.path,
    //                     file: data.result.file,
    //                 },
    //             ],
    //         });
    //     } else {
    //         Alert.alert('提示', '上传失败', [
    //             {
    //                 text: '确定',
    //                 onPress: () => { },
    //                 style: 'default',
    //             },
    //         ]);
    //     }
    // };
    // // 将ref绑定到组件的某个属性上
    // // useImperativeHandle(ref, () => ({
    // //     returnData,
    // // }));


    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.empty} />
                <ClassWorkUploadSelectItem data={form.reportWay} items={dictWithLabel(dictList['reportWay'])} onChange={(value) => { setForm({ ...form, reportWay: value }) }} label='汇报形式' type='select' require={true} />
                {isReportWay && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请选择汇报形式</Text>}
                <View style={styles.empty} />
                <View style={{ display: 'flex', flexDirection: 'row', paddingVertical: 15, backgroundColor: '#fff' }}>
                    <View style={{ display: 'flex', flexDirection: 'row', paddingLeft: 15 }}><Text style={{ fontSize: 15, color: '#000000' }}>汇报人员</Text><Text style={{ color: '#ff0000' }}>*</Text></View>
                    <Text style={{ paddingLeft: 40, fontSize: 15, color: '#000' }}>{form.reporterName}</Text>
                </View>
                {isReporterName && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请填写汇报人员</Text>}
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>{nowTemplateName}工作总结</Text><Text style={{ color: "red" }}>*</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                        onChangeText={workSummary => setForm({ ...form, workSummary: workSummary })} value={form.workSummary}
                    ></TextInput>
                </View>
                {isWorkSummary && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请填写{nowTemplateName}工作总结</Text>}
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>{nextTemplateName}工作计划</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                        onChangeText={workPlan => setForm({ ...form, workPlan: workPlan })} value={form.workPlan}
                    ></TextInput>
                </View>
                <View style={styles.empty} />
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>其它事项</Text></View>
                    <TextInput style={styles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                        onChangeText={otherItem => setForm({ ...form, otherItem: otherItem })} value={form.otherItem}
                    ></TextInput>
                </View>
                <View style={styles.empty} />
                {/* 附件说明 */}

                <UploadFileView onSuccess={(val) => {
                    console.log('接收到的val:',val)
                    let files = val.map(e => { return e.file });    
                    console.log('files数据：',files)
                    setFormState({ ...form,attachments: files})
                }}></UploadFileView>

                {/* <TouchableOpacity
                    style={[styles.formItem]}
                    onPress={() => onClickSelectButton('upLoad')}>
                    <Text style={styles.formItemTitleText}>说明附件</Text>
                    <Text style={styles.formItemValueTextNotHave}>请选择</Text>
                </TouchableOpacity> */}
                {/* 附件预览 start*/}
                {/* <View style={[{ backgroundColor: 'white', marginBottom: 10 }]}>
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

                {/* 汇报给 */}
                <View style={[styles.background]}>
                    <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text><Text style={{ color: "red" }}>*</Text></View>
                    <View style={styles.userList}>
                        {
                            userList && userList.map(item => {
                                return <View style={stylesPeopleItem.container} key={item.id}>
                                    <View style={stylesPeopleItem.icon}>
                                        <Text style={stylesPeopleItem.iconContent}>U</Text>
                                    </View>
                                    <Text
                                        style={stylesPeopleItem.name}
                                        numberOfLines={1}
                                        ellipsizeMode="tail">
                                        {item.title}
                                    </Text>
                                    {/* 关闭按钮 */}
                                    <TouchableOpacity style={stylesPeopleItem.close} onPress={() => { removeUser(item) }}>
                                        <Icon source="close" color="#666666" size={16} />
                                    </TouchableOpacity>
                                </View>
                            })
                        }

                        <TouchableOpacity activeOpacity={0.5} style={stylesAddButton.container} onPress={() => {
                            navigation.navigate('SelectPersonnelCommon', {
                                from: 'ReportWrite',
                            });
                        }}>
                            <Icon source="plus" color="#0079F6" size={20} />
                        </TouchableOpacity>
                    </View>
                </View>
                {isUserList && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请选择汇报指定人</Text>}
            </ScrollView>



            <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
                <View style={styles.editBtn}>
                    <Text style={styles.editBtnFont}>提交</Text>
                </View>
            </TouchableOpacity>

            {/* 选择框，不用管 */}
            {/* <View style={{ opacity: 0, height: 0, position: 'fixed', bottom: 0 }}>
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
            </View> */}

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
        flex: 1,
        marginBottom: 10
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
    userList: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        paddingBottom: 5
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
        marginBottom: 5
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
        paddingHorizontal: 5,
        paddingVertical: 2,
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
