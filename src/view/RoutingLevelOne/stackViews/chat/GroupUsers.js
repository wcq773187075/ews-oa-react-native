import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Api from '../../../../request/api/Api';
import ChatListView from '../../../component/ChatListView';
import Surname from '../../../component/Surname';
import { SafeAreaView } from 'react-native-safe-area-context';

const GroupUsers = ({ navigation, route }) => {
    const [callData, setCallData] = useState([])

    const [param, setParam] = useState({
        page: 1,
        size: 200,
        example: { groupId: route.params.groupId },
    })
    const [isInit, setIsInit] = useState(false);

    const changeSelectStatus = (item) => {

        const check =callData.filter(e=>e.userId==item.userId).length>0

        let newData = [...callData]
        if(check){
            newData= callData.filter(e=>e.userId!=item.userId)
        }else{
            newData.push(item)
        }

        
        setCallData([...newData]);
    }
    // 提交
    const toSubmit = () => {

        navigation.navigate(route.params.from, {
            to: route.params.from,
            from: 'GroupUsers',//从哪里来
            data: {
                userList: callData
            },
            title: route.params.other ? route.params.other.title : '',
            toUserId: route.params.other ? route.params.other.toUserId : '',
            avatar: route.params.other ? route.params.other.avatar : '',
            isGroup: route.params.other ? route.params.other.isGroup : '',
            managerId: route.params.other ? route.params.other.managerId : '',
            userInfo: route.params.other ? route.params.other.userInfo : {},
            top: route.params.other ? route.params.other.top :false,
            ignored: route.params.other ? route.params.other.ignored :false,
        });

    }
    const renderItem = ({ item }) => {
        console.log(item);
        return (
            <View style={{ backgroundColor: 'white', flex: 1 }}>
                {!route.params.isEdit &&<View style={styles.item}>
                    <View style={styles.name}><Surname name={item.userName} width={47} height={47} fontSize={16} type={'first'} avatarUrl={item.userAvatar}></Surname></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                        <Text style={[styles.label]}>{item.userName}</Text>
                        <Text style={[styles.label]}>{item.isOwner}</Text>
                    </View>
                </View>}

                {route.params.isEdit && <TouchableOpacity  style={styles.item} onPress={() => { changeSelectStatus(item) }}>
                    
                        {route.params.isEdit && callData.filter(e => e.userId == item.userId).length > 0 ? (<View style={[styles.radioOnActive]}><Text style={{ fontFamily: "iconfont", fontSize: 20, paddingRight: 2, paddingLeft: 2, color: 'white' }} >{'\ue6cc'}</Text></View>) :
                            (<View style={[styles.radioNoActive]}></View>)}
           
                    <View style={styles.name}><Surname name={item.userName} width={47} height={47} fontSize={16} type={'first'} avatarUrl={item.userAvatar}></Surname></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                        <Text style={[styles.label]}>{item.userName}</Text>
                    </View>

                </TouchableOpacity>}

            </View>
        )
    }
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <ChatListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.chat.users}
            >

            </ChatListView>
            {route.params.isEdit&&<SafeAreaView edges={['bottom']} style={{marginBottom:26}}></SafeAreaView>}
            {route.params.isEdit && <SafeAreaView edges={['bottom']} style={styleSubmitButton.container}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <ScrollView horizontal={true}
                        showsHorizontalScrollIndicator={false} style={{ marginRight: 10 }}>
                        {
                            callData && callData.length > 0 && callData.map(e => {
                                // console.log("qqqq",e)
                                return <View>
                                    <TouchableOpacity onPress={() => { changeSelectStatus(e); }}>
                                        <View key={e.id} style={{ marginRight: 8 }}>
                                            <Surname name={e.userName} avatarUrl={e.avatar} type={'first'} width={40} height={40}></Surname>
                                        </View></TouchableOpacity></View>

                            })
                        }
                    </ScrollView>
                    <TouchableOpacity style={styleSubmitButton.button} onPress={() => { toSubmit() }}>
                        {callData.length > 0 && <Text style={styleSubmitButton.buttonText}>确定（{callData.length}）</Text>}
                        {callData.length == 0 && <Text style={styleSubmitButton.buttonText}>确定</Text>}
                    </TouchableOpacity>
                </View>

            </SafeAreaView>}
        </SafeAreaView>
    )
}

export default GroupUsers

const styleSubmitButton = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: 'pink',
        backgroundColor: 'white',
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.7,
        shadowRadius: 10,
        elevation: 10,
    },
    button: {
        backgroundColor: '#007eff',
        paddingVertical: 13,
        paddingHorizontal: 5,
        width: 90,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center'
    },
})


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
    flatListBox: {
        paddingBottom: 30
    },
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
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
    }
})