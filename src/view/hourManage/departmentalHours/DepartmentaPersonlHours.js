// 考勤打卡-明细详情
import {
  Text,
  View,
  Button,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Dimensions, StatusBar } from 'react-native';
import { getDictValueList } from '../../../request/api/dict';
import Toast from 'react-native-toast-hybrid';
import { parse, format } from 'date-fns';
import { ActivityIndicator } from 'react-native-paper';
import OaPicker from '../../component/OaPicker';
import { getStatPersonApplyDateRange, getStatPersonDateRange, getStatTeamListApplyDateRange, getStatTeamListByDay, getStatTeamListDateRange } from '../../../request/api/attendanceClockIn';
import Surname from '../../component/Surname';
import { SafeAreaView } from 'react-native-safe-area-context';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
const TopTab = createMaterialTopTabNavigator();



// 上下班打卡
function DailyStatistics(props) {
  const navigation = useNavigation();
  const [filterArea, setFilterArea] = useState('');
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState([]);

  useEffect(() => {
    navigation.navigate(props.route.params.route.params.tabName);
  }, [props.route.params.route.params.tabName]);

  useEffect(() => {
    setFilterArea(props.route.params.clockType)
  }, [props.route.params.clockType]);

  useEffect(() => {
    fetchList()
  }, [filterArea])

  /**
  *列表数据
  */
  const fetchList = async () => {
    setList([])
    setLoading(true)
    if (filterArea) {


      let type = filterArea
      let searchDateOrRangeType = props.route.params.dateOrRangeType
      let date = props.route.params.dateArea
      console.log("searchDateOrRangeType:", searchDateOrRangeType)
      console.log("date:", date)
      let res;
      if (searchDateOrRangeType == "date") {
        res = await getStatTeamListByDay(date, type)
        console.log('result111:-------', res.data.data)
      } else {
        res = await getStatTeamListDateRange(date, type)
        console.log('result222:-------', res.data.data)
      }
      if (res.data.success) {
        setList(res.data.data)
      } else {
        Toast.error(res.data.msg);
      }
    }


    setLoading(false)
  };

  // 字典
  const [DictOptions, setDictOptions] = useState({
    clockTypeDict: [
      {
        label: '全部',
        value: 'all',
      },
      {
        label: '迟到',
        value: 'late',
      },
      {
        label: '早退',
        value: 'early',
      },
      {
        label: '缺卡',
        value: 'missing',
      },
      {
        label: '正常',
        value: 'normal',
      },
      {
        label: '范围外',
        value: 'outOfRange',
      },
    ],
  });

  /**
  *字典
  */
  const initDict = async () => {
    const dictValueList = await getDictValueList(['clockType']);
    dictValueList['clockType'].forEach(item => {
      item.label = item.name
    })
    console.log('请求的字典', dictValueList['clockType']);

    setDictOptions({
      ...DictOptions,
      clockTypeDict: dictValueList['clockType'],
    });
  };

  useEffect(() => {
    initDict()
    fetchList()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{ color: '#888888' }}>{props.route.params.dateArea}</Text>
          <View style={{}}>
            {/* <OaPicker placeholder='请选择' items={DictOptions.clockTypeDict} onChangeText={text => {
              setFilterArea(text);
            }} value={props.route.params.route.params.clockType}></OaPicker> */}
          </View>
        </View>
        <ScrollView style={{ flex: 1 }}>
          {/* 测试 */}
        <TouchableOpacity onPress={() => { }}>
                  <View style={[stylesDaily.listItemTeam]} key={1}>
                    <View style={[stylesDaily.listItem]}>
                      <Surname width={42} borderRadius={42} height={42} fontSize={16} name={'张三'} avatarUrl={''}></Surname>
                      <View style={stylesDaily.nameBox}>
                        <Text style={stylesDaily.name}>张三</Text>
                        <Text style={stylesDaily.deptRuleName}  numberOfLines={1} ellipsizeMode="tail" >政府部门</Text>
                      </View>
                    </View>
                    <Text>
                    <Text style={{ color: '#ff0000' }}>异常信息</Text>
                    </Text>
                  </View>
                </TouchableOpacity>
          {/* 底部列表 */}
          {loading ? (<ActivityIndicator color="#337df4" style={{ marginTop: 100 }} animating={true} size="large" />) : (<View>
            {list.length ? list.map((item, index) => {
              return (
                <TouchableOpacity onPress={() => { navigation.navigate('StatisticsSubordinate', { dateOrRangeType: props.route.params.dateOrRangeType, userId: item.userId, dateArea: props.route.params.dateArea, name: item.name }) }}>
                  <View style={[stylesDaily.listItemTeam]} key={index}>
                    <View style={[stylesDaily.listItem]}>
                      <Surname width={42} borderRadius={42} height={42} fontSize={16} name={item.name} avatarUrl={''}></Surname>
                      <View style={stylesDaily.nameBox}>
                        <Text style={stylesDaily.name}>{item.name}</Text>
                        <Text style={stylesDaily.deptRuleName}  numberOfLines={1} ellipsizeMode="tail" >{item.deptRuleName}</Text>
                      </View>
                    </View>
                    <Text>
                      {item.info == '正常' || item.info == '休息'|| item.info == '核算中' ? (<Text  style={{color:"#101010"}}>{item.info}</Text>) : (<Text style={{ color: '#ff0000' }}>{item.info}</Text>)}
                    </Text>
                  </View>
                </TouchableOpacity>
              )
            }) : <View
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 20,
              }}>
              <Text style={{ fontSize: 16 }}>暂无数据</Text>
            </View>}
          </View>)}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// 假勤
function WeeklyStatistics(props) {
  const navigation = useNavigation();
  const [filterArea, setFilterArea] = useState('');
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    fetchList()
  }, [filterArea])
  const [list, setList] = useState([]);
  useEffect(() => {
    navigation.navigate(props.route.params.route.params.tabName);
  }, [props.route.params.route.params.tabName]);
  useEffect(() => {
    setFilterArea(props.route.params.jiaQinType)
  }, [props.route.params.jiaQinType]);
  /**
  *列表数据
  */
  const fetchList = async () => {
    setLoading(true)
    setList([])
    if (filterArea) {
      let type = filterArea
      // if (!type) {
      //   type = 'all'
      // }

      let searchDateOrRangeType = props.route.params.dateOrRangeType
      let date = props.route.params.dateArea
      console.log("searchDateOrRangeType:", searchDateOrRangeType)
      console.log("date:", date)
      let res;
      if (searchDateOrRangeType == "date") {
        let newDate = date + "~" + date
        res = await getStatTeamListApplyDateRange(newDate.replace(/\-/g, '.'), type)
        console.log('result333:-------', res.data.data)
        setList(res.data.data)
      } else {
        res = await getStatTeamListApplyDateRange(date, type)
        console.log('result444:-------', res.data.data)
        setList(res.data.data)
      }
    }
    setLoading(false)

  };

  // 字典
  const [DictOptions, setDictOptions] = useState({
    personalApplyTypeict: [
    ],
  });

  /**
  *字典
  */
  const initDict = async () => {
    const dictValueList = await getDictValueList(['personalApplyType']);
    dictValueList['personalApplyType'].forEach(item => {
      item.label = item.name
    })

    setDictOptions({
      ...DictOptions,
      personalApplyTypeict: dictValueList['personalApplyType'],
    });
  };


  useEffect(() => {
    initDict()
    fetchList()
  }, [])

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>

      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{ color: '#888888' }}>{props.route.params.dateArea}</Text>
          <View style={{}}>
            {/* <OaPicker placeholder='请选择' items={DictOptions.personalApplyTypeict} onChangeText={text => {
              setFilterArea(text);
            }} value={props.route.params.route.params.jiaQinType}></OaPicker> */}
          </View>
        </View>
        <ScrollView style={{ flex: 1 }}>
          {/* 底部列表 */}
          {loading ? (<ActivityIndicator color="#337df4" style={{ marginTop: 100 }} animating={true} size="large" />) : (<View>
            {/* 每一项 */}
            <View>

              {(list &&list.length) ? (list.map((item, index) => {
                return (
                  <TouchableOpacity onPress={() => { navigation.navigate('StatisticsSubordinate', { dateOrRangeType: props.route.params.dateOrRangeType, userId: item.userId, dateArea: props.route.params.dateArea, name: item.name }) }}>
                    
                      <View style={[stylesDaily.listItemTeam]}  key={index} >
                        <View style={[stylesDaily.listItem]}>
                          <Surname width={42} borderRadius={42} height={42} fontSize={16} name={item.name} avatarUrl={''}></Surname>
                          <View style={stylesDaily.nameBox}>
                            <Text style={stylesDaily.name}>{item.name}</Text>                            
                            <Text style={stylesDaily.deptRuleName} numberOfLines={1} ellipsizeMode="tail" >{item.deptRuleName}</Text>                            
                          </View>
                        </View>
                        <View>
                        {
                          filterArea != 'leave' && <Text style={{color:"#101010"}}>{item.info}</Text>
                        }
                        {
                          filterArea == 'leave'&&item.info.split('、').map((subItem)=>{
                            return(<View style={{display:'flex',justifyContent:'flex-end',alignItems:'flex-end',marginVertical:5}}>
                              <Text style={{color:'#333'}}>{subItem}</Text>
                            </View>)
                          })
                          // filterArea != 'leave' && <Text>{JSON.stringify(item.info.split('、'))}</Text>
                        }
                        </View>
                      </View>
                  </TouchableOpacity>
                )



              })) : <View
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 20,
                }}>
                <Text style={{ fontSize: 16 }}>暂无数据</Text>
              </View>}
            </View>
          </View>)}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function HomeMaterialTabs({ navigation, route, dateArea, dateOrRangeType, clockType, jiaQinType }) {
  // useEffect(()=>{
  //   navigation.navigate(route.params.tabName)
  // },[route.params.tabName])
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
        tabBarActiveTintColor: '#007EFF',
        tabBarInactiveTintColor: '#999',
      }}>
      <TopTab.Screen
        initialParams={{ dateArea: dateArea, route, dateOrRangeType: dateOrRangeType, clockType: clockType }}
        name="上下班打卡"
        component={DailyStatistics}
      />
      <TopTab.Screen
        initialParams={{ dateArea: dateArea, route, dateOrRangeType: dateOrRangeType, jiaQinType: jiaQinType }}
        name="假勤"
        component={WeeklyStatistics}
      />
    </TopTab.Navigator>
  );
}
export default function ClockDetailsTeam({ navigation, route }) {
  const [dateArea, setDateArea] = useState('2024.1.6');
  const [dateOrRangeType, setDateOrRangeType] = useState('')
  const [clockType, setClockType] = useState("all")
  const [jiaQinType, setJiaQinType] = useState('all')


  /**
   * 初始化页面
   */
  const initPage = () => {
    // beOnDuty fakeAttendance clockIn
  };

  useEffect(() => {
    console.log('路由参数', JSON.stringify(route));
    if (route && route.params.dateArea && route.params.dateOrRangeType) {
      setDateArea(route.params.dateArea);
      setDateOrRangeType(route.params.dateOrRangeType)
      setClockType(route.params.clockType);
      setJiaQinType(route.params.jiaQinType);
      initPage();
    }
  }, []);
  return (
    <View>
      {/* <ScrollView style={(flex = 1)}> */}

      <View style={[styles.topControl, styles.bottomBox]}>
        {dateArea ? (
          <HomeMaterialTabs
            dateArea={dateArea}
            dateOrRangeType={dateOrRangeType}
            clockType={clockType}
            jiaQinType={jiaQinType}
            navigation={navigation}
            route={route}></HomeMaterialTabs>
        ) : null}
      </View>
      {/* </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  topControl: {
    // height: 195,
    minHeight: screenHeight - 84,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  bottomBox: {
    marginBottom: 30,
  },
});

const stylesDaily = StyleSheet.create({
  container: {
    marginTop: 10,
    flex: 1,
    backgroundColor: 'white',
  },
  top: {
    height: 48,
    borderBottomColor: '#F5F5F5',
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  listItemTeam: {  
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 23,
    marginRight: 23,
    borderBottomWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomColor: '#F5F5F5',
  },
  listItem: {
    // marginLeft: 26,
    // marginRight: 26,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameBox: {
    marginLeft: 10
  },
  name: {
    fontSize: 15,
    color: '#000'
  },
  deptRuleName: {
    fontSize: 13,
    color: "#999",
    width:150
  },
  button: {
    width: 54,
    paddingVertical: 5,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: 'white',
  },
});

const pickerSelectStyles = {
  inputAndroid: {
    color: '#888888', // 设置选中后文本颜色为黑色
    fontSize: 15,
    padding: 10,
  },
};
