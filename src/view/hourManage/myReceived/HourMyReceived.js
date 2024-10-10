// 物品管理
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import SearchInput from '../../component/SearchInput'
import MyListView from '../../component/formDesigner/components/MyListView'
import Api from '../../../request/api/Api'
import SpliteLine from '../../component/SpliteLine'
import PickerItem from '../../component/PickerItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict'
import { apiGet, apiPost } from '../../../request/http'
import Storage from '../../../Storage'
import { useToast } from 'react-native-toast-hybrid';
import Button from '../../component/Button'
import { format } from 'date-fns'
import { da } from 'date-fns/locale'

const HourMyReceived = ({ navigation, route }) => {
  const [userId, setUserId] = useState(null)
  const toast = useToast()
  // const [allItems, setAllItems] = useState([])
  let allItems = []
  const [placeholder, setPlaceholder] = useState('所有状态')

  const getUser = async () => {
    await Storage.get('userInfo').then(userInfoDetail => {
      let query = [...param.query]
      query[4].value = userInfoDetail.id
      let params = { ...param, query: [...query] }
      setParam(params)
      // paramsRef.current = params;
      setUserId(userInfoDetail.id)
    });
  }
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (title) => {
    const id = title.id
    if (title.statusName != '待审批') {
      toast.info("请选择待审批工时")
      return;
    }
    // 更新状态，切换项目的选中状态  
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  const Item = ({ title }) => {
    let degreeBgColor = "";
    let degreeColor = "";
    let borderColor = "";
    if (title.status === '0') {
      degreeColor = '#007EFF'
      degreeBgColor = '#E4F1FF'
      borderColor = '#C2E0FF'
    } else if (title.status === '2') {
      degreeColor = '#06B02B'
      degreeBgColor = '#EEFFF2'
      borderColor = '#B3DEBC'
    } else {
      degreeColor = '#E83B3B'
      degreeBgColor = '#FFF4F4'
      borderColor = '#F9D0D0'
    }
    console.log(title.id,title.status)
    return (
      <View >
        <View style={{ paddingLeft: 20, paddingRight: 20, paddingBottom: 5, paddingTop: 5 }}>
          <Text style={{ fontSize: 14, color: '#7B7B7B' }}>{title.created.substring(0, 10)}</Text>
        </View>
        <View style={{ backgroundColor: 'white', paddingLeft: 20, paddingRight: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, paddingTop: 10 }}>
            {ifshow && <TouchableOpacity
              style={{ paddingTop: 3 }}
              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              onPress={() => {
                toggleCheck(title);
              }}>
              {(checkedItems[title.id] || false) ? (
                <Text style={styles.actived}>{'\ue6cc'}</Text>
              ) : (
                <View style={styles.notActive}></View>
              )}
            </TouchableOpacity>}
            <View style={{ flexDirection: 'row', flex: 1 }}>
              <Text style={{ fontSize: 16, color: '#101010', flex: 3 }} numberOfLines={1} ellipsizeMode='tail'>{title.title} </Text>
              <View style={{alignItems:'center',justifyContent:'center',flex:1}}>
                <View style={[{flex:1, backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15, borderWidth: 1, borderColor: borderColor }]}>
                  <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{title.statusName}</Text>
                </View>
              </View>

            </View>
            <Text style={{ color: '#7B7B7B' }}>{format(title.created,"HH:mm")}</Text>
          </View>
          {
            title.workHours && title.workHours.map((item, index) => {

              return <View key={index} style={{ paddingBottom: 3, paddingTop: index == 0 ? 0 : 5 }}>
                {index != 0 && <SpliteLine></SpliteLine>}
                <Text numberOfLines={1} ellipsizeMode='tail' style={{ paddingBottom: 5, color: '#7B7B7B' }}>项目：{item.projectName}</Text>
                <Text numberOfLines={1} ellipsizeMode='tail' style={{ paddingBottom: 5, color: '#7B7B7B' }}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
                <Text numberOfLines={1} ellipsizeMode='tail' style={{ paddingBottom: 5, color: '#7B7B7B' }}>内容：{item.jobContent}</Text>
              </View>
            })
          }
        </View>
      </View>
    );
  }

  const [statusList, setStatusList] = useState([]);
  const [week, setWeek] = useState([{ 'key': '一周内', 'id': '一周内', 'name': '一周内', 'value': '一周内' }, { 'key': '一周内', 'id': '一月内', 'name': '一月内', 'value': '一月内' }])
  const [auditorName, setAuditorName] = useState('')
  const [ifshow, setIfshow] = useState(false)
  const [ifAll, setIfAll] = useState(false);
  const [param, setParam] = useState({
    page: 1,
    size: 15,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "title",
        "value": null
      },
      {
        "operator": "LIKE",
        "fieldName": "status",
        "value": "0"
      },
      {
        "operator": "BT",
        "fieldName": "workDate",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "userName",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "auditorId",
        "value": null
      },
    ],
    example: {},
    sorters: [
      {
        property: "sortField",
        direction: "ASC"
      },
      {
        property: "created",
        direction: "DESC"
      }
    ]
  })
  // const paramsRef = useRef({
  //   page: 1,
  //   size: 100,
  //   query: [
  //     {
  //       "operator": "LIKE",
  //       "fieldName": "title",
  //       "value": null
  //     },
  //     {
  //       "operator": "LIKE",
  //       "fieldName": "status",
  //       "value": null
  //     },
  //     {
  //       "operator": "BT",
  //       "fieldName": "workDate",
  //       "value": null
  //     },
  //     {
  //       "operator": "EQ",
  //       "fieldName": "auditorName",
  //       "value": null
  //     },
  //     {
  //       "operator": "EQ",
  //       "fieldName": "auditorId",
  //       "value": null
  //     },
  //   ],
  //   example: {},
  //   sorters: [
  //     {
  //       property: "created",
  //       direction: "DESC"
  //     }
  //   ]
  // })

  const getDict = async () => {
    res = await apiGet(Api.hour.dict);
    res.data.data.map(re => {
      re.visible = true;
    })
    setStatusList(res.data.data.sort((a, b) => a.value - b.value));
  }
  useEffect(() => {
    console.log(route.params)
    if (route.params && route.params.from && (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch')) {
      let data = [...route.params.data.userList]
      if (data[0]) {
        setAuditorName(data[0].title)
        let query = [...param.query]
        query[3].value = data[0].title;
        let params = { ...param, query: [...query] }
        setParam(params)
        //paramsRef.current = params;
      } else {
        setAuditorName('')
        let query = [...param.query]
        query[3].value = null;
        let params = { ...param, query: [...query] }
        setParam(params)
      }
    }
  }, [route.params])

  // useFocusEffect(
  //   React.useCallback(() => {
  //     console.log('222222222222')
  //     getUser();
  //     getDict();
  //     setIfAll(false)
  //     setIfshow(false)
  //     //setAllItems([])
  //     allItems = []
  //     setCheckedItems({})
  //     let query = [...param.query]
  //     let params = { ...param, query: [...query] }
  //     setParam(params)
  //     // getData();
  //     return () => { };
  //   }, [])
  // );
  useEffect(() => {
      getUser();
      getDict();
      setIfAll(false)
      setIfshow(false)
      //setAllItems([])
      allItems = []
      setCheckedItems({})
      let query = [...param.query]
      let params = { ...param, query: [...query] }
      setParam(params)
      // getData();
    }, [])
  const getData = async () => {
    await apiPost(Api.hour.myInitList, param).then(res => {
      if (res.data.success) {
        const resultArray = res.data.data.result
        console.log('00000000000000000000' + JSON.stringify(resultArray))
        resultArray.forEach(item => {
          if (item.statusName == '待审批') {
            console.log('ssssssssssss')
            //const newArray = [...allItems, item];  
            //setAllItems([...allItems, item]);
            allItems.push(item)
          }
        })
      }

      console.log('333333333333333333333' + allItems.length)
    })
  }
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      navigation.navigate('HourInfo', {
        item: item.id,
        type: 'receive',
        data:data,
        setData:setData
      })
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );
  const sevenDays = (day) => {
    // 获取当前日期
    const today = new Date();
    // 获取最近7天的日期
    const recentDates = [];
    for (let i = 0; i < day; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      recentDates.push(date);
    }
    const sevenDays = [];
    // 将日期转换为字符串格式
    const recentDatesStr = recentDates.map(date => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      sevenDays.push(`${year}-${month}-${day}`);
    });
    return sevenDays;
  }
  const batchSp = () => {
    setPlaceholder('待审批')
    setCheckedItems({})
    //setAllItems([])
    allItems = []
    let query = [...param.query]
    query[1].value = '0'
  
    let params = { ...param,size:50, query: [...query] }
    setParam(params)
    //paramsRef.current = params;
    setIfshow(true)
  }
  const allCheck = async () => {
    await getData();
    console.log('---------------------' + JSON.stringify(allItems.length))
    setIfAll(!ifAll);


    let obj = {}
    allItems.forEach((title => {
      obj[title.id] = !ifAll
    }))
    setCheckedItems(obj)
  }
  const allPass = () => {
    let ids = [];
    Object.entries(checkedItems).map((key, value) => {
      if (key[1]) {
        ids.push(key[0]);
      }
    })
    if (ids.length == 0) {
      toast.info("无待审批工时")
      return
    }
    toast.loading('数据提交中');
    apiPost(Api.hour.batch, ids).then(res => {
      toast.hide();
      if (res.data.success) {
        setIfshow(false)
        setIfAll(false)
        setCheckedItems([])
        toast.info('操作成功');
        navigation.replace('HourMyReceived')
      } else {
        toast.error('操作失败')
      }
    });
  }
  const [data,setData] = useState([]);
  const changeList =(list)=>{
    console.log("list=",list.length)
    if(list.length>0){
      setData(list);
      console.log("data=",data.length)
    }

  }
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SearchInput
          onSubmitEditing={() => { }}
          onChangeText={(inputValue) => {
            // console.log(inputValue);
            let query = [...param.query]
            query[0].value = inputValue
            let params = { ...param, query: [...query] }
            setParam(params)
            // paramsRef.current = params;
          }}
        >
        </SearchInput>

        <View style={[styles.pickers]}>
          <PickerItem list={dictWithLabel(statusList)} label={placeholder} content={param.query[1].value} fontSize={14} placeholder={placeholder} onChangeText={text => {
            setIfAll(false)
            setIfshow(false)
            let query = [...param.query]
            query[1].value = text
            let params = { ...param,size:15, query: [...query] }
            setParam(params)
            // paramsRef.current = params;
          }}></PickerItem>
          <PickerItem list={dictWithLabel(week)} label='日期范围' content={param.query[2].value} fontSize={14} placeholder='日期范围' onChangeText={text => {
            let query = [...param.query]
            if (text == '一周内') {
              let days = []
              days = sevenDays(7);
              query[2].value = days[6] + '~' + days[0];
            } else if (text == '一月内') {
              days = sevenDays(30);
              query[2].value = days[29] + '~' + days[0];
            } else {
              query[2].value = null;
            }
            let params = { ...param, query: [...query] }
            setParam(params)
            // paramsRef.current = params;
          }}></PickerItem>
          <View style={{ display: 'flex', flex: 1, width: Dimensions.get('window').width / 3, }}>
            <TouchableOpacity style={{ paddingVertical: 10 }} onPress={() => {
              navigation.navigate('SelectPersonnelCommon', { from: 'HourMyReceived', })
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                {!auditorName && <Text style={{ color: '#ccc', fontSize: 16, textAlign: 'right' }} >提交人</Text>}
                {auditorName && <Text style={{ color: '#101010', fontSize: 16, textAlign: 'right' }} >{auditorName}</Text>}
                <Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {userId && <MyListView
          style={styles.flatListBox}
          separatorStyle={styles.separator}
          renderItem={renderItem}
          setParam={setParam}
          param={param}
          requsetUrl={Api.hour.myInitList}
          list={data}
          onListChange={(data)=>{

            changeList(data)
          }}
        >
        </MyListView>}
      </View>
      {!ifshow && <View style={styles.controlBoxx}>
        <Button text="批量审批" bgColor="#007EFF" style={{ width: Dimensions.get("screen").width * 0.8, paddingVertical: 15 }} onPress={() => { batchSp(); }}></Button>
        {/* <TouchableOpacity style={{backgroundColor:'#007EFF',width:270,height:40,borderRadius:4}} onPress={() => { batchSp(); }}>
        <Text style={{color: 'white',fontSize: 16,textAlign: 'center',paddingTop:8}}>批量审批</Text></TouchableOpacity> */}
      </View>}
      {ifshow && <View style={{ backgroundColor: '#fff', height: 60, flexDirection: 'row', alignItems: 'center' }} ><TouchableOpacity
        style={{ paddingLeft: 20 }}
        hitSlop={{ left: 10 }}
        onPress={() => {
          allCheck();
        }}>
        {ifAll ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.actived}>{'\ue6cc'}</Text>
            <Text style={{ fontSize: 15, color: '#101010' }}> 全选</Text></View>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.notActive}></View><Text style={{ fontSize: 15, color: '#101010' }}> 全选</Text>
          </View>
        )}
      </TouchableOpacity>
        {/* <TouchableOpacity style={{backgroundColor:'#007EFF',width:220,height:40,borderRadius:4,marginLeft:30}} onPress={() => { allPass(); }}>
              <Text style={{color: 'white',fontSize: 16,textAlign: 'center',paddingTop:8}}>全部通过</Text></TouchableOpacity> */}
        <View style={{ marginLeft: 30 }}>
          <Button text="全部通过" bgColor="#007EFF" style={{ width: Dimensions.get("screen").width * 0.6, paddingVertical: 10 }} onPress={() => { allPass(); }}></Button>
        </View>

      </View>}
    </SafeAreaView>
  )
}

export default HourMyReceived;

const styles = StyleSheet.create({
  flatListBox: {
    flex: 1,
    marginBottom: 10
  },
  item: {
    backgroundColor: 'white',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#101010'
  },
  content: {
    // marginTop: 8,
    fontSize: 15,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  pickers: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 5,
    marginTop: 5
  },
  notActive: {
    width: 16,
    height: 16,
    backgroundColor: '#f9f9f9',
    borderWidth: 2,
    borderColor: '#E2E2E2',
    marginRight: 3,
  },
  actived: {
    width: 16,
    height: 16,
    backgroundColor: '#007cfd',
    marginRight: 3,
    fontFamily: 'iconfont',
    color: 'white',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  controlBoxx: {
    backgroundColor: '#fff',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
})
