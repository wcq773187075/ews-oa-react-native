// 考勤打卡-统计
import {
  Text,
  View,
  Button,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  Calendar,
  CalendarList,
  Agenda,
  DotMarking,
  WeekCalendar,
  ExpandableCalendar,
  AgendaList,
  CalendarProvider,
} from 'react-native-calendars';
import {Dimensions, StatusBar} from 'react-native';
import {LocaleConfig} from 'react-native-calendars';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {PieChart, Decorators} from 'react-native-svg-charts';
import { startOfMonth, endOfMonth,parseISO  } from 'date-fns';
import {
  getDateAreaClockStatistics,
} from '../../../../request/api/attendanceClockIn';
const { format, isBefore } = require('date-fns');
import { ActivityIndicator } from 'react-native-paper';

const data = [
  {
    key: 2,
    value: 6,
    svg: {fill: '#007af6'},
    arc: {cornerRadius: 5},
  },
  {
    key: 1,
    value: 1,
    svg: {fill: '#ff6d6d'},
    arc: {cornerRadius: 5},
  },
];



const RingChart = () => {
  return (
      <View style={{position:'relative',height: 240,with:240}}>
      <PieChart
      style={{height: 240,with:240}}
      outerRadius={'70%'}
      innerRadius={'54%'}
      data={data}
      ></PieChart>
      <View style={{position:'absolute',height:240,width:240,top:100,left:80}}>
        
        <Text style={{fontSize:13,color:'#007AF6'}}>正常天数：6</Text>
        <Text style={{fontSize:13,color:'#FF6D6D',marginTop:5}}>异常天数：6</Text>
      </View>
      </View>
     
    
  );
};

LocaleConfig.locales['zh'] = {
  monthNames: [
    '一月',
    '二月',
    '三月',
    '四月',
    '五月',
    '六月',
    '七月',
    '八月',
    '九月',
    '十月',
    '十一月',
    '十二月',
  ],
  monthNamesShort: [
    '一',
    '二',
    '三',
    '四',
    '五',
    '六',
    '七',
    '八',
    '九',
    '十',
    '十一',
    '十二',
  ],
  dayNames: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  dayNamesShort: ['日', '一', '二', '三', '四', '五', '六'],
  today: '今天',
};

LocaleConfig.defaultLocale = 'zh';

const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = Dimensions.get('window').height - statusBarHeight;
console.log(screenHeight);

const TopTab = createMaterialTopTabNavigator();



// 日统计流程图
function FlowProcess({}) {
  const handleError = data => {
    console.log('触发了', data);
  };
  const list = [
    [
      {
        time: '07:45',
        title: '上班',
        content: '正常(07:42)',
        type: 'normal',
      },
      {
        time: '07:45',
        title: '下班',
        content: '正常(07:42)',
        type: 'normal',
      },
    ],
    [
      {
        time: '07:45',
        title: '上班',
        content: '异常(07:42)',
        type: 'abnormal',
      },
      {
        time: '07:45',
        title: '下班',
        content: '正常(07:42)',
        type: 'none',
      },
    ],
  ];

  function StatusItem({type, hasRightBorder, handleError}) {
    const status = {
      normal: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={stylesFlowProcess.titleLeft}>07:45</Text>
            <Text style={stylesFlowProcess.titleRight}>上班</Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              {borderLeftWidth: hasRightBorder ? 1 : 0},
            ]}>
            <Text style={[stylesFlowProcess.containLeft, {color: '#888888'}]}>
              正常(07:42)
            </Text>
          </View>
        </View>
      ),
      abnormal: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={stylesFlowProcess.titleLeft}>07:45</Text>
            <Text style={[stylesFlowProcess.titleRight, {color: '#FF0404'}]}>
              下班
            </Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              {borderLeftWidth: hasRightBorder ? 1 : 0},
            ]}>
            <Text style={[stylesFlowProcess.containLeft, {color: '#FF0404'}]}>
              未打卡
            </Text>
            <TouchableOpacity
              onPress={() => {
                handleError(999);
              }}>
              <Text style={[stylesFlowProcess.titleRight, {color: '#007AF6'}]}>
                处理异常
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ),
      none: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={[stylesFlowProcess.titleLeft, {color: '#9A9A9A'}]}>
              07:45
            </Text>
            <Text style={[stylesFlowProcess.titleRight, {color: '#9A9A9A'}]}>
              下班
            </Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              {borderLeftWidth: hasRightBorder ? 1 : 0},
            ]}>
            <Text style={[stylesFlowProcess.containLeft]}></Text>
            <TouchableOpacity onPress={() => {}}>
              <Text style={[stylesFlowProcess.titleRight]}></Text>
            </TouchableOpacity>
          </View>
        </View>
      ),
    };

    return status[type] || null;
  }

  return (
    <View style={stylesFlowProcess.container}>
      {/* <StatusItem type={'normal'} hasRightBorder={true}/>
      <StatusItem type={'abnormal'} hasRightBorder={false}/>
      <StatusItem type={'normal'} hasRightBorder={true}/>
      <StatusItem type={'none'} hasRightBorder={false} /> */}
      {list.map((item, index) => {
        return (
          <View key={index}>
            <StatusItem
              type={'normal'}
              hasRightBorder={true}
              handleError={data => {
                handleError(data);
              }}
            />
            <StatusItem
              type={'abnormal'}
              hasRightBorder={false}
              handleError={data => {
                handleError(data);
              }}
            />
          </View>
        );
      })}
    </View>
  );
}

// 日统计
// function DailyStatistics({toggleLoadingVisible}) 
const DailyStatistics = ({ toggleLoadingVisible }) =>{
  const [selected, setSelected] = useState('');
  const error = {key: 'error', color: '#ff3e3e', selectedDotColor: 'white'};
  const success = {key: 'success', color: '#9dccfb', selectedDotColor: 'white'};
  const white = {key: 'white', color: 'white', selectedDotColor: 'white'};

  const [markedDates, setMarkedDates] = useState({
    // [selected]: {selected: true, selectedDotColor: 'black', dots: []},
  });

  /**
   * 根据年和月，获取这个月的开始日期和结束日期
   */
  const getMonthRange = (year, month) => {
    const startDate = startOfMonth(parseISO(`${year}-${month.toString().padStart(2, '0')}-01`));
    const endDate = endOfMonth(parseISO(`${year}-${month.toString().padStart(2, '0')}-01`));
  
    return {
      startDate,
      endDate,
    };
  };

  /**
   * 点击日
   */
  const handleDayPress = day => {
    console.log(day);
    console.log(markedDates);
    setSelected(day.dateString);

    return;
  };
  /**
   * 切换月
   */
  const handleMonthChange = date =>{
    console.log(date);
    const { startDate, endDate } = getMonthRange(date.year, date.month);
    console.log('开始日期：', startDate); // 开始日期： 2022-09-01T00:00:00.000Z
    console.log('结束日期：', endDate); // 结束日期： 2022-09-30T23:59:59.999Z
    // 切换月后，会自动选中当前这个月的第一天
    let monthFirstDay = date.dateString.substring(0, date.dateString.length - 2) + "01"
    fetchDayStatic(monthFirstDay)
    setSelected(monthFirstDay)
  }

  const [currentTime, setCurrentTime] = useState(format(new Date(), 'yyyy-MM-dd'));

  const theme = {
    selectedDayBackgroundColor: '#357ef7', // 选中日期的背景颜色
    dotColor: 'white', // 底部小点的颜色
    selectedDotColor: 'white', // 选中日期的底部小点颜色
    arrowColor: '#999999', // 左右切换按钮的颜色
    textDayFontSize: 14,
    textMonthFontSize: 14,
  };
  const calendarStyle = {
    elevation: 0, // 取消阴影效果
    // 添加其他样式属性...
  };

  /**
   * 请求日统计数据
   */
  const fetchDayStatic = async(date)=>{
    toggleLoadingVisible(true)
    const res = await getDateAreaClockStatistics('day',date)
    toggleLoadingVisible(false)

    if(res.data.success){


      console.log('请求成功',JSON.stringify(res.data.data));
      const currentDate = new Date();
      
      // 拿到当前日期之前的那些日期数据
      const beforDates = res.data.data.calendarList.filter(date=>{
        let targetDate = new Date(date.date);
        // isBefore 函数返回一个布尔值，用于判断第一个日期是否在第二个日期之后（大于）。通过逻辑或运算符 || 进行判断，如果日期相等也将返回 true。
        const isBeforeOrEqual = isBefore(targetDate, currentDate) || format(currentDate, 'yyyy-MM-dd') === format(targetDate, 'yyyy-MM-dd');
        return isBeforeOrEqual
      })


      let dates = {}
      beforDates.forEach(date=>{
        if(date.clockType == 'normal'){
            dates[date.date] = {marked: true, dotColor: '#007af6'}
        }else{
            dates[date.date] = {marked: true, dotColor: '#ff3e3e'}
        }
      })
      setMarkedDates({...dates})

    }else{
      Alert.alert(res.data.msg)
    }

  }

/**
   * 初始化日统计
   */
  const initPage = async()=>{
    const currentDate = new Date();
    const formattedCurrentDate = format(currentDate, 'yyyy-MM-dd');
    fetchDayStatic(formattedCurrentDate)
    setSelected(formattedCurrentDate)
  }

  // 初始化
  useEffect(()=>{
    initPage()
  },[])

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View>
        <CalendarProvider date={currentTime}>
          <ExpandableCalendar
            // style={calendarStyle}
            allowShadow={false}
            firstDay={1}
            markedDates={markedDates}
            onDayPress={handleDayPress}
            onMonthChange={handleMonthChange}
            theme={theme}
            initialPosition="open"
            closeOnDayPress={false}
            renderArrow={(direction) => (
              direction === 'left' ?<Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text>:<Text style={{fontFamily: 'iconfont'}}>{'\ue6ea'}</Text>
            )}
          />
        </CalendarProvider>
        {/* 记录 */}
        <View style={stylesDaily.container}>
          <View style={stylesDaily.header}>
            <Text style={stylesDaily.headerText}>
              上下班打卡（工时8小时21分钟）
            </Text>
          </View>
          <FlowProcess />
        </View>
      </View>

      
    </ScrollView>
  );
}

// 周统计
function WeeklyStatistics() {
  // const navigation = useNavigation();
  // return (
  //   <View>
  //     <Text>周统计</Text>
  //     <TouchableOpacity
  //       onPress={() => {
  //         navigation.navigate('AttendanceManagementTabs');
  //       }}>
  //       <Text>考勤管理</Text>
  //     </TouchableOpacity>
  //   </View>
  // );
  return (
    <MonthlyOrWeeklyStatistics type='weekly'></MonthlyOrWeeklyStatistics>
  )
}

function MonthlyOrWeeklyStatistics({type}) {
  const [showMonth, setShowMonth] = useState('2024.01');
  useEffect(() => {
    console.log('请求底部数据');
  }, [showMonth]);

  // 点击左侧按钮
  const onPressLeft = () => {
    if(type == 'monthly'){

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
    setShowMonth(year + '.' + month);
  }else if(type == 'weekly'){

  }
  };

  // 点击右侧按钮
  const onPressRight = () => {
    if(type == 'monthly'){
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
      setShowMonth(year + '.' + month);
    }else if(type == 'weekly'){

    }
    

  };
  const navigation = useNavigation();

  // 跳转到明细详情页面
  const goClockDetails = ()=>{
    navigation.navigate('ClockDetails');
  }

  useEffect(()=>{
    if(type == 'weekly'){
      setShowMonth('2024.01.01~2024.01.07')
    }else if(type == 'monthly'){
      setShowMonth('2024.01')
    }
  },[type])

  return (
    <View>
      {/* 顶部月份切换 */}
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          <Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text>
        </TouchableOpacity>

        <Text style={{color: '#101010'}}>{showMonth}</Text>
        <TouchableOpacity
          onPress={() => {
            onPressRight();
          }}>
          <Text style={{fontFamily: 'iconfont'}}>{'\ue6ea'}</Text>
        </TouchableOpacity>
      </View>

      {/* 上下班打卡 */}
      <View style={stylesMonthlyStatistics.clockContain}>
        <TouchableOpacity style={stylesMonthlyStatistics.clockTop} onPress={()=>{goClockDetails()}}>
          <Text style={{color: '#101010'}}>上下班打卡</Text>
          <Text style={{fontFamily: 'iconfont', fontSize: 18}}>{'\ue6ea'}</Text>
        </TouchableOpacity>
        {/* 中间的环形图 */}
        <View style={stylesMonthlyStatistics.clockCircle}>
          <View style={{width: 240, height: 240, }}>
            <RingChart></RingChart>
          </View>
        </View>
        {/* 底部统计 */}
        <View style={stylesMonthlyStatistics.clockStatic}>
          <View style={stylesMonthlyStatistics.clockStaticItem}>
            <Text style={{color: '#007AF6'}}>24</Text>
            <Text style={{color: '#888888'}}>正常/次</Text>
          </View>
          <View style={stylesMonthlyStatistics.clockStaticItem}>
            <Text style={{color: '#FF6D6D'}}>24</Text>
            <Text style={{color: '#888888'}}>迟到/次</Text>
          </View>
          <View style={stylesMonthlyStatistics.clockStaticItem}>
            <Text style={{color: '#FF6D6D'}}>24</Text>
            <Text style={{color: '#888888'}}>早退/次</Text>
          </View>
          <View style={stylesMonthlyStatistics.clockStaticItem}>
            <Text style={{color: '#888888'}}>-</Text>
            <Text style={{color: '#888888'}}>缺卡/次</Text>
          </View>
        </View>
      </View>

      {/* 假勤/次 */}
      <View style={stylesMonthlyStatistics.rest}>
        {/* 标题 */}
        <TouchableOpacity style={stylesMonthlyStatistics.restTop} onPress={()=>{goClockDetails()}}> 
          <Text style={{color: '#101010'}}>假勤/次</Text>
          <Text style={{fontFamily: 'iconfont', fontSize: 18}}>{'\ue6ea'}</Text>
        </TouchableOpacity>
        {/* 内容 */}
        <View style={stylesMonthlyStatistics.restContent}>
          <View style={stylesMonthlyStatistics.restContentItem}>
            <Text style={{color: '#101010'}}>24</Text>
            <Text style={{color: '#888888'}}>请假</Text>
          </View>
          <View style={stylesMonthlyStatistics.restContentItem}>
            <Text style={{color: '#101010'}}>24</Text>
            <Text style={{color: '#888888'}}>补卡</Text>
          </View>
          <View style={stylesMonthlyStatistics.restContentItem}>
            <Text style={{color: '#101010'}}>24</Text>
            <Text style={{color: '#888888'}}>出差</Text>
          </View>
          <View style={stylesMonthlyStatistics.restContentItem}>
            <Text style={{color: '#888888'}}>-</Text>
            <Text style={{color: '#888888'}}>外勤</Text>
          </View>
        </View>
      </View>

      {/* 值班/次 */}
      <View style={stylesMonthlyStatistics.beOnDuty}>
        {/* 标题 */}
        <TouchableOpacity style={stylesMonthlyStatistics.beOnDutyTop} onPress={()=>{goClockDetails()}}>
          <Text style={{color: '#101010'}}>值班/次</Text>
          <View style={{display: 'flex', flexDirection: 'row'}}>
            <Text style={{color: '#101010', marginRight: 10}}>11/11</Text>
            <Text style={{fontFamily: 'iconfont', fontSize: 18}}>
              {'\ue6ea'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

    </View>
  );
}
// 月统计
function MonthlyStatistics() {
  return (
    <MonthlyOrWeeklyStatistics type='monthly'></MonthlyOrWeeklyStatistics>
  )
}

function HomeMaterialTabs({navigation,toggleLoadingVisible}) {


  return (
<TopTab.Navigator screenOptions={{
    tabBarScrollEnabled: false,
    tabBarActiveTintColor: '#007EFF',
    tabBarInactiveTintColor: "#999",
  }}>
    <TopTab.Screen name="日统计"   >
   {() => <DailyStatistics toggleLoadingVisible={(value)=>toggleLoadingVisible(value)} />}
    </TopTab.Screen>
    <TopTab.Screen name="周统计" component={WeeklyStatistics} />
    <TopTab.Screen name="月统计" component={MonthlyStatistics} />
  </TopTab.Navigator>
  );
}
export default function Statistics({navigation}) {
  const [loading, setLoading] = useState(false);
  const toggleLoadingVisible = (value)=>{
    setLoading(value)
  }

  return (
    <View>
      {/* <ScrollView style={(flex = 1)}> */}

      <View style={[styles.topControl, styles.bottomBox]}>
        <HomeMaterialTabs toggleLoadingVisible={(value)=>toggleLoadingVisible(value)}></HomeMaterialTabs>
      </View>
      {/* 模态框 */}
      {loading?(<View style={stylesDaily.overlay}>
        <ActivityIndicator animating={true} size="large" />
      </View>):null}
      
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
    paddingLeft: 40,
    paddingRight: 20,
    paddingTop: 10,
  },
  title: {
    height: 20,
    display: 'flex',
    flexDirection: 'row',
  },
  titleLeft: {
    color: '#101010',
    width: 36,
    marginRight: 20,
    fontSize: 14,
  },
  titleRight: {
    color: '#101010',
    fontSize: 14,
  },
  contain: {
    minHeight: 38,
    marginLeft: 18,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderLeftWidth: 1,
    borderColor: '#E0E0E0',
    paddingLeft: 36,
    paddingTop: 4,
    paddingRight: 56,
  },
  containLeft: {},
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
    height: 58,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  clockCircle: {
    height: 240,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockStatic: {
    height: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 40,
  },
  clockStaticItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
  },
  rest: {
    backgroundColor: 'white',
    margin: 10,
    marginTop: 0,
  },
  restTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  restContent: {
    height: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 40,
  },
  restContentItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
  },
  // 值班
  beOnDuty: {
    height: 58,
    backgroundColor: 'white',
    marginLeft: 10,
    marginRight: 10,
  },
  beOnDutyTop: {
    height: 58,
    borderColor: '#F5F5F5',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
});
