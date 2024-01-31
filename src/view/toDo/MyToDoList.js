// 代办事项-列表
import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet, Text, StatusBar, Alert, TextInput, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import RNPickerSelect from 'react-native-picker-select';
import BottomLine from '../component/BottomLine';
import { dictWithLabel, getDictName, getDictValueList } from '../../request/api/dict';
import Api from '../../request/api/Api';
import { apiGet, apiPost } from '../../request/http';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: '关于参加学校党支部“爱读书读好书”活动关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼党建办公室二楼党建办公室二楼党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '紧急'
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '优先'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '正常'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d73',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '紧急'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d74',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '紧急'
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d75',
    title: '关于参加学校党支部“爱读书读好书”活动',
    port: '党建办公室二楼',
    time: '2023-12-01 10:00',
    state: '待审批',
    degree: '紧急'
  }
];

// const auditStatus = [
//   { label: '待审批', value: '待审批' },
//   { label: '已通过', value: '已通过' },
//   { label: '已拒绝', value: '已拒绝' },
// ];
// const emergency = [
//   { label: '紧急', value: '紧急' },
//   { label: '一般', value: '一般' },
// ];
// const eventType = [
//   { label: '学习强国', value: '学习强国' },
// ];
const submitTime = [
  { label: '全部', value: 'all' },
  { label: '近七日', value: 'seven' },
  { label: '近30天', value: '近30天' },
];

const PickerItem = (list) => {
  const placeholder = {
    label: list.title,
    value: null,
    color: '#9EA0A4',
  };
  return (

    <View style={styles.pick}>
      <RNPickerSelect placeholder={placeholder}
        onValueChange={(value) => console.log(value)}
        useNativeAndroidPickerStyle={false}
        items={list.name}
      />
    </View>
  )
}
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



  // console.log(route)
  if (route.params) {
    const { inputStr } = route.params;
    console.log({ inputStr })
  }
  // useEffect(() => {
  //   navigation.addListener('tabPress', (e) => {

  //     console.log('监听tabs:',e);
  //     // 禁止默认行为
  //     // e.preventDefault();
  //   });
  // });

  const [dictList, setDictList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMoreData, setHasMoreData] = useState(true)
  const [resultData, setResultData] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [page, setPage] = useState(1)
  const [param, setParam] = useState({
    page: page,
    size: 5,
    query: [],
    sorters: [
      // {
      //   property: 'urgencyDegree',
      //   direction: 'ASC'
      // }, 
      // {
      //   property: 'flowStatus',
      //   direction: 'ASC'
      // },
      {
        property: 'created',
        direction: 'DESC'
      }
    ],
    example: {
      groupId: '',
      // category: '',
      // itemNo: '',
      // itemTitle: '',
      // timeQuery: '',
    }
  })

  const listRequest = (type) => {
    apiPost(Api.todo.list, param).then((res) => {
      if (res.data.success) {
        console.log(res.data.data.result)
        if (type) {
          const finalData = resultData.concat(res.data.data.result)
          setResultData((old) => { return finalData; });
        } else {
          setResultData((old) => { return res.data.data.result; });
        }
      } else {
        Alert.alert("信息获取异常")
      }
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

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => { navigation.navigate('ApplyInfo', { 
      id: item.id,
       taskId: item.taskId,
       category: 'hdqj',
       title: '请假申请',
       backPath: 'LeaveApplication',    
       }) }} >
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
  const toSearch = (title) => {
    if (title != '') {
      setParam((old) => {
        old.query = []
        old.query.push({
          fieldName: 'title',
          value: title,
          operator: 'LIKE'
        })
        old.page = 1;
        return old;
      })
    } else {
      setParam((old) => {
        old.query = []
        old.page = 1;
        return old;
      })
    }
    listRequest(false);
  };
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

    <View>
      <View style={styles.pickers}>
        {/* <PickerItem  name={dictWithLabel(dictList['flowStatus'])} title='审批状态'></PickerItem>
        <PickerItem name={dictWithLabel(dictList['partyStudyType'])} title='事项类型'></PickerItem>
        <PickerItem name={dictWithLabel(dictList['urgencyDegree'])} title='紧急程度'></PickerItem>
        <PickerItem name={submitTime} title='提交时间'></PickerItem> */}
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


