// 代办事项-列表
import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict';
import Api from '../../request/api/Api';
import { apiGet, apiPost } from '../../request/http';
import PickerItem from '../component/PickerItem';
import { useFocusEffect, useNavigation } from '@react-navigation/native'

const MyToDoList = ({ route, navigation }) => {

  const Item = ({ title }) => {
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let stateColor = '#FF7E00'

    degreeTip = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
    if (title.urgencyDegree === '0') {
      degreeColor = ' rgba(255,32,32,1)'
      degreeBgColor = 'rgba(255,234,234,1)'
    } else if (title.degree === '1') {
      degreeColor = 'rgba(255,126,0,1)'
      degreeBgColor = 'rgba(255,244,224,1)'
    } else {
      degreeColor = '#48ADFD'
      degreeBgColor = '#E0E8FC'
    }

    return (
      <View style={styles.item} >
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <Text style={[{ color: degreeColor, backgroundColor: degreeBgColor }, styles.degree]} > {degreeTip}  </Text>
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} ellipsizeMode='tail'>事项类型：{getDictName(dictList['flowType'], title.category)}</Text>

          <View style={styles.content}>
            <Text>创建时间：{title.created}</Text>
            <Text style={{ color: stateColor, fontSize: 14 }}>{getDictName(dictList['flowStatus'], title.instanceStatus)}</Text>
          </View>
        </View>

      </View>
    );
  }

  const [dictList, setDictList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData, setHasMoreData] = useState(true)
  const [resultData, setResultData] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [page, setPage] = useState(1)
  const [example, setExample] = useState({
    itemTitle: '',//标题
    instanceStatus: '',//审批状态
    category: '',//事项类型
    urgencyDegree: '',//紧急程度      
  })
  const [param, setParam] = useState({
    page: page,
    size: 5,
    query: [],
    sorters: [
      {
        property: 'created',
        direction: 'DESC'
      }
    ],
    example: example
  })

  // console.log(route)
  // if (route.params) {
  //   const { inputStr } = route.params;
  //   console.log('子页面结果',inputStr)
  //   setExample({ ...example, itemTitle: inputStr })
  // }
  const { inputStr } = useContext(route.params.SearchContext);
  useEffect(()=>{
    console.log(11111,route.params);
    if(route.params){
        // const inputStr  = route.params.inputStr;
        console.log('子页面收到的：', inputStr)
        if (example.itemTitle != inputStr) {
          setExample({ ...example, itemTitle: inputStr })
          setParam((old) => { old.example = example; return old })
          // setParam((old) => { old.page = 1; return old; })
          toSearch()
        }
  
     
    }    
  },[inputStr])
  // useEffect(() => {
  //   if (route.params) {
  //     const { inputStr } = route.params;
  //     console.log('子页面收到的：', inputStr)
  //     if (example.itemTitle != inputStr) {
  //       setExample({ ...example, itemTitle: inputStr })
  //       setParam((old) => { old.example = example; return old })
  //       // setParam((old) => { old.page = 1; return old; })
  //       toSearch()
  //     }
  //   }
  //   // navigation.addListener('tabPress', (e) => {
  //   //   // 禁止默认行为
  //   //   e.preventDefault();
  //   //   console.log('监听tabs:',JSON.stringify(e));
      
  //   //   // const route = e.state.routes[e.state.index];  

  //   //   const inputStr = props.route.params.inputStr; // 获取子路由的参数  
  //   //   console.log(inputStr); // 打印参数  

    
  //   //   // const { inputStr } = route.params;
  //   //   // 禁止默认行为
  //   //   // e.preventDefault();
     
  //   // });
  // },[route.params]);


  // setExample({...example,category:''})
  const listRequest = (type) => {
    // console.log('请求查询参数：params', param)
    apiPost(Api.todo.list, param).then((res) => {
      if (res.data.success) {
        // console.log('查询结果：', res.data.data.result)
        if (type) {
          const finalData = resultData.concat(res.data.data.result)
          if (finalData.length < 5) setHasMoreData(false)
          setResultData((old) => { return finalData; });
        } else {
          if (res.data.data.total > 5) { setHasMoreData(true) } else { setHasMoreData(false) }
          setResultData((old) => { return res.data.data.result; });
        }
      } else {
        Alert.alert("信息获取异常")
      }
      // console.log('查询参数：example', example)
      // console.log('查询参数：param', param)
    })
  }

  const getDict = async () => {
    const dicts = await getDictValueList(["flowType", "urgencyDegree", "flowStatus"])
    setDictList(dicts);
  }

  useEffect(() => {
    getDict();
    listRequest();
  }, [])

  useEffect(() => {
    setParam((old) => { old.example = example; return old })
  }, [example])


  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      console.log("id:"+item.id+",taskId:"+item.taskId)
      navigation.navigate('ApplyInfo', {
        id: item.id,
        taskId: item.taskId,
        category: 'hdqj',
        title: '请假申请',
        backPath: 'ToDOList',
        showBtns:['refuse','agree']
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
  // const toSearch = (title) => {
  //   if (title != '') {
  //     setParam((old) => {
  //       old.query = []
  //       old.query.push({
  //         fieldName: 'title',
  //         value: title,
  //         operator: 'LIKE'
  //       })
  //       old.page = 1;
  //       return old;
  //     })
  //   } else {
  //     setParam((old) => {
  //       old.query = []
  //       old.page = 1;
  //       return old;
  //     })
  //   }
  //   listRequest(false);
  // };
  const renderLoadMoreView = () => {
    return (
      <View>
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
    )

  };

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

    // // 会签类型、审批状态、流程评语
    // const dicts = await getDictValueList(["flowType","urgencyDegree","flowStatus"])
    // flowType事项类型（流程类型）

    <View>


      {/* setParam((old) => { old.example = example; return old }) */}
        <View style={[styles.pickers,Platform.OS=='ios'&&{paddingVertical:15}]}>
        {/* setExample({ ...example, instanceStatus: text }); */}
        {/* setExample((old)=>{ old.instanceStatus=text;return old}); */}
        <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
          setExample({ ...example, instanceStatus: text }); toSearch()
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['flowType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
          setExample({ ...example, category: text }); toSearch()
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
          setExample({ ...example, urgencyDegree: text }); toSearch()
        }}></PickerItem>
      </View>

      <FlatList
        style={styles.flatListBox}
        data={resultData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={styles.separator}></View>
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
  // -----------




}


export default MyToDoList;


const styles = StyleSheet.create({
  flatListBox: {
    height: Dimensions.get('window').height - 270
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    height: 120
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
    width: 38,
    height: 19,
    fontSize: 12,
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
    fontSize: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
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
