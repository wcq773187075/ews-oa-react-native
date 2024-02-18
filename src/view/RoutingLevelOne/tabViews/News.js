// 消息
import { Text, View, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import Button from '../../component/Button';
import { useState } from 'react';
import BottomLine from '../../component/BottomLine';
import SpliteLine from '../../component/SpliteLine';
import MyDatePicker from '../../component/MyDatePicker';
export default function News({ navigation,route }) {

  const data = [
    {month:"2024-01",read:12,no_read:13,items:[{ id: '1', title: '这是个标题', read: false, date: "01-19 11:22" ,autor:'张三丰',dept:'教务处'},
    { id: '2', title: '这是个标题', read: true, date: "01-19 11:22",autor:'张三丰',dept:'教务处' },
    { id: '3', title: '这是个标题', read: true, date: "01-19 11:22",autor:'张三丰',dept:'教务处' }]
  },
  {month:"2023-12",read:12,no_read:13,items:[{ id: '6', title: '这是个标题', read: false, date: "01-19 11:22" ,autor:'张三丰',dept:'教务处'},
    { id: '4', title: '这是个标题', read: true, date: "01-19 11:22",autor:'张三丰',dept:'教务处' }]
  },
    
  ]
  const {setNoRead} =route.params;
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData, setHasMoreData] = useState(true)
  const requestData = {
    'page': 1,
    'size': 10
  }

  const loadMoreData = () => {
    //模拟网络请求
    //Alert.alert("加载更多");
    if (hasMoreData&&requestData.page>1) {
      setLoadingMore(true)
      //模拟网络请求
      // Alert.alert("加载更多");
      setTimeout(() => {
        setLoadingMore(false)
        setHasMoreData(requestData.page==1?true:false)
        
      }, 5000)
    }
  }
  const onItemPress = (item) => {

    console.log(route)

    setNoRead((old)=>{return old+1;})
    
    // console.log('You clicked:', item);
    // navigation.navigate('ClassWorkDetail')

    // 在这里处理点击事件  

  };
  loadData = () => {

    setLoading(true);
    setLoading(false)
  }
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
      <BottomLine hasMoreData={hasMoreData} />

    </View>
  };
  const renderItem = ({ item }) => (
    <View key={item.month} style={{backgroundColor:'white'}}>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:20,paddingVertical:15}} >

        <Text style={{fontSize:16,color:"#000",fontWeight:'bold'}}>{item.month}</Text>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <Text style={{color:'#c70909',paddingRight:20,fontSize:13}}>未读：{item.no_read}</Text>
          <Text style={{color:'#929292',fontSize:13}}>已读：{item.read}</Text>
        </View>
        </View>
        <SpliteLine></SpliteLine>

    {
      item.items.map((it,index)=>{

      return <TouchableOpacity key={it.id} onPress={() => onItemPress(item)}>
      <View   style={{paddingHorizontal:20,paddingVertical:15}}>
        <View style={styles.itemTitle}>
          <Text style={{ fontSize: 16, color: it.read ? '#ccc' : '#d92d45' }}>●</Text>
          <Text style={{fontSize:15,color:'#000',paddingLeft:8}}>{it.title}</Text>
        </View>
        <View><Text style={{fontSize:14,color:'#777',paddingLeft:22,paddingTop:5}}>{it.date}    {it.autor}/{it.dept}</Text></View>
      </View>
      <SpliteLine></SpliteLine>
    </TouchableOpacity>
      })
    }
   
    

    </View>

  );
  return (
    <View style={{flex:1 }}>
      <FlatList
        style={{ marginBottom: 10, marginTop: 10,flex:1 }}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.month}
        ItemSeparatorComponent={() => {
          return <View style={{ height:10,backgroundColor:'#f0f0f0'}}></View>
        }}
        //下拉刷新
        refreshing={loading}
        onRefresh={() => {
          loadData();
        }}
        onPress={(item) => onItemPress(item)} // 设置 onPress 属性  
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  itemTitle:{
    flexDirection:'row',
    justifyContent:"flex-start",
    alignItems:'center'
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
    paddingHorizontal:15,
    paddingVertical:10
  }

});
