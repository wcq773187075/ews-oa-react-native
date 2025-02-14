// 消息
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert, Dimensions, Image, ScrollView, AppState } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import Api from '../../../request/api/Api';
import { apiGet, apiGetChat, apiPost } from '../../../request/http';
import Toast, { useToast } from 'react-native-toast-hybrid';
import JPush from 'jpush-react-native';
import { useFocusEffect } from '@react-navigation/native';
import BadgeView from '../../component/BadgeView';
import { useDispatch } from 'react-redux';
export default function News({ navigation, route }) {

  const dispatch = useDispatch();

  const [items, setItems] = useState([]);
  useFocusEffect(
    React.useCallback(() => {

      getData();

      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, [])
  );
    // 初始化
    useEffect(() => {
      AppState.addEventListener('change', handleAppStateChange);
      return () => {
        if (AppState.removeEventListener) {
          AppState.removeEventListener('change', handleAppStateChange);
        }
      };
    }, []);
      /**
   * 返回应用时，刷新页面
   */
  const handleAppStateChange = async nextAppState => {
    if (nextAppState === 'active') {
      // 用户从其他应用切换到当前应用时
      // 执行刷新页面的操作
      getData();
      }
    }
  const getData = () => {
    console.log(222)
    apiGet(Api.message.list).then( async(res) => {
      if (res.data.success) {
        console.log(res.data)
        setItems(res.data.data);
        await readUnread();
      }
    })
  }
  const setUnRead = async(type) => {

    if(type=='gongshi'||type=='report'||type=='approval'){
      return;
    }

    await apiGet(Api.message.unreadType + type);
    readUnread();
  }
  const readUnread =async()=>{
    let readNum = 0;
    let chatNum = 0;
    const res = await apiGet(Api.message.unreadCount);
    console.log("news的未读消息", res.data.data)
    if (res.data.success && res.data.data != undefined) {
        // setNoRead(res.data.data);

        readNum = parseInt(res.data.data)
        JPush.setBadge({ appBadge: readNum, badge: readNum });
        //   setStatus({readNum:readNum});
        
    }
    const chatRes = await apiGetChat(Api.chat.unread);
    console.log("news的聊天消息", chatRes.data.data)
    if (chatRes.data.success && chatRes.data.data != undefined) {
        // setNoRead(res.data.data);

        chatNum = parseInt(chatRes.data.data)
       
        //   setStatus({readNum:readNum});
        
    }
    JPush.setBadge({ appBadge: readNum+chatNum, badge: readNum+chatNum });
    dispatch({ type: 'SET_CUSTOM_EVENT_DATA', payload: {readNum:readNum,chatNum:chatNum} });
  }

  return (
    <ScrollView style={{ flex: 1 }}>
      {items.map(item => {
        return <TouchableOpacity key={item.title} onPress={() => {
          setUnRead(item.type);
          if(!item.mobilePath){
            Toast.error("该消息暂不支持查看");
            return;
          }
          navigation.navigate(item.mobilePath);
        }}><View style={styles.itemContainer}>
            <BadgeView count={item.noRead}>
              <View style={{ flex: 2, alignItems: 'center', justifyContent: 'center' }}>
                <View style={[styles.itemIcon, { backgroundColor: item.iconColor }]}><Text style={{ color: 'white', fontFamily: "iconfont", fontSize: 25 }} >{String.fromCharCode(parseInt(item.icon, 16))}</Text></View>
              </View>
            </BadgeView>

            <View style={styles.itemText} >
              <Text style={{ fontWeight: 'bold',color:'#101010', marginBottom: 10, fontSize: 15 }}>{item.title}</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{ color: '#9B9B9B' }}>{item.content}</Text>
            </View>
            <View style={styles.itemDate}>
              <Text style={{ marginTop: 8, color: item.dateColor}}>{item.date}</Text>
            </View>

          </View></TouchableOpacity>
      })
      }

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: "white",
    flexDirection: 'row',
    alignItems: 'center',
    // height:100,
    paddingHorizontal: 15,
    paddingVertical: 18,
    marginTop: 10
  },
  itemIcon: {
    backgroundColor: "red",
    alignItems: 'center',
    borderRadius: 10,
    padding: 12,
    justifyContent: 'center'
  },
  itemText: {
    flex: 6,
    paddingLeft: 10
  },
  itemDate: {
    flex: 1.2,
    height: '100%',
    alignItems: 'center'
  }


});
