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
import React, {useState, useEffect} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Dimensions, StatusBar} from 'react-native';
import {getDictValueList} from '../../../request/api/dict';
import Toast from 'react-native-toast-hybrid';
import {parse, format,startOfMonth,endOfMonth} from 'date-fns';
import {ActivityIndicator} from 'react-native-paper';
import OaPicker from '../../component/OaPicker';

import Surname from '../../component/Surname';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getDeparmentPersonsList,getDeparmentPersonsListMonth} from '../../../request/api/workHour';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;


export default function ClockDetailsTeam({navigation, route}) {
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);
  const [date, setDate] = useState('');

  /**
   *列表数据
   */
  const fetchList = async (type, date) => {
    setList([]);
    setLoading(true);
    let res 
    if(type == 'day'){
      res = await getDeparmentPersonsList(date);
    }else{
      let params = date.replace(/\./g, '-')
      res = await getDeparmentPersonsListMonth(params);
    }
    // 获取日统计底部统计数据
    if (res.data.success) {
      if (res.data.data.length) {
        console.log('res.data.data',JSON.stringify(res.data.data));
        if(type == 'month'){
          res.data.data.forEach(item => {
            item.name = item.userName
          });
        }
        setList(res.data.data);
      }
    } else {
      Toast.error(res.data.msg);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (route.params.type && route.params.date) {
      fetchList(route.params.type, route.params.date);
      if ((route.params.type == 'day')) {
        setDate(route.params.date.replace(/\-/g, '.'));
      }else{

  let [year, month] = route.params.date.split('.');
  // 获取月份的开始日期和结束日期
  const startDate = startOfMonth(new Date(year, month - 1));
  const endDate = endOfMonth(new Date(year, month - 1));

  // 格式化日期为 "YYYY.M.D" 的格式
  const formattedStartDate = format(startDate, 'yyyy.M.d');
  const formattedEndDate = format(endDate, 'yyyy.M.d');

  // 组合成所需的字符串
  const dateRangeString = `${formattedStartDate}~${formattedEndDate}`;
        setDate(dateRangeString);

      }
    }
  }, [route.params]);

  const getColorByStatus = status => {
    let color = '#999999';
    let text = status.substring(0, 2);
    switch (text) {
      case '正常':
        color = '#999999';
        break;
      case '缺失':
        color = '#FF0404';
        break;
      case '补录':
        color = '#FF9900';
        break;
      case '待审':
        color = '#007AF6';
        break;

      default:
        break;
    }

    if (status.substring(0, 5) == '缺失-请假') {
      color = '#999999';
    }

    return color;
  };

  const handleToPerSon =(item)=>{
    if(route.params.type == 'month'){
      navigation.navigate('DepartmentaOnePersonlHours',{
        type:'month',
        date:route.params.date.replace(/\./g, '-'),
        name:item.name,
        userId:item.userId
      })
    }
  }

  return (
    <View>
      {/* <ScrollView style={(flex = 1)}> */}

      <View style={[styles.topControl, styles.bottomBox]}>
        <View style={stylesDaily.container}>
          {/* 头部筛选 */}
          <View style={stylesDaily.top}>
            <Text style={{color: '#888888'}}>{date}</Text>
            <View style={{}}>
              {/* <OaPicker placeholder='请选择' items={DictOptions.clockTypeDict} onChangeText={text => {
              setFilterArea(text);
            }} value={props.route.params.route.params.clockType}></OaPicker> */}
            </View>
          </View>
          <ScrollView style={{flex: 1}}>
            {/* 底部列表 */}
            {loading ? (
              <ActivityIndicator
                color="#337df4"
                style={{marginTop: 100}}
                animating={true}
                size="large"
              />
            ) : (
              <View>
                {list.length ? (
                  list.map((item, index) => {
                    return (
                      <TouchableOpacity onPress={() => {
                        handleToPerSon(item)
                      }} key={index}>
                        <View style={[stylesDaily.listItemTeam]}>
                          <View style={[stylesDaily.listItem]}>
                            <Surname
                              width={42}
                              borderRadius={42}
                              height={42}
                              fontSize={16}
                              type={'first'}
                              name={item.name}
                              avatarUrl={''}></Surname>
                            <View style={stylesDaily.nameBox}>
                              <Text style={stylesDaily.name}>{item.name}</Text>
                              <Text
                                style={stylesDaily.deptRuleName}
                                numberOfLines={1}
                                ellipsizeMode="tail">
                                {item.deptName}
                              </Text>
                            </View>
                          </View>
                          <Text>
                            <Text
                              style={{color: getColorByStatus(item.status)}}>
                              {item.status}
                            </Text>
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })
                ) : (
                  <View
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: 20,
                    }}>
                    <Text style={{fontSize: 16}}>暂无数据</Text>
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </View>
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
    marginLeft: 10,
  },
  name: {
    fontSize: 15,
    color: '#000',
  },
  deptRuleName: {
    fontSize: 13,
    color: '#999',
    width: 150,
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
