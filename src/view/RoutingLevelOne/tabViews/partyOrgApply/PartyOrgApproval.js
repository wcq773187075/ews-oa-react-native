// 代办事项-列表
import React, { useContext, useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import Api from '../../../../request/api/Api';
import BottomLine from '../../../component/BottomLine';
import PickerItem from '../../../component/PickerItem';
import { dictWithLabel, getDictName, getDictValueList } from '../../../../request/api/dict';
import { apiPost } from '../../../../request/http';
import { useFocusEffect } from '@react-navigation/native';

const PartyOrgApproval = ({ route, navigation }) => {

  const Item = ({ title }) => {
    let degreeTip = ''
    let degreeColor = ''
    let degreeBgColor = ''
    let stateColor = '#FF7E00'
    const degree = getDictName(dictList['urgencyDegree'], title.urgencyDegree)
    if (degree === '紧急') {
      degreeTip = '紧急'
      degreeColor = ' rgba(255,32,32,1)'
      degreeBgColor = 'rgba(255,234,234,1)'
    } else if (degree === '优先') {
      degreeTip = '优先'
      degreeColor = 'rgba(255,126,0,1)'
      degreeBgColor = 'rgba(255,244,224,1)'
    } else {
      degreeTip = '正常'
      degreeColor = '#48ADFD'
      degreeBgColor = '#E0E8FC'
    }
    if(title.status=='已通过'||title.status=='已拒绝') {
      stateColor = '#7B7B7B'
  }
    return (
      <View style={styles.item}>
        <View style={styles.titleBox}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.itemTitle}</Text>
          <Text style={[{ color: degreeColor, backgroundColor: degreeBgColor }, styles.degree]} > {degreeTip}  </Text>
        </View>
        <View style={styles.view}>
          <Text style={styles.word}>活动类型：{getDictName(dictList['partyLeaveType'], title.processVars.type)}</Text>
          <View style={styles.content}>
              <Text style={styles.word}>申请时间：{title.created}</Text>
              <Text style={{fontSize:14, color:stateColor}}>{getDictName(dictList['flowStatus'],title.processVars.flowStatus)}</Text>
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
  let eventType = '';
  let tabType = ''
  const [example, setExample] = useState({
    instanceStatus: '',//审批状态
    category: 'hdqj',//事项类型
    urgencyDegree: '',//紧急程度      
  })
  const [param, setParam] = useState({
    page: page,
    size: 10,
    query: [],
    sorters: [
      {
        property: 'urgencyDegree',
        direction: 'DESC'
      }
    ],
    example: example
  })

  const { inputStr } = useContext(route.params.SearchContext);
  useEffect(()=>{
    console.log(11111,route.params);
    if(route.params){
        // const inputStr  = route.params.inputStr;
        console.log('子页面收到的：', inputStr)
        toSearch()
    }    
  },[inputStr])

  const listRequest = (type) => {
    let url = '';
    if(tabType=='待处理'){
      url = Api.todo.list;
    } else if(tabType=='已处理'){
      url = Api.todo.listComplete;
    } else if(tabType=='抄送我'){
      url = Api.todo.listCopy;
    }
    apiPost(url, param).then((res) => {
      if (res.data.success) {
        if (type) {
          const finalData = resultData.concat(res.data.data.result)
          if (finalData.length < 10) setHasMoreData(false)
          setResultData((old) => { return finalData; });
        } else {
          if (res.data.data.total > 10) { setHasMoreData(true) } else { setHasMoreData(false) }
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
    
    const dicts = await getDictValueList(["partyLeaveType", "urgencyDegree", "flowStatus"])
    setDictList(dicts);
  }

  // useEffect(() => {
  //   tabType = route.params.title;
  //   getDict();
  //   listRequest();
  // }, [])
  useFocusEffect(
    React.useCallback(() => {
      tabType = route.params.title;
      getDict();
      listRequest();
      // 返回一个清理函数，这里不需要所以返回空函数
      return () => {};
    }, [])
  )
  useEffect(() => {
    setParam((old) => { old.example = example; return old })
  }, [example])


  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      tabType = route.params.title;
      if(tabType==='待处理'){
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'hdqj',
          title: '党务活动请假',
          backPath: 'PartyOrgMyApproval',
          showBtns:['refuse','agree']
        })
      } else{
        navigation.navigate('ApplyInfo', {
          id: item.id,
          taskId: item.taskId,
          category: 'hdqj',
          title: '党务活动请假',
          backPath: 'PartyOrgMyApproval',
        })
      }
      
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
    // console.log('000000000000'+eventType)
    setParam((old)=>{
      if(eventType) {
        old.query.push({
          fieldName:'type',
          value:eventType,
          operator:'LIKE'
        })
      }else{old.query = []}
      return old;
    })
    if(inputStr){
      setParam((old)=>{
        old.query.push({
          fieldName:'itemTitle',
          value:inputStr,
          operator:'LIKE'
        })
        old.page=1;
        return old;
      })
    } else{
      setParam((old)=>{
        // old.query = []
        old.page=1;
        return old;
      })

  };
}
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
          <PickerItem list={dictWithLabel(dictList['flowStatus'])} label='审批状态' placeholder='审批状态' onChangeText={text => {
              setExample((old)=>{old.instanceStatus=text;return old;});
              setParam((old)=>{old.example=example;
                return old;
              }); 
              toSearch()
            }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['urgencyDegree'])} label='紧急程度' placeholder='紧急程度' onChangeText={text => {
            setExample((old)=>{old.urgencyDegree=text;return old;});
            setParam((old)=>{old.example=example;
              return old;
            });
            toSearch()
          }}></PickerItem>
          <PickerItem list={dictWithLabel(dictList['partyLeaveType'])} label='事项类型' placeholder='事项类型' onChangeText={text => {
            eventType = text;
            toSearch()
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


export default PartyOrgApproval;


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
