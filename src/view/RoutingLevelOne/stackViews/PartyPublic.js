import React, { useState, useEffect, useCallback } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, TouchableOpacity, Alert, ActivityIndicator,TextInput } from 'react-native';
import {apiPost, apiGet} from '../../../request/http';


const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>{title.typeName}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>{title.created}</Text>
          </View>
        </View>
      </View>
    );
  }
  const PartyPublic =(props)=>{
    const type = props.route.params.type;
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)
    const [resultData, setResultData] = useState([])

    const RequestData = {
      'page': 1,
      'size': 10,
      'query':[
        {
          'fieldName':'type',
          'operator':'EQ',
          'value': type
        }
      ],
      'sorters': [{
        'property': 'created',
        'direction': 'DESC'
      }]
    }
    const listRequest = () => {
      apiPost("oa/party/public/list", RequestData).then((res) => {
        setResultData(res.data.data.result);
      })
    }
    useEffect(() => {
      listRequest()
      // props.navigation.addListener('tabPress', (e) => {
      //   e.preventDefault();
      //   listRequest();
      // });
    }, []);
    // 传入路由名称，跳转
    const navigationGo = (path, id) => {
      if (path) {
        props.navigation.navigate(path, { id: id });
      }
    };
    const renderItem = ({ item }) => (
      <TouchableOpacity onPress={()=>{navigationGo('PartyPublicDetail', item.id)}}><Item title={item} /></TouchableOpacity>
    );
    const toSearch = (keyword)=>{
      Alert.alert(keyword);
    };
    loadData=()=> {
      setLoading(true);
      listRequest()
      setLoading(false)
    }
    const renderLoadMoreView = () => {
      return (
        <View>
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
      )
  
    };
  
    loadMoreData = () => {
      if(hasMoreData){
        setLoadingMore(true)
        //模拟网络请求
        setTimeout(() => {
          setLoadingMore(false)
          setHasMoreData(false)
        }, 5000)
      }
    }
    return (
      <View>
        <View style={{ backgroundColor: 'white', marginBottom: 10 }}>
          <TextInput placeholder='搜索'
            style={styles.input}
            autoFocus={true}
            clearButtonMode='while-editing'
            returnKeyType='search'
            onSubmitEditing={() => {
              toSearch("abcd");
            }}
          />
        </View>
        <FlatList style={{ marginBottom: 100 }}
          data={resultData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => {
            return <View style={{ backgroundColor: 'white' }}><View style={styles.separator}></View></View>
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
      // backgroundColor: 'white',
      // padding: 10,
      // marginVertical: 8,
      // marginHorizontal: 16,
      // height: 100
      backgroundColor: 'white',
      padding: 20,
      height: 120
    },
    title: {
      fontSize: 16,
      color:'#101010'
    },
    view:{
      marginTop: 15,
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
    separator:{
      borderBottomWidth:1,
      borderBottomColor:'#EAEAEA',
      marginLeft: 20,
      marginRight: 20
    },
    word:{
      fontSize:14,
      color:'#7B7B7B'
    },
    input:{
      height: 45, 
      borderColor: '#dddd', 
      borderWidth: 1,
      padding: 10,
      margin:20,
      backgroundColor:'white'
    },
  });
  
  export default PartyPublic;