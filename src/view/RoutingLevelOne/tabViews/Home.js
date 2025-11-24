import React, { useEffect, useState } from 'react'
import {
    Text,
    ScrollView,
    StyleSheet,
    View,
    Image,
    TouchableOpacity,
    Platform,
    Alert
} from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import HomeMaterialTabs from '../../homeMaterialTop/HomeMaterialTabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import Storage from '../../../Storage';
import Api from '../../../request/api/Api';
import { BASE_URL, apiGetChat, apiPost } from '../../../request/http';
import { autoClock } from './attendanceClockIn/components/clockUtils';
import DeviceInfo from 'react-native-device-info';

// Api.notice.noticeList

import JPush from 'jpush-react-native';
import notifee, {
    AndroidImportance,
    EventType
} from '@notifee/react-native';
import Swiper from 'react-native-swiper'
import { apiGet } from '../../../request/http';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns'
import { useDispatch } from 'react-redux';
import { getDictValueList } from '../../../request/api/dict';
import BadgeView from '../../component/BadgeView';

let connection = null;
let connectStatus = false;
export default function Home({ navigation, route }) {

    const dispatch = useDispatch();
    const carouselData = [
        { id: '1', url: require('../../../assets/img/carousel/banner1.jpg') },
        { id: '2', url: require('../../../assets/img/carousel/banner2.jpg') },
        { id: '3', url: require('../../../assets/img/carousel/banner3.jpg') },
    ]
    useEffect(() => {
        getPhoneVsUser();

        getDict();
        return () => { }
    }, []);
    const [isShowAi, setIsShowAi] = useState(false)
    const getDict = async () => {
        //职位、人员类型、性别、 民族、党务职位
        const dicts = await getDictValueList(["sys_config"])

        console.log(dicts)
        const showAi = dicts['sys_config'].filter(e=>e.dictKey=='show_ai');
        if(showAi&&showAi[0].value=='1'){
            setIsShowAi(true);
        }

      }

    const getPhoneVsUser = async () => {
        const userRes = await apiGet(Api.my.myUserInfo, {})
        if (userRes.data.success) {
            let resData = userRes.data.data
            await Storage.set('userInfo', resData.userInfo);
            const deviceCode = DeviceInfo.getUniqueIdSync();
            console.log('resData.userInfo.deviceCode：', resData.userInfo.deviceCode);
            console.log('deviceCode:', deviceCode)
            if (resData.userInfo.deviceCode) {
                if (resData.userInfo.deviceCode != deviceCode) {
                    let tip = "您的账号已在" + resData.userInfo.deviceName + "设备上已登录，请在新设备上登录或联系管理员解绑！"
                    Alert.alert("提示", tip, [{
                        text: '确定',
                        onPress: () => {
                            Storage.clear()
                            navigation.replace('Login');
                        },
                        style: 'default',
                    }])

                }
            }
        }
    }
    const noreadSize = async () => {
        // setNoRead(3);
        let readNum = 0;
        let chatNum = 0;
        console.log("获取消息数据")
        const res = await apiGet(Api.message.unreadCount);
        console.log("首页的未读消息", res.data.data)
        if (res.data.success && res.data.data != undefined) {
            // setNoRead(res.data.data);

            readNum = parseInt(res.data.data)
            JPush.setBadge({ appBadge: readNum, badge: readNum });
            //   setStatus({readNum:readNum});

        }
        const chatRes = await apiGetChat(Api.chat.unread);
        console.log("首页的聊天消息", chatRes.data.data)
        if (chatRes.data.success && chatRes.data.data != undefined) {
            // setNoRead(res.data.data);

            chatNum = parseInt(chatRes.data.data)

            //   setStatus({readNum:readNum});

        }
        JPush.setBadge({ appBadge: readNum+chatNum, badge: readNum+chatNum });
        dispatch({ type: 'SET_CUSTOM_EVENT_DATA', payload: {readNum:readNum,chatNum:chatNum} });
    }
    const initJpush = () => {
        console.log("init", 1)
        JPush.setLoggerEnable(true);
        JPush.init({ "appKey": "7fe1e903983073f4a4c46c98", "channel": "dev", "production": true });
    //    JPush.setLoggerEnable(true);
        console.log("init", 2)
        // JPush.setLoggerEnable(true);
        JPush.getRegistrationID((regId) => {
            console.log('regId', regId)
            if (regId.registerID) {
                noreadSize();
                apiGet(Api.message.bind + regId.registerID).then(reg => {
                    // console.log(reg)
                });
            }

        });
        // JPush.setBadge({appBadge:0,badge:0});

        //连接状态
        const connectListener = result => {

            console.log("connectListener:" + JSON.stringify(result))
        };

        JPush.addConnectEventListener(connectListener);
        //通知回调
        const notificationListener = result => {

            console.log('first', result)

            switch (result.notificationEventType) {
                //打开通知
                case 'notificationOpened':
                let screen ="News";
                if(result.extras&&result.extras.type&&result.extras.type=='chat'){
                   screen="ChatList"
                }
                    navigation.navigate('RoutingLevelOneTabs', { screen: screen })
                    break;
                //通知到达
                case 'notificationArrived':
                    noreadSize();
                    break;
                default:
                    break;
            }

            console.log("notificationListener:" + JSON.stringify(result))
        };
        JPush.addNotificationListener(notificationListener);
        //本地通知回调
        const localNotificationListener = result => {
            console.log("localNotificationListener:" + JSON.stringify(result))
            console.log("sdfsdf")
            if (result.notificationEventType == 'notificationArrived') {
                noreadSize();
            }
            if (result.notificationEventType == 'notificationOpened') {
                let screen ="News";
                if(result.extras&&result.extras.type&&result.extras.type=='chat'){
                   screen="ChatList"
                }
                    navigation.navigate('RoutingLevelOneTabs', { screen: screen })
            }

        };
        JPush.addLocalNotificationListener(localNotificationListener);
        //自定义消息回调
        // this.customMessageListener = result => {
        //     console.log("customMessageListener:" + JSON.stringify(result))
        // };
        // JPush.addCustomMessagegListener(this.customMessageListener);
        //tag alias事件回调
        const tagAliasListener = result => {
            console.log("tagAliasListener:" + JSON.stringify(result))
        };
        JPush.addTagAliasListener(tagAliasListener);
        //手机号码事件回调
        const mobileNumberListener = result => {
            console.log("mobileNumberListener:" + JSON.stringify(result))
        };
        JPush.addMobileNumberListener(mobileNumberListener);
    }
    // const appState = useRef(AppState.currentState);
    const [userInfo, setUserInfo] = useState({})
    const channelId = 'dev'
    // 创建一个通知频道（仅Android 8.0+需要）
    async function createNotificationChannel() {

        if (Platform.OS === 'android') {
            try {

                const ischannelCreated = await notifee.isChannelCreated(channelId)
                console.log("aaa", ischannelCreated)
                if (!ischannelCreated) {

                  await  notifee.createChannelGroup({
                        id:channelId,
                        name:'卓智消息'
                    });

                    await notifee.createChannel({
                        id: channelId,
                        name: '卓智消息',
                        groupId:channelId,
                        importance: AndroidImportance.HIGH,
                        vibration: true,
                        badge:true,
                        lights:true
                    });
                }

            } catch (error) {
                console.error('创建通知频道时出错:', error);
            }
        }
    }

    // 定义并显示本地通知
    async function displayLocalNotification(title, content, data) {

        if (!content) {
            content = '';
        }

        const notification = {
            title: title.replace(/<[^>]*>/g, ''),
            body: content.replace(/<[^>]*>/g, ''),
            android: {
                channelId: channelId,
                pressAction: {
                    id: 'default Press Action',
                    launchActivity: 'default', // 或者指定启动的Activity名称
                    intent: {
                        data: data, // 可以传递需要的数据
                    },
                },
            },
            ios: {
                sound: 'default',
            },
            data: data
        };
        // 立即触发通知
        await notifee.displayNotification(notification).then((res) => {
            console.log("wsss", res)
        });
        // 或者定时触发
        // await notifee.scheduleNotification(notification, {
        //   time: new Date(Date.now() + 5 * 1000), // 5秒后触发
        // });
    }


    useEffect(() => {

        notifee.onBackgroundEvent(async ({ type, detail }) => {
            const { notification, pressAction } = detail;

            // console.log(detail)
            console.log(
                `[onBackgroundEvent] notification id: ${notification?.id},  event type: ${EventType[type]}, press action: ${pressAction}`,
            );
            // Check if the user pressed the "Mark as read" action
            console.log(type + "=" + EventType.PRESS)
            if (
                type === EventType.PRESS
            ) {
                // navigation.navigate('ToDoList')
                navigation.navigate('RoutingLevelOneTabs', { screen:detail.notification.data.screen?detail.notification.data.screen:'News' })
                // Remove the notification
                if (notification?.id) {
                    await notifee.cancelNotification(notification?.id);
                }
            }

        });

        return notifee.onForegroundEvent(({ type, detail }) => {
            noreadSize();
            switch (type) {
                case EventType.DISMISSED:
                   // navigation.navigate('RoutingLevelOneTabs', { screen:detail.notification.data.screen?detail.notification.data.screen:'News' })
                    console.log('User dismissed notification', detail.notification);
                    break;
                case EventType.PRESS:
                    // navigation.navigate('ToDoList');
                    navigation.navigate('RoutingLevelOneTabs', { screen:detail.notification.data.screen?detail.notification.data.screen:'News' })
                    // Linking.openURL('/MyWork').catch(err => console.error('An error occurred', err));

                    let resultData = detail.notification;
                    console.log("xxx", resultData)
                    if (resultData.notificationEventType) {
                        switch (resultData.notificationEventType) {
                            //打开通知
                            case 'notificationOpened':
                                // JPush.setBadge(parseInt(resultData.badge)-1);
                                navigation.navigate('RoutingLevelOneTabs', { screen:detail.notification.data.screen?detail.notification.data.screen:'News' })
                                console.log("jpush", resultData)
                                break;
                            //通知到达
                            case 'notificationArrived':

                                break;
                            default:
                                break;
                        }
                    }


                    console.log('User pressed notification', detail.notification);
                    break;
            }
        });


    }, []);

    useEffect(() => {
        getUserInfo();
        getNewNotice();
        createChannel();
        return () => { }
    }, []);

    const createChannel= async()=>{
        await createNotificationChannel();
    }
    //初始化websocket
    const initWebsocket = (userInfo) => {
        // console.log('userID:', userInfo.id + "==" + connectStatus);
        connection = null;
        if (connectStatus) {
            return;
        }
        // connection = new WebSocket('wss://oa.sxqsst.cn/message/mobile/' + userInfo.id)
        connection = new WebSocket(`wss://${BASE_URL}/message/mobile/${userInfo.id}`)
        connection.onopen = (event) => {
            // console.log(event)
            // setConnectStatus(true)
            connectStatus = true;
            // console.log("服务器已连接");

        }
        connection.onmessage = function (event) {
            // console.log("ws:", event.data)
            let data = JSON.parse(event.data)
            if (data.type == 'Message') {
                displayLocalNotification(data.title, data.content, { path:data.routerPath?data.routerPath:'' ,screen:data.businessType=='chat'?'ChatList':'News'});
            }
            if (data.type == 'Heart') {
                //    noreadSize()
            }

            // that.list.push(JSON.parse(event.data));
        }
        //连接断开
        connection.onclose = (event) => {
            // console.log('onClose:', event)
            // setConnectStatus(false);
            connectStatus = false;
            // console.log("连接已断开！")
            setTimeout(() => {

                initWebsocket(userInfo);
            }, 100);
        }
        connection.onerror = (event) => {
            // console.log(event);
            //  setConnectStatus(false);
            //  connectStatus=false
            // console.log("服务连接异常")
            // setTimeout(()=>{
            //     initWebsocket();
            // },1000);
        }
    }

    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')

        if (userInfo) {
            console.log('userInfo:', userInfo.name)
            setUserInfo(userInfo)
            initWebsocket(userInfo);
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }

    // 通知公告
    let [newNotice, setNewNotice] = useState({})
    const getNewNotice = () => {
        apiPost(Api.notice.noticeList, {
            page: 1, size: 1, sorters: [
                {
                    "property": "ifTop",
                    "direction": "DESC"
                },
                {
                    "property": "created",
                    "direction": "DESC"
                }
            ]
        }).then((res) => {
            if (res.data.success) {
                let noticeList = res.data.data.result
                if (noticeList.length > 0) {
                    setNewNotice(noticeList[0]);
                }
            } else {
                Alert.alert('提示', res.data.msg);
            }
        })
    }


    let ImageData = [
        {
            url: require('../../../assets/img/wImage.png')
        },
        {
            url: require('../../../assets/img/kaoqin.png')
        },
        {
            url: require('../../../assets/img/shenqing.png')
        },
        {
            url: require('../../../assets/img/shenpi.png')
        },
        {
            url: require('../../../assets/img/huibao.png')
        }
    ]
    // 获取消息通知两条
    const [messageList, setMessageList] = useState([])
    const getTwoMessageList = () => {
        apiGet(Api.message.twoList).then(res => {
            if (res.data.success) {
                //  console.log('消息通知结果：', res.data.data)
                setMessageList(res.data.data)
            } else {
                // Alert.alert('提示', '更新失败', [
                //   {
                //     text: '确定',
                //     onPress: () => { },
                //     style: 'default',
                //   },
                // ])
            }
        })
    }
    // 获取常用应用
    const [commonList, setCommonList] = useState([])
    const [param, setParam] = useState({
        page: 1,
        size: 200,
        example: {
            mobileApp: true
        },
        sorters: [
            {
                "property": "sort",
                "direction": "ASC"
            }
        ]
    })
    const getCommonApplication = async () => {
        await Storage.delete('reporterData')
        await apiPost(Api.application.commonApps, param).then(async res => {
            // console.log("aaaaa", res.data)
            if (res.data.success) {
                let localCommonList = await Storage.get('commonList')
                if (JSON.stringify(res.data.data.result) != localCommonList) {
                    console.log("不相等重新赋值")
                    setCommonList([...res.data.data.result])
                    await Storage.set('commonList', JSON.stringify(res.data.data.result))
                }
                // console.log('常用', res.data.data.result)
            } else {
                Alert.alert('提示', res.data.msg)
            }
        })
    }

    // 获取待办状态
    const [hasToDo, setHasToDo] = useState(false)
    const [todoNum,setTodoNum]=useState(0)
    const [toDoParam, setToDoParam] = useState({
        page: 1,
        size: 5,
        query: [],
    })
    const getToDoList = () => {
        apiPost(Api.todo.list, toDoParam).then(res => {
            if (res.data.success) {
                if (res.data.data.result.length > 0) {
                    setHasToDo(true)
                    setTodoNum(res.data.data.total)
                } else {
                    setHasToDo(false)
                    setTodoNum(0)
                }
            }
        })
    }

    const getLocalCommonList = async () => {
        let localCommonList = await Storage.get('commonList')
        if (localCommonList) {
            console.log('初始化常用-----', commonList)
            console.log("缓存中获取到了常用，赋值---", localCommonList)
            setCommonList([...JSON.parse(localCommonList)])
        }
    }

    const asyCommonList = async () => {
        await getLocalCommonList()
        await getCommonApplication()
    }
    const autoClockFun =async ()=>{
        let userInfo = await Storage.get('userInfo')

        if (userInfo&&userInfo.autoClock) {
            autoClock({})
        }
    }
    useFocusEffect(
        React.useCallback(() => {
            // 自动上班打卡
            autoClockFun();
            // 获取消息通知两条
            getTwoMessageList()
            // 获取常用应用
            asyCommonList()
            // 获取待办状态
            getToDoList()
            initJpush();


            // 返回一个清理函数，这里不需要所以返回空函数
            return async () => {
            };
        }, [])
    )
    return (
        <SafeAreaView edges={['top']}>
            <ScrollView style={[styles.bodyBox]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={[styles.hello]}>您好，{userInfo.name}</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 10, marginBottom: 10 }}>
                        {isShowAi&&<TouchableOpacity
                            onPress={() => { navigation.navigate('AiChat'); }}
                        >
                            <Image style={{ width: 40, height: 40, marginRight: 20 }} source={require('../../../assets/img/chat.gif')}></Image>
                        </TouchableOpacity>}
                        <TouchableOpacity
                            onPress={() => { navigation.navigate('ScanScreen', { from: 'ScanLogin' }); }}
                        >
                            <Text style={{ color: "#007BF6", fontFamily: 'iconfont', fontSize: 23, paddingRight: 3 }}>{'\ue6c9'}</Text>
                        </TouchableOpacity>
                    </View>


                </View>
                <Swiper style={styles.wrapper} showsButtons={false} loop={true} autoplay={true} showsPagination={false}
                    autoplayTimeout={3}>
                    {
                        carouselData.map((item) => {
                            return (<View style={styles.slide} key={item.id}>
                                <Image
                                    style={styles.bannerImg}
                                    source={item.url}
                                />
                            </View>)
                        })
                    }
                </Swiper>

                {/* 公告 */}
                <View style={styles.noticeBox}>
                    <View style={styles.noticeTag}><Text style={{
                        textAlign: 'center',
                        color: ' rgba(238,48,48,1)',
                        fontWeight: 'bold'
                    }}>公告</Text></View>
                    <Text style={styles.noticeTitle} numberOfLines={1} ellipsizeMode="tail" onPress={() => {
                        if (newNotice.id) {
                            navigation.navigate('NoticeDetail', { id: newNotice.id })
                        }
                    }}>
                        {newNotice.title}
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('NoticeList')}>
                        <Text style={styles.noticeMore}>更多</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.topControl}>
                    {/* 考勤打卡、发起申请、待办事项、工作汇报 */}
                    <View style={styles.tabBox}>
                        <TouchableOpacity onPress={() => navigation.navigate('AattendanceClockInTabs')}
                            style={styles.tabItem}>
                            <View style={styles.tabImgBox}>
                                <Image
                                    style={styles.tabImg}
                                    source={ImageData[1].url}
                                />
                            </View>
                            <Text style={styles.tabTiitle}>考勤打卡</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.navigate('AllApplyFor')} style={styles.tabItem}>
                            <View style={styles.tabImgBox}>
                                <Image
                                    style={styles.tabImg}
                                    source={ImageData[2].url}
                                />
                            </View>
                            <Text style={styles.tabTiitle}>发起申请</Text>
                        </TouchableOpacity>
                      
                        <TouchableOpacity onPress={() => navigation.navigate('ToDoList')} style={styles.tabItem}>
                        <BadgeView count={todoNum}>
                            <View style={styles.tabImgBox}>
                                <Image
                                    style={styles.tabImg}
                                    source={ImageData[3].url}
                                />
                            </View>
                            <Text style={styles.tabTiitle}>
                               待办事项
                            </Text>
                            </BadgeView>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.navigate('ReportWorkTabs')} style={styles.tabItem}>
                            <View style={styles.tabImgBox}>
                                <Image
                                    style={styles.tabImg}
                                    source={ImageData[4].url}
                                />
                            </View>
                            <Text style={styles.tabTiitle}>工作汇报</Text>
                        </TouchableOpacity>
                    </View>
                    <SpliteLine color='#F2F2F2'></SpliteLine>
                    {/* 消息 */}
                    <View style={styles.msgBox}>
                        {
                            messageList && messageList.map((item, index) => {
                                return <TouchableOpacity key={index} onPress={() => {
                                    if (item.data) {
                                        console.log(JSON.stringify(item));
                                        if (item.data.processType == 'finance') {
                                            navigation.navigate('ApplyInfoFinance', {
                                                id: item.data.processInstanceId,
                                                taskId: item.data.taskId,
                                                title: '待办详情',
                                                backPath: 'News',
                                                pageType: 'detail',
                                                showBtns: ['refuse', 'agree', 'revoke', 'pay']
                                            })
                                        } else {
                                            navigation.navigate('ApplyInfo', {
                                                id: item.data.processInstanceId,
                                                taskId: item.data.taskId,
                                                title: '待办详情',
                                                backPath: 'News',
                                                pageType: 'detail',
                                                showBtns: ['refuse', 'agree', 'revoke']
                                            })
                                        }

                                    }

                                }
                                } style={styles.msgItem}>
                                    <View style={styles.msgLeft}>
                                        <View style={styles.msgDot}></View>
                                        {item.content &&
                                            <Text style={styles.msgTitle} numberOfLines={1} ellipsizeMode="tail">
                                                {item.content.replace(/<[^>]*>/g, '')}
                                            </Text>}

                                    </View>
                                    <Text style={styles.msgDate}>{format(item.created, 'MM-dd HH:mm')}</Text>
                                </TouchableOpacity>
                            })
                        }
                        {/* <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.msgItem}>
              <View style={styles.msgLeft}>
                <View style={styles.msgDot}></View>
                <Text style={styles.msgTitle} numberOfLines={1} ellipsizeMode="tail">
                  您的请假审批已经通过，请注意查收您的请假审批已经通过，请注意查收
                </Text>
              </View>
              <Text style={styles.msgDate}>01-17 24:00</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('')} style={styles.msgItem}>
              <View style={styles.msgLeft}>
                <View style={styles.msgDot}></View>
                <Text style={styles.msgTitle} numberOfLines={1} ellipsizeMode="tail">
                  您的请假审批已经通过，请注意查收
                </Text>
              </View>
              <Text style={styles.msgDate}>01-17 24:00</Text>
            </TouchableOpacity> */}
                    </View>
                </View>
                {/* 常用 */}
                <View style={styles.topControl}>
                    <View style={styles.commonUseTitleBox}>
                        <Text style={styles.commonUseTitle}>常用</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Staging')}>
                            <Text style={styles.noticeMore}>更多</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.commonUseContent}>
                        {
                            commonList && commonList.map((item) => {
                                return (
                                    <TouchableOpacity key={item.menuId} onPress={() => navigation.navigate(item.routerPath)}
                                        style={styles.commonUseItem}>
                                        <View style={[styles.appModuleLogo, { backgroundColor: item.menuColor }]}>
                                            <Text
                                                style={styles.appModuleImg}>{String.fromCharCode(parseInt(item.menuIcon, 16))}</Text>
                                        </View>
                                        <Text style={styles.appModuleTitle}>{item.name}</Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                </View>
                {/* 党务、德育、教学、教师、安全、总务。。。 */}
                <View style={[styles.bottomBox]}>
                    <HomeMaterialTabs navigation={navigation}></HomeMaterialTabs>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    bodyBox: {
        paddingTop: 13,
        paddingBottom: 13,
        paddingRight: 8,
        paddingLeft: 8,
    },
    hello: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 10,
        marginLeft: 21,
    },
    wrapper: {
        height: 146
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#9DD6EB',
        borderRadius: 10,
        overflow: 'hidden'
    },
    bannerImg: {
        width: '100%',
        height: 146,
        borderRadius: 7,
        overflow: 'hidden'
    },
    noticeBox: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 7,
        paddingRight: 7,
        marginTop: 14,
        marginBottom: 10,
    },
    noticeTag: {
        width: 40,
        height: 19,

        backgroundColor: 'rgba(255,227,227,1)',
        fontSize: 12,
        justifyContent: 'center',
        alignItems: 'center',
        lineHeight: 19,
        borderRadius: 3
    },
    noticeTitle: {
        flex: 1,
        paddingLeft: 7,
        paddingRight: 7,
        fontSize: 14,
        lineHeight: 20,
        color: '#000000'
    },
    noticeMore: {
        backgroundColor: 'rgba(0,0,0,0)',
        color: 'rgba(0,122,246,1)'
    },
    topControl: {
        // height: 195,
        // minHeight: 195,
        backgroundColor: '#fff',
        borderRadius: 5,
        marginBottom: 10,
    },
    tabBox: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 15,
        paddingBottom: 15,
    },
    tabItem: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    tabImgBox: {
        width: 55,
        height: 55,
        borderRadius: 50,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    tabImg: {
        width: 45,
        height: 45,
    },
    tabTiitle: {
        fontSize: 14,
        fontWeight: '500',
        color: '#000000',
        marginTop: 7,
    },
    tipDot: {
        width: 7,
        height: 7,
        borderRadius: 7,
        backgroundColor: '#FF0816'
    },
    // 消息
    msgBox: {
        paddingLeft: 20,
        paddingRight: 20,
        paddingVertical: 7,
    },
    msgItem: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        flex: 1,
    },
    msgLeft: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flex: 1
    },
    msgDot: {
        width: 7,
        height: 7,
        borderRadius: 7,
        backgroundColor: '#007AF6',
        marginRight: 10
    },
    msgTitle: {
        color: '#666',
        lineHeight: 22,
        flex: 1
    },
    msgDate: {
        fontSize: 13,
        color: '#666'
    },
    // 常用
    commonUseTitleBox: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 15,
        paddingBottom: 5,
    },
    commonUseTitle: {
        fontSize: 14,
        color: '#333333'
    },
    commonUseContent: {
        paddingLeft: 10,
        paddingRight: 10,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    commonUseItem: {
        width: '25%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25
    },
    appModuleLogo: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(0,122,246,1)',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    appModuleImg: {
        fontFamily: "iconfont",
        color: '#ffffff',
        fontSize: 20,
    },
    appModuleTitle: {
        fontSize: 13,
        color: '#000000',
        marginTop: 7
    },
    bottomBox: {
        borderRadius: 5,
    }

})
