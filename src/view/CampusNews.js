// 公司新闻
import React, { useState, useEffect } from 'react'
import { Dimensions, View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
import Api from '../request/api/Api';
import SearchInput from './component/SearchInput';
import MyListView from './component/MyListView';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';

const CampusNews = ({ route, navigation }) => {

  const Item = ({ item }) => {
    return (
      <View style={styles.item}>
        {/* <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden' }}>
          {title.ifTop && <View style={{ backgroundColor: "#bf030e", paddingHorizontal: 6, paddingVertical: 3, marginRight: 10, borderRadius: 3, overflow: 'hidden' }}>
            <Text style={{ color: '#fff', fontStyle: 'italic' }}>置顶</Text>
          </View>}
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.title}</Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>发布：{title.publishDept} {title.publishPerson}  {title.created}</Text>
        </View> */}
        <Text style={{textAlign:'center',fontSize:16,marginBottom:10,color:'#999',}}>{format(item.created,'MM-dd HH:mm')}</Text>
        <View style={{backgroundColor:'white', borderRadius:8,}}>
        <Image style={styles.image}
        source={{uri:item.cover}} />
        <Text style={{fontSize:16,padding:10,lineHeight:24}}>{item.title}</Text>

       <View style={styles.deptView} >
        <Text style={styles.deptName}>{item.publishDept}</Text>
        <View style={styles.reads}>
            <Text style={styles.icon} >{'\ue66c'}</Text>
            <Text style={[styles.titleName, { paddingLeft: 5 }]}>{item.clickNumber}</Text>
          </View>
       </View>
        </View>

       
      </View>
    );
  }
  const toSearch = (queryTitle) => {
    console.log('传入参数：', queryTitle)
    console.log('传入参数：', param.query)
    let prevItems = param.query.map(item => {
      return { ...item, value: queryTitle }
    }
    )
    console.log(prevItems)
    setParam({ ...param, query: prevItems }
    )
  }


  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [{
      "operator": "LIKE",
      "fieldName": "title",
      "value": ''
    }],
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
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      navigation.navigate('CampusNewsInfo', {
        id: item.id,
      })
    }} >
      <Item item={item} />
    </TouchableOpacity>

  );
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <SearchInput onSubmitEditing={() => {
        // toSearch();
      }}
        // setQuery({...query,value:inputValue})
        onChangeText={(inputValue) => { console.log(inputValue); toSearch(inputValue) }}></SearchInput>

      <MyListView
        style={styles.flatListBox}
        separatorStyle={styles.separator}
        renderItem={renderItem}
        setParam={setParam}
        param={param}
        requsetUrl={Api.campusNews.list}
      >
      </MyListView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  titleName: {
    paddingBottom: 10,
    fontSize: 13,
    color: '#8a8a8a'
  },
  icon: {
    fontFamily: "iconfont",
    color: "#8a8a8a",
    fontSize: 16,
    paddingBottom: 10
  },
  reads: {
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
    // flex: 1,
  },
  item: {
    marginHorizontal:15,
    marginTop:10,
  },
  image:{
    borderTopLeftRadius:8,
    borderTopRightRadius:8,
    width:'100%',
    aspectRatio: 2,
  },
  view: {
    marginTop: 15,
  },
  deptView:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:10,
    paddingBottom:5
  },
  deptName:{
    color:"#999"
  }
});
export default CampusNews;
