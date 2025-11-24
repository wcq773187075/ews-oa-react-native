import { Alert, AppState, Dimensions, FlatList, Image, Keyboard, KeyboardAvoidingView, Linking, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Storage from '../../../../Storage';
import Api from '../../../../request/api/Api';
import Surname from '../../../component/Surname';
import Toast, { useToast } from 'react-native-toast-hybrid';
import ActionSheet from 'react-native-action-sheet';
import { SafeAreaView } from 'react-native-safe-area-context';
import AudioRecorderPlayer, { } from 'react-native-audio-recorder-player';
import { Bubble, Composer, GiftedChat, InputToolbar, LoadEarlier, Send, SystemMessage } from 'react-native-gifted-chat';
import { apiGetChat, apiPostChat, CHAT_WS } from '../../../../request/http';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns';
import MyFilePicker from '../../../component/MyFilePicker';
import RNPermissions, { PERMISSIONS, RESULTS } from 'react-native-permissions';
import { getCameraOrImage, getFile, getFileName, upLoadFile, viewFile } from '../../../component/upLoadFile';
import Clipboard from '@react-native-clipboard/clipboard';
import { sortAndJoin } from '../../../component/Utils';
import Video from 'react-native-video';
import SpliteLine from '../../../component/SpliteLine';
import { ActivityIndicator } from 'react-native-paper';

// import EmojiBoard from 'react-native-emoji-board';
// const audioRecorderPlayer = new AudioRecorderPlayer();
let filePath;
/**
/**
 * 聊天详情
 * @returns 
 */
let chatConnection = null;
let chatReadConnection = null;
let chatIsclose = false;
let viewId = '';
const ChatInfo = ({ navigation, route }) => {
    const [toUserId, setToUserId] = useState('');

    const toast = useToast();
    useEffect(() => {
        getGroupUser();
    }, []);
    useFocusEffect(
        React.useCallback(() => {

            console.log("focus")
            init();
            return () => {
                // setMessages(prevMessages => GiftedChat.append(prevMessages, []));
                viewId = '';
                Keyboard.dismiss();

                if (chatConnection) {
                    console.log("==离开了=")
                    chatIsclose = true;
                    console.log(chatConnection)
                    chatConnection.close()
                    // console.log(chatInfoConnect)

                }
                if (chatReadConnection) {
                    console.log("==离开了1=")
                    // chatIsclose = true;
                    console.log(chatReadConnection)
                    chatReadConnection.close()
                    // console.log(chatInfoConnect)

                }

            };
        }, []),
    );

    const [groupUsers, setGroupUsers] = useState([]);
    const getGroupUser = async () => {

        if (route.params.isGroup) {

            const res = await apiPostChat(Api.chat.users, {
                page: 1,
                size: 200,
                example: { groupId: route.params.toUserId }
            });

            if (res.data.success) {

                let all = {
                    userId: "all",
                    userName: "所有人"
                }

                setGroupUsers([all, ...res.data.data.result]);

            }


        }

    }

    // useEffect(() => {

    //     AppState.addEventListener('change', handleAppStateChange);

    //     return () => {
    //         if (AppState.removeEventListener) {
    //             AppState.removeEventListener('change', handleAppStateChange);
    //         }
    //     }
    // }, []);
    const handleAppStateChange = async nextAppState => {
        if (nextAppState === 'active') {
            // 用户从其他应用切换到当前应用时
            // 执行刷新页面的操作
            //   init();
        }
    };

    // useEffect(()=>{
    //     return ()=>{
    //         console.log("==离开=")
    //         if(chatInfoConnect){
    //             console.log("==离开了=")
    //             chatInfoConnect.close(1001,'页面离开');
    //             chatInfoConnect=null;
    //             console.log(chatInfoConnect)

    //         }
    //     }
    // },[]);

    const init = async () => {
        const userInfo = await getUserInfo();
        if (route && route.params && route.params.title && !route.params.isGroup) {
            setToUserId(route.params.toUserId);
            navigation.setOptions({
                title: route.params.title, headerRight: () => (
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('ChatInfoDetail', { viewId: viewId, userInfo: userInfo, title: route.params.title, avatar: route.params.avatar, toUserId: route.params.toUserId, isGroup: false, top: route.params.top, ignored: route.params.ignored });
                            }}
                        >
                            <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue68f'}</Text>
                        </TouchableOpacity>
                    </View>
                ),
            });
        }
        //群组
        if (route && route.params && route.params.title && route.params.isGroup) {
            setToUserId(route.params.toUserId);
            navigation.setOptions({
                title: route.params.title.length > 10 ? route.params.title.substring(0, 10) + "..." : route.params.title, headerRight: () => (
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('ChatInfoDetail', {
                                    viewId: route.params.viewId,
                                    userInfo: userInfo, title: route.params.title, avatar: route.params.avatar, toUserId: route.params.toUserId,
                                    isGroup: true, managerId: route.params.managerId, top: route.params.top, ignored: route.params.ignored
                                });
                            }}
                        >
                            <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue68f'}</Text>
                        </TouchableOpacity>
                    </View>
                ),
            });
        }
        if (userInfo) {
            setUserInfo(userInfo)


            if (route.params && !route.params.isGroup) {
                const res = await apiPostChat(Api.chat.viewGet, { toUserId: route.params.toUserId });
                if (res.data.success) {
                    // console.log("rerrrrrrrrrrr", res.data.data)
                    viewId = res.data.data.id;

                }
            }
            if (route.params && route.params.isGroup) {
               
                    viewId = route.params.viewId;

            }
            let localMessages = await Storage.get(viewId);
            if (localMessages == null) {
                localMessages = [];
            } else {
                try {
                    localMessages = JSON.parse(localMessages);
                } catch (e) {
                    localMessages = [];
                }

            }
            // console.log("lololololo",localMessages)
            let prevItems = param.query.map(item => {
                if (item.fieldName == 'sendUserId') {
                    return { ...item, value: userInfo.id }
                }

                if (localMessages && localMessages.length > 0 && item.fieldName == 'updated') {
                    return { ...item, value: format(localMessages[0].createdAt, 'yyyy-MM-dd HH:mm:ss') }
                }

                return { ...item }
            })


            let newParam = { ...param, query: prevItems };
            setParam(newParam);


            // toast.loading('数据加载中');


            console.log(newParam)
            const historys = await history(route.params.toUserId, userInfo, newParam);

            console.log('sdfr',historys)
            if (historys.length > 0) {

                // 合并并根据 id 去重
                // console.log('1111111111111', localMessages)

                let uniqueElements = [ ...localMessages,...historys];
                // console.log('1111111111111', uniqueElements)
                const uniqueByMap = Array.from(
                    new Map(uniqueElements.map(item => [item._id, item])).values()
                );
                uniqueByMap.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
                 console.log(11111, uniqueByMap);
                setMessages(uniqueByMap);
                console.log("历史记录")
                Storage.set(viewId, JSON.stringify(uniqueByMap));
                if (uniqueByMap.length < param.size) {
                    setShowEarler(false)
                }
            } else {
                console.log(22222);
                if (localMessages.length < param.size) {
                    setShowEarler(false)
                }
                // console.log("=============================",localMessages)
                setMessages(localMessages);
            }
            toast.hide();
            initWebsocket(userInfo)
            initReadWebsocket(userInfo);
        }
    }

    const [param, setParam] = useState({
        page: 1,
        size: 100,
        query: [{ "fieldName": "updated", "operator": "GT", "value": null }],
    })
    const history = async (toUserId, userInfo, param) => {


        let url = Api.chat.dbHistory + toUserId
        if (route.params && route.params.isGroup) {
            url = Api.chat.dbHistoryGroup + toUserId
        }
        console.log('历史记录', url, param)
        try {


            const res = await apiPostChat(url, param)
            if (res.data.success) {

                console.log(res.data.data)
                // if (res.data.data.total < param.size&&param.page==1) {

                // }


                const historys = res.data.data.result.map(element => {


                    let userId = '';
                    let name = '';
                    let avatar = '';
                    let type = element.type

                    //个人
                    if (route.params && !route.params.isGroup) {
                        if (userInfo.id == element.fromUserId) {
                            // console.log('name', userInfo.name)
                            // console.log('avatar', userInfo.avatar)
                            userId = element.fromUserId
                            name = userInfo.name;
                            avatar = userInfo.avatar
                        } else {
                            userId = element.fromUserId
                            name = route.params.title,
                                avatar = route.params.avatar
                        }

                    }
                    //群聊
                    if (route.params && route.params.isGroup) {
                        if (userInfo.id == element.fromUserId) {
                            //发送人本人
                            userId = element.fromUserId
                            name = userInfo.name;
                            avatar = userInfo.avatar
                        } else {
                            //其他人
                            userId = element.fromUserId
                            name = element.fromUserName
                            avatar = element.showAvatar
                        }

                    }

                    let imageUrl = element.fileUrl;

                    // if(element.msgType=='IMAGE'){imageUrl=element.fileUrl;}
                    // if(element.msgType=='FILE'){imageUrl=element.fileUrl;}
                    // if(element.msgType=='VIDEO'){imageUrl=element.fileUrl;}

                    const map = {
                        _id: element.id,
                        text: element.content,
                        contentExtend: element.contentExtend,
                        image: imageUrl,
                        msgType: element.msgType,
                        fileName: element.filename,
                        fileSize: element.filesize,
                        fileUrl: element.fileUrl,
                        isRead: element.isRead,
                        isBack: element.isBack,
                        groupReadCount: element.groupReadCount,
                        createdAt: new Date(parseInt(element.sendDateMills)),
                        user: {
                            _id: userId,
                            name: name,
                            // avatar: avatar
                        }
                    }
                    if (element.fileUrl) { map.text = '' }
                    if (avatar) {
                        map.user.avatar = avatar;
                    }
                    // console.log('', avatar)
                    return map;

                });
                historys.reverse();
                return historys;
            }

            // setMessages([
            //     {
            //       _id: 1,
            //       text: '你哈皮吗',
            //       createdAt: new Date(),
            //       user: {
            //         _id: 33,
            //         name: '卓智软件',
            //         //  avatar: 'https://placeimg.com/140/140/any',
            //       },
            //     },
        } catch (e) {
            return [];
        }
    }
    const [userInfo, setUserInfo] = useState({ id: null, user: { name: '', avatar: null } });


    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = route.params.userInfo;
        // console.log("-0000000000---->", userInfo)
        if (!userInfo) {
            console.log("asdfgsdfgsdfgsdfgsdfgsdfgsd")
            userInfo = await Storage.get('userInfo')
        }

        // console.log('userInfouserInfo:', userInfo)
        return userInfo;
    }

    const wsMessage = (data, userInfo) => {
        let userName = ""
        let userAvatar = ""
        let fromUserId = data.fromUserId;
        let messageId = data.messageId;
        let msgType = data.msgType;
        let fileName = data.filename;
        let fileUrl = data.fileUrl;
        let fileSize = data.filesize;
        let date = new Date();
        let contentExtend = null;
        let backMessageId = null;
        let isBack = false;
        if (data.msgType && data.msgType == 'GROUP_SYS') {
            fromUserId = 'sys'
            messageId = date.getTime();
            contentExtend = data.contentExtend;
            if (data.message.indexOf('撤回了一条消息') > -1) {
                isBack = true;
                fromUserId = fromUserId;
                backMessageId = data.messageId;
            }
        }
        // console.log("xxxxx", fromUserId)
        if (route.params && route.params.isGroup) {
            if (data.fromUserId == userInfo.id) {
                userName = userInfo.name,
                    userAvatar = userInfo.avatar

            } else {
                Vibration.vibrate();
                userName = data.fromUserName;
                userAvatar = data.fromUserAvatar;
            }
        }
        if (route.params && !route.params.isGroup) {

            // console.log(data.fromUserId, userInfo.id)
            if (data.fromUserId == userInfo.id) {
                userName = userInfo.name,
                    userAvatar = userInfo.avatar

            } else {
                Vibration.vibrate();
                userName = route.params.title;
                userAvatar = route.params.avatar;
            }
        }


        let system = false;
        if (data.sendDateMills) {
            date = new Date(parseInt(data.sendDateMills))
        }

        // console.log("name", userName)
        const map = {
            _id: messageId,
            text: data.message,
            createdAt: date,
            msgType: msgType,
            fileName: fileName,
            fileSize: fileSize,
            fileUrl: fileUrl,
            image: fileUrl,
            isRead: false,
            groupReadCount: 0,
            isBack: isBack,
            contentExtend: contentExtend,
            user: {
                _id: fromUserId,
                name: userName,
            }
        }
        if (fileUrl) { map.text = '' }
        if (userAvatar) {
            map.user.avatar = userAvatar;
        }
        // console.log(map)
        const moreMessages = [map];
        if (!viewId) {
            viewId = route.params.viewId
        }
        setIsTypeing(false);
        setMessages(prevMessages => {
            if (backMessageId) {
                const result = prevMessages.map(e => {
                    let item = { ...e };
                    if (backMessageId == item._id) {

                        item.isBack = true;
                    }
                    return item;
                });


                Storage.set(viewId, JSON.stringify([...result]));
                return result;
            }
            Storage.set(viewId, JSON.stringify([...prevMessages, ...moreMessages]));
            return GiftedChat.append(prevMessages, moreMessages)


        });
    }


    //初始化websocket
    const initWebsocket = async (userInfo) => {
        if (chatConnection && chatConnection.readyState == WebSocket.OPEN) {
            return;
        }
        let chatWsUrl = `${CHAT_WS}`
        console.log('聊天详情服务器已进入')
        const res = await apiGetChat(Api.chat.config);
        if (res.data.success) {
            chatWsUrl = res.data.data.wsBaseUrl;

        }

        let chatInfoConnect;
        if (route.params && route.params.isGroup) {
            chatInfoConnect = new WebSocket(`${chatWsUrl}/chat/group/receiver?groupId=${route.params.toUserId}&userId=${userInfo.id}`)
        } else {
            chatInfoConnect = new WebSocket(`${chatWsUrl}/chat/user/receiver?viewKey=${sortAndJoin(route.params.toUserId, userInfo.id)}&userId=${userInfo.id}&platform=app`)
        }
        chatConnection = chatInfoConnect;

        chatConnection.onopen = (event) => {
            // console.log(event)
            // setConnectStatus(true)
            // connectStatus = true;
            console.log("聊天详情服务器已连接");

        }
        chatConnection.onmessage = function (event) {
            console.log("ws----chat:", userInfo.name, event.data)

            wsMessage(JSON.parse(event.data), userInfo)

            // let data = JSON.parse(event.data)


            // that.list.push(JSON.parse(event.data));
        }
        //连接断开
        chatConnection.onclose = (event) => {
            console.log('onClose-chat:', event)
            // setConnectStatus(false);
            connectStatus = false;
            console.log("聊天详情连接已断开！")
            setTimeout(() => {

                console.log('isclose', chatIsclose)
                if (!chatIsclose) {
                    initWebsocket(userInfo);
                }

            }, 100);
        }
        chatConnection.onerror = (event) => {
            console.log('ws-caht-error', event);
            //  setConnectStatus(false);
            //  connectStatus=false
            console.log("聊天详情服务连接异常")
            // setTimeout(()=>{
            //     initWebsocket();
            // },1000);
        }
    }

    const initReadWebsocket = async (userInfo) => {
        if (chatReadConnection && chatReadConnection.readyState == WebSocket.OPEN) {
            return;
        }
        console.log('聊天详情read服务器已进入')
        let chatWsUrl = `${CHAT_WS}`
        const res = await apiGetChat(Api.chat.config);
        if (res.data.success) {
            chatWsUrl = res.data.data.wsBaseUrl;

        }
        let chatInfoConnect;
        if (route.params && route.params.isGroup) {
            chatInfoConnect = new WebSocket(`${chatWsUrl}/chat/user/message/read?groupId=${route.params.toUserId}&fromUserId=${userInfo.id}`)
        } else {
            chatInfoConnect = new WebSocket(`${chatWsUrl}/chat/user/message/read?fromUserId=${userInfo.id}&toUserId=${route.params.toUserId}`)
        }
        chatReadConnection = chatInfoConnect;

        chatReadConnection.onopen = (event) => {
            // console.log(event)
            // setConnectStatus(true)
            // connectStatus = true;
            console.log("聊天详情read服务器已连接");

        }
        chatReadConnection.onmessage = function (event) {
            console.log("ws--read--chat:", userInfo.name, userInfo.id, event.data)
            //  {"fromUserId":"1a1339dc-5544-4199-b7b4-f7647cd71a9a","messageIds":["feb85d74-4673-49fe-b5a9-f5ee60a72eef"],"toUserId":"c266978c-1931-45b5-8790-4a7b10b44cb7"}

            const data = JSON.parse(event.data);
            setMessages((preData) => {

                const result = preData.map(e => {
                    let item = { ...e };
                    if (data.messageIds.filter(f => f == e._id).length > 0) {
                        if (route.params.isGroup) {
                            item.groupReadCount = item.groupReadCount + 1;
                        }
                        item.isRead = true;
                    }
                    return item;
                });
                return result;

            });

            // wsMessage(JSON.parse(event.data), userInfo)

            // let data = JSON.parse(event.data)


            // that.list.push(JSON.parse(event.data));
        }
        //连接断开
        chatReadConnection.onclose = (event) => {
            console.log('onClose-chat:', event)
            // setConnectStatus(false);
            connectStatus = false;
            console.log("聊天read详情连接已断开！")
            setTimeout(() => {

                console.log('isclose', chatIsclose)
                if (!chatIsclose) {
                    initReadWebsocket(userInfo);
                }

            }, 100);
        }
        chatReadConnection.onerror = (event) => {
            console.log('ws-caht-read-error', event);
            //  setConnectStatus(false);
            //  connectStatus=false
            console.log("聊天详情read服务连接异常")
            // setTimeout(()=>{
            //     initWebsocket();
            // },1000);
        }
    }

    const isTodayFromTimestamp = (givenDate) => {
        // 获取当前的日期
        const today = new Date();
        const givenDateObj = new Date(givenDate);

        // 设置两个日期的时间部分为 00:00:00:000
        const todayStart = new Date(today.setHours(0, 0, 0, 0));
        const dateStart = new Date(givenDateObj.setHours(0, 0, 0, 0));

        // 比较两个日期是否相同
        return todayStart.getTime() === dateStart.getTime();
    }

    const gotoReadList = async (message) => {
        const userInfo = await getUserInfo();
        if (route.params.isGroup && userInfo.id == message.user._id) {
            navigation.navigate('GroupUserRead', { msgId: message._id });
        }
    }
    const showActionSheet = (message) => {
        let options = [
            '复制',
            '转发',
            '删除',
            // '不显示',
            '取消']
        if (isTodayFromTimestamp(message.createdAt) && message.user._id == userInfo.id) {
            options = [
                '复制',
                '转发',
                '删除',
                '撤回',
                '取消']
        }

        ActionSheet.showActionSheetWithOptions({
            options: options,
            cancelButtonIndex: options.length - 1,
            destructiveButtonIndex: 2,
            title: '',
            message: '',
        },
            (buttonIndex) => {
                //置顶
                if (buttonIndex === 0) {
                    Clipboard.setString(message.text);
                    Toast.info('复制成功')
                }
                //转发
                if (buttonIndex === 1) {
                    //Clipboard.setString(message.text);

                    navigation.navigate("ChatForward", { message: message, userId: userInfo.id });

                    //Toast.info('转发成功')
                }
                //删除
                if (buttonIndex === 2) {
                    Alert.alert("提示", "确认删除消息?", [
                        { text: '取消', onPress: () => console.log('取消') },
                        {
                            text: '确认', onPress: () => {
                                deleteMessage(message)
                            }
                        },

                    ])
                }
                //撤回
                if (buttonIndex === 3 && isTodayFromTimestamp(message.createdAt) && message.user._id == userInfo.id) {
                    backMessage(message)
                }
            });
    };

    const backMessage = async (message) => {
        const res = await apiPostChat(Api.chat.backMsg + message._id)
        if (res.data.success) {
            // Toast.info('撤回成功');
            // param.page = 1;
            // setParam({ ...param, page: 1 })
            // const historys = await history(route.params.toUserId, userInfo, param);
            // setMessages(historys);
        }

    }
    const deleteMessage = async (message) => {
        const res = await apiPostChat(Api.chat.messageDel + message._id)
        if (res.data.success) {
            Toast.info('删除成功');
            param.page = 1;
            setParam({ ...param, page: 1 })
            // const historys = await history(route.params.toUserId, userInfo, param);


            setMessages((prevMessages) => {

                prevMessages = prevMessages.filter(e => e._id != message._id);
                if (!viewId) {
                    viewId = route.params.viewId
                }
                Storage.set(viewId, JSON.stringify([...prevMessages]));
                return prevMessages;
            });
        }

    }

    // const Item = ({ item, index }) => {
    //     const [it, setIt] = useState({ ...item });

    //     return (
    //         <View>
    //             <Text style={{ color: '#A5A6A5', textAlign: 'center' }}>2024-10-11</Text>
    //             {index % 2 == 0 && <View style={{ padding: 15, flexDirection: "row" }}>
    //                 <TouchableOpacity onPress={() => {
    //                     navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
    //                 }}>
    //                     <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
    //                 </TouchableOpacity>

    //                 <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginLeft: 10, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: 'white', borderRadius: 8 }}>

    //                     <Text style={{ fontSize: 15, lineHeight: 20, color: '#101010', textAlign: 'center', }}>{'您有新的消息您消息您有新'}</Text>

    //                 </TouchableOpacity>
    //             </View>
    //             }
    //             {index % 2 == 1 && <View style={{ padding: 15, flexDirection: "row", justifyContent: 'flex-end' }}>
    //                 <TouchableOpacity onLongPress={() => { showActionSheet(item.id) }} style={{ marginRight: 10, justifyContent: 'center', backgroundColor: '#CBE5F9', borderRadius: 8 }}>
    //                     <Text style={{ fontSize: 15, padding: 10, lineHeight: 20, maxWidth: Dimensions.get('screen').width * 0.7, color: '#101010' }}>{'您有新的消息您消息您有新您有新的消息您消息您有新您有新的消息您消息您有新'}</Text>
    //                 </TouchableOpacity>
    //                 <TouchableOpacity onPress={() => {
    //                     navigation.navigate('ContactInfo', { id: '1a1339dc-5544-4199-b7b4-f7647cd71a9a' })
    //                 }}>
    //                     <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
    //                 </TouchableOpacity>
    //             </View>}
    //         </View>
    //     )
    // }

    // const [isRecording, setIsRecording] = useState(false);
    // const [recordingTime, setRecordingTime] = useState(0);

    // const startRecord = async () => {
    //     try {
    //         setRecordingTime(0);
    //         const result = await audioRecorderPlayer.startRecorder();
    //         filePath = result;
    //         setIsRecording(true);

    //         audioRecorderPlayer.addRecordBackListener((e) => {
    //             // this.setState({
    //             //   recordSecs: e.currentPosition,
    //             //   recordTime: this.,
    //             // });
    //             setRecordingTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)).split(":")[1])
    //             return;
    //         });
    //     } catch (error) {
    //         console.error(error);
    //         Alert.alert('录音失败', error.message);
    //     }
    // };

    // const stopRecordAndUpload = async () => {

    //     if (isRecording) {
    //         try {
    //             const result = await audioRecorderPlayer.stopRecorder();
    //             audioRecorderPlayer.removeRecordBackListener();
    //             console.log(result);
    //             uploadAudio(filePath);
    //         } catch (error) {
    //             console.error(error);
    //             Alert.alert('停止录音失败', error.message);
    //         } finally {
    //             setIsRecording(false);
    //             setRecordingTime(0);
    //         }
    //     }
    // };

    // const uploadAudio = async (filePath) => {
    //     try {
    //         //   const formData = new FormData();
    //         //   formData.append('audio', {
    //         //     uri: filePath,
    //         //     type: 'audio/m4a', // 根据实际情况设置
    //         //     name: 'voice_message.m4a',
    //         //   });

    //         //   const response = await axios.post('YOUR_SERVER_UPLOAD_URL', formData, {
    //         //     headers: {
    //         //       'Content-Type': 'multipart/form-data',
    //         //     },
    //         //   });
    //         //   console.log('上传成功:', response.data);
    //         Alert.alert('上传成功');
    //     } catch (error) {
    //         console.error('上传失败:', error);
    //         Alert.alert('上传失败', error.message);
    //     }
    // };
    // const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    // const handleSendMessage = () => {
    //     if (text.trim()) {
    //         // setMessages([...messages, { text, id: messages.length }]);
    //         // setText('');
    //     }
    // };

    const handleEmojiSelect = (emoji) => {
        //   setText(prevText => prevText + emoji.native);
    };

    // const renderItem = ({ item, index }) => (

    //     <Item item={item} index={index} />
    // );
    // const [text, setText] = useState('');
    // const [inputType, setInputType] = useState(0);
    //     return (
    //         <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
    //             <TouchableOpacity onPress={() => { 
    //                 Keyboard.dismiss();
    //                 setShowEmojiPicker(false);
    //                 }} activeOpacity={1} style={{ flex: 1, activeOpacity: 1 }}>


    //                 {isInit && <MyListView
    //                     style={styles.flatListBox}
    //                     // separatorStyle={styles.separator}
    //                     renderItem={renderItem}
    //                     setParam={setParam}
    //                     param={param}
    //                     requsetUrl={Api.message.typeList}
    //                 >

    //                 </MyListView>}
    //                 <KeyboardAvoidingView behavior={Platform.OS == 'ios' ? 'position' : 'height'}
    //                     keyboardVerticalOffset={Platform.OS == 'ios' ? 88 : 0}>
    //                     <View style={{ backgroundColor: '#F6F6F6', flexDirection: 'row', alignItems: 'center' }}>
    //                         {inputType == 0 && <TouchableOpacity onPress={() => { setInputType(1) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b5'}</Text></TouchableOpacity>}
    //                         {inputType == 1 && <TouchableOpacity onPress={() => { setInputType(0) }}><Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 30, padding: 10 }}>{'\ue6b6'}</Text></TouchableOpacity>}

    //                         {inputType == 0 && <TextInput placeholder={''}
    //                             style={styles.input}
    //                             autoFocus={false}
    //                             onFocus={()=>{
    //                                 setShowEmojiPicker(false)
    //                             }}
    //                             clearButtonMode='while-editing'
    //                             returnKeyType='send'
    //                             value={text}
    //                             placeholderTextColor="#999999"
    //                             underlineColorAndroid='transparent'// 下划线透明
    //                             onSubmitEditing={(val) => {
    //                                 console.log(val.nativeEvent.text)
    //                                 Toast.info("发送：" + val.nativeEvent.text);
    //                                 setText("");

    //                             }}
    //                             onChangeText={(val) => {
    //                                 setText(val);

    //                             }}
    //                         />}
    //                         {inputType == 1 && <TouchableOpacity
    //                             onPressIn={(event) => {
    //                                 startRecord();
    //                                 event.persist(); // 保持事件对象，防止在异步回调中失效
    //                             }}
    //                             onPressOut={(event) => stopRecordAndUpload()}
    //                             style={[styles.button, isRecording && styles.recordingButton]}>
    //                             <Text>
    //                                 {isRecording ? `正在录音... (${recordingTime}s)` : '按住说话'}
    //                             </Text>
    //                         </TouchableOpacity>}
    //                         {/* <TouchableOpacity onPress={() => {
    //                             Keyboard.dismiss()
    //                             setShowEmojiPicker(true);
    //                         }}>
    //                             <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5, paddingRight: 3 }}>{'\ue6cf'}</Text>
    //                         </TouchableOpacity> */}
    //                         <Text style={{ color: '#4C4C4C', fontFamily: "iconfont", fontSize: 33, padding: 5 }}>{'\ue665'}</Text>




    //                     </View>
    //                 </KeyboardAvoidingView>
    //                 {/* {showEmojiPicker && 
    //                 <View style={{ flex: 1 }}>
    //                     <EmojiBoard
    //                         showBoard={showEmojiPicker}
    //                         onEmojiSelected={(emoji) => { }}
    //                         onClick={() => { }}
    //                         onClose={() => { }} // 当关闭选择器时调用
    //                     />
    //                 </View>
    //                 } */}
    //             </TouchableOpacity>
    //         </SafeAreaView>
    //     )
    // }

    const [messages, setMessages] = useState([])

    const onSend = useCallback((messages = []) => {
        // setMessages(previousMessages =>
        //     GiftedChat.append(previousMessages, messages),
        // )
        // console.log(messages)
        doSend(messages);

    }, [])

    const doSend = async (messages) => {
        setIsTypeing(true)
        let userInfo = await getUserInfo()

        initWebsocket(userInfo);
        initReadWebsocket(userInfo);
        //群聊
        if (route.params && route.params.isGroup) {
            const param = { viewId: route.params.viewId, content: messages[0].text, groupId: route.params.toUserId, msgType: 'TEXT', fileUrl: null, fileName: null, fileSize: 0, platform: 'app' };
            // console.log(param)
            const res = await apiPostChat(Api.chat.groupSend, param)
            if (!res.data.success) {
                Toast.error(res.data.msg);
            } else {
                setText('');
            }
        }
        //单聊
        if (route.params && !route.params.isGroup) {
            const param = { viewId: viewId, content: messages[0].text, toUserId: route.params.toUserId, msgType: 'TEXT', fileUrl: null, fileName: null, fileSize: 0, platform: 'app' };
            console.log(param)
            const res = await apiPostChat(Api.chat.send, param)
            if (!res.data.success) {
                Toast.error(res.data.msg);
            } else {
                setText('');
            }
        }
    }

    const renderSend = useCallback((props) => {
        return (
            <Send {...props} containerStyle={{ justifyContent: 'center', paddingHorizontal: 10 }}>
                {/* <MaterialIcons size={30} color={'tomato'} name={'send'} /> */}
                <View style={{ backgroundColor: "#007BF6", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 5 }}>
                    <Text style={{ fontSize: 16, color: 'white' }}>发送</Text>
                </View>

                {/* <Button text='发送' onPress={()=>{}} style={{paddingHorizontal:20,paddingVertical:10}} ></Button> */}
            </Send>
        )
    }, [])

    // 自定义renderAvatar函数
    const renderAvatar = (props) => {
        const { currentMessage } = props;
        const { user } = currentMessage;


        // 根据用户信息确定头像的显示方式
        // if (user.avatar) {
        //   return (
        //     <Image
        //       source={{ uri: user.avatar }}
        //       style={{ width: 40, height: 40, borderRadius: 20 }}
        //     />
        //   );
        // }
        // // 默认头像
        // return (
        //   <Image
        //     source={require('./default-avatar.png')}
        //     style={{ width: 40, height: 40, borderRadius: 20 }}
        //   />
        // );
        // console.log("usrsssss", user.avatar);
        return (
            <TouchableOpacity style={{ marginBottom: 15 }} onPress={() => {
                navigation.navigate('ContactInfo', { id: user._id })
            }}>
                {user._id != 'sys' && <Surname name={user.name} avatarUrl={user.avatar} type='first' width={47} height={47} fontSize={18} backgroundColor={'#007BF6'}></Surname>}
            </TouchableOpacity>


        );
    };


    const renderSystemMessage = useCallback(props => {
        return (
            <SystemMessage
                {...props}
                containerStyle={{
                    marginBottom: 15,
                }}
                textStyle={{
                    fontSize: 14,
                }}
            />
        )
    }, [])
    const [isPlaying, setIsPlaying] = useState(true);
    const renderImage = (props) => {
        const { currentMessage, previousMessage, nextMessage } = props;
        let contentExtend = currentMessage.contentExtend;

        //     if (currentMessage.msgType == 'VIDEO') {
        //       return <View style={{height:100}}>
        //         <Video 
        //        resizeMode="contain"
        //     paused={!isPlaying}
        //     onPlay={() => setIsPlaying(true)}
        //     onPause={() => setIsPlaying(false)}
        //     onEnd={() => setIsPlaying(false)}
        //     style={{ height: 100, width:200,marginBottom: 5, borderTopRightRadius: 8, borderTopLeftRadius: 8 }}
        //     controlsStyles={{hideFullscreen:false,hideNext:true,hidePlayPause:false}}
        //     playInBackground={false} 
        //     volume={0}
        //     // controls={true}
        //  source={{ uri: currentMessage.image }} 
        // />
        // </View>

        // }

        return <TouchableOpacity onLongPress={() => { showActionSheet(currentMessage); }} onPress={() => {
            viewFile(currentMessage.image, toast);
        }}>
            {currentMessage.msgType == 'VIDEO' &&
                <Video
                    resizeMode="contain"
                    paused={!isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnd={() => setIsPlaying(false)}
                    style={{ height: 100, width: 200, marginBottom: 5, borderTopRightRadius: 8, borderTopLeftRadius: 8 }}
                    controlsStyles={{ hideFullscreen: false, hideNext: true, hidePlayPause: false }}
                    playInBackground={false}
                    volume={0}
                    // controls={true}
                    source={{ uri: currentMessage.image }}
                />
            }
            {currentMessage.msgType == 'IMAGE' && <Image source={{ uri: currentMessage.image }} style={{ width: 150, height: 100, marginBottom: 5, borderTopRightRadius: 8, borderTopLeftRadius: 8 }} />}
            {/* {currentMessage.msgType == 'AUDIO' && <Image source={{ uri: currentMessage.image }} style={{ width: 150, height: 100, marginBottom: 5, borderTopRightRadius: 8, borderTopLeftRadius: 8 }} />} */}
            {(currentMessage.msgType == 'FILE' || currentMessage.msgType == 'AUDIO') && <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10, marginTop: 5, marginRight: 5 }}>
                <View style={{ backgroundColor: '#007BF6', padding: 5, borderRadius: 5 }}>
                    <Text
                        style={{
                            color: 'white',
                            fontFamily: 'iconfont',
                            fontSize: 25,
                        }}>
                        {'\ue69c'}
                    </Text>
                </View>
                <Text style={{ padding: 5, color: '#0871ba', maxWidth: Dimensions.get('screen').width * 0.6 }}>{currentMessage.fileName}</Text></View>}

        </TouchableOpacity>;
    }
    const rendderUserName = (user) => {

        return <Text style={[styles.timeText, { marginLeft: 15 }]}>{user.name}</Text>;
    }
    const renderBubble = (props) => {
        const { currentMessage, previousMessage, nextMessage } = props;
        let contentExtend = currentMessage.contentExtend;
        if (contentExtend && typeof contentExtend == 'string') {
            contentExtend = JSON.parse(contentExtend)
            currentMessage.user._id = 'sys'
        }
        if (currentMessage.msgType == 'GROUP_SYS') {
            currentMessage.user._id = 'sys'
        }

        // console.log('contentExtend', contentExtend)
        let leftColor = 'white'
        let leftFontSize = 14
        let leftFontColor = '#101010'
        let backText = currentMessage.text;
        if (currentMessage.user._id == 'sys') {
            leftColor = '';
            leftFontSize = 12
            leftFontColor = '#666'
            if (!contentExtend) {
                contentExtend = { type: 'sys' }
            }

        }
        let canEdit = false;
        if (currentMessage.isBack && currentMessage.user._id != 'sys') {
            currentMessage.backText = backText;
            const formUserId = currentMessage.user._id
            currentMessage.user._id = 'sys'
            leftColor = '';
            leftFontSize = 12
            leftFontColor = '#666'
            if (!contentExtend) {
                contentExtend = { type: 'back' }
            }
            // console.log('backcccccccc',userInfo.id,formUserId)
            // console.log('xvxcvxcvxcvxcvxcvxvcxcv',currentMessage)
            if (route.params.isGroup) {
                currentMessage.text = (formUserId == userInfo.id ? '你' : currentMessage.user.name) + '撤回了一条消息'
                if (formUserId == userInfo.id) {
                    canEdit = true;
                }
            } else {
                currentMessage.text = (formUserId == userInfo.id ? '你' : route.params.title) + '撤回了一条消息'
                if (formUserId == userInfo.id) {
                    canEdit = true;
                }
            }
        }


        // if(currentMessage.image){
        //     return <Image source={{ uri: currentMessage.image }} style={{ width: 150, height: 100 }} />;
        // }
        return (
            <View>


                {/* <Text style={styles.timeText}>
                        {format(currentMessage.createdAt,'HH:mm')}
                    </Text> */}
                {!contentExtend ? <Bubble
                    {...props}
                    // renderTime={renderTime}
                    textStyle={{
                        left: {
                            color: leftFontColor,
                            fontSize: leftFontSize,
                        },
                        right: {
                            color: '#101010',
                            fontSize: leftFontSize,
                        },
                    }}
                    wrapperStyle={{
                        left: {
                            backgroundColor: leftColor,
                            borderRadius: 8, // 设置接收消息的气泡圆角
                            marginBottom: 15,
                            marginRight: 110
                        },
                        right: {
                            backgroundColor: '#CBE5F9',
                            borderRadius: 8, // 设置接收消息的气泡圆角
                            marginBottom: 15,
                            marginLeft: 110
                        },
                    }}
                /> :
                    <View style={{ width: Dimensions.get('screen').width * 0.95, paddingHorizontal: 10, alignItems: 'center' }}>
                        {

                            contentExtend.type == 'invitation' && <View style={{ paddingVertical: 3, flexDirection: 'row', flexWrap: 'wrap', }}><Text style={{ color: "#999", fontSize: 12 }}>{contentExtend.operator.userName}邀请 </Text>
                                {/* <View style={{ flexDirection: 'row', justifyContent: 'center' , flexWrap: 'wrap',}}> */}
                                {contentExtend.users.map((u, index) => {
                                    return <TouchableOpacity key={u.userId} style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 2 }} onPress={() => { navigation.navigate('ContactInfo', { id: u.userId }) }}>
                                        <Text style={{ color: "#007BF6", fontSize: 12 }}>{u.userName}</Text>
                                        {contentExtend.users.length > (index + 1) && <Text style={{ color: "#999", fontSize: 12 }}>、</Text>}
                                    </TouchableOpacity>
                                })
                                }
                                {/* </View> */}
                                <Text style={{ color: "#999", fontSize: 12 }}> 加入群聊</Text></View>
                        }
                        {

                            contentExtend.type == 'sys' && <View style={{ paddingVertical: 3, flexDirection: 'row' }}>

                                <Text style={{ color: "#999", fontSize: 12 }}>{currentMessage.text}</Text></View>
                        }
                        {

                            contentExtend.type == 'move' && <View style={{ paddingVertical: 3, flexDirection: 'row' }}>

                                <Text style={{ color: "#999", fontSize: 12 }}>{currentMessage.text}</Text></View>
                        }
                        {

                            contentExtend.type == 'back' && <View style={{ paddingVertical: 3, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

                                <Text style={{ color: "#999", fontSize: 12 }}>{currentMessage.text}</Text><TouchableOpacity onPress={() => {
                                    // Toast.info("复制成功")
                                    // Clipboard.setString(backText);
                                    setText(backText);
                                }}>{canEdit && <Text style={{ color: "#007BF6", fontSize: 12 }}> 重新编辑</Text>}</TouchableOpacity></View>
                        }

                    </View>
                }
            </View>
        );
    };
    // 加载更多消息的函数
    const [showLoading, setShowLoading] = useState(false);
    const [showEarler, setShowEarler] = useState(true);
    const [isTypeing, setIsTypeing] = useState(false);

    let loadding = false;
    const loadMoreMessages = async () => {
        // 这里应该是调用后端API获取更多消息的逻辑
        // 假设我们有一个函数叫 fetchMoreMessages，它返回更多消息

        // if (loadding) {
        //     console.log("---------load pass--------")
        //     return;
        // }


        loadding = true;
        setShowLoading(true);

        if (!viewId) {
            viewId = route.params.viewId
        }

        // Toast.info(viewId)

        let localMessages = await Storage.get(viewId);
        if (localMessages != null) {
            localMessages = JSON.parse(localMessages);
        } else {
            localMessages = [];
        }
        let prevItems = param.query.map(item => {
            if (localMessages && localMessages.length > 0 && item.fieldName == 'updated') {
                return { ...item, operator: "LT", value: format(localMessages[localMessages.length - 1].createdAt, 'yyyy-MM-dd HH:mm:ss') }
            }

            return { ...item }
        })

        const params = {
            'page': param.page + 1,
            "size": param.size,
            "query": prevItems
        }
        console.log('ddddddddd', params)

        const moreMessages = await history(route.params.toUserId, userInfo, params);
        setShowLoading(false);
        if (moreMessages.length > 0) {

            setParam(params)

        } else {
            if (params.page > 1) {
                setShowEarler(false)
                Toast.info("已加载全部数据");
            }
        }
        loadding = false;

        // const moreMessages=[
        //     {
        //         _id: new Date().getTime(),
        //         text: '你哈皮吗'+new Date().getTime(),
        //         createdAt: new Date('2024-10-11 11:11'),
        //         user: {
        //           _id: userInfo.id,
        //           name: userInfo.user.name,
        //         avatar: userInfo.user.avatar,
        //         },
        //       }
        // ]
        setMessages(prevMessages => GiftedChat.prepend(prevMessages, moreMessages));
        Storage.set(viewId, JSON.stringify([...messages, ...moreMessages]));
    };

    // 检查用户是否滚动到了顶部
    const isCloseToTop = ({ layoutMeasurement, contentOffset, contentSize }) => {
        const paddingToTop = 40;
        return contentSize.height - layoutMeasurement.height - paddingToTop <= contentOffset.y;
    };
    const onSendFromUser = useCallback(
        (messages) => {
            const createdAt = new Date()
            const messagesToUpload = messages.map(message => ({
                ...message,
                user,
                createdAt,
                _id: Math.round(Math.random() * 1000000),
            }))

            onSend(messagesToUpload)
        },
        [onSend]
    )
    const renderCustomActions = useCallback(
        props =>
            Platform.OS === 'web'
                ? null
                : (
                    //   <CustomActions {...props} onSend={onSendFromUser} />
                    // <TouchableOpacity style={{}} onPress={()=>{}}>
                    <View style={{ marginBottom: 8, paddingLeft: 10 }}>
                        <MyFilePicker placeholder={'请选择'} imageBtn={true} disabled={false} items={[
                            { label: '选择图库', value: 'imageLibrary' },
                            { label: '选择相机', value: 'camera' },
                            { label: '选择文件', value: 'file' },
                        ]} onConfirm={(value, setIsPickerVisible) => {
                            handleSelectUploadFile(value, setIsPickerVisible)
                        }} fontStyle={{ fontSize: 16, padding: 10, paddingLeft: 10 }} />
                    </View>
                ),
        [onSendFromUser]
    )
    const renderTime = (props) => {
        return (
            <View style={{
                flexDirection: 'row', marginBottom: 5, // 时间文本与气泡的间距
                marginHorizontal: 10
            }}>


                {props.currentMessage.user._id == userInfo.id && <View style={{ flexDirection: 'row' }}>
                    {props.currentMessage.status && props.currentMessage.status == 0 && <ActivityIndicator size={15} style={{ marginRight: 5 }} color="#0000ff" />}
                    {props.currentMessage.status && props.currentMessage.status == 1 && <ActivityIndicator size={15} style={{ marginRight: 5 }} color='red' />}
                    {(!route.params.isGroup && props.currentMessage.isRead) && <Text style={[styles.timeText, { fontFamily: "iconfont", fontSize: 16, marginRight: 5 }]}>{'\ue6ce'}</Text>}
                    {(!route.params.isGroup && !props.currentMessage.isRead) && <View style={{ padding: 6, borderRadius: 50, borderColor: "#7FB9F0", borderWidth: 1, marginRight: 5 }}></View>}
                    {/* {(route.params.isGroup && props.currentMessage.isRead) && <Text style={[styles.timeText, { fontFamily: "iconfont", fontSize: 16, marginRight: 5 }]}>{'\ue6ce'}</Text>} */}
                    {(route.params.isGroup && props.currentMessage.groupReadCount > 0) &&
                        <View style={{ padding: 1, borderRadius: 40, borderColor: "gray", borderWidth: 1, marginRight: 5 }}>
                            <View style={{ width: 12, height: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}><Text style={{
                                fontSize: 9, color: 'gray',
                                textAlign: 'center', alignItems: 'center'
                            }}>{props.currentMessage.groupReadCount}</Text></View>
                        </View>
                    }
                    {(route.params.isGroup && props.currentMessage.groupReadCount == 0) && <View style={{ padding: 6, borderRadius: 50, borderColor: "#7FB9F0", borderWidth: 1, marginRight: 5 }}></View>}

                </View>

                }
                <Text style={styles.timeText}>
                    {format(props.currentMessage.createdAt, 'HH:mm')}
                </Text>
            </View>

        );
    };

    const renderInputToolbar = (props) => {
        return (
            <InputToolbar
                {...props}
                containerStyle={{
                    backgroundColor: '#F6F6F6',
                    minHeight: 40,
                    borderTopWidth: 0,
                    paddingTop: 3
                    // flex:1,

                    //   marginBottom: 10,
                }}
            // primaryStyle={{ flex: 1, alignItems: 'center' }}
            />
        );
    };
    const renderLoadEarlier = (props) => {
        return (<LoadEarlier
            {...props}
            label='加载更多消息'
        >

        </LoadEarlier>);
    };
    //   const renderAccessory = () => {
    //     return (
    //       <View style={{  }}>
    //         {/* <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity>
    //         <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity>
    //         <TouchableOpacity>
    //           <Image source={require('../../../../assets/img/kaoqin.png')} style={{ width: 25, height: 25 }} />
    //         </TouchableOpacity> */}
    //       </View>
    //     );
    //   };

    async function checkCameraPermission(permission) {
        try {
            const cameraPermission = await RNPermissions.check(permission);

            switch (cameraPermission) {
                case RESULTS.UNAVAILABLE:
                    console.log('Camera permission is not available on this device.');
                    break;
                case RESULTS.DENIED:
                    console.log('User has explicitly denied access to the camera.');
                    break;
                case RESULTS.LIMITED:
                    console.log('User has limited access to the camera.');
                    break;
                case RESULTS.GRANTED:
                    console.log('User has granted access to the camera.');
                    break;
                default:
                    console.log('Unknown permission status');
            }

            return cameraPermission === RESULTS.GRANTED;
        } catch (error) {
            console.warn('Error occurred while checking camera permission:', error);
            return false;
        }
    }
    // 处理选择上传附件后的逻辑
    const handleSelectUploadFile = (value, setIsPickerVisible) => {
        if (value == 'camera') {
            const permition =
                Platform.OS == 'ios'
                    ? PERMISSIONS.IOS.CAMERA
                    : PERMISSIONS.ANDROID.CAMERA;
            checkCameraPermission(permition).then(granted => {
                console.log('检查权限：', granted);
                if (!granted) {
                    if (Platform.OS == 'ios') {
                        // 请求权限
                        RNPermissions.request(permition).then(result => {
                            console.log("权限：", result)
                            // 用户可能在此处更改了权限设置
                            if (result != 'granted') {
                                Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
                            } else {
                                setGranded(true);
                                // navigation.replace('ScanScreen', { from: pageFrom });
                            }
                        });
                    } else {
                        Alert.alert("提示", "为了文件上传或扫码识别，请允许此应用访问您的相机", [
                            { text: '取消', onPress: () => console.log('取消') },
                            {
                                text: '确认', onPress: () => {

                                    // 请求权限
                                    RNPermissions.request(permition).then(result => {
                                        console.log("权限：", result)
                                        // 用户可能在此处更改了权限设置
                                        if (result != 'granted') {
                                            Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
                                        } else {
                                            setGranded(true);
                                            // navigation.replace('ScanScreen', { from: pageFrom });
                                        }
                                    });
                                },
                            }

                        ])
                    } ß
                } else {
                    // 已经有权限，可以直接调用相机API
                }
            });
            handleImagePicker('camera', setIsPickerVisible);
        } else if (value == 'imageLibrary') {
            handleImagePicker('imageLibrary', setIsPickerVisible);
        } else if (value == 'file') {
            pickDocument(setIsPickerVisible);
        }
    };
    // 相机\选择照片
    const handleImagePicker = async (type, setIsPickerVisible) => {
        const fileData = await getCameraOrImage(type);
        if (fileData.status == 'success') {
            setIsPickerVisible(false);

            let forms = fileData.result.files.map(element => {
                let fileInfo = {
                    name: element.fileName,
                    type: element.type,
                    size: element.fileSize,
                };
                let formData = new FormData();
                element.name = element.fileName;
                formData.append('file', element);

                return { formData: formData, file: fileInfo };
            });
            await fileUploadHandle(forms, 'IMAGE');
        }
    };
    // 选择文件
    const pickDocument = async setIsPickerVisible => {
        const fileData = await getFile();
        if (fileData.status == 'success') {
            let forms = fileData.result.files.map(element => {
                let fileInfo = {
                    name: element.name,
                    type: element.type,
                    size: element.size,
                };
                let formData = new FormData();
                formData.append('file', element);

                return { formData: formData, file: fileInfo };
            });
            setIsPickerVisible(false);
            await fileUploadHandle(forms, 'FILE');

        }
    };
    // 上传文件
    const fileUploadHandle = async (selectDatas, type) => {
        let forms = [];
        let userInfo = await getUserInfo();
        initWebsocket(userInfo);
        initReadWebsocket(userInfo);
        toast.loading('文件上传中');
        for (var i = 0; i < selectDatas.length; i++) {
            let item = selectDatas[i];
            console.log('====>>>>>>>>>', JSON.stringify(item.formData))
            const data = await upLoadFile(item.formData);
            if (data.status == 'success') {
                // forms = [
                //   ...forms,
                //   {...item.file, path: data.result.path, file: data.result.file},
                // ];

                let msgType = "FILE"

                console.log('fileType', item.file.type)
                if (item.file.type) {

                    let ftype = item.file.type.split('/')[0];
                    console.log('ftype', ftype)
                    if (ftype == 'image') {
                        msgType = "IMAGE"
                    }
                    if (ftype == 'video') {
                        msgType = "VIDEO"
                    }
                    if (ftype == 'audio') {
                        msgType = 'AUDIO';
                    }
                }
                //群聊
                if (route.params && route.params.isGroup) {
                    const param = {
                        viewId: route.params.viewId,
                        content: data.result.file, groupId: route.params.toUserId, msgType: msgType, fileUrl: data.result.file,
                        fileName: item.file.name,
                        fileSize: item.file.size,
                        platform: 'app'
                    };
                    // console.log(param)
                    const res = await apiPostChat(Api.chat.groupSend, param);
                    if (!res.data.success) {
                        Toast.error(res.data.msg);

                    }
                }
                //单聊
                if (route.params && !route.params.isGroup) {
                    const param = {
                        viewId: viewId,
                        content: data.result.file, toUserId: route.params.toUserId, msgType: msgType, fileUrl: data.result.file,
                        fileName: item.file.name,
                        fileSize: item.file.size,
                        platform: 'app'
                    };
                    // console.log(param)
                    const res = await apiPostChat(Api.chat.send, param)
                    if (!res.data.success) {
                        Toast.error(res.data.msg);

                    }
                }

            } else {
                Alert.alert('提示', '上传失败', [
                    {
                        text: '确定',
                        onPress: () => { },
                        style: 'default',
                    },
                ]);
            }
        }
        toast.hide();
    };
    const callPhoneNumber = async (phoneNumber) => {
        try {

            if (Platform.OS === 'android') {
                // 对于Android平台
                Linking.openURL(`tel:${encodeURIComponent(phoneNumber)}`);
            } else if (Platform.OS === 'ios') {
                // 对于iOS平台
                // Linking.openURL(`tel://${phoneNumber}`);
                const url = `tel:${phoneNumber}`;
                if (await Linking.canOpenURL(url)) {
                    await Linking.openURL(url);
                } else {
                    Alert.alert('提示', '无法拨打电话，请检查电话号码或设备支持');
                }
            }


        } catch (error) {
            console.error('拨打电话时发生错误:', error);
        }
    };
    const customScrollToBottom = (props) => {
        return (
            //   <Text>底</Text>
            <Text style={{ color: '#777', fontFamily: "iconfont", fontSize: 20 }}>{'\ue683'}</Text>
        );
    };

    const [text, setText] = useState('');

    const [visible, setVisible] = useState(false);
    const hide = () => {
        setVisible(false)
        // this.forceUpdate();
    };
    const [callData, setCallData] = useState([])
    const changeSelectStatus = (item) => {

        const check = callData.filter(e => e.userId == item.userId).length > 0

        let newData = [...callData]
        if (check) {
            newData = callData.filter(e => e.userId != item.userId)
        } else {
            newData.push(item)
        }


        setCallData([...newData]);
    }
    const renderItem = ({ item }) => {
        console.log(item);
        return (
            <TouchableOpacity style={styles.item} onPress={() => { changeSelectStatus(item) }}>
                {callData.filter(e => e.userId == item.userId).length > 0 ? (<View style={[styles.radioOnActive]}>
                    <Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
                    (<View style={[styles.radioNoActive]}></View>)}

                <View style={styles.name}><Surname name={item.userName} width={47} height={47} fontSize={16} type={'first'} avatarUrl={item.userAvatar}></Surname></View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                    <Text style={[styles.label]}>{item.userName}</Text>
                </View>

            </TouchableOpacity>
        )
    }
    const chatRef = useRef();
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>

            <View style={{ flex: 1 }}>
                {userInfo.id && <GiftedChat
                    messages={messages}
                    timeFormat={'HH:mm'}
                    text={text}
                    onInputTextChanged={(val) => {

                        if (val == '@' && !text && route.params.isGroup) {
                            setVisible(true);
                        }
                        if (!text) {
                            setCallData([]);
                        }
                        setText(val);
                    }}
                    loadEarlier={showEarler}
                    isTyping={isTypeing}
                    isLoadingEarlier={showLoading}
                    // loadding={true}1
                    dateFormat='YYYY-MM-DD'
                    placeholder={'请输入文字'}
                    locale={'zh-cn'}
                    alwaysShowSend={true}
                    focusOnInputWhenKeyboardOpens={true}
                    //  inverted={false}
                    // renderAvatarOnTop={true}
                    // alignTop={true}
                    showAvatarForEveryMessage={true}
                    onSend={messages => onSend(messages)}
                    user={{
                        _id: userInfo.id,
                        name: userInfo.name,
                        avatar: userInfo.avatar,
                    }}
                    renderSend={renderSend}
                    renderTime={renderTime}
                    onLongPress={(context, message) => {
                        // console.log("message:", message)
                        showActionSheet(message)
                    }}
                    onPress={(context, message) => {
                        //  console.log("message:", message)
                        gotoReadList(message);

                    }}
            
                    renderAvatar={renderAvatar}
                    renderBubble={renderBubble}
                    renderUsernameOnMessage={true}
                    scrollToBottom={true}
                    scrollToBottomComponent={customScrollToBottom}
                    renderUsername={rendderUserName}
                    renderMessageImage={renderImage}
                    showUserAvatar={true}
                    isStatusBarTranslucentAndroid={false}
                    isKeyboardInternallyHandled={true}
                    keyboardShouldPersistTaps='always'
                    messagesContainerStyle={{ backgroundColor: '#EDEEF2' }}
                    // minComposerHeight={40}
                    maxComposerHeight={200}
                    renderSystemMessage={renderSystemMessage}
                    textInputRef={chatRef}
                    textInputProps={{

                        placeholder: '请输入消息...',  // 自定义占位符
                        autoCorrect: false,             // 关闭自动纠错
                        color: '#101010',
                        paddingLeft: 10,
                        backgroundColor: 'white',
                        borderRadius: 8,
                        alignItems: 'center',
                        backgroundColor: 'white',
                        autoFocus: Platform.OS == 'android',                // 自动聚焦
                        onSubmitEditing: () => console.log('提交'),  // 提交编辑时的回调
                        // 你可以在这里添加更多的 TextInput 属性
                    }}
                    listViewProps={{
                        // scrollEventThrottle: 400,
                        // onScroll: ({ nativeEvent }) => {
                        //     if (isCloseToTop(nativeEvent)) {
                        //         loadMoreMessages();
                        //     }
                        // }
                    }}
                    onLoadEarlier={() => {
                        // Toast.info('xxx');
                        loadMoreMessages();
                    }}
                    renderLoadEarlier={renderLoadEarlier}
                    parsePatterns={(linkStyle) => [
                        { type: 'phone', style: linkStyle, onPress: callPhoneNumber },
                    ]}
                    renderInputToolbar={renderInputToolbar}

                    //   renderInputToolbar={(props) => (
                    //     <InputToolbar {...props}>
                    //       <View style={styles.inputContainer}>
                    //         <View style={styles.attachmentButtons}>
                    //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                    //             <Text>🖼️</Text>
                    //           </TouchableOpacity>
                    //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                    //             <Text>📸</Text>
                    //           </TouchableOpacity>
                    //           <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                    //             <Text>📁</Text>
                    //           </TouchableOpacity>
                    //         </View>
                    //         <View style={styles.textInputContainer}>
                    //           {props.children}
                    //         </View>
                    //       </View>
                    //     </InputToolbar>
                    //   )}
                    // renderAccessory={renderAccessory} 
                    renderActions={renderCustomActions}
                //   renderActions={(props) => (
                //     <View style={styles.actionsContainer}>
                //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //         <Text>🖼️</Text>
                //       </TouchableOpacity>
                //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //         <Text>📸</Text>
                //       </TouchableOpacity>
                //       <TouchableOpacity onPress={()=>{}} style={styles.attachmentButton}>
                //         <Text>📁</Text>
                //       </TouchableOpacity>
                //     </View>
                //   )}
                />

                }
            </View>

            <Modal
                visible={visible}
                onRequestClose={hide}
                transparent={true}>
                <View style={stylesModal.modalContainer}>
                    <View style={stylesModal.modalContent}>
                        <View style={stylesModal.modalContentMiddle}>
                            <FlatList
                                data={groupUsers}
                                // extraData={param.query}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => JSON.stringify(item) + '-' + index}
                                ItemSeparatorComponent={() => {
                                    return <View style={{ backgroundColor: 'white' }}><SpliteLine></SpliteLine></View>
                                }}
                            />
                        </View>
                        <View style={stylesModal.modalContentButtom}>
                            <TouchableOpacity
                                style={[
                                    stylesModal.closeButton,
                                    { borderRightWidth: 1, borderColor: '#ECECEC' },
                                ]}
                                onPress={() => {
                                    hide();
                                }}>
                                <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => {

                                let text = '';
                                callData.forEach(e => {
                                    text = text + '@' + e.userName + " ";
                                })
                                setText(text);

                                // console.log(chatRef.current)
                                if (chatRef.current) {
                                    console.log("1")
                                    chatRef.current.focus()
                                    // TextInput.State.focusTextInput();
                                    // TextInput.State.blurTextInput(chatRef.current);
                                }

                                hide();

                            }}>
                                <Text style={{ color: '#1882f1', fontSize: 15 }}>确认</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>


    )
}

export default ChatInfo

const styles = StyleSheet.create({
    radioNoActive: {
        width: 24,
        height: 24,
        borderWidth: 1,
        borderColor: '#BBBBBB',
        borderRadius: 4,
        marginRight: 0,
        marginLeft: 20,
    },
    radioOnActive: {
        width: 24,
        height: 24,
        borderColor: '#BBBBBB',
        borderRadius: 4,
        marginRight: 0,
        marginLeft: 20,
        backgroundColor: '#287eee',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        paddingLeft: 20,
        fontSize: 16,
        color: '#101010',
        paddingRight: 10
    },
    content: {
        fontSize: 15,
        color: '#666666',
    },
    name: {
        backgroundColor: '#007EFF',
        // padding: 10,
        marginLeft: 20,
        borderRadius: 6
    },
    item: {
        flexDirection: "row",
        alignItems: 'center',
        height: 40,
        marginTop: 15,
        marginBottom: 15
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionsCoinputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    attachmentButtons: {
        flexDirection: 'row',
        marginRight: 10,
    },
    attachmentButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 5,
    },
    textInputContainer: {
        flex: 1,
    }, ntainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 10,
    },
    attachmentButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonText: {
        color: '#fff',
    },

    flatListBox: {
        paddingBottom: 30,
        flex: 1
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
    input: {
        height: 48,
        width: Dimensions.get('screen').width * 0.7,
        borderColor: '#F0F0F0',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        color: '#101010',
    },
    button: {
        padding: 15,
        width: Dimensions.get('screen').width * 0.7,
        backgroundColor: 'white',
        borderRadius: 5,
        alignItems: 'center'
    },
    recordingButton: {
        backgroundColor: '#17CA6B',

    },
    bubleWrapper: {
        // justifyContent: 'center', // 使时间文本居中
        // alignItems: 'center', // 使时间文本居中
        marginHorizontal: 10,
        backgroundColor: 'red',
        width: Dimensions.get('screen').width * 0.7
    },
    timeText: {
        fontSize: 12,
        color: 'gray',
    },
})
const stylesModal = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    clearContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // paddingBottom: 150,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    modalContent: {
        height: 500,
        backgroundColor: 'white',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    modalContentTop: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContentMiddle: {
        flex: 1,
        marginBottom: 5,
    },
    modalContentButtom: {
        height: 60,
        width: Dimensions.get('window').width,
        borderTopColor: '#ECECEC',
        borderTopWidth: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
    },
    closeButton: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        height: 60,
    },
});
