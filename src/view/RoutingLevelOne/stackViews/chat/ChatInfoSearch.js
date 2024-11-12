import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Api from '../../../../request/api/Api'
import MyListView from '../../../component/formDesigner/components/MyListView'
import SearchInput from '../../../component/SearchInput'
import ChatListView from '../../../component/ChatListView'
import Surname from '../../../component/Surname'
import { format } from 'date-fns'
import { SafeAreaView } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-hybrid'

const ChatInfoSearch = ({ navigation, route }) => {

    const history = async (value) => {



        let url = Api.chat.history + route.params.toUserId
        if (route.params && route.params.isGroup) {
            url = Api.chat.historyGroup + route.params.toUserId
        }
        setUrl(url);
        setParam({
            ...param, query: [{
                fieldName: "content",
                operator: "LIKE",
                value: value
            }]
        });
    }
    const [url, setUrl] = useState()
    // useEffect(()=>{
    //     let url = Api.chat.history + route.params.toUserId
    //     if (route.params.isGroup) {
    //         url = Api.chat.historyGroup + route.params.toUserId
    //     }

    // },[]);
    const [param, setParam] = useState({
        page: 1,
        size: 20,
        query: [],
    })
    const renderItem = ({ item, index }) => {

        let avatar = route.params.avatar;
        let userName = route.params.title;
        //自己的
        if (item.fromUserId == route.params.userInfo.id) {

            avatar = route.params.userInfo.avatar;
            userName = route.params.userInfo.name;
        }

        return (<View>
            <View style={{flexDirection:'row',justifyContent:'space-between',backgroundColor:'white',padding:10}}>
                <View style={{flexDirection:'row',alignItems:'center'}}>
                <Surname name={userName} avatarUrl={avatar} type='first' width={47} height={47} fontSize={18} backgroundColor={'#007BF6'}></Surname>
                <Text style={{color:"#101010",paddingHorizontal:5}}>{item.content}</Text>
                </View>
               
                <Text style={{ color: '#CDCDCD' }}>{format(item.sendDateMills, 'MM/dd HH:mm')}</Text>
            </View>


            <View style={styles.separator}></View>
        </View>);
    };
    return (
        <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
            <SearchInput onSubmitEditing={(val) => {
                //  console.log(val.nativeEvent.text)

                //  if(val.nativeEvent.text){
                //     history(val.nativeEvent.text)
                //  }else{
                //     Toast.error('请输入关键字');
                //  }
                   
                }} autoFocus={true}
                onChangeText={(inputValue) => {   if(inputValue){
                    history(inputValue)
                 }
                  }}></SearchInput>


            {url && <ChatListView
                style={styles.flatListBox}
                // separatorStyle={styles.separator}
                renderItem={renderItem}
                setParam={setParam}
                param={param}
                requsetUrl={url}
                reverse={true}
            >

            </ChatListView>}
        </SafeAreaView>
    )
}

export default ChatInfoSearch

const styles = StyleSheet.create({
    separator: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA'
    },
})