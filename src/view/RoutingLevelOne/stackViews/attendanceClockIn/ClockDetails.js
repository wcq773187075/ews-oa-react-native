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
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import RNPickerSelect from 'react-native-picker-select';
import React, {useState, useEffect} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Dimensions, StatusBar} from 'react-native';
import {getDictValueList} from '../../../../request/api/dict';
import { getAbnormalClockDetail,getApplyDetail,getOnDutyDetail } from '../../../../request/api/attendanceManagement';
import Toast from 'react-native-toast-hybrid';
import { parse, format } from 'date-fns';
import {ActivityIndicator} from 'react-native-paper';
import OaPicker from '../../../component/OaPicker';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
const TopTab = createMaterialTopTabNavigator();

// 格式化展示日期
const formatListDate = (date)=>{
  const parsedDate = parse(date, 'yyyy-MM-dd', new Date());
const formattedDate = format(parsedDate, 'M月d日');
return formattedDate
}

// 上下班打卡
function DailyStatistics(props) {
  const navigation = useNavigation();
  const [filterArea, setFilterArea] = useState('all');
  const [loading,setLoading] = useState(false)

  useEffect(()=>{
    fetchList()
  },[filterArea])
  const [list, setList] = useState([]);
  useEffect(() => {
    navigation.navigate(props.route.params.route.params.tabName);
  }, [props.route.params.route.params.tabName]);

  /**
  *列表数据
  */
  const fetchList = async () => {
    setList([])
    setLoading(true)
    let type = filterArea
    if(!type){
      type = 'all'
    }

    let date = props.route.params.dateArea.replace(/\./g, "-")

    const res = await getAbnormalClockDetail(date,type)
    if(res.data.success){
      console.log('上下班打卡数据',JSON.stringify(res.data.data));
      setList(res.data.data)
    }else{
      Toast.error(res.data.msg);
    }
    setLoading(false)

  };

  // 字典
  const [DictOptions, setDictOptions] = useState({
    clockTypeDict: [
    ],
  });

  /**
  *字典
  */
  const initDict = async () => {
    const dictValueList = await getDictValueList(['clockType']);
    dictValueList['clockType'].forEach(item=>{
      item.label = item.name
    })
    console.log('请求的字典',dictValueList['clockType']);

    setDictOptions({
      ...DictOptions,
      clockTypeDict: dictValueList['clockType'],
    });
  };

  // 跳转到补卡
  const goReplaceCard = (data)=>{
    navigation.navigate('ApplyAdd', {
      category: 'bksq',
      title: '补卡申请',
      backPath: 'Home',
      type:'handleExceptions',
      exceptionData:{
        selected:data.date,//当前选中的日期
      },
    });
  }

  useEffect(()=>{
    initDict()
    fetchList()
  },[])

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{color: '#888888'}}>{props.route.params.dateArea}</Text>
          <View style={{display: 'flex', flexDirection: 'row'}}>
          <OaPicker placeholder='请选择' items={DictOptions.clockTypeDict} onChangeText={text=>{
           setFilterArea(text);
          }}></OaPicker>
            {/* <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <RNPickerSelect
                placeholder={{
                  label: '请选择',
                  value: null,
                  color: '#ccc',
                }}
                value={filterArea}
                showPicker={true}
                doneText="确认"
                placeholderTextColor={'#9EA0A4'}
                onValueChange={text => {
                  setFilterArea(text);
                }}
                items={DictOptions.clockTypeDict}
                useNativeAndroidPickerStyle={false}
                style={pickerSelectStyles}
              />
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 18,
                  color: '#888888',
                }}>
                {'\ue6e8'}
              </Text>
            </View> */}
          </View>
        </View>
        {/* 底部列表 */}
        {loading?(<ActivityIndicator color="#337df4" style={{marginTop:100}} animating={true} size="large" />):(<View>
          <View>
            {list.length?list.map(item=>{
              return (<View style={stylesDaily.listItem} key={item.date}>
                <Text style={{color: '#101010',flex:1}} numberOfLines={1} ellipsizeMode='tail'>
                  {formatListDate(item.date)}
                  <Text numberOfLines={1} ellipsizeMode='tail' style={{color: item.type == 'abnormal'?'#ff1313':'black'}}>-{item.info}</Text>

                </Text>
                <TouchableOpacity onPress={()=>goReplaceCard(item)}>
                  {item.type == 'abnormal'?(<Text style={stylesDaily.button}>处理</Text>):null}
                  
                </TouchableOpacity>
              </View>)
            }):<View
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <Text style={{fontSize: 16}}>暂无数据</Text>
          </View>}
            
          </View>
        </View>)}
        
      </View>
    </ScrollView>
  );
}

// 假勤
function WeeklyStatistics(props) {
  const navigation = useNavigation();
  const [filterArea, setFilterArea] = useState('all');
  const [loading,setLoading] = useState(false)
  useEffect(()=>{
    fetchList()
  },[filterArea])
  const [list, setList] = useState([]);
  useEffect(() => {
    navigation.navigate(props.route.params.route.params.tabName);
  }, [props.route.params.route.params.tabName]);

  /**
  *列表数据
  */
  const fetchList = async () => {
    setLoading(true)
    setList([])

    let type = filterArea
    if(!type){
      type = 'all'
    }
    let date = props.route.params.dateArea.replace(/\./g, "-")
    const res = await getApplyDetail(date,type)
    if(res.data.success){
      console.log('假勤数据',JSON.stringify(res.data.data));
      setList(res.data.data?res.data.data:[])
    }else{
      Toast.error(res.data.msg);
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
    dictValueList['personalApplyType'].forEach(item=>{
      item.label = item.name
    })

    setDictOptions({
      ...DictOptions,
      personalApplyTypeict: dictValueList['personalApplyType'],
    });
  };


  useEffect(()=>{
    initDict()
    fetchList()
  },[])

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{color: '#888888'}}>{props.route.params.dateArea}</Text>
          <View style={{display: 'flex', flexDirection: 'row'}}>
          <OaPicker placeholder='请选择' items={DictOptions.personalApplyTypeict} onChangeText={text=>{
           setFilterArea(text);
          }}></OaPicker>
            {/* <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <RNPickerSelect
                placeholder={{
                  label: '请选择',
                  value: null,
                  color: '#ccc',
                }}
                value={filterArea}
                showPicker={true}
                doneText="确认"
                placeholderTextColor={'#9EA0A4'}
                onValueChange={text => {
                  setFilterArea(text);
                }}
                items={DictOptions.personalApplyTypeict}
                useNativeAndroidPickerStyle={false}
                style={pickerSelectStyles}
              />
              <Text
                style={{
                  fontFamily: 'iconfont',
                  fontSize: 18,
                  color: '#888888',
                }}>
                {'\ue6e8'}
              </Text>
            </View> */}
          </View>
        </View>
        {/* 底部列表 */}
        {loading?(<ActivityIndicator color="#337df4" style={{marginTop:100}} animating={true} size="large" />):(<View>
          {/* 每一项 */}
          
          <View>
              {list.length?(list.map(item=>{
              return (<View style={stylesDaily.listItem} key={item.date} ><Text numberOfLines={1} ellipsizeMode='tail' style={{color: '#101010'}}>{formatListDate(item.date)}-{item.info}</Text></View>)
            })):<View
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <Text style={{fontSize: 16}}>暂无数据</Text>
          </View>}
          </View>
        </View>)}
        
      </View>
    </ScrollView>
  );
}

// 值班
function MonthlyStatistics(props) {
  const navigation = useNavigation();
 
  const [list, setList] = useState([]);
  useEffect(() => {
    navigation.navigate(props.route.params.route.params.tabName);
  }, [props.route.params.route.params.tabName]);

  /**
  *列表数据
  */
  const fetchList = async () => {
  
    let date = props.route.params.dateArea.replace(/\./g, "-")
    const res = await getOnDutyDetail(date)
    if(res.data.success){
      console.log('值班数据',JSON.stringify(res.data.data));
      setList(res.data.data?res.data.data:[])
    }else{
      Toast.error(res.data.msg);
    }
  };




  useEffect(()=>{
    fetchList()
  },[])

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{color: '#888888'}}>{props.route.params.dateArea}</Text>
          <View style={{display: 'flex', flexDirection: 'row'}}></View>
        </View>
        {/* 底部列表 */}
        <View>
          {/* 每一项 */}
          <View>
            {list.length?(list.map((item)=>{
              return <View key={item.date} style={stylesDaily.listItem}>
              <Text style={{color: '#101010'}}>{formatListDate(item.date)}-{item.info}</Text>
            </View>
            })):<View
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <Text style={{fontSize: 16}}>暂无数据</Text>
          </View>}
            
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function HomeMaterialTabs({navigation, route, dateArea}) {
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
        initialParams={{dateArea: dateArea, route}}
        name="上下班打卡"
        component={DailyStatistics}
      />
      <TopTab.Screen
        initialParams={{dateArea: dateArea, route}}
        name="假勤"
        component={WeeklyStatistics}
      />
      {/* <TopTab.Screen
        initialParams={{dateArea: dateArea, route}}
        name="值班"
        component={MonthlyStatistics}
      /> */}
    </TopTab.Navigator>
  );
}
export default function ClockDetails({navigation, route}) {
  const [dateArea, setDateArea] = useState('');

  /**
   * 初始化页面
   */
  const initPage = () => {
    // beOnDuty fakeAttendance clockIn
  };

  useEffect(() => {
    console.log('路由参数', JSON.stringify(route));
    if (route && route.params.dateArea) {
      setDateArea(route.params.dateArea);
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
    minHeight:500,
    marginTop: 10,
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
  listItem: {
    height: 50,
    borderBottomColor: '#F5F5F5',
    borderBottomWidth: 1,
    marginLeft: 26,
    marginRight: 26,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007af6',
    borderRadius: 4,
    width: 54,
    height: 30,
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
