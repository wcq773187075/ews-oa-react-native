// 延时服务
import { StyleSheet, ScrollView, Text, View, TextInput, FlatList, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomLine from '../../../component/BottomLine';
import SearchInput from '../../../component/SearchInput';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../../request/api/Api';
import { apiPost } from '../../../../request/http';
import { da, it } from 'date-fns/locale';
import SpliteLine from '../../../component/SpliteLine';
import { format } from 'date-fns';
import NoData from '../../../component/NoData';
import MyListView from '../../../component/MyListView';

export default function DelayService({ route, navigation }) {
  const [page, setPage] = useState(1)
  const [param, setParam] = useState({
    page: page,
    size: 10,
    query: [
      {
        fieldName: 'courseName',
        value: '',
        operator: 'LIKE'
      }
    ]
  })

  useFocusEffect(
    React.useCallback(() => {
      // setPage(1);
      console.log('-----')
      // fetchData(true);
      
      setParam({
        page: 1,
        size: 10,
        query: [
          {
            fieldName: 'courseName',
            value: '',
            operator: 'LIKE'
          }
        ]
      })
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => { };
    }, []), // 依赖项数组为空，表示只在聚焦时执行一次
  );


  const Item = ({ title }) => {
    // console.log("iteem ",title)
    let degreeColor = 'rgba(255,126,0,1)'
    // console.log(JSON.stringify(title))
    return (
      <View style={styles.item} >
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.courseName}</Text>
          <Text style={[{ color: degreeColor }, styles.degree]} > {title.workingHours}分钟</Text>
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} ellipsizeMode='tail'>{title.address}</Text>
          <View style={styles.content}>
            <Text>开始时间：{format(title.startTime, 'yyyy-MM-dd HH:mm')}</Text>
          </View>
          <View style={styles.content}>
            <Text style={{ fontSize: 14 }}>结束时间：{format(title.endTime, 'yyyy-MM-dd HH:mm')}</Text>
          </View>
        </View>

      </View>
    );
  }




  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => { navigation.navigate('CourseServiceDetails', { id: item.id }) }} >
      <Item title={item} />
    </TouchableOpacity>
  );



  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>

      <SearchInput
        onChangeText={(text) => {
          let query = [...param.query]
          query[0].value = text
          setParam({...param,query:query})
        }} ></SearchInput>

      <MyListView
        requsetUrl={Api.edu.delayList}
        renderItem={renderItem}
        style={styles.flatListBox}
        separatorStyle={styles.separator}
        param={param}
        setParam={setParam}
      ></MyListView>
    </SafeAreaView>


  )
}

const styles = StyleSheet.create({
  // 修改
  searchBox: {
    height: 56,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10
  },
  input: {
    height: 36,
    borderColor: '#F0F0F0',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10
  },
  // 下拉表
  flatListBox: {
    height: Dimensions.get('window').height - 270
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    minHeight: 120
  },
  titleBox: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010'
  },
  degree: {
    height: 19,
    fontSize: 16,
    borderRadius: 12,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  view: {
    marginTop: 15,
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
  urgency: {

  },
  priority: {

  },


  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA'
  },
  pick: {
    width: Dimensions.get('window').width / 4,
    fontSize: 1
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5
  },
  word: {
    fontSize: 14,
    color: '#7B7B7B'
  }
});
