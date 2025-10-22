import { Alert, Image, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native'
import React, { use, useEffect, useRef, useState } from 'react'
import MyListView from '../../../component/MyListView'
import Storage from '../../../../Storage';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import Surname from '../../../component/Surname';
import Toast from 'react-native-toast-hybrid';
import BadgeView from '../../../component/BadgeView';
import ChatListView from '../../../component/ChatListView';
import { useFocusEffect } from '@react-navigation/native';
import { apiGet, apiGetChat, apiPostChat, CHAT_WS } from '../../../../request/http';
import { format } from 'date-fns';
import { useDispatch } from 'react-redux';
import JPush from 'jpush-react-native';
import ActionSheet from 'react-native-actions-sheet';

/**
 * 聊天列表
 * @returns 
 */
let chatViewConnection = null;
let isclose = false;
let userInfoStatic;
const ChatList = ({ navigation, route }) => {
    const [isInit, setIsInit] = useState(false);
    const [userInfo, setUserInfo] = useState({ id: null });
    const [wsUrl, setWsUrl] = useState('');
    const dispatch = useDispatch();
    const [listData, setListData] = useState([]);


    useEffect(() => {
        navigation.setOptions({
            title: "聊天", headerRight: () => (
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                        onPress={() => {
                            navigation.navigate('AddressBookSearch')
                        }}
                    >
                        <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 25, padding: 10, marginRight: 0 }}>{'\ue6c7'}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            navigation.navigate("SelectPersonnelCommonMultiple", { from: 'ChatList', title: "发起群聊", selects: [] })
                        }}
                    >
                        <Text style={{ color: '#101010', fontFamily: "iconfont", fontSize: 25, padding: 10, marginRight: 10 }}>{'\ue665'}</Text>
                    </TouchableOpacity>

                </View>
            ),
        });

    }, []);

    useEffect(() => {

        if (route.params && route.params.from == 'SelectPersonnelCommonMultiple') {
            console.log(route.params.data.userList)

            if (route.params.data.userList.length > 0) {
                handleSelectUser(route.params.data.userList);
            }

        }
    }, [route.params]);

    useFocusEffect(
        React.useCallback(() => {
            getUserInfo();
            readUnread();
            return () => {
                if (chatViewConnection) {
                    isclose = true;
                    chatViewConnection.close();
                }
            }
        }, []),
    );

    const handleSelectUser = async (users) => {
        const res = await apiPostChat(Api.chat.addGroup,
            {
                groupName: '',
                groupUsers: users
            });
        if (res.data.success) {
            navigation.navigate("ChatInfo", { toUserId: res.data.data.groupId, title: res.data.data.groupName, avatar: null, isGroup: true, managerId: userInfo.id })

        }
    }

    const readUnread = async () => {
        let readNum = 0;
        let chatNum = 0;
        const res = await apiGet(Api.message.unreadCount);
        console.log("chat-news的未读消息", res.data.data)
        if (res.data.success && res.data.data != undefined) {
            // setNoRead(res.data.data);

            readNum = parseInt(res.data.data)
            JPush.setBadge({ appBadge: readNum, badge: readNum });
            //   setStatus({readNum:readNum});

        }
        const chatRes = await apiGetChat(Api.chat.unread);
        console.log("chat-chat的聊天消息", chatRes.data.data)
        if (chatRes.data.success && chatRes.data.data != undefined) {
            // setNoRead(res.data.data);

            chatNum = parseInt(chatRes.data.data)

            //   setStatus({readNum:readNum});

        }
        JPush.setBadge({ appBadge: readNum + chatNum, badge: readNum + chatNum });
        dispatch({ type: 'SET_CUSTOM_EVENT_DATA', payload: { readNum: readNum, chatNum: chatNum } });
    }

    const wsConfig = async (userInfo) => {
        const res = await apiGetChat(Api.chat.config);
        if (res.data.success) {
            setWsUrl(res.data.data.wsBaseUrl);
            initWebsocket(res.data.data.wsBaseUrl, userInfo);
        }
    }

    //初始化websocket
    const initWebsocket = (wsUrl, userInfo) => {
        console.log('聊天列表服务器已进入')
        chatViewConnection = null;
        let chatWsUrl = `${CHAT_WS}`
        if (wsUrl) { chatWsUrl = wsUrl; }
        // connection = new WebSocket('wss://oa.sxqsst.cn/message/mobile/' + userInfo.id)
        const url = `${chatWsUrl}/chat/view/receiver?userId=${userInfo.id}&platform=app`;
        console.log(url)
        chatViewConnection = new WebSocket(url)
        chatViewConnection.onopen = (event) => {
            // console.log(event)
            // setConnectStatus(true)
            connectStatus = true;
            console.log("聊天列表服务器已连接");

        }

        chatViewConnection.onmessage = function (event) {
            console.log("w-chat-view:", event.data)
            let data = JSON.parse(event.data);
            data = data.data;
            // Vibration.vibrate()
            console.log(data)
            console.log(typeof data)
            console.log(data.sendDate)

            let map = {
                'id': data.viewId,
                "group": null,
                "groupId": data.groupId,
                "groupName": data.groupName,
                "groupUserIds": null,
                "isGroup": false,
                "latestMessageContent": data.message,
                "latestMessageSendDate": data.sendDate ? data.sendDate.substring(0, 19) : '',
                "oaUserAvatar": data.fromUserAvatar,
                "oaUserName": data.fromUserName,
                "oaUserId": data.fromUserId,
                "staffStatus": "service",
                "fromUserId": data.fromUserId,
                "unReadCount": data.unRead
            }
            // console.log('-----------------------View->',listData)
            // setListData([...listData,map]);
            setListData((preData) => {
                let result;
                let id = null;

                let preDataList = preData.map(e => {
                    if (e.group) {
                        e.groupId = e.group.id
                    }
                    return e;
                });
                let isTop = false;
                let ignored = false;
                if (map.groupId) {


                    let groupNum = preDataList.filter(f => f.groupId == map.groupId);
                    if (groupNum.length > 0) {
                        // id = groupNum[0].id
                        isTop = groupNum[0].top;
                        ignored = groupNum[0].ignored
                    }
                    //群聊
                    let msgItem = preDataList.filter(e => e.groupId == map.groupId)
                    result = preDataList.filter(e => e.groupId != map.groupId)
                    if (msgItem.length > 0) {
                        let count = 0;
                        if (msgItem[0].unReadCount) {
                            count = parseInt(msgItem[0].unReadCount)
                        }
                        map.unReadCount = count + 1;
                    }
                    map.isGroup = true
                    const group = {
                        avatar: data.groupAvatar,
                        id: data.groupId,
                        groupName: data.groupName,
                        managerId: null,

                    }
                    map.group = group;
                } else {
                    console.log(map.id);
                    let userNum = preDataList.filter(f => f.id == map.id);
                    console.log(userNum);
                    if (userNum.length > 0) {
                        // id = userNum[0].id;
                        isTop = userNum[0].top;
                        ignored = userNum[0].ignored;
                    }
                    //个人消息
                    let msgItem = preData.filter(e => e.id == map.id)
                    result = preDataList.filter(e => e.id != map.id)
                    if (msgItem.length > 0) {
                        map.unReadCount = parseInt(msgItem[0].unReadCount) + 1;
                    }

                }
                console.log('ignored', ignored)
                map.top = isTop;
                map.ignored = ignored;
                // if (id) {
                //     map.id = id
                // } else {
                //     map.id = data.messageId
                // }
                if (map.top) {
                    result.unshift(map);
                } else {
                    let topNum = result.filter(f => f.top);
                    result.splice(topNum.length, 0, map);
                }


                //

                return result;
            });


            // that.list.push(JSON.parse(event.data));
            readUnread();
        }
        //连接断开
        chatViewConnection.onclose = (event) => {
            console.log('onClose:', event)
            // setConnectStatus(false);
            connectStatus = false;
            console.log("聊天列表连接已断开！")
            setTimeout(() => {
                if (!isclose) {
                    initWebsocket(wsUrl, userInfo);
                }
            }, 100);
        }
        chatViewConnection.onerror = (event) => {
            console.log(event);
            //  setConnectStatus(false);
            //  connectStatus=false
            console.log("聊天列表服务连接异常")
            // setTimeout(()=>{
            //     initWebsocket();
            // },1000);
        }
    }

    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        // console.log('userInfo:', userInfo)
        if (userInfo) {
            userInfoStatic = userInfo;
            setUserInfo(userInfo)
            wsConfig(userInfo);
            getNewList()
            setIsInit(true);
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }
    const toSearch = (queryTitle) => {
        let prevItems = param.query.map(item => {
            if (item.fieldName == 'content') {
                return { ...item, value: queryTitle }
            }
            return { ...item }
        }
        )
        console.log("cccccccc", prevItems)
        setParam({ ...param, query: prevItems }
        )
    }
    const [param, setParam] = useState({
        page: 1,
        size: 20,
        query: [],
    })


    const getNewList = async () => {

        const newParams = {
            page: 1,
            size: 10,
            query: [],
        }

        const res = await apiPostChat(Api.chat.list, newParams);
        let date = new Date().getTime();
        if (res.data.success) {
            // console.log('newList',res.data.data)
            const firstList = res.data.data.result.reverse();
            setListData((preData) => {
                let result = preData;
                firstList.forEach(data => {

                    if (data.group) {

                        data.groupId = data.group.id
                    }

                    if (result.filter(e => e.id == data.id).length > 0) {
                        // console.log("----ddddd----",data.latestMessageContent)
                        result = result.filter(e => e.id != data.id)
                        result.unshift(data);
                    } else {

                        if (data.group) {
                            result = result.filter(e => e.groupId != data.groupId)

                        } else {
                            result = result.filter(e => e.oaUserId != data.oaUserId)
                        }

                        result.unshift(data);
                    }
                });
                console.log(new Date().getTime() - date)
                return result;
            });
        }
    }
    function differenceById(array1, array2) {
        return array1.filter(obj1 => !array2.find(obj2 => obj1.id === obj2.id));
    }
    const actionSheetRef = useRef(null);
    const [itemData, setItemData] = useState({});
    const [itemDataIndex, setItemDataIndex] = useState(0);
    const [topText, setTopText] = useState("置顶");
    const [ignoreText, setIgnoreText] = useState('取消置顶');

    const showActionSheet = (it) => {
        setItemData(it);
        actionSheetRef.current?.show();
    };
    const hideActionSheet = () => {
        actionSheetRef.current?.hide();
    };

    const showActionSheets = (buttonIndex) => {



        if (buttonIndex === 0) {
            viewTop();
        }
        if (buttonIndex === 1) {
            Alert.alert("提示", "确认删除（记录会清除）?", [
                { text: '取消', onPress: () => console.log('取消') },
                {
                    text: '确认', onPress: () => {
                        deleteMessage()
                    }
                },

            ])
        }

        if (buttonIndex === 2) {
            viewIgnore();
        }
        hideActionSheet();

        // ActionSheet.showActionSheetWithOptions({
        //     options: options,
        //     cancelButtonIndex: options.length - 1,
        //     destructiveButtonIndex: 1,
        //     title: '',
        //     message: '',
        // },
        //     (buttonIndex) => {
        //         if (buttonIndex === 0) {
        //             viewTop(it, setIt);
        //         }
        //         if (buttonIndex === 1) {
        //             Alert.alert("提示", "确认删除（记录会清除）?", [
        //                 { text: '取消', onPress: () => console.log('取消') },
        //                 {
        //                     text: '确认', onPress: () => {
        //                         deleteMessage(it, setIt)
        //                     }
        //                 },

        //             ])

        //         }
        //         if (buttonIndex === 2) {
        //             viewIgnore(it, setIt);
        //         }


        //     });
    };

    const viewTop = async () => {
        if (itemData.top) {

            let topUrl = Api.chat.cancelTop + itemData.id;
            // if(it.isGroup){
            //     topUrl=Api.chat.cancelTop+it.group.id;
            // }else{
            //     console.log(sortAndJoin(it.fromUserId,userInfo.id))
            //     topUrl=Api.chat.cancelTop+sortAndJoin(it.fromUserId,userInfo.id);
            // }
            const res = await apiPostChat(topUrl)
            if (res.data.success) {
                Toast.info('取消置顶成功');
                // listData[itemDataIndex]={ ...itemData, top: false }
                // setListData(listData);
                getNewList()
                // setParam({...param,example:{}});
            }
        } else {
            let topUrl = Api.chat.toTop + itemData.id;
            // if(it.isGroup){
            //     topUrl=Api.chat.toTop+it.group.id;
            // }else{
            //     console.log(sortAndJoin(it.fromUserId,userInfo.id))
            //     topUrl=Api.chat.toTop+sortAndJoin(it.fromUserId,userInfo.id);
            // }
            const res = await apiPostChat(topUrl)
            if (res.data.success) {
                Toast.info('置顶成功');
                // setIt({ ...it, top: true });
                getNewList()

                // setParam({...param,example:{}});
            }
        }

    }
    const viewIgnore = async () => {
        if (itemData.ignored) {
            const res = await apiPostChat(Api.chat.receive + itemData.id)
            if (res.data.success) {
                Toast.info('消息接收成功');
                // setIt({ ...it, ignored: false });
                 setParam({...param,example:{}});
            }
        } else {
            const res = await apiPostChat(Api.chat.ignore + itemData.id)
            if (res.data.success) {
                Toast.info('免打扰设置成功');
                // setIt({ ...it, ignored: true });
                setParam({...param,example:{}});
            }

        }
    }

    const deleteMessage = async () => {

        let delUrl = Api.chat.viewDel + itemData.id;
        // if(it.isGroup){
        //     delUrl=Api.chat.viewDel+it.group.id;
        // }else{
        //     console.log(sortAndJoin(it.fromUserId,userInfo.id))
        //     delUrl=Api.chat.viewDel+sortAndJoin(it.fromUserId,userInfo.id);
        // }
        const res = await apiPostChat(delUrl)
        if (res.data.success) {
            Toast.info('删除成功');
            // setIt({ ...itemData, isDel: true });

            setListData((preData) => {
                let result = preData.filter(e => e.id != itemData.id);
                let delObj = preData.filter(e => e.id == itemData.id);
                if (delObj.length > 0) {
                    console.log('---------' + delObj[0].id + '-------')
                    delObj[0].isDel = true;
                    result.push(delObj[0]);
                }

                return result;
            });

            // setParam({...param,example:{}});
        }

    }


    const Item = ({ item, index }) => {
        const [it, setIt] = useState({ ...item });

        // [{"group": null, "groupId": null, "groupUserIds": null, "id": "6171b87d-c903-42f0-ba0b-018684442f0b", "isGroup": false, "latestMessageContent": null,
        //      "latestMessageSendDate": null, "oaUserAvatar": null, "oaUserName": "李博", "toUserId": null}, {"group": null, "groupId": null, "groupUserIds": null,
        //          "id": "bd38480a-38a4-4a50-a6fd-c0164195b94a", "isGroup": false, "latestMessageContent": null, "latestMessageSendDate": null, 
        //          "oaUserAvatar": "https://oa.sxqsst.cn/upload/oa/2024-05-31/cd0852ab-dcce-48a2-8b95-593cb935a1af.jpg", "oaUserName": "孙裕豪", "toUserId": null},
        //           {"group": null, "groupId": null, "groupUserIds": null, "id": "b990eb5c-6001-45b3-be1b-7bd213ecf42e", "isGroup": false, "latestMessageContent": null, "latestMessageSendDate": null, 
        //             "oaUserAvatar": null, "oaUserName": "朱肖艳", "toUserId": null}, {"group": null, "groupId": null, "groupUserIds": null, "id": "a59a0fc9-826c-42f8-9af3-2a1bcbc3d7a6", 
        //                 "isGroup": false, "latestMessageContent": null, "latestMessageSendDate": null, "oaUserAvatar": null, "oaUserName": "付荣浩", "toUserId": null},
        //                  {"group": null, "groupId": null, "groupUserIds": null, "id": "3482a11a-125f-46ca-99ed-ef2baf8d98b0", "isGroup": false, "latestMessageContent": null, "latestMessageSendDate": null, 
        //                     "oaUserAvatar": null, "oaUserName": null, "toUserId": null}]



        return (<TouchableOpacity onPress={() => {

            // console.log('11111111111111',userInfoStatic)
            if (it.isGroup) {
                navigation.navigate("ChatInfo", { userInfo: userInfoStatic, viewId: item.id, toUserId: item.group.id, title: item.group.groupName, avatar: item.group.avatar, isGroup: true, managerId: item.group.managerId, top: it.top, ignored: it.ignored })
            } else {
                navigation.navigate("ChatInfo", { userInfo: userInfoStatic, viewId: item.id, toUserId: item.fromUserId, title: item.oaUserName, avatar: item.oaUserAvatar, isGroup: false, top: it.top, ignored: it.ignored })
            }


        }} onLongPress={() => {
            if (it.top) {
                setTopText('取消置顶');
            } else {
                setTopText('置顶');
            }
            if (it.ignored) {
                setIgnoreText('取消免打扰');
            } else {
                setIgnoreText('免打扰');
            }
            showActionSheet(it);
        }}>
            {!it.isDel && <View><View style={{ padding: 15, backgroundColor: it.top ? '#f2f2f2' : 'white', flexDirection: "row" }}>
                <BadgeView count={it.unReadCount}>
                    {!it.isGroup && <Surname name={it.oaUserName} avatarUrl={it.oaUserAvatar} type='first' width={45} height={45} fontSize={18} backgroundColor={'#007BF6'}></Surname>}
                    {it.isGroup && <Surname name={'群'} avatarUrl={it.group ? it.group.avatar : null} type='first' width={45} height={45} fontSize={18} backgroundColor={'#17CA6B'}></Surname>}
                </BadgeView>


                <View style={{ marginLeft: 10, justifyContent: 'center', flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {it.isGroup && <Text style={{ fontSize: 16, maxWidth: 200, color: '#101010' }} numberOfLines={1} >{it.group.groupName}</Text>}
                        {!it.isGroup && <Text style={{ fontSize: 16, color: '#101010' }}>{it.oaUserName}</Text>}
                        {it.latestMessageSendDate && <Text style={{ color: '#CDCDCD' }}>{format(it.latestMessageSendDate, 'MM/dd HH:mm')}</Text>}
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text numberOfLines={1} style={{ fontSize: 14, marginTop: 6, color: '#9B9B9B' }}>{it.latestMessageContent}</Text>
                        {it.ignored && <Image source={require('../../../../assets/img/ignore.png')} style={{ width: 15, height: 15 }}></Image>}
                    </View>

                </View>

            </View>
                <View style={styles.separator}></View>
            </View>
            }
        </TouchableOpacity>
        )
    }

    const renderItem = ({ item, index }) => (

        <Item item={item} index={index} />
    );

    return (
        <View style={{ flex: 1 }}>
            {/* <SearchInput onSubmitEditing={() => { }}
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput> */}


            {isInit && <ChatListView
                style={styles.flatListBox}
                // separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.chat.list}
                listdata={listData}
                onListChange={(data) => {
                    console.log('--------onchange--------<', data.length, listData.length)
                    if (data.length != listData.length) {
                        setListData([...data]);
                    }


                }}
            >

            </ChatListView>}
            {/* <ActionSheet id="example-sheet">
      <View style={{ padding: 20 }}>
        <Text>请选择操作</Text>
        <Button title="拍照" onPress={() => console.log('拍照')} />
        <Button title="从相册选择" onPress={() => console.log('相册')} />
        <Button title="取消" onPress={() => ActionSheet.hide('example-sheet')} />
      </View>
    </ActionSheet> */}

            <ActionSheet ref={actionSheetRef}>
                <View style={{ padding: 20, justifyContent: 'center' }}>

                    <Text style={styles.actionsheet} onPress={() => showActionSheets(0)}>{topText}</Text>
                    <Text style={[styles.actionsheet, { color: 'red' }]} onPress={() => showActionSheets(1)}>删除</Text>
                    <Text style={styles.actionsheet} onPress={() => showActionSheets(2)}>{ignoreText}</Text>
                    <Text style={[styles.actionsheet]} onPress={() => actionSheetRef.current?.hide()}>取消</Text>
                </View>
            </ActionSheet>
        </View>
    )
}

export default ChatList

const styles = StyleSheet.create({
    actionsheet: {
        padding: 10,
        marginVertical:2,
        marginHorizontal:30,
        textAlign: 'center',
        fontSize: 16,
        color:'#000',
        borderBottomWidth:1,
        borderBottomColor:'#ccc',
        borderStyle:'dashed'
    },
    flatListBox: {
        paddingBottom: 30
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
})
