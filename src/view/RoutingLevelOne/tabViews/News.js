// 消息
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert, Dimensions, Image } from 'react-native';
import Button from '../../component/Button';
import { useContext, useEffect, useState } from 'react';
import BottomLine from '../../component/BottomLine';
import SpliteLine from '../../component/SpliteLine';
import Api from '../../../request/api/Api';
import { apiGet, apiPost } from '../../../request/http';
import { format } from 'date-fns';
import Toast, { useToast } from 'react-native-toast-hybrid';
import HTML, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import NoData from '../../component/NoData';
export default function News({ navigation, route }) {

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData, setHasMoreData] = useState(true)
  const [page, setPage] = useState(1)
  const [param, setParam] = useState({
    page: page,
    size: 2,
    query: [

    ]
  })

  const { setNoRead } = useContext(route.params.AppContext);
  const [data, setData] = useState([]);
  const toast = useToast()

  useEffect(() => {
    fetchData(true)
  }, []);

  const fetchData = (isFirst) => {

    // if(isFirst&&param.page!=1){
    //   return;
    // }
    console.log(Api.message.list + '?page=' + param.page + "&size=" + param.size);
    if (isFirst) { toast.loading('努力加载中'); }
    apiGet(Api.message.list + '?page=' + param.page + "&size=" + param.size).then((res) => {
      toast.hide();
      console.log(res.data)
      if (res.data.success) {
        if (!isFirst) {
          const finalData = data.concat(res.data.data)
          setData([...finalData]);
        } else {
          setData(res.data.data);
        }
       console.log('ddddd',res.data.data.length)
      } else {
        Alert.alert("信息获取异常")
      }
    }).catch(() => {
      toast.hide();
      //Alert.alert("信息获取异常")
    });
  }



  const loadMoreData = () => {
    if (hasMoreData) {
      setLoadingMore(true)
      param.page = page + 1;
      // setParam({...param,page:param.page+1})
      console.log("=====");
      fetchData(false);
      setLoadingMore(false)
      setHasMoreData(false)
    }
  }
  const loadData = () => {
    setLoading(true);
    setPage(1);
    // setParam({...param,page:1})
    param.page = 1;
    console.log("=====load====", param);
    fetchData(true);
    setLoading(false)
    setHasMoreData(true)
  }
  const onItemPress = (item) => {

    console.log('item', item)

    //setNoRead((old)=>{return old+1;})

    if (!item.readStatus) {
      apiGet(Api.message.readOne + item.id).then(res => {

        if (res.data.success) {
          apiGet(Api.message.unreadCount).then(res => {
            if (res.data.success) {
              setNoRead(res.data.data);
            }
          });

        }

      });
    }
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
          showBtns: res.data.data ? ['refuse', 'agree'] : []
        })
      } else {
        // Alert.alert('您已完成本条消息的审批，请到待办事项-已处理中查看');
        Toast.info('您已完成本条消息的审批，请到待办事项-已处理中查看');
      }

    })



    // console.log('You clicked:', item);
    // navigation.navigate('ClassWorkDetail')

    // 在这里处理点击事件

  };
  const renderLoadMoreView = () => {
    return <View>
      {/* 加载更多 */}
      <View style={[{ alignItems: 'center' }, { display: hasMoreData && loadingMore ? 'flex' : 'none' }]} >
        <ActivityIndicator
          style={styles.indicator}
          size={"small"}
          color={"#999"}
          animating={true}
        />
        <Text>加载更多...</Text>
      </View>
      {/* 没有更多了 */}
      <BottomLine hasMoreData={hasMoreData} dataLength={data.length} />

    </View>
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
      <FlatList
        style={{ marginBottom: 10, marginTop: 10, flex: 1 }}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.date}
        ItemSeparatorComponent={() => {
          return <View style={{ height: 10, backgroundColor: '#f0f0f0' }}></View>
        }}
        //下拉刷新
        refreshing={loading}
        onRefresh={() => {
          loadData();
        }}
        // onPress={(item) => onItemPress(item)} // 设置 onPress 属性
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />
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
