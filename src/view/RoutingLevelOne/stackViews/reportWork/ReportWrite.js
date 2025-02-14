import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Button, KeyboardAvoidingView, Keyboard, Dimensions, Platform } from 'react-native'
import React, { useState, useRef, forwardRef, useImperativeHandle, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { apiGet, apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import UploadFileView from '../../../component/UploadFileView';
import Surname from '../../../component/Surname';
import Storage from '../../../../Storage';
// import { useNavigation, validatePathConfig } from '@react-navigation/native';
import Toast from 'react-native-toast-hybrid';
// import FormSelectItem from '../../../component/FormSelectItem';
import FormSelectItem from '../../../component/formDesigner/components/FormSelectItem';
// 把数据保存起来
let cacheUserList = null
let formDatas = null
let cacheFileList = []
let pageIsCompleted = false; //当点击提交后，设为true。触发离开页面不做缓存
let pageState = 'add'//update
export default function ReportWrite({ route, navigation }) {


    const initStaticData = () => {
        cacheUserList = null
        formDatas = null
        cacheFileList = []
        pageIsCompleted = false
    }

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
                // console.log(res.data.data.data)
                let data = res.data.data.data
                setApplyUser(data)
                // setForm({ ...form, reportWay: '0', reporterName: data.userInfo.name, reporterId: data.userInfo.id })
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
        attachments: [], otherItem: '', receiverIds: [], reportTemplate: '', reportWay: '',
        reporterId: '', reporterName: '', workPlan: '', workSummary: '',reportDate:''
    })

    /*useEffect(() => {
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
    }, [form.reportWay])*/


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

    // 获取最近汇报给的人员
    const getHistoryReceiver = (reportTemplate) => {
        apiGet(Api.report.historyReceiver + reportTemplate).then(res => {
            // console.log(res.data)
            if (res.data.success) {
                console.log('历史汇报给订人员：---', res.data.data)
                if (res.data.data) {
                    let resData = res.data.data
                    if (resData) {
                        setUserList([...resData])
                    }

                }
            }
        })
    }



    /**
    * 选择人员返回页面时，获取人员数据
    */
    useEffect(() => {
        // 从详情过来编辑

        if (route.params.from == 'ReportDetail') {
            pageState = 'update'
            let paramsReportTemplate = route.params.reportTemplate
            console.log('收到的reportTemplate：', paramsReportTemplate)
            setReportTemplate(paramsReportTemplate)
            getCacheDetail(paramsReportTemplate, route.params.reportData)
            if (paramsReportTemplate === '0') {
                setNowTemplateName('今日')
                setNextTemplateName('明日')
            } else if (paramsReportTemplate === '1') {
                setNowTemplateName('本周')
                setNextTemplateName('下周')
            } else if (paramsReportTemplate === '2') {
                setNowTemplateName('本月')
                setNextTemplateName('下月')
            }

        }


        // 从多模块页面选择
        if (route.params.from == 'ReportTag') {
            pageState = 'add'
            let paramsReportTemplate = route.params.reportTemplate
            setReportTemplate(paramsReportTemplate)
            // getHistoryReceiver(paramsReportTemplate)
            getCache(paramsReportTemplate)


            if (paramsReportTemplate === '0') {
                setNowTemplateName('今日')
                setNextTemplateName('明日')
            } else if (paramsReportTemplate === '1') {
                setNowTemplateName('本周')
                setNextTemplateName('下周')
            } else if (paramsReportTemplate === '2') {
                setNowTemplateName('本月')
                setNextTemplateName('下月')
            }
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
                // console.log(mergedArray);
                setUserList([...mergedArray])
            }
        }
    }, [route.params]);

    useEffect(() => {
        if (userList && userList.length) {
            cacheUserList = userList
            let data = [...userList]
            let ids = [...new Set(data.map(obj => { return obj.id }))]
            console.log('汇报给ids：', ids)
            setForm({ ...form, receiverIds: ids })
        } else {

        }
        console.log('监听到的汇报接收人--------', userList);
    }, [userList])


    useEffect(() => {
        if (applyUser.userInfo) {
            // console.log('applyUser--------', applyUser);
            // console.log('applyUser.userInfo--------', applyUser.userInfo);
            // console.log('applyUser.userInfo.name--------', applyUser.userInfo['name']);
            if(!form.id){
                setForm({ ...form, reportWay: '0', reporterName: applyUser.userInfo.name, reporterId: applyUser.userInfo.id,reportDate:getYesterdayOrToday() })
            }else{
                setForm({ ...form, reportWay: '0', reporterName: applyUser.userInfo.name, reporterId: applyUser.userInfo.id})
            }
           
        }
    }, [applyUser])


    const getYesterdayOrToday =()=> {
        const now = new Date();
        const hour = now.getHours();
    
        if (hour < 8) {
            // 如果当前时间小于8点，则返回昨天的日期
            now.setDate(now.getDate() - 1);
        }
    
        // 格式化日期为 YYYY-MM-DD 格式
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0'); // 注意：月份是从0开始的
        const day = String(now.getDate()).padStart(2, '0');
    
        return `${year}-${month}-${day}`;
    }
    // 删除汇报用户
    const removeUser = (data) => {
        // 使用 filter() 方法移除指定 id 的对象
        let oldData = [...userList]
        const updatedArray = oldData.filter(obj => obj.id !== data.id);
        setUserList([...updatedArray])
    }
    // ----------------------------------------------------

    // 监听form
    useEffect(() => {
        formDatas = { ...form, reportTemplate: reportTemplate };
        console.log('实时formDatas---', formDatas);
    }, [form]);

    // 设置form缓存数据
    const setCache = async (formDatas) => {
        // 日报
        if (formDatas.reportTemplate == '0') {
            await Storage.set('cacheDayWorkReport', formDatas)
        }
        // 周报
        if (formDatas.reportTemplate == '1') {
            await Storage.set('cacheWeekWorkReport', formDatas)
        }
        // 月报
        if (formDatas.reportTemplate == '2') {
            await Storage.set('cacheMonthWorkReport', formDatas)
        }
        console.log('本地存储的方式：---', formDatas.reportTemplate)
        console.log('本地存储的formDatas---', formDatas);
    }
    // 获取form缓存数据
    const getCache = async (reportTemplate) => {
        let data = null
        console.log('获取缓存时，拿到的汇报形式：', reportTemplate)

        // 日报
        if (reportTemplate == '0') {
            data = await Storage.get('cacheDayWorkReport')
        }
        // 周报
        if (reportTemplate == '1') {
            data = await Storage.get('cacheWeekWorkReport')
        }
        // 月报
        if (reportTemplate == '2') {
            data = await Storage.get('cacheMonthWorkReport')
        }

        console.log("获取到的本地存储：---", data);


        if (data) { // 存在缓存
            setForm({ ...data })
            //根据拿到的本地缓存的汇报内容，判断缓存中是否有汇报给定人
            // 如果没有，调取上一次的汇报人
            // 如果有，获取本地缓存的汇报人
            if (data.receiverIds && data.receiverIds.length == 0) {
                console.log('如果没有，调取上一次的汇报人')
                getHistoryReceiver(reportTemplate)
            } else {
                console.log('如果有，获取本地缓存的汇报人')
                getCacheUserList(reportTemplate)
            }
            if (data.attachments && data.attachments.length > 0) {
                // 获取附件说明
                getCacheFileList(reportTemplate)

            }

        } else { // 不存在缓存
            setForm({ ...form, reportTemplate: reportTemplate })
            getHistoryReceiver(reportTemplate)
        }
    }
    // 设置缓存汇报人
    const setCacheUserList = async (cacheUserList, reportTemplate) => {
        if (reportTemplate == '0') {
            await Storage.set('cacheDayUserList', cacheUserList)
            // console.log('拿到的缓存：------', data)
        }
        // 周报
        if (reportTemplate == '1') {
            await Storage.set('cacheWeekUserList', cacheUserList)
        }
        // 月报
        if (reportTemplate == '2') {
            await Storage.set('cacheMonthUserList', cacheUserList)
        }
    }
    // 获取缓存汇报人
    const getCacheUserList = async (reportTemplate) => {
        let data = []
        if (reportTemplate == '0') {
            data = await Storage.get('cacheDayUserList')
            console.log('拿到的缓存：------', data)
        }
        // 周报
        if (reportTemplate == '1') {
            data = await Storage.get('cacheWeekUserList')
        }
        // 月报
        if (reportTemplate == '2') {
            data = await Storage.get('cacheMonthUserList')
        }
        if (data) {
            setUserList(data)
        } else {
            setUserList([])
        }

    }
    // 设置缓存附件
    const setCacheFileList = async (reportTemplate) => {
        console.log('返回tag页面，缓存附件。')
        console.log('设置缓存附件类型：-----', reportTemplate);
        console.log('设置缓存附件数据：-----', cacheFileList);
        // 日报
        if (reportTemplate == '0') {
            await Storage.set('cacheDayFileList', cacheFileList)
        }
        // 周报
        if (reportTemplate == '1') {
            await Storage.set('cacheWeekFileList', cacheFileList)
        }
        // 月报
        if (reportTemplate == '2') {
            await Storage.set('cacheMonthFileList', cacheFileList)
        }
    }

    // 获取缓存附件
    const getCacheFileList = async (reportTemplate) => {
        console.log('22222222:------', reportTemplate);
        let data = []
        if (reportTemplate == '0') {
            data = await Storage.get('cacheDayFileList')
        }
        // 周报
        if (reportTemplate == '1') {
            data = await Storage.get('cacheWeekFileList')
        }
        // 月报
        if (reportTemplate == '2') {
            data = await Storage.get('cacheMonthFileList')
        }
        console.log('拿到的缓存附件fileList：------', data)
        // [{"file": "https://ewsoadev.ewsoftware.cn/upload/ewsoadev/2024-10-18/Screenshot_20240423_101240_com.ewsoarn.ewsOaRN.jpg", "name": "Screenshot_20240423_101240_com.ewsoarn.ewsOaRN.jpg", "path": "/upload/ewsoadev/2024-10-18/Screenshot_20240423_101240_com.ewsoarn.ewsOaRN.jpg", "size": 322475, "type": "image/jpeg"}]

        if (data) {
            setFileList(data)
        } else {
            setFileList([])
        }
    }
    // 回退时保存本地数据
    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', async (e) => {
            // console.log("回退本地存储的 formDatas-------", formDatas)
            // console.log("回退本地存储的 cacheUserList-------", cacheUserList)
            console.log('pageIsCompleted-------------', pageIsCompleted)

            if (pageState == 'add') {
                if (pageIsCompleted == false) {
                    console.log('设置缓存附件数据：cacheFileList-----', cacheFileList);
                    await setCacheFileList(formDatas.reportTemplate)
                    await setCacheUserList(cacheUserList, formDatas.reportTemplate)
                    await setCache(formDatas)
                } else {
                    // 提交成功后离开页面时,清空数据
                    console.log("first2")
                    if (formDatas.reportTemplate == '0') {
                        Storage.set('cacheDayWorkReport', null)
                        Storage.set('cacheDayUserList', null)
                        Storage.set('cacheDayFileList', null)

                    }
                    // 周报
                    if (formDatas.reportTemplate == '1') {
                        Storage.set('cacheWeekWorkReport', null)
                        Storage.set('cacheWeekUserList', null)
                        Storage.set('cacheWeekFileList', null)
                    }
                    // 月报
                    if (formDatas.reportTemplate == '2') {
                        Storage.set('cacheMonthWorkReport', null)
                        Storage.set('cacheMonthUserList', null)
                        Storage.set('cacheMonthFileList', null)
                    }
                    //  cacheUserList = null
                    //  formDatas = null
                    //  cacheFileList = []
                    // pageIsCompleted = false;
                    initStaticData()
                }
            }

            // cacheFileList = []
        });
        return () => unsubscribe();
    }, [navigation]);



    const [fileList, setFileList] = useState([])
    useEffect(() => {
        cacheFileList = fileList
        console.log('fileList改变设置cacheFileList============================', cacheFileList)
    }, [fileList])
    // 提交
    const handleSubmit = () => {

        // if (!form.reportWay) { setIsReportWay(true) } else { setIsReportWay(false) }
        // if (!form.reporterName) {
        //     setIsReporterName(true)
        //     Toast.error("当前汇报人员！")
        //     return false
        // } else { setIsReporterName(false) }
        if (!form.workSummary) {
            setIsWorkSummary(true)
            Toast.error("请填写工作总结！")
            return false
        } else { setIsWorkSummary(false) }
        if (userList.length == 0) {
            setIsUserList(true)
            Toast.error("请选择汇报指定人员！")
            return false
        } else { setIsUserList(false) }

        if (form.reportWay && form.reporterName && form.workSummary && userList.length > 0) {
            // console.log('要提交的form：', form);
            let data = { ...form, reportTemplate: reportTemplate }
            // 在这里处理表单提交逻辑，例如发送请求到服务器
            Alert.alert("提示", "确认要提交?", [
                { text: '取消', onPress: () => console.log('取消') },
                {
                    text: '确认', onPress: () => {
                        if (!data.workSummary) {
                            Toast.error("请填写工作总结！")
                            return false
                        } else if (data.receiverIds.length == 0) {
                            Toast.error("请选择汇报指定人员！")
                            return false
                        } else {
                            let url = ""
                            if (pageState == 'add') {
                                url = Api.report.reportSubmit
                                data.version = null
                            }

                            if (pageState == 'update') {
                                url = Api.report.reportUpdate
                            }
                            console.log('url', url);

                            apiPost(url, data).then(res => {
                                if (res.data.success) {
                                    pageIsCompleted = true;
                                    // 跳转详情页
                                    // console.log('提交成功')
                                    // navigation.navigate('ReportTag')
                                    // navigation.replace('ReportWorkTabs')
                                    navigation.navigate('ReportWorkTabs', { screen: 'ReportList' });
                                } else {
                                    Alert.alert("提示", res.data.msg, [
                                        {
                                            text: '确认', onPress: () => { }
                                        }
                                    ])
                                }
                            }).catch(err => {
                                console.log("报错了=======", err);
                            })
                        }

                    }
                },

            ])
        } else {
            Toast.error("请填入必填项数据！")
        }
        console.log('提交的数据', form);
        console.log('汇报类型：', reportTemplate)

    };

    const myFileList = [{ "file": "https://ewsoadev.ewsoftware.cn/upload/ewsoadev/2024-10-18/Screenshot_20240423_101240_com.ewsoarn.ewsOaRN%2813%29.jpg", "name": "Screenshot_20240423_101240_com.ewsoarn.ewsOaRN.jpg", "path": "/upload/ewsoadev/2024-10-18/Screenshot_20240423_101240_com.ewsoarn.ewsOaRN(13).jpg", "size": 322475, "type": "image/jpeg" }]



    // 回显页面数据
    const getCacheDetail = async (reportTemplate, Detaildata) => {
        console.log('获取缓存时，拿到的汇报形式：', reportTemplate)
        if (Detaildata) {
            let data = JSON.parse(Detaildata)
            setForm({ ...data })
            if (data.receiverList && data.receiverList.length != 0) {
                setUserList([...data.receiverList])
            }
            if (data.attachments && data.attachments.length > 0) {
                // 获取附件说明
                //   getCacheFileList(reportTemplate)
                let imageTypeArr = ['jpg', 'jpeg', 'png', 'gif']
                let newAttachments = [...data.attachments]
                let newFileArr = newAttachments.map((item) => {
                    // 获取附件类型
                    let fileExtension = item.slice(item.lastIndexOf('.') + 1)
                    if (imageTypeArr.includes(fileExtension)) {
                        console.log(fileExtension)
                        return { file: item, type: 'image', name: item }
                    } else {
                        return { file: item, type: 'other', name: item }
                    }
                    // return {file:item,type:'',name:item}
                });
                console.log('newFileArr=========', newFileArr);
                setFileList(newFileArr)
            }

        }
    }


    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            {/* <TouchableOpacity onPress={() => { Keyboard.dismiss() }} activeOpacity={1} style={{ flex: 1, activeOpacity: 1 }}> */}
            {/* <TouchableOpacity onPress={()=>{
        console.log('pageIsCompleted',pageIsCompleted);
      }}><Text>测试</Text></TouchableOpacity>  */}
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "position" : undefined}
                style={{ flex: 1 }}>

                <ScrollView style={styles.container}>
                    {/* <View style={styles.empty} />
                <FormSelectItem data={form.reportWay} items={dictWithLabel(dictList['reportWay'])} onChangeText={(value) => { setForm({ ...form, reportWay: value }) }} label='汇报形式' type='select' require={true} />
                {isReportWay && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请选择汇报形式</Text>}*/}
                    <View style={styles.empty} />
                    <View style={{ display: 'flex', flexDirection: 'row', paddingVertical: 15, backgroundColor: '#fff' }}>
                        <View style={{ display: 'flex', flexDirection: 'row', paddingLeft: 15 }}><Text style={{ fontSize: 15, color: '#000000' }}>汇报人员</Text><Text style={{ color: '#ff0000' }}>*</Text></View>
                        <Text style={{ paddingLeft: 40, fontSize: 15, color: '#000' }}>{form.reporterName}</Text>
                    </View>
                    {/*{isReporterName && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请填写汇报人员</Text>}*/}
                    <View style={styles.empty} />

                    <View style={{}}>
                        <FormSelectItem
                            itemData={{}}
                            data={form.reportDate}
                            disabled={false}
                            hasMultiple={false}
                            items={[]}
                            label={'工作日期'}
                            placeholder={'请选择'}
                            rightLabel={''}
                            type={'DatePicker'}
                            require={true}
                            spliteLine={false}
                            maximumDate={new Date()} // 设置最大日期为今天
                            onChangeText={text => {
                                setForm({ ...form, reportDate: text })
                            }}
                        />
                    </View>
                    <Text style={{
                paddingHorizontal: 16,
                paddingVertical: 10,
                fontSize: 12,
                color: '#939594',
              }}>注：次日8点之后提交为补录</Text>
                    <View style={[styles.background]}>
                        <View style={[styles.label]}><Text style={styles.lableFont}>{nowTemplateName}工作总结</Text><Text style={{ color: "red" }}>*</Text></View>
                        <TextInput style={styles.inputArea} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                            onChangeText={workSummary => setForm({ ...form, workSummary: workSummary })} value={form.workSummary}
                        ></TextInput>
                    </View>
                    {isWorkSummary && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请填写{nowTemplateName}工作总结</Text>}
                    {/*<View style={styles.empty} />*/}
                    <View style={[styles.background]}>
                        <View style={[styles.label]}><Text style={styles.lableFont}>{nextTemplateName}工作计划</Text></View>
                        <TextInput style={styles.inputArea} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                            onChangeText={workPlan => setForm({ ...form, workPlan: workPlan })} value={form.workPlan}
                        ></TextInput>
                    </View>
                    {/*<View style={styles.empty} />*/}

                    <View style={[styles.background]}>
                        <View style={[styles.label]}><Text style={styles.lableFont}>其它事项</Text></View>
                        <TextInput style={styles.inputArea} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
                            onChangeText={otherItem => setForm({ ...form, otherItem: otherItem })} value={form.otherItem}
                        ></TextInput>
                    </View>
                    <View style={styles.empty} />
                    {/* 附件说明 */}
                    <UploadFileView onSuccess={(val) => {
                        console.log('接收到的val:', val)
                        // cacheFileList = [...val]
                        setFileList([...val])
                        let files = val.map(e => { return e.file });
                        setForm({ ...form, attachments: files })
                        console.log("编辑附件：=====================", files);
                    }} data={fileList}></UploadFileView>

                    {/* {fileList && <Text>{JSON.stringify(fileList)}</Text>} */}

                    {/* cacheFileList */}
                    {/* fileList */}

                    {/* 汇报给 */}
                    <View style={[styles.background]}>
                        <View style={[styles.label]}><Text style={styles.lableFont}>汇报给</Text><Text style={{ color: "red" }}>*</Text></View>
                        <View style={styles.userList}>
                            {
                                userList && userList.map((item, index) => {
                                    return <View style={stylesPeopleItem.container} key={index}>

                                        <Surname name={item.title || item.name} type='last' width={25} height={25} avatarUrl={item.avatar}></Surname>
                                        {/* <View style={stylesPeopleItem.icon}>
                                        <Text style={stylesPeopleItem.iconContent}>U</Text>
                                    </View> */}
                                        <Text
                                            style={stylesPeopleItem.name}
                                            numberOfLines={1}
                                            ellipsizeMode="tail">
                                            {item.title || item.name}
                                        </Text>
                                        {/* 关闭按钮 */}
                                        <TouchableOpacity style={stylesPeopleItem.close} onPress={() => { removeUser(item) }}>
                                            <Text style={{ fontFamily: "iconfont", color: "#666666", fontSize: 16, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }} >{'\ue678'}</Text>
                                        </TouchableOpacity>
                                    </View>
                                })
                            }

                            <TouchableOpacity activeOpacity={0.5} style={stylesAddButton.container} onPress={() => {
                                navigation.navigate('SelectPersonnelCommon', {
                                    from: 'ReportWrite',
                                });
                            }}>
                                <Text style={{ fontFamily: "iconfont", color: "#0079F6", fontSize: 20, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }} >{'\ue664'}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    {isUserList && <Text style={{ color: '#ff0000', fontSize: 15, paddingLeft: 10 }}>请选择汇报指定人</Text>}
                </ScrollView>

            </KeyboardAvoidingView>
            {Platform.OS === "ios" && <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={90}>
                <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
                    <View style={styles.editBtn}>
                        <Text style={styles.editBtnFont}>提交</Text>
                    </View>
                </TouchableOpacity>
            </KeyboardAvoidingView>
            }
            {Platform.OS === 'android' &&
                <TouchableOpacity style={styles.editBtnTouch} onPress={handleSubmit}>
                    <View style={styles.editBtn}>
                        <Text style={styles.editBtnFont}>提交</Text>
                    </View>
                </TouchableOpacity>
            }

            {/* </TouchableOpacity> */}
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
        padding: 15,
        textAlignVertical: 'top',
        borderColor: '#efefef',
        borderWidth: 1,
        borderRadius: 5,
        color: '#101010',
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
        flexGrow: 1,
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
        paddingBottom: 5,
        paddingHorizontal: 10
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
