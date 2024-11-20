import { Dimensions, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Surname from '../../../component/Surname'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPostChat } from '../../../../request/http'
import Api from '../../../../request/api/Api'
import Toast from 'react-native-toast-hybrid'
import { StackActions } from '@react-navigation/native'
import { sortAndJoin } from '../../../component/Utils'

const ChatInfoDetail = ({ navigation, route }) => {


    const [selects, setSelects] = useState([]);
    const [groupUserNum, setGroupUserNum] = useState(0);
    const [viewTop, setViewTop] = useState(0);
    const [viewIgnore, setViewIgnore] = useState(0);


    useEffect(() => {

        console.log(route.params)
        setViewTop(route.params.top);
        setViewIgnore(route.params.ignored);
        // 如果是从选择人员页面返回
        let getUsers = true;
        if (route.params.from == 'SelectPersonnelCommonMultiple') {
            getUsers = false;
            console.log(route.params.data.userList)

            if (route.params.data.userList.length > 0) {
                handleSelectUser(route.params.data.userList);
            }

        }
        if (route.params.from == 'GroupUsers') {
            getUsers = false;
            if (route.params.data.userList.length > 0) {
                handleSelectUserDel(route.params.data.userList);
            }

        }

        if (route.params.toUserId && !route.params.isGroup) {
            const data = {
                "userName": route.params.title,
                "userId": route.params.toUserId,
                "userAvatar": route.params.avatar
            }
            setSelects((preDataList)=>{

                console.log(preDataList,route.params.toUserId);
                console.log(preDataList.filter(e=>e.userId==route.params.toUserId).length);
                if(preDataList.filter(e=>e.userId==route.params.toUserId).length>0){

                    return preDataList;
                }
                preDataList.push(data);
                
                return [...preDataList];

            })
        }
        if (getUsers && route.params.toUserId && route.params.isGroup) {
            groupUsers(route.params.toUserId)
        }


    }, [route.params]);

    const doViewTop = async () => {
        console.log("1")
        if (viewTop) {
            console.log("2")
            let topUrl=Api.chat.cancelTop + route.params.viewId;
            const res = await apiPostChat(topUrl)
            console.log("3")
            if (res.data.success) {
                // Toast.info('取消置顶成功');
                setViewTop(false);
               
            }
        } else {
            console.log("4")
            let topUrl=Api.chat.toTop +route.params.viewId;
            const res = await apiPostChat(topUrl)
            console.log("5")
            if (res.data.success) {
                // Toast.info('置顶成功');
                setViewTop(true);
            }
        }
    }
    const doViewIgnore = async () => {
        console.log("1")
        if (viewIgnore) {
            const res = await apiPostChat(Api.chat.receive + route.params.viewId)
            console.log("2")
            if (res.data.success) {
                // Toast.info('消息接收成功');
                setViewIgnore(false);
               
            }
        } else {
            console.log("3")
            const res = await apiPostChat(Api.chat.ignore +route.params.viewId)
            console.log("4")
            if (res.data.success) {
                // Toast.info('免打扰设置成功');
                setViewIgnore(true);
            }
        }
    }

    const groupUsers = async (groupId) => {
        const res = await apiPostChat(Api.chat.users, { page: 1, size: 18, example: { groupId: groupId }, });
        if (res.data.success) {
            setSelects(res.data.data.result);
            setGroupUserNum(res.data.data.total)
        }
    }
    const handleSelectUserDel = async (users) => {

        const removeUserIds = users.map(e => { return e.userId });

        if (route.params.isGroup) {
            console.log("=======================")
            const res = await apiPostChat(Api.chat.groupMoveUser + route.params.toUserId,
                removeUserIds);
            console.log(res.data)
            console.log("=======================")
            if (res.data.success) {

                Toast.info("操作成功");
                const newUsers = selects.filter(f => {
                    const ll = users.filter(uf => uf.userId == f.userId);

                    return ll.length < 1;
                });


                console.log(newUsers)

                setSelects([...newUsers]);
                setGroupUserNum(groupUserNum - users.length)
            }
        }
    }

    const handleSelectUser = async (users) => {
        if (route.params.isGroup) {
            console.log("=======================")
            const res = await apiPostChat(Api.chat.invite,
                {
                    id: route.params.toUserId,
                    groupUsers: users
                });
            console.log(res.data)
            console.log("=======================")
            if (res.data.success) {
                setSelects([...selects, ...users]);
                setGroupUserNum(groupUserNum + users.length)
            }
        } else {
            const data = {
                "userName": route.params.title,
                "userId": route.params.toUserId,
                "userAvatar": route.params.avatar
            }
            if (!users.filter(e => e.userId == route.params.toUserId).length > 0) {
                users.unshift(data);
            }
            const res = await apiPostChat(Api.chat.addGroup,
                {
                    groupName: '',
                    groupUsers: users
                });
            if (res.data.success) {
                navigation.replace("ChatInfo", { toUserId: res.data.data.groupId, title: res.data.data.groupName, avatar: null, isGroup: true, managerId: route.params.userInfo.id })

            }
        }
    }
    const hide = () => {
        setVisible(false)
        // this.forceUpdate();
    };
    const clearHide = () => {
        setClearVisible(false)
        // this.forceUpdate();
    };

    const changeGroupName = async () => {
        if (groupName.length > 10) {
            Toast.error('群组名称不能大于10个字');
            return

        }
        const res = await apiPostChat(Api.chat.groupChangeName, {
            groupId: route.params.toUserId,
            groupName: groupName,
            bulletin: "--",
        });
        console.log(res.data)
        if (res.data.success) {
            route.params.title = groupName;
            hide();
        }
    }

    const [visible, setVisible] = useState(false);
    const [clearVisible, setClearVisible] = useState(false);
    const [confirmText, setConfirmText] = useState('');
    const [confirmType, setConfirmType] = useState(1);

    const [groupName, setGroupName] = useState('');

    const clearMsg = async()=>{
        if(route.params.isGroup){

            const res= await apiPostChat(Api.chat.groupClear+route.params.toUserId);
            
            if(res.data.success){

                Toast.info('清空聊天记录成功');
                if(Platform.OS=='ios'){
                    setTimeout(() => {
                        clearHide();
                        navigation.goBack();
                    }, 1000);
                }else{
                    clearHide();
                    navigation.goBack();
                }
            }

        }else{
            const res= await apiPostChat(Api.chat.clear+sortAndJoin(route.params.toUserId, route.params.userInfo.id));
            
            if(res.data.success){
               

                Toast.info('清空聊天记录成功');
                if(Platform.OS=='ios'){
                    setTimeout(() => {
                        clearHide();
                        navigation.goBack();
                    }, 1000);
                }else{
                    clearHide();
                    navigation.goBack();
                }
                
            }
        }
    }

    const leaveGroup = async () => {
        const res = await apiPostChat(Api.chat.leaveGroup + route.params.toUserId)
        if (res.data.success) {
             Toast.info("退出群聊成功");
             navigation.navigate('RoutingLevelOneTabs', { screen: 'ChatList' })
            // const resetAction = StackActions.replace('RoutingLevelOneTabs', { screen: 'ChatList' });
            // navigation.dispatch(resetAction);
        }else{
            console.log(res.data)
        }
    }
    // const viewTop = async () => {
    //     if(route.params.top){
    //         const res = await apiPostChat(Api.chat.cancelTop + it.id)
    //         if (res.data.success) {
    //             Toast.info('取消置顶成功');
    //             route.params.top=false
    //             // setParam({...param,example:{}});
    //         }
    //     }else{
    //         const res = await apiPostChat(Api.chat.toTop + it.id)
    //         if (res.data.success) {
    //             Toast.info('置顶成功');
    //             route.params.top=true
    //             // setParam({...param,example:{}});
    //         }
    //     }


    // }
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
                <View style={styles.head}>

                    {
                        selects.map(user => {
                            return <View key={user.userId} style={styles.surname}>
                                <TouchableOpacity onPress={() => {
                                    navigation.navigate('ContactInfo', { id: user.userId })
                                }}>
                                    <Surname name={user.userName} avatarUrl={user.userAvatar} type='first' width={50} height={50} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                                </TouchableOpacity>

                            </View>

                        })

                    }

                    <View style={styles.surname}>
                        <TouchableOpacity onPress={() => { navigation.navigate("SelectPersonnelCommonMultiple", { from: 'ChatInfoDetail', title: "发起群聊", selects: selects, other: route.params }) }}>
                            <View style={styles.add}>
                                <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 30, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue664'}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {route.params.toUserId && route.params.isGroup && route.params.managerId == route.params.userInfo.id && <View style={styles.surname}>
                        <TouchableOpacity onPress={() => { navigation.navigate("GroupUsers", { from: 'ChatInfoDetail', groupId: route.params.toUserId, isEdit: true, other: route.params }) }}>
                            <View style={styles.add}>
                                <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 30, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue6bc'}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>}

                    {groupUserNum > 18 &&
                        <View style={{ alignItems: 'center', paddingVertical: 10, width: Dimensions.get('screen').width * 0.94, justifyContent: 'center' }}>
                            <TouchableOpacity onPress={() => {
                                navigation.navigate("GroupUsers", { groupId: route.params.toUserId, isEdit: false })
                            }}>
                                <Text style={{ color: '#666', fontSize: 17 }}>查看更多群成员</Text>
                            </TouchableOpacity>

                        </View>}

                </View>


                {route.params && route.params.isGroup &&
                    <TouchableOpacity onPress={() => { setVisible(true) }}>
                        <View style={styles.item}>
                            <Text style={{ color: '#101010', fontSize: 18 }}>群名称</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={{ color: '#101010', fontSize: 16, maxWidth: 200, marginRight: 10 }}>{route.params.title}</Text>
                                <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                }
                <TouchableOpacity onPress={() => { navigation.navigate('ChatInfoSearch',{toUserId:route.params.toUserId,isGroup:route.params.isGroup,
                    title:route.params.title,avatar:route.params.avatar,userInfo:route.params.userInfo})}}>
                    <View style={styles.item}>
                        
                        <Text style={{ color: '#101010', fontSize: 18 }}>查找聊天记录</Text>
                        <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>消息免打扰</Text>
                    <Switch color="#007BF6" onValueChange={() => { doViewIgnore(); }} value={viewIgnore}
                    />
                </View>

                <View style={[styles.item, { marginTop: -9 }]}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>置顶聊天</Text>
                    <Switch color="#007BF6" onValueChange={() => { doViewTop();}} value={viewTop} ></Switch>
                </View>
                <TouchableOpacity onPress={() => {
                    setConfirmText("确定要清空聊天记录？");
                    setClearVisible(true)
                    setConfirmType(1)
                }}>
                    <View style={styles.item}>

                        <Text style={{ color: '#101010', fontSize: 18 }}>清空聊天记录</Text>
                        <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                    </View>
                </TouchableOpacity>

                {route.params && route.params.isGroup && <TouchableOpacity onPress={() => {
                    setConfirmText("确定要退出群聊？");
                    setClearVisible(true)
                    setConfirmType(2)
                }}>
                    <View style={[styles.item, { justifyContent: 'center', marginTop: 20 }]}>

                        <Text style={{ color: 'red', fontSize: 18 }}>退出群聊</Text>
                    </View>
                </TouchableOpacity>
                }
            </ScrollView>

            <Modal
                visible={visible}
                onRequestClose={hide}
                transparent={true}>
                <View style={stylesModal.modalContainer}>
                    <View style={stylesModal.modalContent}>
                        <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#000', lineHeight: 21, fontWeight: 'bold' }}>{'修改群名称'}</Text></View>
                        <View style={stylesModal.modalContentMiddle}>

                            <TextInput autoFocus={true} onChangeText={(t) => {
                                setGroupName(t);
                            }} style={{ fontSize: 16, color: '#101010', lineHeight: 21, width: 200 }}>
                            </TextInput>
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
                                changeGroupName();
                            }}>
                                <Text style={{ color: '#1882f1', fontSize: 15 }}>确认</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={clearVisible}
                onRequestClose={clearHide}
                transparent={true}>
                <View style={stylesModal.clearContainer}>
                    <View style={stylesModal.modalContent}>
                        <View style={stylesModal.modalContentTop}><Text style={{ fontSize: 18, color: '#000', lineHeight: 21, fontWeight: 'bold' }}>{'提示'}</Text></View>
                        <View style={stylesModal.modalContentMiddle}>
                            <Text style={{ fontSize: 16, color: '#101010', lineHeight: 21 }}>{confirmText}</Text>
                        </View>
                        <View style={stylesModal.modalContentButtom}>
                            <TouchableOpacity
                                style={[
                                    stylesModal.closeButton,
                                    { borderRightWidth: 1, borderColor: '#ECECEC' },
                                ]}
                                onPress={() => {
                                    clearHide();
                                }}>
                                <Text style={{ color: '#777', fontSize: 15 }}>取消</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[stylesModal.closeButton]} onPress={() => {
                                if (confirmType == 1) {
                                   clearMsg();
                                }
                                //退出群聊
                                if (confirmType == 2) {
                                    leaveGroup();
                                }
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

export default ChatInfoDetail

const styles = StyleSheet.create({
    head: {
        backgroundColor: 'white',
        flexDirection: 'row',
        padding: 2,
        alignContent:'center',
        flexWrap: 'wrap', // 允许子元素换行
        marginBottom: 10

    },
    surname: {
        padding: 10,
    },
    add: {
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#9A9A9A',
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: 'white',
        marginBottom: 10
    },

});
const stylesModal = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 150,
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
        height: 150,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
    },
    modalContentTop: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContentMiddle: {
        alignItems: 'center',
        flex: 1,
        marginBottom: 5,
        justifyContent: 'center'
    },
    modalContentButtom: {
        height: 60,
        width: Dimensions.get('window').width * 0.8,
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
