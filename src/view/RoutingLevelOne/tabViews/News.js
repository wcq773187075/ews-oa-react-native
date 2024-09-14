// 消息
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert, Dimensions, Image } from 'react-native';
import Button from '../../component/Button';
import { useContext, useEffect, useState } from 'react';
import SpliteLine from '../../component/SpliteLine';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import { format } from 'date-fns';
import Toast, { useToast } from 'react-native-toast-hybrid';
import HTML, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import MyListView from '../../component/MyListView';
import { useDispatch } from 'react-redux';
import JPush from 'jpush-react-native';
import { it } from 'date-fns/locale';
export default function News({ navigation, route }) {
  const dispatch = useDispatch();
  const [param, setParam] = useState({
    page: 1,
    size: 2,
    query: []
  })


  const onItemPress = (item) => {

    console.log('item', item)


     if (!item.readStatus) {
      apiGet(Api.message.readOne + item.id).then(res => {

        if (res.data.success) {
          apiGet(Api.message.unreadCount).then(res => {
            console.log("剩余未读消息：",res.data.data)
            if (res.data.success&&res.data.data!=undefined) {

              let num=parseInt(res.data.data)
              dispatch({ type: 'SET_CUSTOM_EVENT_DATA', payload: num });
              JPush.setBadge({appBadge:num,badge:num});
            }
          });
        }
      });
    }
    if(item.messageType){
      //审批类
      if (item.messageType.indexOf('approval') > -1) {
        console.log("id:" + item.data.processInstanceId + ",taskId:" + item.data.taskId)
        apiGet(Api.message.status + item.data.taskId).then(res => {
          console.log('===========================', res.data)
          if (res.data.success) {
            navigation.navigate('ApplyInfo', {
              id: item.data.processInstanceId,
              taskId: item.data.taskId,
              category: 'hdqj',
              title: '待办详情',
              backPath: 'News',
              // showBtns: res.data.data ? ['refuse', 'agree','initiateAgain'] : []
              showBtns:  ['refuse', 'agree','initiateAgain']
            })
          } else {
            // Alert.alert('您已完成本条消息的审批，请到待办事项-已处理中查看');
            Toast.info('您已完成本条消息的审批，请到待办事项-已处理中查看');
          }
        })
      }
       else if (item.messageType.indexOf('kaoqitongji') > -1) {
        if(item.data.type == 'clockIn'){
          navigation.navigate("AattendanceClockInTabs", {
              screen: 'Statistics',
              id: item.id,
          })
      }
      if(item.data.type=='changeRule'){
          navigation.navigate("ClockInRule", {
              id: item.data.clockRuleInfo.id,
          })
      }
      }
      else{
        if(item.mobileRouterPath){
          navigation.navigate(item.mobileRouterPath, item.data)
        }else{

          Toast.error("该类型不支持查看");
        }

      }
    }else{
      if(item.mobileRouterPath){
        navigation.navigate(item.mobileRouterPath, item.data)
      }else{
        Toast.error("该类型不支持查看");
      }

    }




    // console.log('You clicked:', item);
    // navigation.navigate('ClassWorkDetail')

    // 在这里处理点击事件

  };

  const renderItem = ({ item }) => (
    <View key={item.date} style={{ backgroundColor: 'white' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15 }} >

        <Text style={{ fontSize: 16, color: "#000", fontWeight: 'bold' }}>{item.date}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: '#c70909', paddingRight: 20, fontSize: 13 }}>未读：{item.unreadCount}</Text>
          <Text style={{ color: '#929292', fontSize: 13 }}>已读：{item.readCount}</Text>
        </View>
      </View>
      <SpliteLine></SpliteLine>

      {
        item.list.map((it, index) => {

          return <TouchableOpacity key={it.id} onPress={() => onItemPress(it)}>
            <View style={{ paddingHorizontal: 20, paddingVertical: 15 }}>
              <View style={styles.itemTitle}>
                <Text style={{ fontSize: 16, color: it.readStatus ? '#ccc' : '#d92d45' }}>●</Text>
                {/* <Text style={{fontSize:15,color:'#000',paddingLeft:8,lineHeight:22}}>{it.content}</Text> */}
                <HTML tagsStyles={{
                  div: {
                    fontSize: 15, color: '#000', paddingLeft: 8, lineHeight: 22
                  },
                }} contentWidth={Dimensions.get('window').width} source={{ html: `<div>${it.content}</div>` }}></HTML>
              </View>
              <View><Text style={{ fontSize: 14, color: '#999', paddingLeft: 22, paddingTop: 5 }}>{format(it.created, 'MM-dd HH:mm')}    {it.creatorName}/{it.title}</Text></View>
            </View>
            <SpliteLine></SpliteLine>
          </TouchableOpacity>
        })
      }
    </View>

  );
  return (
    <View style={{ flex: 1 }}>
      <MyListView
        style={{ marginBottom: 10, marginTop: 10, flex: 1 }}
        renderItem={renderItem}
        separatorStyle={{ height: 10, backgroundColor: '#f0f0f0' }}
        param={param}
        setParam={setParam}
        requsetUrl={Api.message.list}
      ></MyListView>
    </View>
  );
}

const styles = StyleSheet.create({
  itemTitle: {
    flexDirection: 'row',
    justifyContent: "flex-start",
    alignItems: 'center'
  },
  read: {
    marginLeft: 15,
    fontSize: 12,
    color: '#777777'
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10
  }

});
