// 考勤打卡-统计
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
import {useNavigation,useRoute} from '@react-navigation/native';
import {Dimensions, StatusBar} from 'react-native';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
const TopTab = createMaterialTopTabNavigator();


// 上下班打卡
function DailyStatistics(props) {
  const navigation = useNavigation();
  const [filterArea, setFilterArea] = useState('全部');
    const options = [
        {label: '全部', value: '全部'},
        {label: '正常', value: '正常'},
        {label: '迟到', value: '迟到'},
        {label: '早退', value: '早退'},
        {label: '缺卡', value: '缺卡'},
    ]

      useEffect(()=>{
        navigation.navigate(props.route.params.route.params.tabName)
      },[props.route.params.route.params.tabName])

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={stylesDaily.container}>
        {/* 头部筛选 */}
        <View style={stylesDaily.top}>
          <Text style={{color: '#888888'}}>{props.route.params.dateArea}</Text>
          <View style={{display: 'flex', flexDirection: 'row'}}>
            <View style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',}}>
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
              items={options}
              useNativeAndroidPickerStyle={false}
              style={pickerSelectStyles}

            />
            <Text
              style={{fontFamily: 'iconfont', fontSize: 18, color: '#888888'}}>
              {'\ue6e8'}
            </Text>
            </View>
            
          </View>
        </View>
        {/* 底部列表 */}
        <View>
          {/* 每一项 */}
          <View>
            <View style={stylesDaily.listItem}>
              <Text style={{color: '#101010'}}>
                1月1日-<Text style={{color: '#ff1313'}}>早退1次</Text>
              </Text>
              <TouchableOpacity>
                <Text style={stylesDaily.button}>处理</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// 假勤
function WeeklyStatistics(props) {
  const navigation = useNavigation();

  useEffect(()=>{
    navigation.navigate(props.route.params.route.params.tabName)
  },[props.route.params.route.params.tabName])


    return <Text>假勤</Text>;
  }

// 值班
function MonthlyStatistics(props) {
  const navigation = useNavigation();

  useEffect(()=>{
    navigation.navigate(props.route.params.route.params.tabName)
  },[props.route.params.route.params.tabName])
  return <Text>值班</Text>;
}

function HomeMaterialTabs({navigation, route, dateArea}) {

  // useEffect(()=>{
  //   navigation.navigate(route.params.tabName)
  // },[route.params.tabName])
  return (
 

<TopTab.Navigator screenOptions={{
    tabBarScrollEnabled: false,
    tabBarActiveTintColor: '#007EFF',
    tabBarInactiveTintColor: "#999",
  }}>
    <TopTab.Screen initialParams={{dateArea: dateArea,route}} name="上下班打卡" component={DailyStatistics} />
    <TopTab.Screen initialParams={{dateArea: dateArea,route}} name="假勤" component={WeeklyStatistics} />
    <TopTab.Screen initialParams={{dateArea: dateArea,route}} name="值班" component={MonthlyStatistics} />
  </TopTab.Navigator>
  );
}
export default function ClockDetails({navigation,route}) {
  const [dateArea, setDateArea] = useState('');

  /**
   * 初始化页面
   */
  const initPage = ()=>{
    // beOnDuty fakeAttendance clockIn

  }


  useEffect(()=>{
    console.log('路由参数',JSON.stringify(route));
    if(route&&route.params.dateArea){
      setDateArea(route.params.dateArea)
      initPage()
    }

  },[])
  return (
    <View>
      {/* <ScrollView style={(flex = 1)}> */}

      <View style={[styles.topControl, styles.bottomBox]}>
        {dateArea ? (
          <HomeMaterialTabs dateArea={dateArea} navigation = {navigation} route = {route}></HomeMaterialTabs>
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
    backgroundColor: 'white',
    minHeight: 500,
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
      padding:10
    },
  };