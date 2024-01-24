import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator} from 'react-native';
import {apiPost} from '../../request/http';
import {apiGet} from '../../request/http';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d73',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d74',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '已完成'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d75',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-0110:00',
    state: '进行中'
  }
];

const Item = ({ title }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
      <View style={styles.view}>
        <Text style={styles.word}>{title.port}</Text>
        <View style={styles.content}>
            <Text style={styles.word}>{title.time}</Text>
            <Text style={styles.word}>{title.state}</Text>
        </View>
      </View>
    </View>
  );
}

const OrgLifeMine =()=>{
  
  const RequestData={
    'page':1,
    'size':10
  }
  apiGet("oa/news/dict").then((res)=>{
    console.log(res);
  })

  useEffect(()=>{

  })
  const [loading, setLoading] = useState(false);
  const renderItem = ({ item }) => (
    <Item title={item} />
  );
  loadData=()=> {
    
    setLoading(true);
    setLoading(false)
  }
  const toSearch = (keyword)=>{
    Alert.alert(keyword);
  };
  renderLoadMoreView=()=> {
    return <View style={{alignItems:'center'}}>
      <ActivityIndicator
        style={styles.indicator}
        size={"large"}
        color={"red"}
        animating={true}
      />
      <Text>正在加载更多</Text>
    </View>
  }

  loadMoreData=()=> {
    //模拟网络请求
    Alert.alert("加载更多");
  }
  return (
    <View>
      <View style={styles.search}>
        <TextInput placeholder='搜索'
          style={styles.input}
          // autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          placeholderTextColor="#6435c9"// = hint color
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            toSearch("abcd");
          }}
        ></TextInput>
      </View>
      
      <FlatList style={{marginBottom:100}}
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={styles.separator}></View>
        }}
        //下拉刷新
        refreshing={loading}
        onRefresh={() => {
            loadData();
        }}
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />
    </View>
  )
}






const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 120
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'#101010'
  },
  view:{
    marginTop: 15,
  },
  word:{
    color:'#7B7B7B',
    fontSize:14
  },
  content: {
    marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection:'row',
    justifyContent:'space-between'
  },
  state:{
    textAlign: 'right',
    color: 'red'
  },
  icon:{
    padding:10,
    marginLeft:100
  },
  input:{
    height: 45, 
    borderColor: '#F0F0F0', 
    borderWidth: 2,
    padding: 5,
    margin: 16,
    fontSize:16,
    flex:1
  },
  separator:{
    borderBottomWidth:1,
    borderBottomColor:'#EAEAEA'
  },
  search:{
    backgroundColor: 'white',
    marginBottom: 10,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    
  }
});
export default OrgLifeMine;