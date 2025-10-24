// 工作汇报统计-组员
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Toast from 'react-native-toast-hybrid';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {ExpandableCalendar, CalendarProvider} from 'react-native-calendars';
import {Dimensions, StatusBar} from 'react-native';
import {LocaleConfig} from 'react-native-calendars';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {PieChart} from 'react-native-svg-charts';
import {
  format,
  isBefore,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isMonday,
  isSunday,
  subWeeks,
  addWeeks,
  subMonths,
  addMonths,
  subDays,
  isAfter,
  parse,
} from 'date-fns';

import {
  getDeparmentPersonsStatics,
  getDeparmentPersonsStaticsMonth,
} from '../../../../request/api/workHour';
import {ActivityIndicator} from 'react-native-paper';
import Storage from '../../../../Storage';
import Api from '../../../../request/api/Api';
import { apiPost } from '../../../../request/http';


const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
const TopTab = createMaterialTopTabNavigator();


let userInfoDetails = undefined
// 日报、周报、月报
function StatisticTypes({type, toggleLoadingVisible, route ,reportTemplate}) {


  const [loading, setLoading] = useState(false);
  // 页面详情信息
  const [pageInfo, setPageInfo] = useState({
    result:[{id:1},{id:21},{id:13},{id:14},{id:51},{id:16},{id:71},{id:18},{id:19},],
    submitNum:0,
  });

  // 展示在顶部的月或周
  const [showMonth, setShowMonth] = useState('');
  const [showMonthDateArea, setShowMonthDateArea] = useState('');
  useEffect(() => {
    if (showMonth) {
      fetchDateAreaStatic();
      // 设置月份
      // 解析 YYYY.MM 格式的日期
      const parsedDate = parse(showMonth, 'yyyy.MM', new Date());

      // 获取该月的开始和结束时间
      const startTime = startOfMonth(parsedDate);
      const endTime = endOfMonth(parsedDate);

      let startDate =  format(startTime, 'yyyy.MM.dd')
      let endDate =  format(endTime, 'yyyy.MM.dd')
      let showMonthDateArea = startDate +' ~ '+endDate
      setShowMonthDateArea(showMonthDateArea)
    }
  }, [showMonth]);

  // 点击左侧按钮
  const onPressLeft = () => {
    let month = Number(showMonth.slice(-2));
    let year = Number(showMonth.slice(0, 4));
    if (month == 1) {
      year = year - 1;
      month = 12;
    } else {
      month--;
    }
    if (String(month).length == 1) {
      month = '0' + month;
    }
    const date = year + '.' + month;
    setShowMonth(date);
    // fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
  };

  // 点击右侧按钮
  const onPressRight = () => {
    let month = Number(showMonth.slice(-2));
    let year = Number(showMonth.slice(0, 4));
    if (month == 12) {
      year = year + 1;
      month = 1;
    } else {
      month++;
    }
    if (String(month).length == 1) {
      month = '0' + month;
    }
    const date = year + '.' + month;
    setShowMonth(date);
    // fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
  };
  const navigation = useNavigation();

  /**
   * 请求某个时间范围的数据
   */
  const fetchDateAreaStatic = async () => {
    console.log('showMonth2',showMonth);
    
    let date = showMonth.replace(/\./g, '-');
    
    let params = {
      month:date,
      reportTemplate:reportTemplate,
      userId:userInfoDetails.id
    }
    setLoading(true);
    const res = await apiPost(Api.report.personalCensus,params);
    setLoading(false);
    console.log('params',JSON.stringify(params));
    
    if (res.data.success) {
      console.log('res.data.data',JSON.stringify(res.data.data));
      
      let result = res.data.data.result
      let submitNum = res.data.data.submitNum
      if(result&&result.length){
        result.forEach(item=>{
          try {
           const parsedDate = parse(item.day, 'yyyy-MM-dd', new Date());
            const date =   format(parsedDate, 'MM月dd日')
            item.title = date + ' - 汇报' + item.num +'次'
          } catch (error) {
            item.title = '无数据'
            
          }
        })
      }
    
      setPageInfo({
        result,
        submitNum
      })
    } else {
      console.log('res.data',res.data);
      Toast.error(res.data.msg);
    }
  };

  /**
   * 获取某个月份的开始日期和结束日期 2024.01
   */
  const getMonthDateArea = yyyyMM => {
    // 把字符串'2024.02'里的.替换为-
    const currentDate = new Date(yyyyMM.replace('.', '-'));
    const startOfMonthDate = startOfMonth(currentDate);
    const endOfMonthDate = endOfMonth(currentDate);

    const formattedStartDate = format(startOfMonthDate, 'yyyy-MM-dd');
    const formattedEndDate = format(endOfMonthDate, 'yyyy-MM-dd');

    const dateRange = `${formattedStartDate}~${formattedEndDate}`;

    return dateRange;
  };

  /**
   * 获取某个周的开始日期和结束日期
   */
  const getWeekDateArea = date => {
    const currentDate = new Date(date);
    let startOfWeekDate = currentDate;
    let endOfWeekDate = currentDate;

    while (!isMonday(startOfWeekDate)) {
      startOfWeekDate = addDays(startOfWeekDate, -1);
    }

    while (!isSunday(endOfWeekDate)) {
      endOfWeekDate = addDays(endOfWeekDate, 1);
    }

    const formattedStartOfWeek = format(startOfWeekDate, 'yyyy.MM.dd');
    const formattedEndOfWeek = format(endOfWeekDate, 'yyyy.MM.dd');

    const formattedWeekRange = `${formattedStartOfWeek}~${formattedEndOfWeek}`;
    return formattedWeekRange;
  };

  /**
   * 初始化页面
   */
  const initPage = async () => {
    let userInfoDetail = await Storage.get('userInfo')
    userInfoDetails = userInfoDetail
    

    const currentDate = new Date();
    let formattedDate;
    formattedDate = format(currentDate, 'yyyy.MM');
    setShowMonth(formattedDate);
  };

  // 初始化
  useEffect(() => {
    initPage();
  }, []);

  // 右侧箭头
  const getRightArrow = () => {
    let isShow = true;

    if (type == 'monthly') {
      const currentYearMonth = new Date().toISOString().slice(0, 7);
      if (showMonth.replace('.', '-') === currentYearMonth) {
        isShow = false;
      }
    } else {
      if (getWeekDateArea(new Date()) == showMonth) {
        isShow = false;
      }
    }

    if (isShow) {
      return (
        <TouchableOpacity
          onPress={() => {
            onPressRight();
          }}>
          {/* <Text style={{fontFamily: 'iconfont'}}>{'\ue6ea'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6ea'}</Text></View>
        </TouchableOpacity>
      );
    } else {
      return (
        <View>
          <Text style={{fontFamily: 'iconfont', color: 'transparent'}}>
            {'\ue6ea'}
          </Text>
        </View>
      );
    }
  };


  return (
    <ScrollView>
      {/* 顶部月份切换 */}
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          {/* <Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
        </TouchableOpacity>

        <Text style={{color: '#101010'}}>{showMonth}</Text>
        {getRightArrow()}
      </View>

      {loading ? (
        <ActivityIndicator
          animating={true}
          style={{marginTop: 80}}
          color="#337df4"
          size="large"
        />
      ) : (
        <View>
          <View style={[stylesMonthlyStatistics.clockContain]}>
            <TouchableOpacity
              style={stylesMonthlyStatistics.clockTop}
              >
              <Text style={{color: '#888888',fontSize:13}}>{showMonthDateArea}</Text>
              <Text style={{color: '#007CF6',fontSize:16,fontWeight:600}}>总计汇报{pageInfo.submitNum}次</Text>
            </TouchableOpacity>
            {/* 统计数据 */}
            {pageInfo.result&&pageInfo.result.length?(<View>
              {pageInfo.result.map(item=>{
                return (<View key={item.title} style={{height:48,backgroundColor:'white',borderColor:'#F5F5F5',borderBottomWidth:1,display:'flex',justifyContent:'center',paddingLeft:10}}>
                    <Text style={{color:'#101010'}}>{item.title}</Text>
                </View>)
              })}
            </View>):null}
      
          </View>
        </View>
      )}

      <View style={{height: 180}}></View>
    </ScrollView>
  );
}
// 月统计
function DaylyStatistics() {
  return <StatisticTypes type="monthly" reportTemplate="0"></StatisticTypes>;
}
// 月统计
function WeeklyStatistics() {
  return <StatisticTypes type="monthly" reportTemplate="1"></StatisticTypes>;
}
// 月统计
function MonthlyStatistics() {
  return <StatisticTypes type="monthly" reportTemplate="2"></StatisticTypes>;
}
// 顶部tab页
function HomeMaterialTabs({navigation, toggleLoadingVisible, route}) {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
        tabBarActiveTintColor: '#007EFF',
        tabBarInactiveTintColor: '#999',
        lazyPreloadDistance: 0,
        lazy: true,
      }}>
      <TopTab.Screen
        name="日报"
        initialParams={{route}}
        component={DaylyStatistics}
      />
         <TopTab.Screen
        name="周报"
        initialParams={{route}}
        component={WeeklyStatistics}
      />
         <TopTab.Screen
        name="月报"
        initialParams={{route}}
        component={MonthlyStatistics}
      />
    </TopTab.Navigator>
  );
}


// 页面主体
export default function ReportStatic({navigation, route}) {
  const [loading, setLoading] = useState(false);
  const toggleLoadingVisible = value => {
    // setLoading(value)
  };


  useEffect(() => {
    getIsSupervisor()
  }, [])

  const [isSupervisor, setIsSupervisor] = useState(true)
  const getIsSupervisor = async () => {
    let userInfoDetail = await Storage.get('userInfo')
    setIsSupervisor(userInfoDetail.isSupervisor)
  }

  return (
    <View>
      {
        isSupervisor && <TouchableOpacity
        onPress={() => {
          navigation.navigate('ReportStaticSteam');
        }}>
        <View style={styles.toTeamBox}>
          <View style={styles.toTeamTitleBox}>
            <Text style={styles.toTeamTitleIcon}>{'\ue82b'}</Text>
            <Text style={styles.toTeamTitle}>查看团队统计</Text>
          </View>
          <Text style={[styles.toTeamTitleIcon, {color: '#999', fontSize: 17}]}>
            {'\ue66b'}
          </Text>
        </View>
      </TouchableOpacity>
      }
      

      <View style={[styles.topControl, styles.bottomBox]}>
        <HomeMaterialTabs
          route={route}
          toggleLoadingVisible={value =>
            toggleLoadingVisible(value)
          }></HomeMaterialTabs>
      </View>
      {/* 模态框 */}
      {loading ? (
        <View style={stylesDaily.overlay}>
          <ActivityIndicator animating={true} size="large" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  toTeamBox: {
    height: 44,
    backgroundColor: '#fff',
    marginVertical: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  toTeamTitleBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  toTeamTitle: {
    color: '#000',
    fontSize: 16,
    marginLeft: 10,
  },
  toTeamTitleIcon: {
    fontFamily: 'iconfont',
    fontSize: 20,
    color: '#007EFF',
  },
  topControl: {
    minHeight: screenHeight - 64,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  bottomBox: {
    marginBottom: 30,
  },
  leftArrow: {
    // 自定义左箭头样式
    // 例如：可以设置一个向左的箭头图标
    width: 0,
    height: 0,
    borderTopWidth: 10,
    borderBottomWidth: 10,
    borderRightWidth: 15,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: 'blue',
  },
  rightArrow: {
    // 自定义右箭头样式
    // 例如：可以设置一个向右的箭头图标
    width: 0,
    height: 0,
    borderTopWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 15,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'blue',
  },
});

const stylesDaily = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: 'white',
    minHeight: 500,
  },
  header: {
    height: 60,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    borderWidth: 1,
    borderColor: '#F5F5F5',
  },
  headerText: {
    color: '#101010',
    fontSize: 16,
    fontWeight: '600',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const stylesFlowProcess = StyleSheet.create({
  container: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 10,
  },
  title: {
    height: 20,
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 5,
    marginTop: 5,
  },
  titleLeft: {
    color: '#101010',
    width: 80,
    marginRight: 10,
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
  titleRight: {
    color: '#101010',
    fontSize: 16,
  },
  tagBox: {
    backgroundColor: '#EBF5FF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 3,
    marginLeft: 5,
  },
  tagItem: {
    fontSize: 10,
    color: '#007AF6',
  },
  contain: {
    minHeight: 35,
    marginLeft: 40,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    borderLeftWidth: 1,
    borderColor: '#E0E0E0',
    paddingLeft: 40,
    paddingTop: 4,
    paddingRight: 56,
  },
  containLeft: {marginLeft: 15, fontSize: 13},
});

const stylesMonthlyStatistics = StyleSheet.create({
  top: {
    height: 50,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 35,
    paddingRight: 35,
  },
  clockContain: {
    margin: 10,
    backgroundColor: 'white',
  },
  clockTop: {
    height: 48,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },


});
