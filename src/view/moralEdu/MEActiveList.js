
import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';

import { apiGet, apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import SearchInput from '../component/SearchInput';
import MyListView from '../component/MyListView';

const MEActiveList = ({navigation}) => {
  const [param,setParam]=useState({
    page:1,
    size:10,
    query:[]
  })
  // useFocusEffect(
  //   React.useCallback(() => {
  //     setParam({...param,query:[],page:1})
  //     // 返回一个清理函数，这里不需要所以返回空函数
  //     return () => {};
  //   }, []), // 依赖项数组为空，表示只在聚焦时执行一次
  // );
  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>发布：{title.uploaderDep} {format(title.created,'yyyy-MM-dd HH:mm')}</Text>
        </View>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>onItemPress(item)}>
      <Item title={item} />
    </TouchableOpacity>

  );
  const toSearch = (title)=>{
    if(title!=''){
      let query = []
      query.push({
        fieldName:'checkTitle',
        value:title,
        operator:'LIKE'
      })
      setParam({...param,query:query,page:1})
    } else{
      setParam({...param,query:[],page:1})
    }
  };
  const onItemPress = (item) => {
    // console.log({item:item,dictList:dictList['classCheckType']})
   navigation.navigate('MEActiveDetail',{item:item})
    
    // 在这里处理点击事件  

  };
  return (
    <SafeAreaView edges={['bottom']}>
      <SearchInput         onChangeText={(val)=>{
            // setInputValue(val);
            toSearch(val)
          }
        } ></SearchInput>
      
      <MyListView
      style={{ marginBottom: 80  }}
      separatorStyle={styles.separator}
      renderItem={renderItem}
      param={param}
      setParam={setParam}
      requsetUrl={Api.moralEdu.moralActivityList}
      >
      </MyListView>

    </SafeAreaView>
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
    height: 90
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
    marginRight: 20,
    height:1
  },
  search: {
    backgroundColor: 'white',
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

  }
});
export default MEActiveList;
