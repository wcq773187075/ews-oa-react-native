import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';

import { apiGet } from '../../request/http';
import SpliteLine from '../component/SpliteLine';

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
        <Text style={styles.word}>检查类型：{title.port}</Text>
        <View style={styles.content}>
          <Text style={styles.word}>检查时间：{title.time}</Text>
        </View>
      </View>
    </View>
  );
}

const ClassCheckList = ({navigation}) => {
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData,setHasMoreData] = useState(true)
  const RequestData = {
    'page': 1,
    'size': 10
  }
  apiGet("oa/news/dict").then((res) => {
    console.log(res);
  })

  useEffect(() => {

  })
  const [loading, setLoading] = useState(false);
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>onItemPress(item)}>
      <Item title={item} />
    </TouchableOpacity>

  );
  loadData = () => {

    setLoading(true);
    setLoading(false)
  }
  const toSearch = (keyword) => {
    Alert.alert(keyword);
  };
  renderLoadMoreView = () => {
    return  <View>
    {/* 加载更多 */}
    <View style={[{ alignItems: 'center' }, { display: hasMoreData&&loadingMore ? 'flex' : 'none' }]} >
      <ActivityIndicator
        style={styles.indicator}
        size={"small"}
        color={"#999"}
        animating={true}
      />
      <Text>加载更多...</Text>
    </View>
    {/* 没有更多了 */}
    <View style={[{ alignItems: 'center' }, { display: hasMoreData ? 'none' : 'flex' }]} >
      <Text>————  我是有底线的  ————</Text>
    </View>

  </View>
  }

  loadMoreData = () => {
    //模拟网络请求
    //Alert.alert("加载更多");
    if(hasMoreData){
      setLoadingMore(true)
      //模拟网络请求
      // Alert.alert("加载更多");
      setTimeout(() => {
        setLoadingMore(false)
        setHasMoreData(false)
      }, 5000)
    }
  }
  const onItemPress = (item) => {

    // console.log('You clicked:', item);
   navigation.navigate('ClassWorkDetail')
    
    // 在这里处理点击事件  

  };
  return (
    <View>
      <View style={styles.search}>
        <TextInput placeholder='搜索'
          style={styles.input}
          autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          // placeholderTextColor="#6435c9"// = hint color
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            toSearch("abcd");
          }}
        ></TextInput>
      </View>

      <FlatList
        style={{ marginBottom: 100 }}
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={{ backgroundColor: 'white' }}><SpliteLine style={styles.separator}></SpliteLine></View>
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
    color: '#101010'
  },
  view: {
    marginTop: 15,
  },
  word: {
    color: '#7B7B7B',
    fontSize: 14
  },
  content: {
    marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  state: {
    textAlign: 'right',
    color: 'red'
  },
  icon: {
    padding: 10,
    marginLeft: 100
  },
  input: {
    height: 45,
    borderColor: '#F0F0F0',
    borderWidth: 2,
    padding: 5,
    margin: 16,
    fontSize: 16,
    flex: 1
  },
  separator: {
    marginLeft: 20,
    marginRight: 20
  },
  search: {
    backgroundColor: 'white',
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

  }
});
export default ClassCheckList;