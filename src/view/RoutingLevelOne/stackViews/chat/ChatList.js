import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import MyListView from '../../../component/MyListView'
import Storage from '../../../../Storage';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import Surname from '../../../component/Surname';
import Toast from 'react-native-toast-hybrid';
import ActionSheet from 'react-native-action-sheet';
import BadgeView from '../../../component/BadgeView';
import ChatListView from '../../../component/ChatListView';
import { useFocusEffect } from '@react-navigation/native';
import { apiGet, apiGetChat } from '../../../../request/http';
import { format } from 'date-fns';
/**
 * 聊天列表
 * @returns 
 */
const ChatList = ({ navigation, route }) => {
    const [isInit, setIsInit] = useState(false);
    const [userInfo, setUserInfo] = useState({ id: null });
    const [wsUrl, setWsUrl] = useState('');

    useFocusEffect(
        React.useCallback(() => {
            // setParam({...param,query:[]})
            return () => { };
        }, []),
    );

    useEffect(() => {
        if(userInfo.id){
            wsConfig();
        }
        // return ()=>{connection==null}
    }, [userInfo.id]);
    useEffect(()=>{
        getUserInfo();
    },[]);

    const wsConfig = async () => {
        const res = await apiGetChat(Api.chat.config);
        if (res.data.success) {
            setWsUrl(res.data.data.wsBaseUrl);
            initWebsocket(userInfo);
        }
    }

        //初始化websocket
        const initWebsocket = (userInfo) => {
            console.log('聊天列表服务器已进入')
            connection = null;
            // connection = new WebSocket('wss://oa.sxqsst.cn/message/mobile/' + userInfo.id)
            connection = new WebSocket(`wss://aichatws.ewsoftware.cn/chat/view/receiver?id=${userInfo.id}`)
            connection.onopen = (event) => {
                // console.log(event)
                // setConnectStatus(true)
                connectStatus = true;
                console.log("聊天列表服务器已连接");
    
            }
            connection.onmessage = function (event) {
                console.log("ws:", event.data)
                let data = JSON.parse(event.data)
              
    
                // that.list.push(JSON.parse(event.data));
            }
            //连接断开
            connection.onclose = (event) => {
                console.log('onClose:', event)
                // setConnectStatus(false);
                connectStatus = false;
                console.log("聊天列表连接已断开！")
                setTimeout(() => {
    
                    initWebsocket(userInfo);
                }, 100);
            }
            connection.onerror = (event) => {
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
            setUserInfo(userInfo)
            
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
        size: 10,
        query: [],
    })

    const [options, setOptions] = useState([
        '置顶',
        '删除',
        '不显示',
        '取消',
    ]);

    const showActionSheet = (id) => {
        ActionSheet.showActionSheetWithOptions({
            options: options,
            cancelButtonIndex: options.length - 1,
            destructiveButtonIndex: 1,
            title: '',
            message: '',
        },
            (buttonIndex) => {
                if (buttonIndex === 0) {
                    Toast.info(id)
                }
            });
    };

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

            if(it.isGroup){
                navigation.navigate("ChatInfo", { toUserId: it.group.id, title: it.group.groupName, avatar: it.group.avatar,isGroup:true,managerId:it.group.managerId }) 
            }else{
                navigation.navigate("ChatInfo", { toUserId: it.toUserId, title: it.oaUserName, avatar: it.avatar,isGroup:false }) 
            }
            
            
            }} onLongPress={() => { showActionSheet(item.id) }}>
            <View style={{ padding: 15, backgroundColor: 'white', flexDirection: "row" }}>
                <BadgeView count={it.unReadCount}>
                    {!it.isGroup&&<Surname name={it.oaUserName} avatarUrl={it.oaUserAvatar} type='first' width={45} height={45} fontSize={18} backgroundColor={'#007BF6'}></Surname>}
                    {it.isGroup&&<Surname name={'群'} avatarUrl={it.group?it.group.avatar:null} type='first' width={45} height={45} fontSize={18} backgroundColor={'#17CA6B'}></Surname>}
                </BadgeView>


                <View style={{ marginLeft: 10, justifyContent: 'center', flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    {it.isGroup&&<Text style={{ fontSize: 16,maxWidth:200}} numberOfLines={1} >{it.group.groupName}</Text>}
                    {!it.isGroup&&<Text style={{ fontSize: 16 }}>{it.oaUserName}</Text>}
                        { it.latestMessageSendDate&& <Text style={{ color: '#CDCDCD' }}>{format(it.latestMessageSendDate,'MM/dd HH:mm')}</Text>}
                    </View>

                    <Text numberOfLines={1} style={{ fontSize: 14, marginTop: 6, color: '#9B9B9B' }}>{it.latestMessageContent}</Text>
                </View>
            </View>
        </TouchableOpacity>
        )
    }

    const renderItem = ({ item, index }) => (

        <Item item={item} index={index} />
    );
    return (
        <View style={{ flex: 1 }}>
            <SearchInput onSubmitEditing={() => { }}
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput>


            {isInit && <ChatListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.chat.list}
            >

            </ChatListView>}
        </View>
    )
}

export default ChatList

const styles = StyleSheet.create({
    flatListBox: {
        paddingBottom: 30
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
})
