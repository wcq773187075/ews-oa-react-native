
import React, { useState, useEffect } from 'react'
import { Dimensions, View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';

import { apiPost } from '../../../../request/http';
import SpliteLine from '../../../component/SpliteLine';
import BottomLine from '../../../component/BottomLine';
import Api from '../../../../request/api/Api';

const NoticeList = ({ route, navigation }) => {

  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start',overflow:'hidden' }}>
      {title.ifTop && <View style={{backgroundColor: "#bf030e", paddingHorizontal: 6, paddingVertical: 3, marginRight: 10, borderRadius: 3, overflow: 'hidden' }}>
        <Text style={{ color: '#fff',fontStyle:'italic' }}>置顶</Text>
        </View>}        
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>发布：{title.publishDept} {title.publishPerson}  {title.created}</Text>
        </View>
      </View>
    );
  }

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData, setHasMoreData] = useState(true)
  const [resultData, setResultData] = useState([])
  // const [inputValue, setInputValue] = useState('')
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState([{
    "operator": "LIKE",
    "fieldName": "title",
    "value": ''
  }])
  const updateQuery = (queryTitle) => {
    console.log('传入参数：',queryTitle)
    setQuery(prevItems =>
      prevItems.map(item => {
        return { ...item, value: queryTitle }
      }
      )
    )     
  }

  useEffect(() => {    
    setQuery((old) => { old.query = query; return old })
    console.log('query变化',query)
  }, [query])
  useEffect(()=>{
    setParam((old)=>{
      old.query = query;
      return old
    })
  },[query])


  const [param, setParam] = useState({
    page: page,
    size: 10,
    query: query,
    sorters: [
      {
        "property": "ifTop",
        "direction": "DESC"
      },
      {
        "property": "created",
        "direction": "DESC"
      }
    ],
  })


  useEffect(() => {
    toSearch()
  }, [])

  const listRequest = (type) => {
    console.log('请求查询接口：url', Api.notice.noticeList)
    console.log('请求查询参数：params', param)
    apiPost(Api.notice.noticeList, param).then((res) => {
      console.log(res)
      if (res.data.success) {
        // console.log('查询结果：', res.data.data.result)
        if (type) {
          const finalData = resultData.concat(res.data.data.result)
          if (finalData.length < 10) setHasMoreData(false)
          setResultData((old) => { return finalData; });
        } else {
          if (res.data.data.total > 10) { setHasMoreData(true) } else { setHasMoreData(false) }
          setResultData((old) => { return res.data.data.result; });
        }
      } else {
        Alert.alert("信息获取异常")
      }
      // console.log('查询参数：example', example)
      console.log('查询参数：param', param)
    })
  }

  useEffect(() => {
    listRequest();
  }, [])

  // useEffect(() => {
  //   setParam((old) => { old.example = example; return old })
  // }, [example])

  const renderItem = ({ item }) => (
    // <TouchableOpacity onPress={() => onItemPress(item)}>
    //   <Item title={item} />
    // </TouchableOpacity>

    <TouchableOpacity onPress={() => {
      navigation.navigate('NoticeDetail', {
        id: item.id,
      })
    }} >
      <Item title={item} />
    </TouchableOpacity>

  );
  const loadData = () => {
    setLoading(true);
    setPage((old) => { return 1; });
    setParam((old) => { old.page = 1; return old; })
    listRequest(false);
    setLoading(false)
    setHasMoreData(true)
  }

  const toSearch = () => {
    setPage((old) => { return 1; });
    setParam((old) => { old.page = 1; return old; })
    listRequest(false);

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
      <BottomLine hasMoreData={hasMoreData} />

    </View>
  }

  const loadMoreData = () => {
    if (hasMoreData) {
      setLoadingMore(true)
      param.page = page + 1;
      listRequest(true);
      setLoadingMore(false)
      setHasMoreData(false)
    }
  }

  return (
    <View>
      <View style={styles.search}>
        <TextInput placeholder='搜索'
          style={styles.input}
          // autoFocus={true}
          clearButtonMode='while-editing'
          returnKeyType='search'
          // placeholderTextColor="#6435c9"// = hint color
          underlineColorAndroid='transparent'// 下划线透明
          onSubmitEditing={() => {
            toSearch();
          }}
          // setQuery({...query,value:inputValue})
          onChangeText={(inputValue) => {console.log(inputValue);updateQuery(inputValue)} }
        ></TextInput>
      </View>

      <FlatList
        style={styles.flatListBox}
        data={resultData}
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
        // onPress={(item) => onItemPress(item)} // 设置 onPress 属性  
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />
    </View>
  )
}






const styles = StyleSheet.create({
  search: {
    backgroundColor: 'white',
    marginBottom: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: 45,
    borderColor: '#F0F0F0',
    borderWidth: 2,
    padding: 5,
    margin: 16,
    fontSize: 16,
    flex: 1,
  },
  flatListBox: {
    height: Dimensions.get('window').height - 200
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 90
  },
  title: {
    flex:1,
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
export default NoticeList;
