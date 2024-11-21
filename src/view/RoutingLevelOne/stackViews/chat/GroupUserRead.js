import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Api from '../../../../request/api/Api';
import Surname from '../../../component/Surname';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiGetChat } from '../../../../request/http';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SpliteLine from '../../../component/SpliteLine';
const TopTab = createMaterialTopTabNavigator();
const GroupUserRead = ({ navigation, route }) => {
    const [readList, setReadList] = useState([])
    const [unReadList, setUnReadList] = useState([])


    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        const res = await apiGetChat(Api.chat.groupMsgRead + route.params.msgId);
        console.log("pppppppp", res.data)
        if (res.data.success) {
            setReadList(res.data.data.filter(e => e.isRead));
            setUnReadList(res.data.data.filter(e => !e.isRead));
        }

    }

    const renderItem = ({item}) => {
        console.log(item);
        return (
            <View style={{ backgroundColor: 'white', flex: 1 }}>
                <View style={styles.item}>
                    <View style={styles.name}><Surname name={item.userName} width={47} height={47} fontSize={16} type={'first'} avatarUrl={item.userAvatar}></Surname></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                        <Text style={[styles.label]}>{item.userName}</Text>
                        {/* <Text style={[styles.label]}>{item.isOwner}</Text> */}
                    </View>
                </View>
            </View>
        )
    }
    const ReadUsers = () => {
        return (<View>
            <FlatList
                data={readList}
                // extraData={param.query}
                renderItem={renderItem}
                keyExtractor={(item, index) => JSON.stringify(item) + '-' + index}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><SpliteLine></SpliteLine></View>
                }}
            />
        </View>)
    }
    const UnReadUsers = () => {
        return (<View>
          <FlatList
                data={unReadList}
                // extraData={param.query}
                renderItem={renderItem}
                keyExtractor={(item, index) => JSON.stringify(item) + '-' + index}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><SpliteLine></SpliteLine></View>
                }}
            />
        </View>)
    }
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <TopTab.Navigator
                screenOptions={{
                    tabBarScrollEnabled: false,
                    tabBarActiveTintColor: '#007EFF',
                    tabBarInactiveTintColor: '#999',
                }}>
                <TopTab.Screen
                    name="已读人员"
                    component={ReadUsers}
                />
                <TopTab.Screen
                    name="未读人员"
                    component={UnReadUsers}
                />
            </TopTab.Navigator>
        </SafeAreaView>
    )
}

export default GroupUserRead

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