// 物品管理
import { StyleSheet, Text, TouchableOpacity, View,Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import SearchInput from '../../component/SearchInput'
import MyListView from '../../component/formDesigner/components/MyListView'
import Api from '../../../request/api/Api'
import SpliteLine from '../../component/SpliteLine'
import PickerItem from '../../component/PickerItem'
import { dictWithLabel, getDictName, getDictValueList } from '../../../request/api/dict'
import { apiGet } from '../../../request/http'
import Storage from '../../../Storage'

const HourMyInitial = ({ navigation, route }) => {
  const [userId,setUserId] = useState(null)
  const getUser=async()=>{
    await Storage.get('userInfo').then(userInfoDetail => {
      let query = [...param.query]
      query[4].value = userInfoDetail.id
      let params = { ...param, query: [...query] }
      setParam(params)
      // paramsRef.current = params;
      setUserId(userInfoDetail.id)
    });
  }
  const Item = ({ title }) => {
    let degreeBgColor="";
    let degreeColor="";
    let borderColor="";
    if (title.statusName === '待审批') {
        degreeColor = '#007EFF'
        degreeBgColor = '#E4F1FF'
        borderColor='#C2E0FF'
      } else if(title.statusName === '已通过'){
        degreeColor = '#06B02B'
        degreeBgColor = '#EEFFF2'
        borderColor='#B3DEBC'
      } else{
        degreeColor = '#E83B3B'
        degreeBgColor = '#FFF4F4'
        borderColor='#F9D0D0'
      }
    return (
      <View >
        <View style={{paddingLeft:20,paddingRight:20,paddingBottom:5,paddingTop:5}}>
          <Text style={{fontSize:14,color:'#7B7B7B'}}>{title.created.substring(0,10)}</Text>
        </View>
        <View style={{backgroundColor:'white',paddingLeft:20,paddingRight:20}}>
          <View style={{flexDirection:'row', justifyContent:'space-between',paddingBottom:10,paddingTop:10}}>
            <View style={{flexDirection:'row'}}>
              <Text style={{fontSize:16,color:'#101010'}} numberOfLines={1} ellipsizeMode='tail'>{title.title} </Text>
              <View style={[{ backgroundColor: degreeBgColor, justifyContent: 'center', paddingHorizontal: 5, borderRadius: 15,borderWidth:1,borderColor:borderColor }]}>
                <Text style={[{ color: degreeColor, fontSize: 12, textAlign: 'center' }]} >{title.statusName}</Text>
              </View>
              </View>
            <Text style={{color:'#7B7B7B'}}>{title.created.substring(11,19)}</Text>
          </View>
          {
          title.workHours ? title.workHours.map((item, index) => {
            if(index==0){
              return <View style={{paddingBottom:3}}>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>项目：{item.projectName}</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>内容：{item.jobContent}</Text>
            </View>
            } else{
              return <View><SpliteLine></SpliteLine>
              <View style={{paddingBottom:3,paddingTop:5}}>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>项目：{item.projectName}</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>时间：{item.startTime}-{item.endTime}（{item.workTime}h)</Text>
              <Text numberOfLines={1} ellipsizeMode='tail' style={{paddingBottom:5,color:'#7B7B7B'}}>内容：{item.jobContent}</Text>
            </View>
              </View> 
            }
          }) : ''
        }
        </View>
      </View>
    );
  }

  const [statusList, setStatusList] = useState([]);
  const [week, setWeek] = useState([{'key':'一周内','id':'一周内','name':'一周内','value':'一周内'},{'key':'一周内','id':'一月内','name':'一月内','value':'一月内'}])
  const [auditorName, setAuditorName] = useState('')
  const [param, setParam] = useState({
    page: 1,
    size: 10,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "title",
        "value": null
      },
      {
        "operator": "LIKE",
        "fieldName": "status",
        "value": null
      },
      {
        "operator": "BT",
        "fieldName": "workDate",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "auditorName",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "userId",
        "value": null
      },
    ],
    example: {},
    sorters: [
      {
        property: "created",
        direction: "DESC"
      }
    ]
  })
  const paramsRef = useRef({
    page: 1,
    size: 10,
    query: [
      {
        "operator": "LIKE",
        "fieldName": "title",
        "value": null
      },
      {
        "operator": "LIKE",
        "fieldName": "status",
        "value": null
      },
      {
        "operator": "BT",
        "fieldName": "workDate",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "auditorName",
        "value": null
      },
      {
        "operator": "EQ",
        "fieldName": "userId",
        "value": null
      },
    ],
    example: {},
    sorters: [
      {
        property: "created",
        direction: "DESC"
      }
    ]
  })
  const getDict = async () => {
    res=await apiGet(Api.hour.dict);
    res.data.data.map(re =>{
      re.visible = true;
    })
    setStatusList(res.data.data.sort((a,b)=> a.value-b.value));
  }
  // useEffect(() => {
  //   getUser();
  //   getDict();
  // }, [])
  useFocusEffect(
    React.useCallback(() => {
      console.log('222222222222')
      getUser();
      getDict();
      let query = [...param.query]
      let params = { ...param, query: [...query] }
      setParam(params)
      return () => { };
    }, [])
  );
  useEffect(() => {
    if (route.params&&route.params.from&&(route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch')) {
      let data = [...route.params.data.userList]
      if(data[0]) {
        setAuditorName(data[0].title)
        let query = [...param.query]
        query[3].value = data[0].title;
        let params = { ...param, query: [...query] }
        setParam(params)
        //paramsRef.current = params;
      } else{
        setAuditorName('')
        let query = [...param.query]
        query[3].value = null;
        let params = { ...param, query: [...query] }
        setParam(params)
      }
    }
  }, [route.params])

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => {
      navigation.navigate('HourInfo', {
        item: item.id,
        type:'init'
      })
    }} >
      <Item title={item} />
    </TouchableOpacity>
  );
  const sevenDays =  (day) =>{
    // 获取当前日期
    const today = new Date();
    // 获取最近7天的日期
    const recentDates = [];
    for(let i = 0; i < day; i++) {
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
          <PickerItem list={dictWithLabel(statusList)} label='所有状态' content={param.query[1].value} fontSize={14} placeholder='所有状态' onChangeText={text => {
            let query = [...param.query]
            query[1].value = text
            let params = { ...param, query: [...query] }
            setParam(params)
            // paramsRef.current = params;
          }}></PickerItem>
          <PickerItem list={dictWithLabel(week)} label='日期范围' content={param.query[2].value} fontSize={14} placeholder='日期范围' onChangeText={text => {
            let query = [...param.query]
            if(text=='一周内') {
              let days = []
              days = sevenDays(7);
              query[2].value = days[6]+'~'+days[0];
            } else if(text=='一月内') {
              days = sevenDays(30);
              query[2].value = days[29]+'~'+days[0];
            } else{
              query[2].value = null;
            }
            let params = { ...param, query: [...query] }
            setParam(params)
            // paramsRef.current = params;
          }}></PickerItem>
          <View style={{display: 'flex',flex:1, width: Dimensions.get('window').width / 3,}}>
            <TouchableOpacity style={{paddingVertical: 10}} onPress={() => {
                  navigation.navigate('SelectPersonnelCommon', {from: 'HourMyInit',})}}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                    {!auditorName&&<Text style={{ color: '#ccc', fontSize: 16, textAlign: 'right' }} >审批人</Text>}
                    {auditorName&&<Text style={{ color: '#101010', fontSize: 16, textAlign: 'right' }} >{auditorName}</Text>}
                    <Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>
                </View>
            </TouchableOpacity>
          </View>
        </View>
        {userId&&<MyListView
          style={styles.flatListBox}
          separatorStyle={styles.separator}
          renderItem={renderItem}
          setParam={setParam}
          param={param}
          requsetUrl={Api.hour.myInitList}
        >
        </MyListView>}
        
      </View>
    </SafeAreaView>
  )
}

export default HourMyInitial;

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
})
