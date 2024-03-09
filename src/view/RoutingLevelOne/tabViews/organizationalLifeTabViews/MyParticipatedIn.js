import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text, StatusBar, TouchableOpacity, Dimensions} from 'react-native';
import Api from '../../../../request/api/Api';
import SearchInput from '../../../component/SearchInput';
import { useFocusEffect } from '@react-navigation/native';
import MyListView from '../../../component/MyListView';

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

const MyParticipatedIn =({navigation})=>{
  const [inputValue,setInputValue]=useState('')
  const [page, setPage]=useState(1)
  const [param,setParam]=useState({
    page:page,
    size:10,
    query:[],
  })
  // const listRequest=(type)=>{
  //   apiPost(Api.party.orglifeList+"?status=sign", param).then((res)=>{
  //     if(res.data.success){
  //       if(type) {
  //         const finalData = resultData.concat(res.data.data.result)
  //         if(finalData.length<10) setHasMoreData(false)
  //         setResultData((old)=>{return finalData;});
  //       } else{
  //         if(res.data.data.total>10) {setHasMoreData(true)}else{setHasMoreData(false)}
  //         setResultData((old)=>{return res.data.data.result;});
  //       }
  //     } else{
  //       Toast.error("信息获取异常")
  //     }
  //   })  
  // }
  useFocusEffect(
    React.useCallback(() => {
      // listRequest(true);
      setParam({...param})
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
  const toSearch = (title)=>{
    let query=[]
    if(title!=''){
      query.push({
        fieldName:'topic',
        value:title,
        operator:'LIKE'
      })
      setParam({...param,query:query})
    } else{
      setParam({...param,query:[]})
    }
  };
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
   
      <MyListView
      requsetUrl={Api.party.orglifeList+"?status=sign"}
      renderItem={renderItem}
      style={{marginBottom:90}}
      separatorStyle={styles.separator}
      param={param}
      setParam={setParam}
      ></MyListView>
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
export default MyParticipatedIn;
