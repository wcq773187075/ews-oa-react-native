import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity, Dimensions} from 'react-native';
import BottomLine from '../../../component/BottomLine';
import { apiGet, apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import Toast from 'react-native-toast-hybrid';
import Storage from '../../../../Storage';
import { useFocusEffect } from '@react-navigation/native';
import NoData from '../../../component/NoData';

const Item = ({ title }) => {
  let stateColor = '#7B7B7B'
  if(title.organizeStatus=='进行中') {
      stateColor = '#FF7E00'
  }
  return (
    <View style={styles.item}>
      <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.topic}</Text>
      
      <View style={styles.view}>
        <Text style={styles.word} numberOfLines={1} ellipsizeMode='tail'>活动地点：{title.address}</Text>
        <View style={styles.content}>
            <Text style={styles.word}>活动时间：{title.activeDate}</Text>
            <Text style={{fontSize:14, color:stateColor}}>{title.organizeStatus}</Text>
        </View>
      </View>
    </View>
  );
}

const MyInitiated =({navigation})=>{
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData,setHasMoreData] = useState(true)
  const [resultData, setResultData] = useState([])
  const [inputValue,setInputValue]=useState('')
  const [page, setPage]=useState(1)
  let userId=''
  const [example, setExample] = useState({
    creator: ''
  })
  const [param,setParam]=useState({
    page:page,
    size:10,
    query:[],
    example:example
  })
  const listRequest= async(type)=>{
    await getUserInfo();
    setExample((old)=>{old.creator=userId;return old})
    setParam((old)=>{old.example=example;
      return old;
    }); 
    apiPost(Api.party.orglifeList+"?status=", param).then((res)=>{
      if(res.data.success){
        if(type) {
          const finalData = resultData.concat(res.data.data.result)
          if(finalData.length<10) setHasMoreData(false)
          setResultData((old)=>{return finalData;});
        } else{
          if(res.data.data.total>10) {setHasMoreData(true)}else{setHasMoreData(false)}
          setResultData((old)=>{return res.data.data.result;});
        }
      } else{
        Toast.error("信息获取异常")
      }
    })  
  }
  const getUserInfo = async ()=>{
    let userInfo = await Storage.get('userInfo')
    userId = userInfo.username;
  }
  // useEffect(()=>{
  //   listRequest(true);
  // }, [])
  useFocusEffect(
    React.useCallback(() => {
      listRequest(true);
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, [])
  )
  // 传入路由名称，跳转
  const navigationGo = (path, id) => {
    if (path) {
      navigation.navigate(path, {id:id, classify:'organizeLife'});
    }
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>{navigationGo('OrganizationalActivityDetail', item.id)}}><Item title={item} /></TouchableOpacity>
  );
  const loadData=()=> {
    setLoading(true);
    setPage((old)=>{return 1;});
    setParam((old)=>{old.page=1;return old;})
    listRequest(false);
    setLoading(false)
  }
  const toSearch = (title)=>{
    if(title!=''){
      setParam((old)=>{
        old.query = []
        old.query.push({
          fieldName:'topic',
          value:title,
          operator:'LIKE'
        })
        old.page=1;
        return old;
      })
    } else{
      setParam((old)=>{
        old.query = []
        old.page=1;
        return old;
      })
    }
    listRequest(false);
  };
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
        <BottomLine hasMoreData={hasMoreData} />
      </View>
    )

  };

  const loadMoreData = () => {
    if(hasMoreData){
      setLoadingMore(true)
      param.page=page+1;
      listRequest(true);
      setLoadingMore(false)
      setHasMoreData(false)
    }
  }

  return (
    <View>
      <View>
        <SearchInput
          onChangeText={(val) => {
              setInputValue(val);
              toSearch(val)
            }
          }
          onSubmitEditing={() => {
              toSearch(inputValue);
          }}
          ></SearchInput>
      </View>
      {resultData&&resultData.length>0?
      <FlatList style={{marginBottom:90}}
        data={resultData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={{backgroundColor:'white'}}><View style={styles.separator}></View></View>
        }}
        //下拉刷新
        refreshing={loading}
        onRefresh={() => {
            loadData();
        }}
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />:<NoData></NoData>}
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
    color:'#101010',
    flex:1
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
    borderBottomColor:'#EAEAEA',
    marginLeft:20,
    marginRight:20
  },
});
export default MyInitiated;