import React, { useState, useEffect } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';

import { apiGet, apiPost } from '../../request/http';
import SpliteLine from '../component/SpliteLine';
import BottomLine from '../component/BottomLine';
import Api from '../../request/api/Api';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { getDictName, getDictValueList } from '../../request/api/dict';

const ClassCheckList = ({navigation}) => {
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData,setHasMoreData] = useState(true)
  const [listData,setListData] =useState([])
  const [loading, setLoading] = useState(false);
  const [page, setPage]=useState(1)
  const [dictList, setDictList] = useState([]);
  const getDict = async () => {
    const dicts = await getDictValueList(['classCheckType'])
    setDictList(dicts);
  }
  const [param,setParam]=useState({
    page:page,
    size:10,
    query:[

    ]
  })

  const fetchData=(isFirst)=>{
   
    if(isFirst&&param.page!=1){
      return;
    }
    apiPost(Api.moralEdu.classCheckList, param).then((res)=>{
      if(res.data.success){
        if(!isFirst) {
          const finalData = listData.concat(res.data.data.result)
          setListData((old)=>{
            return finalData;
          });
        } else{
          setListData((old)=>{
            return res.data.data.result;
          });
        }
        
        // setParam((old)=>{
        //   old.query=[];
        //   return old;
        // })
      } else{
        Alert.alert("信息获取异常")
      }
    })  
  }


  useFocusEffect(
    React.useCallback(() => {
      // setPage(1);
      getDict();
      console.log('-----')
      fetchData(true);
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, []), // 依赖项数组为空，表示只在聚焦时执行一次
  );
  const Item = ({ title }) => {
    return (
      <View style={styles.item}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.checkTitle}</Text>
        <View style={styles.view}>
          <Text style={styles.word}>检查类型：{getDictName(dictList['classCheckType'],title.checkType)}</Text>
          <View style={styles.content}>
            <Text style={styles.word}>检查时间：{format(title.checkDate,'yyyy-MM-dd')}</Text>
          </View>
        </View>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={()=>onItemPress(item)}>
      <Item title={item} />
    </TouchableOpacity>

  );
  const loadData=()=> {
    setLoading(true);
    setPage((old)=>{
      return 1;
    });
    setParam((old)=>{
      old.page=1;
      return old;
    })
    console.log("=====load====");
    fetchData(true);
    setLoading(false)
    setHasMoreData(true)
  }
  const toSearch = (title)=>{
    if(title!=''){
      setParam((old)=>{
        old.query = []
        old.query.push({
          fieldName:'checkTitle',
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
    fetchData(true);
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
   <BottomLine hasMoreData={hasMoreData} />

  </View>
  }

  const loadMoreData = () => {
    if(hasMoreData){
      setLoadingMore(true)
      param.page=page+1;
      console.log("=====");
      fetchData(false);
      setLoadingMore(false)
      setHasMoreData(false)
    }
  }
  const onItemPress = (item) => {


    console.log({item:item,dictList:dictList['classCheckType']})
   navigation.navigate('ClassWorkDetail',{item:item,dictList:dictList['classCheckType']})
    
    // 在这里处理点击事件  

  };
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
          onChangeText={(val)=>{
            // setInputValue(val);
            toSearch(val)
          }
        }
        ></TextInput>
      </View>

      <FlatList
        style={{ marginBottom: 100  }}
        data={listData}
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
