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
/**
 * 聊天列表
 * @returns 
 */
const ChatList = ({ navigation, route }) => {
    const [isInit, setIsInit] = useState(false);
    const [userInfo, setUserInfo] = useState({ id: null });


    useEffect(() => {
        getUserInfo();
    }, []);

    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        // console.log('userInfo:', userInfo)
        if (userInfo) {
            setUserInfo(userInfo)
            let prevItems = param.query.map(item => {
                if (item.fieldName == 'sendUserId') {
                    return { ...item, value: userInfo.id }
                }
                return { ...item }
            })
            setParam({ ...param, query: prevItems });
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
        query: [{
            "operator": "EQ",
            "fieldName": "messageType",
            "value": 'gongshi'
        },
        {
            "operator": "LIKE",
            "fieldName": "content",
            "value": null
        },
        {
            "operator": "EQ",
            "fieldName": "sendUserId",
            "value": userInfo.id
        }
        ],
        sorters: [
            {
                "property": "readStatus",
                "direction": "ASC"
            },
            {
                "property": "created",
                "direction": "DESC"
            }
        ],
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

        return (<TouchableOpacity onPress={()=>{navigation.navigate("ChatInfo",{id:item.id,title:"张科学"})}} onLongPress={()=>{showActionSheet(item.id)}}>
            <View style={{ padding: 15, backgroundColor: 'white', flexDirection: "row" }}>
            <BadgeView count={index}>
                <Surname name={"张科学"} type='first' width={45} height={45} fontSize={18} backgroundColor={index % 2 == 0 ? '#007BF6' : '#17CA6B'}></Surname>
                </BadgeView>

        
                    <View style={{ marginLeft: 10, justifyContent: 'center',flex:1 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
                            <Text style={{ fontSize: 16 }}>{'张科学'}</Text>
                            <Text style={{ color: '#CDCDCD' }}>2023/10/14</Text>
                        </View>

                        <Text numberOfLines={1} style={{ fontSize: 14, marginTop: 6, color: '#9B9B9B' }}>{'您有新的消息您消息您有新'}</Text>
                    </View>
            </View>
        </TouchableOpacity>
        )
    }

    const renderItem = ({ item, index }) => (

        <Item item={item} index={index} />
    );
    return (
        <View>
            <SearchInput onSubmitEditing={() => { }}
                onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput>
            {isInit && <MyListView
                style={styles.flatListBox}
                separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={Api.message.typeList}
            >

            </MyListView>}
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