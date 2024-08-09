// 消息
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert, Dimensions, Image, ScrollView } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import Toast, { useToast } from 'react-native-toast-hybrid';
import AppContext from '../../component/AppContext';
import JPush from 'jpush-react-native';
import { useFocusEffect } from '@react-navigation/native';
import BadgeView from '../../component/BadgeView';
export default function News({ navigation, route }) {

  const { status, setStatus } = useContext(AppContext)

  // useEffect(()=>{
  //   getData();
  // },[noRead]);

  const [items, setItems] = useState([]);
  useFocusEffect(
    React.useCallback(() => {

      getData();

      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, [status.readNum])
  );

  useEffect(()=>{

    console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxx")

  },[]);
  const getData = () => {
    console.log(222)
    apiGet(Api.message.list).then(res => {
      if (res.data.success) {
        console.log(res.data)
        setItems(res.data.data);
      }
    })
  }
  const setUnRead = (type) => {
    apiGet(Api.message.unreadType + type);
  }


  return (
    <ScrollView style={{ flex: 1 }}>
      {items.map(item => {
        return <TouchableOpacity key={item.title} onPress={() => {
          console.log("9999999999xxx",status.readNum-item.noRead)
          setUnRead(item.type);

          console.log("9999999999xxx",status.readNum-item.noRead)
          let nums=status.readNum - item.noRead;
          setStatus({...status,readNum:nums});
          JPush.setBadge({appBadge:nums,badge:nums});
          // apiGet(Api.message.unreadCount).then((res) => {

          //   console.log("未读消息", res.data.data)
          //   if (res.data.success&&res.data.data!=undefined) {
          //     console.log("9999999999xxx111",noRead-item.noRead)
          //     let num=parseInt(res.data.data)
          //     JPush.setBadge({appBadge:num,badge:num});
          //   }
      
          // });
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
              <Text style={{ marginTop: 8, color: item.dateColor }}>{item.date}</Text>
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
    flex: 1,
    height: '100%',
    alignItems: 'center'
  }


});
