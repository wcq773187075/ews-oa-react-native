// 考勤管理-我审批的
import Toast from 'react-native-toast-hybrid';
import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import BottomLine from '../../../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList} from '../../../../request/api/dict';
import Api from '../../../../request/api/Api';
import { apiGet, apiPost } from '../../../../request/http';
import PickerItem from '../../../component/PickerItem';
import { SafeAreaView } from 'react-native-safe-area-context';

const AttendanceManagementApproved = ({ route, navigation }) => {

  const Item = ({ title }) => {
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let flowStatus = ''
    let flowStatusColor = ''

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

    flowStatus = getDictName(dictList['flowStatus'], title.instanceStatus)
    if(title.instanceStatus==='0'){
      // 已退回
      flowStatusColor='#007FFF'
    }else if(title.instanceStatus==='1'){
      // 审批中
      flowStatusColor='#FF7E00'
    }else if(title.instanceStatus==='2'){
      // 已完成
      flowStatusColor='#08B023'
    }else if(title.instanceStatus==='3'){
      // 已取消
      flowStatusColor='#666666'
    }else if(title.instanceStatus==='4'){
      // 已拒绝
      flowStatusColor='#FF2525'
    }else {
      flowStatusColor='#FF7E00'
    }

    return (
      <View style={styles.item} >
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          {/* <Text style={[{ color: degreeColor, backgroundColor: degreeBgColor }, styles.degree]} > {degreeTip}  </Text> */}
          <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15 }]}>
            <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{degreeTip}</Text>
          </View>
        </View>
        <View style={styles.view}>
          <Text numberOfLines={1} style={{color:"#888"}} ellipsizeMode='tail'>事项类型：{getDictName(dictList['clockInType'], title.category)}</Text>

          <View style={styles.content}>
            <Text style={{color:"#888"}}>申请时间：{title.created}</Text>
            <Text style={{ color: flowStatusColor, fontSize: 14 }}>{flowStatus}</Text>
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
    category: 'bksq',//事项类型
    // urgencyDegree: '',//紧急程度
  })
  const [query, setQuery] = useState([{
    fieldName: 'urgencyDegree',
    operator: 'EQ',
    value: null
  }, {
    fieldName: 'category',
    operator: 'IN',
    value: 'qjsq,"xiaojiasq,bksq,jbsq,ccsq,wcsq'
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
    // setQuery((old) => { old.query = query; return old })
    console.log('query变化',query)
    setParam((old) => { old.query = query; return old })
    toSearch()
  }, [query])
  const [param, setParam] = useState({
    page: page,
    size: 10,
    query: query,
    sorters: [
      {
        property: 'created',
        direction: 'DESC'
      }
    ],
    example: example
  })


  const listRequest = (type) => {
    // console.log('请求查询参数：params', param)
    apiPost(Api.todo.list, param).then((res) => {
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
        Toast.error("信息获取异常")
      }
      // console.log('查询参数：example', example)
      // console.log('查询参数：param', param)
    })
  }

  const getDict = async () => {
    const dicts = await getDictValueList(["clockInType", "urgencyDegree", "flowStatus"])
    // console.log('字典查询',dicts)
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
      navigation.navigate('ApplyInfo', {
        id: item.id,
        taskId: item.taskId,
        category: item.category,
        title: item.itemTitle,
        backPath: 'AttendanceManagementApproved',
        showBtns: ['refuse', 'agree','revoke','urging']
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
    //  console.log('请求查询参数：params', param)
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
        <BottomLine hasMoreData={hasMoreData} dataLength={resultData.length}/>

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
    <SafeAreaView  style={{ flex: 1 }} edges={['bottom']}>
      {/* 搜索 */}
      <View style={styles.search}>
        <TextInput
          placeholder="搜索"
          style={styles.input}
          clearButtonMode="while-editing"
          returnKeyType="search"
          underlineColorAndroid="transparent" // 下划线透明
          onSubmitEditing={() => {
            toSearch();
          }}
          onChangeText={(inputValue) => { setExample({...example,itemTitle:inputValue}) }}
          ></TextInput>
      </View>
      {/* setParam((old) => { old.example = example; return old }) */}
      <View style={[styles.pickers]}>
        {/* setExample({ ...example, instanceStatus: text }); */}
        {/* setExample((old)=>{ old.instanceStatus=text;return old}); */}
        <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
          setExample({ ...example, instanceStatus: text }); toSearch()
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['clockInType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
          setExample({ ...example, category: text }); toSearch()
        }}></PickerItem>
        <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
           updateQuery(text);
          // setExample({ ...example, urgencyDegree: text }); toSearch()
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
    </SafeAreaView>

  )
  // -----------




}


export default AttendanceManagementApproved;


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


