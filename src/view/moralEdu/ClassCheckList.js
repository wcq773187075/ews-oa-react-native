import React, { useState, useEffect, useRef } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';

import Api from '../../request/api/Api';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns';
import { getDictName, getDictValueList } from '../../request/api/dict';
import SearchInput from '../component/SearchInput';
import MyListView from '../component/MyListView';

const ClassCheckList = ({ navigation }) => {

  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    const dicts = await getDictValueList(['classCheckType'])
    setDictList(dicts);
  }
  const paramObj={
    page: 1,
    size: 10,
    query: []
  }
  const paramRef = useRef(paramObj);
  const [param, setParam] = useState(paramObj)


  useFocusEffect(
    React.useCallback(() => {
      // setPage(1);
      getDict();
      console.log('-----')
      // fetchData(true);
      setParam({...paramRef.current,example:{id:null}})
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, []), // 依赖项数组为空，表示只在聚焦时执行一次
  );
  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.checkTitle}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>检查类型：{getDictName(dictList['classCheckType'], title.checkType)}</Text>
          <View style={styles.content}>
            <Text style={styles.word}>检查时间：{format(title.checkDate, 'yyyy-MM-dd')}</Text>
          </View>
        </View>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => onItemPress(item)}>
      <Item title={item} />
    </TouchableOpacity>

  );
  const toSearch = (title) => {
    let obj ={};
    if (title != '') {
      let query = []
      query.push({
        fieldName: 'checkTitle',
        value: title,
        operator: 'LIKE'
      })
     obj= {...param,query:query}
     
    } else {
      obj={...param,query:[]};
    }
   
    paramRef.current=obj;
    setParam(obj);
  };

  const onItemPress = (item) => {
    // console.log({item:item,dictList:dictList['classCheckType']})
    navigation.navigate('ClassWorkDetail', { item: item, dictList: dictList['classCheckType'] })
    // 在这里处理点击事件
  };
  return (
    <View>
      <SearchInput onChangeText={(val) => {
        // setInputValue(val);
        toSearch(val)
      }}></SearchInput>

      <MyListView
        requsetUrl={Api.moralEdu.classCheckList}
        style={{ marginBottom: 100 }}
        renderItem={renderItem}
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
export default ClassCheckList;
