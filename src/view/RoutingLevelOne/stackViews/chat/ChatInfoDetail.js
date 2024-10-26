import { Dimensions, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Surname from '../../../component/Surname'
import { SafeAreaView } from 'react-native-safe-area-context'
import { apiPostChat } from '../../../../request/http'
import Api from '../../../../request/api/Api'
import Toast from 'react-native-toast-hybrid'

const ChatInfoDetail = ({ navigation, route }) => {


    const [selects, setSelects] = useState([]);


    useEffect(() => {
        // 如果是从选择人员页面返回
        if (route.params.from == 'SelectPersonnelCommonMultiple') {

            console.log(route.params.data.userList)

            if (route.params.data.userList.length > 0) {
                handleSelectUser(route.params.data.userList);
            }

        }

        if (route.params.toUserId && !route.params.isGroup) {
            const data = {
                "userName": route.params.title,
                "userId": route.params.toUserId,
                "userAvatar": route.params.avatar
            }
            setSelects([...selects, data])
        }
        if (route.params.toUserId && route.params.isGroup) {
            groupUsers(route.params.toUserId)
        }


    }, [route.params]);

    const groupUsers = async (groupId) => {
        const res = await apiPostChat(Api.chat.users, { page: 1, size: 100, example: { groupId: groupId }, });
        if (res.data.success) {
            setSelects(res.data.data.result);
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
            }
        } else {
            const data = {
                "userName": route.params.title,
                "userId": route.params.toUserId,
                "userAvatar": route.params.avatar
            }
            users.push(data);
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
    const changeGroupName = async () => {
      if(groupName.length>10){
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
    const [groupName, setGroupName] = useState('');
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

                    {/* {route.params.toUserId&&route.params.isGroup&&route.params.managerId==route.params.userInfo.id&&<View style={styles.surname}> */}
                    {route.params.toUserId && route.params.isGroup && route.params.managerId == 'c266978c-1931-45b5-8790-4a7b10b44cb7' && <View style={styles.surname}>
                        <TouchableOpacity onPress={() => { navigation.navigate("SelectPersonnelCommonMultiple", { from: 'ChatInfoDetail', title: "发起群聊", selects: selects, other: route.params }) }}>
                            <View style={styles.add}>
                                <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 30, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue6bc'}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>}

                </View>


                {route.params && route.params.isGroup &&
                    <TouchableOpacity onPress={() => { setVisible(true) }}>
                        <View style={styles.item}>
                            <Text style={{ color: '#101010', fontSize: 18 }}>群名称</Text>
                            <View style={{flexDirection:'row',alignItems:'center'}}>
                                <Text style={{ color: '#101010', fontSize: 16, maxWidth: 200,marginRight:10 }}>{route.params.title}</Text>
                                <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                }

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>查找聊天记录</Text>
                    <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                </View>

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>消息免打扰</Text>
                    <Switch color="#007BF6" onValueChange={() => { }} value={1}
                    />
                </View>

                <View style={[styles.item, { marginTop: -9 }]}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>置顶聊天</Text>
                    <Switch color="#007BF6" onValueChange={() => { }} value={1}></Switch>
                </View>

                <View style={styles.item}>

                    <Text style={{ color: '#101010', fontSize: 18 }}>清空聊天记录</Text>
                    <Text style={{ color: '#9A9A9A', fontFamily: "iconfont", fontSize: 25, textAlign: 'center', justifyContent: 'center', alignItems: 'center' }}>{'\ue66b'}</Text>
                </View>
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
        </SafeAreaView>
    )
}

export default ChatInfoDetail

const styles = StyleSheet.create({
    head: {
        backgroundColor: 'white',
        flexDirection: 'row',
        padding: 10,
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