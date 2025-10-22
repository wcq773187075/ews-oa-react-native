// 值班记录
// 暂时使用：考勤打卡-统计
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
import Toast from 'react-native-toast-hybrid';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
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
import { Dimensions, StatusBar } from 'react-native';
import { LocaleConfig } from 'react-native-calendars';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PieChart, Decorators } from 'react-native-svg-charts';
import {
  format,
  isBefore,
  startOfMonth,
  endOfMonth,
  parseISO,
  startOfWeek,
  endOfWeek,
  addDays,
  isMonday,
  isSunday,
  subWeeks,
  addWeeks,
  isAfter,
  subMonths,
  addMonths,
} from 'date-fns';
import {
  // getDateAreaClockStatistics,
  // getDayClockRecord,
} from '../../../../request/api/attendanceClockIn';
import { ActivityIndicator } from 'react-native-paper';
import { apiGet, apiPost } from '../../../../request/http';
import Api from '../../../../request/api/Api';
import Storage from '../../../../Storage';

const RingChart = ({ normal, abnormal }) => {
  const [data, setData] = useState([
    {
      key: 2,
      value: normal,
      svg: { fill: '#007af6' },
      arc: { cornerRadius: 5 },
    },
    {
      key: 1,
      value: abnormal,
      svg: { fill: '#ff6d6d' },
      arc: { cornerRadius: 5 },
    },
  ]);

  useEffect(() => {
    setData([
      {
        key: 2,
        value: normal,
        svg: { fill: '#007af6' },
        arc: { cornerRadius: 5 },
      },
      {
        key: 1,
        value: abnormal,
        svg: { fill: '#ff6d6d' },
        arc: { cornerRadius: 5 },
      },
    ]);
  }, [normal, abnormal]);
  return (
    <View style={{ position: 'relative', height: 240, width: 240 }}>
      <PieChart
        style={{ height: 240, width: 240 }}
        outerRadius={'70%'}
        innerRadius={'54%'}
        data={data}></PieChart>
      <View
        style={{
          position: 'absolute',
          height: 240,
          width: 240,
          top: 100,
          left: 80,
        }}>
        <Text style={{ fontSize: 13, color: '#007AF6' }}>正常天数：{normal}</Text>
        <Text style={{ fontSize: 13, color: '#FF6D6D', marginTop: 5 }}>
          异常天数：{abnormal}
        </Text>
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

const TopTab = createMaterialTopTabNavigator();

// 日请求方法
const getDayClockRecord = async (type, date) => {
  // console.log('type------',type)
  // console.log('date-------',date)
  let userInfo = await Storage.get('userInfo')
  let userId = userInfo.id
  let param = {}
  if (type == 'day') {
    param = {
      page: 1,
      size: 99,
      query: [{
        fieldName: 'dutyDate',
        operator: 'EQ',
        value: date
      },{
        fieldName: 'dutyPersonId',
        operator: 'EQ',
        value: userId
      }],
      sorters: [
        {
          "property": "dutyShiftStart",
          "direction": "ASC"
        },
      ]
    }
  } else if (type == 'monthly') {
    param = {
      page: 1,
      size: 99,
      query: [{
        fieldName: 'dutyDate',
        operator: 'BT',
        value: date
      },{
        fieldName: 'dutyPersonId',
        operator: 'EQ',
        value: userId
      }],
      sorters: [
        {
          "property": "dutyShiftStart",
          "direction": "ASC"
        },
      ]
    }
  }
  let res = await apiPost(Api.duty.dutyRecord, param)
  return res
}
// 日统计流程图
function FlowProcess({ clockInfoList, selected }) {
  // missing 未打卡   beLate 迟到 early 早退 normal 正常 notYet 未到
  const navigation = useNavigation();

  const handleError = data => {
    navigation.replace('ApplyAdd', {
      category: 'bksq',
      title: '补卡申请',
      backPath: 'Home',
      type: 'handleExceptions',
      exceptionData: {
        selected: selected,//当前选中的日期
        clockTime: data.clockTime,
      },
    });
  };

  const list = [
    [
      {
        //迟到
        realClockTime: '9:00',
        type: 'in',
        clockTime: '8:00',
        status: 'beLate',
      },
      {
        realClockTime: '12:30',
        type: 'out',
        clockTime: '12:00',
        status: 'normal',
      },
    ],
    [
      {
        //未打卡
        realClockTime: '',
        type: 'in',
        clockTime: '13:30',
        status: 'missing',
      },
      {
        //早退
        realClockTime: '16:00',
        type: 'out',
        clockTime: '16:30',
        status: 'early',
      },
    ],
    [
      {
        realClockTime: '',
        type: 'in',
        clockTime: '17:30',
        status: 'notYet',
      },
      {
        realClockTime: '',
        type: 'out',
        clockTime: '19:30',
        status: 'notYet',
      },
    ],
  ];

  function StatusItem({ clockInfo, hasRightBorder, handleError, type, index }) {
    // // clockInfo.type 回显
    // const inOrOut = {
    //   in: '上班',
    //   out: '下班',
    // };

    const status = {
      normal: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={stylesFlowProcess.titleLeft}>
              {clockInfo.dutyShiftStart}-{clockInfo.dutyShiftEnd}
            </Text>
            <Text style={stylesFlowProcess.titleRight}>
              {/* {clockInfo.signTime} */}
              值班时间{index}
            </Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              { borderLeftWidth: hasRightBorder ? 1 : 0 },
            ]}>
            {clockInfo.signTime&&<Text style={[stylesFlowProcess.containLeft, { color: '#888888' }]}>
              {/* 正常({clockInfo.realClockTime}) */}
              正常 ({format(clockInfo.signTime, 'HH:mm')})
            </Text>}
          </View>
        </View>
      ),
      missing: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={stylesFlowProcess.titleLeft}>
            {clockInfo.dutyShiftStart}-{clockInfo.dutyShiftEnd}
            </Text>
            <Text style={[stylesFlowProcess.titleRight, { color: '#FF0404' }]}>
              {/* {inOrOut[clockInfo.type]} */}
              值班时间{index}
            </Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              { borderLeftWidth: hasRightBorder ? 1 : 0 },
            ]}>
            <Text style={[stylesFlowProcess.containLeft, { color: '#FF0404' }]}>
              未打卡
            </Text>
            {/* <TouchableOpacity
              onPress={() => {
                handleError(clockInfo);
              }}>
              <Text style={[stylesFlowProcess.titleRight, { color: '#007AF6' }]}>
                处理异常
              </Text>
            </TouchableOpacity> */}
          </View>
        </View>
      ),
      notYet: (
        <View>
          <View style={stylesFlowProcess.title}>
            <Text style={[stylesFlowProcess.titleLeft, { color: '#9A9A9A' }]}>
              打卡时段
            </Text>
            <Text style={[stylesFlowProcess.titleRight, { color: '#9A9A9A' }]}>
              {/* {inOrOut[clockInfo.type]} */}
              值班时间{index}
            </Text>
          </View>
          <View
            style={[
              stylesFlowProcess.contain,
              { borderLeftWidth: hasRightBorder ? 1 : 0 },
            ]}>
            <Text style={[stylesFlowProcess.containLeft]}></Text>
            <TouchableOpacity onPress={() => { }}>
              <Text style={[stylesFlowProcess.titleRight]}></Text>
            </TouchableOpacity>
          </View>
        </View>
      ),
    };

    return status[type] || null;
    // console.log('clockInfo---------',clockInfo)
    // return <Text>{JSON.stringify(clockInfo)}</Text>;
  }
  return (
    <View style={stylesFlowProcess.container}>
      {clockInfoList &&
        clockInfoList.map((item, index) => {
          console.log('item---', item)
          let hasRightBorder = true
          if (clockInfoList.length - 1 == index) {
            console.log(clockInfoList.length)
            console.log(index)
            hasRightBorder = false
          }
          if (item.signTime) {
            return (
              <View key={index}>
                <StatusItem
                  index={index + 1}
                  type={'normal'}
                  clockInfo={item}
                  hasRightBorder={hasRightBorder}
                  handleError={data => {
                    handleError(data);
                  }}
                />
              </View>
            );
          } else { 
            return(<View key={index}>
              <StatusItem
                index={index + 1}
                type={'missing'}
                clockInfo={item}
                hasRightBorder={hasRightBorder}
                handleError={data => {
                  handleError(data);
                }}
              />
            </View>)

          }

        })}
    </View>
  );
}

// 日统计
const DailyStatistics = ({ toggleLoadingVisible }) => {
  const [selected, setSelected] = useState(''); //当前选中的日期
  const [isShowRecord, setIsShowRecord] = useState(true); //是否展示下边的统计，超过当前日期不展示
  // useEffect(() => {
  //   if (isBefore(new Date(selected), new Date())) {
  //     setIsShowRecord(true);
  //   } else {
  //     setIsShowRecord(false);
  //   }
  // }, [selected]);
  // 日历上的标记
  const [markedDates, setMarkedDates] = useState({});
  // 当前日期的上下班工时
  const [workHours, setWorkHours] = useState('');
  // 底部的时间轴,打卡信息列表
  const [clockInfoList, setClockInfoList] = useState([]);
  /**
   * 根据年和月，获取这个月的开始日期和结束日期
   */
  const getMonthRange = (year, month) => {
    const startDate = startOfMonth(
      parseISO(`${year}-${month.toString().padStart(2, '0')}-01`),
    );
    const endDate = endOfMonth(
      parseISO(`${year}-${month.toString().padStart(2, '0')}-01`),
    );

    return {
      startDate,
      endDate,
    };
  };

  /**
   * 点击日
   */
  const handleDayPress = day => {
    setSelected(day.dateString);
    fetchDayStatic(day.dateString);

    return;
  };
  /**
   * 切换月
   */
  const handleMonthChange = type => {
    // 给定日期
    const givenDate = new Date(selected);

    if (type == 'left') {
      // 上个月的日期
      const lastMonthDate = subMonths(givenDate, 1);
      const formattedLastMonthDate = format(lastMonthDate, 'yyyy-MM-01');
      setSelected(formattedLastMonthDate);
      fetchDayStatic(formattedLastMonthDate);
    } else {
      // 下个月的日期
      const nextMonthDate = addMonths(givenDate, 1);
      const formattedNextMonthDate = format(nextMonthDate, 'yyyy-MM-01');
      setSelected(formattedNextMonthDate);
      fetchDayStatic(formattedNextMonthDate);
    }
  };

  const [currentTime, setCurrentTime] = useState(
    format(new Date(), 'yyyy-MM-dd'),
  );

  const theme = {
    selectedDayBackgroundColor: '#357ef7', // 选中日期的背景颜色
    dotColor: 'white', // 底部小点的颜色
    selectedDotColor: 'white', // 选中日期的底部小点颜色
    arrowColor: '#999999', // 左右切换按钮的颜色
    textDayFontSize: 14,
    textMonthFontSize: 14,
  };

  const [loading, setLoading] = useState(false);

  /**
   * 请求日统计数据
   */
  const fetchDayStatic = async date => {
    fetchDayClockRecord(date);


    // setLoading(true);
    // const res = await getDateAreaClockStatistics('day', date);
    // fetchDayClockRecord(date);
    // setLoading(false);

    // if (res.data.success) {
    //   // 1、处理顶部日期正常和异常的展示数据
    //   const currentDate = new Date();
    //   // 拿到当前日期之前的那些日期数据
    //   const beforDates = res.data.data.calendarList.filter(date => {
    //     let targetDate = new Date(date.date);
    //     // isBefore 函数返回一个布尔值，用于判断第一个日期是否在第二个日期之后（大于）。通过逻辑或运算符 || 进行判断，如果日期相等也将返回 true。
    //     const isBeforeOrEqual =
    //       isBefore(targetDate, currentDate) ||
    //       format(currentDate, 'yyyy-MM-dd') ===
    //       format(targetDate, 'yyyy-MM-dd');
    //     return isBeforeOrEqual;
    //   });
    //   let dates = {};
    //   beforDates.forEach(date => {
    //     if (date.clockType == 'normal') {
    //       dates[date.date] = { marked: true, dotColor: '#007af6' };
    //     } else {
    //       dates[date.date] = { marked: true, dotColor: '#ff3e3e' };
    //     }
    //   });
    //   setMarkedDates({ ...dates });

    //   // // 2、处理底部的时间轴数据
    //   // const clockInfoList = res.data.data.clockInfoList
    //   // setClockInfoList(clockInfoList)

    //   // // 3、处理上下班打卡工时
    //   // const timestamp = res.data.data.workHours;
    //   // if(timestamp){
    //   //   const days = Math.floor(timestamp / (24 * 60 * 60 * 1000)); // 计算天数
    //   //   const hours = Math.floor((timestamp % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)); // 计算小时数
    //   //   const minutes = Math.floor((timestamp % (60 * 60 * 1000)) / (60 * 1000)); // 计算分钟数
    //   //   const formattedTime = `${days ? days + '天' : ''}${hours ? hours + '小时' : ''}${minutes}分钟`;
    //   //   setWorkHours(formattedTime)
    //   // }else{
    //   //   setWorkHours('')
    //   // }
    // } else {
    //   Toast.error(res.data.msg);
    // }
  };

  /**
   * 请求日统计底部数据
   */
  const fetchDayClockRecord = async date => {
    setClockInfoList([]);
    setWorkHours('');
    const res = await getDayClockRecord('day', date);
    console.log('请求日统计底部数据', res.data.data.result)

    setClockInfoList(res.data.data.result)
    // let resData = res.data.data.result
    // if (res.data.success) {
    //   // 2、处理底部的时间轴数据
    //   const clockInfoList = resData;
    //   setClockInfoList(clockInfoList);

    //   // 3、处理上下班打卡工时
    //   const timestamp = res.data.data.workHours;
    //   if (timestamp) {
    //     const days = Math.floor(timestamp / (24 * 60 * 60 * 1000)); // 计算天数
    //     const hours = Math.floor(
    //       (timestamp % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000),
    //     ); // 计算小时数
    //     const minutes = Math.floor(
    //       (timestamp % (60 * 60 * 1000)) / (60 * 1000),
    //     ); // 计算分钟数
    //     const formattedTime = `${days ? days + '天' : ''}${hours ? hours + '小时' : ''
    //       }${minutes}分钟`;
    //     setWorkHours(formattedTime);
    //   } else {
    //     setWorkHours('');
    //   }
    // } else {
    //   Toast.error(res.data.msg);
    // }
  };

  /**
   * 初始化日统计
   */
  const initPage = async () => {
    const currentDate = new Date();
    const formattedCurrentDate = format(currentDate, 'yyyy-MM-dd');
    fetchDayStatic(formattedCurrentDate);
    setSelected(formattedCurrentDate);
  };

  // 初始化
  useEffect(() => {
    initPage();
  }, []);

  const currentDate = format(new Date(), 'yyyy-MM-dd');

  return (
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>
      <View>
        <CalendarProvider date={currentTime}>
          <ExpandableCalendar
            // style={calendarStyle}
            maxDate={currentDate}
            allowShadow={false}
            firstDay={1}
            markedDates={markedDates}
            onDayPress={handleDayPress}
            onPressArrowLeft={() => handleMonthChange('left')}
            onPressArrowRight={() => handleMonthChange('right')}
            theme={theme}
            initialPosition="open"
            closeOnDayPress={false}
            renderArrow={direction =>
              direction === 'left' ? (
                <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
              ) : (
                <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6ea'}</Text></View>
              )
            }
            renderHeader={date => <View><Text style={{ color: '#010101' }}>{format(date, 'yyyy年MM月')}</Text></View>}
          />
        </CalendarProvider>
        {/* 记录 */}
        {loading ? (
          <ActivityIndicator
            animating={true}
            style={{ marginTop: 80 }}
            color="#337df4"
            size="large"
          />
        ) : (
          <View style={stylesDaily.container}>
            {isShowRecord ? (
              <View>
                <View style={stylesDaily.header}>
                  <Text style={stylesDaily.headerText}>
                    {/* 上下班打卡（工时{workHours}） */}
                    值班打卡
                  </Text>
                </View>


                {clockInfoList && clockInfoList.length ? <FlowProcess selected={selected} clockInfoList={clockInfoList} /> : <View
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 20,
                  }}>
                  <Text style={{ fontSize: 16 }}>暂无数据</Text>
                </View>}
              </View>
            ) : (
              <View
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 20,
                }}>
                <Text style={{ fontSize: 16 }}>暂无数据</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

// 周统计
function WeeklyStatistics({ route }) {
  return (
    <MonthlyOrWeeklyStatistics
      route={route}
      type="weekly"></MonthlyOrWeeklyStatistics>
  );
}

function MonthlyOrWeeklyStatistics({ type, toggleLoadingVisible, route }) {
  const [loading, setLoading] = useState(false);
  const [searchDateArea, setSearchDateArea] = useState()
  // 页面详情信息
  const [pageInfo, setPageInfo] = useState({
    countByDay: {
      normal: 0,
      abnormal: 0,
    },
    countByTimes: {
      normal: 0,
      beLate: 0,
      missing: 0,
      early: 0,
    },
    applyCount: {
      businessTrip: 0,
      leave: 0,
      outside: 0,
      replace: 0,
    },
    onDutyCount: {
      count: '0/0',
    },
  });

  // 展示在顶部的月或周
  const [showMonth, setShowMonth] = useState('');


  // 点击左侧按钮
  const onPressLeft = () => {
    if (type == 'monthly') {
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
      const date = year + '-' + month;
      setShowMonth(date);
      fetchDateAreaStatic(getMonthDateArea(date));
    } else if (type == 'weekly') {
      setShowMonth(getPreWeekDateArea(showMonth.split('/')[0]));
      fetchDateAreaStatic(
        getPreWeekDateArea(showMonth.split('/')[0]).replace(/\./g, '-'),
      );
    }
  };

  // 点击右侧按钮
  const onPressRight = () => {
    if (type == 'monthly') {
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
      const date = year + '-' + month;
      setShowMonth(date);
      fetchDateAreaStatic(getMonthDateArea(date));
    } else if (type == 'weekly') {
      setShowMonth(getNextWeekDateArea(showMonth.split('/')[0]));
      fetchDateAreaStatic(
        getNextWeekDateArea(showMonth.split('/')[0]).replace(/\./g, '-'),
      );
    }
  };
  const navigation = useNavigation();

  // 跳转到明细详情页面,routeName
  const goClockDetails = tabName => {
    let dateArea;
    if (type == 'weekly') {
      dateArea = showMonth;
    } else if (type == 'monthly') {
      dateArea = getMonthDateArea(showMonth);
    }
    navigation.navigate('ClockDetails', {
      dateArea,
      tabName,
    });
  };

  useEffect(() => {
    if (type == 'weekly') {
      setShowMonth('2024-01-01/2024-01-07');
    } else if (type == 'monthly') {
      setShowMonth('2024-01');
    }
  }, [type]);

  /**
   * 请求某个时间范围的数据(获取周、月统计)
   */
  let [countList, setCountList] = useState({
    "errorDay": 4,
    "normalDay": 2,
    "errorCount": 1,
    "normalCount": 3
  })
  const fetchDateAreaStatic = async dateArea => {
    const types = {
      monthly: 'month',
      weekly: 'week',
    };
    // 2024-03-29/2024-04-01
    console.log('dateArea----', dateArea)
    setSearchDateArea(dateArea)

    apiGet(Api.duty.dutyWeekMonthRecord + dateArea).then(res => {
      console.log(res.data.data)
      if (res.data.success) {
        setCountList({ ...res.data.data })
      } else {
        Toast.error('信息获取失败！')
      }
    })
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

    const dateRange = `${formattedStartDate}/${formattedEndDate}`;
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

    const formattedStartOfWeek = format(startOfWeekDate, 'yyyy-MM-dd');
    const formattedEndOfWeek = format(endOfWeekDate, 'yyyy-MM-dd');

    const formattedWeekRange = `${formattedStartOfWeek}/${formattedEndOfWeek}`;
    return formattedWeekRange;
  };

  /**
   * 获取某一天的上个周的日期范围
   * date  yyyy.MM.dd
   */
  const getPreWeekDateArea = date => {
    const currentDate = new Date(date.replace(/\./g, '-')); // 当前日期，可以根据实际情况使用
    // 获取当前日期所在周的上一个周的开始日期和结束日期
    const previousWeekStartDate = startOfWeek(subWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日
    const previousWeekEndDate = endOfWeek(subWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日

    // 格式化上一个周的日期范围（从周一到周日）
    const formattedPreviousWeekRange = `${format(
      previousWeekStartDate,
      'yyyy-MM-dd',
    )}/${format(previousWeekEndDate, 'yyyy-MM-dd')}`;


    return formattedPreviousWeekRange;
  };

  /**
   * 获取某一天的下个周的日期范围
   * date  yyyy.MM.dd
   */
  const getNextWeekDateArea = date => {
    const currentDate = new Date(date.replace(/\./g, '-')); // 当前日期，可以根据实际情况使用

    // 获取当前日期所在周的下一个周的开始日期和结束日期
    const nextWeekStartDate = startOfWeek(addWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日
    const nextWeekEndDate = endOfWeek(addWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日

    // 格式化下一个周的日期范围（从周一到周日）
    const formattedNextWeekRange = `${format(
      nextWeekStartDate,
      'yyyy-MM-dd',
    )}/${format(nextWeekEndDate, 'yyyy-MM-dd')}`;


    return formattedNextWeekRange;
  };

  /**
   * 初始化页面
   */
  const initPage = async () => {
    const currentDate = new Date();
    let formattedDate;
    if (type == 'monthly') {
      formattedDate = format(currentDate, 'yyyy-MM');
      setShowMonth(formattedDate);
      fetchDateAreaStatic(getMonthDateArea(formattedDate));
    } else if (type == 'weekly') {
      setShowMonth(getWeekDateArea(new Date()));
      console.log(getWeekDateArea(new Date()).replace(/\./g, '-'))
      fetchDateAreaStatic(getWeekDateArea(new Date()).replace(/\./g, '-'));
    }
  };

  useEffect(() => {
    initPage();
  }, []);

  // 跳转到日统计
  // useEffect(()=>{
  //   if(route&&route.params&&route.params.route.params&&route.params.route.params.tabName){
  //   navigation.navigate(route.params.route.params.tabName)

  //   }
  // },[route])

  // 右侧箭头
  const getRightArrow = () => {
    let isShow = true

    if (type == 'monthly') {
      const currentYearMonth = new Date().toISOString().slice(0, 7);
      if (showMonth.replace('.', '-') === currentYearMonth) {
        isShow = false

      }
    } else {
      if (getWeekDateArea(new Date()) == showMonth) {
        isShow = false

      }
    }

    if (isShow) {
      return <TouchableOpacity
        onPress={() => {
          onPressRight();
        }}>
        <Text style={{ fontFamily: 'iconfont', }}>{'\ue6ea'}</Text>
      </TouchableOpacity>
    } else {
      return <View
      >
        <Text style={{ fontFamily: 'iconfont', color: 'transparent' }}>{'\ue6ea'}</Text>
      </View>
    }

  }



  return (
    <ScrollView>
      {/* 顶部月份切换 */}
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          {/* <Text style={{ fontFamily: 'iconfont' }}>{'\ue6e5'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
        </TouchableOpacity>

        <Text style={{ color: '#101010' }}>{showMonth}</Text>
        {getRightArrow()}
      </View>

      {loading ? <ActivityIndicator
        animating={true}
        style={{ marginTop: 80 }}
        color="#337df4"
        size="large"
      /> : <View>
        {/* 上下班打卡 */}
        <View style={stylesMonthlyStatistics.clockContain}>
          <TouchableOpacity
            style={stylesMonthlyStatistics.clockTop}
            onPress={() => {
              if((countList.normalCount + countList.errorCount)>0){
                navigation.navigate('DutyStatistics', { dutyDate: searchDateArea })
              }              
            }}>
            <Text style={{ color: '#101010' }}>值班打卡(应值班打卡{countList.normalCount + countList.errorCount}次)</Text>
            <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>{'\ue6ea'}</Text>
          </TouchableOpacity>
          {/* 中间的环形图 */}
          <View style={stylesMonthlyStatistics.clockCircle}>
            <View style={{ width: 240, height: 240 }}>
              <RingChart
                normal={countList.normalDay}
                abnormal={countList.errorDay}></RingChart>
            </View>
          </View>
          {/* 底部统计 */}
          <View style={stylesMonthlyStatistics.clockStatic}>
            {/* <View style={stylesMonthlyStatistics.clockStaticItem}>
              <Text style={{ color: '#007AF6' }}>
                {countList.normalDay}
              </Text>
              <Text style={{ color: '#888888' }}>正常/天</Text>
            </View> */}
            <View style={stylesMonthlyStatistics.clockStaticItem}>
              <Text style={{ color: '#007AF6' }}>
                {countList.normalCount}
              </Text>
              <Text style={{ color: '#888888' }}>正常/次</Text>
            </View>
            {/* <View style={stylesMonthlyStatistics.clockStaticItem}>
              <Text style={{ color: '#FF6D6D' }}>
                {countList.errorDay}
              </Text>
              <Text style={{ color: '#888888' }}>异常/天</Text>
            </View> */}
            <View style={stylesMonthlyStatistics.clockStaticItem}>
              <Text style={{ color: '#FF6D6D' }}>
                {countList.errorCount}
              </Text>
              <Text style={{ color: '#888888' }}>异常/次</Text>
            </View>
          </View>
        </View>

        {/* 假勤/次 */}
        <View style={stylesMonthlyStatistics.rest}>
          {/* 标题 */}
          {/* <TouchableOpacity
            style={stylesMonthlyStatistics.restTop}
            onPress={() => {
              goClockDetails('假勤');
            }}>
            <Text style={{ color: '#101010' }}>假勤/次</Text>
            <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>{'\ue6ea'}</Text>
          </TouchableOpacity> */}
          {/* 内容 */}
          {/* <View style={stylesMonthlyStatistics.restContent}>
            <View style={stylesMonthlyStatistics.restContentItem}>
              <Text style={{ color: '#101010' }}>{pageInfo.applyCount.leave}</Text>
              <Text style={{ color: '#888888' }}>请假</Text>
            </View>
            <View style={stylesMonthlyStatistics.restContentItem}>
              <Text style={{ color: '#101010' }}>
                {pageInfo.applyCount.replace}
              </Text>
              <Text style={{ color: '#888888' }}>补卡</Text>
            </View>
            <View style={stylesMonthlyStatistics.restContentItem}>
              <Text style={{ color: '#101010' }}>
                {pageInfo.applyCount.businessTrip}
              </Text>
              <Text style={{ color: '#888888' }}>出差</Text>
            </View>
            <View style={stylesMonthlyStatistics.restContentItem}>
              <Text style={{ color: '#101010' }}>
                {pageInfo.applyCount.outside}
              </Text>
              <Text style={{ color: '#888888' }}>外勤</Text>
            </View>
          </View> */}
        </View>

        {/* 值班/次 */}
        {/* <View style={stylesMonthlyStatistics.beOnDuty}>
    <TouchableOpacity
      style={stylesMonthlyStatistics.beOnDutyTop}
      onPress={() => {
        goClockDetails('值班');
      }}>
      <Text style={{color: '#101010'}}>值班/次</Text>
      <View style={{display: 'flex', flexDirection: 'row'}}>
        <Text style={{color: '#101010', marginRight: 10}}>
          {pageInfo.onDutyCount.count}
        </Text>
        <Text style={{fontFamily: 'iconfont', fontSize: 18}}>
          {'\ue6ea'}
        </Text>
      </View>
    </TouchableOpacity>
  </View> */}
      </View>}



      <View style={{ height: 50 }}></View>
    </ScrollView>

  );
}
// 月统计
function MonthlyStatistics() {
  return <MonthlyOrWeeklyStatistics type="monthly"></MonthlyOrWeeklyStatistics>;
}
// 顶部tab页
function HomeMaterialTabs({ navigation, toggleLoadingVisible, route }) {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
        tabBarActiveTintColor: '#007EFF',
        tabBarInactiveTintColor: '#999',
        lazyPreloadDistance: 0,
        lazy: true
      }}>
      <TopTab.Screen name="日统计">
        {() => (
          <DailyStatistics
            initialParams={{ route }}
            toggleLoadingVisible={value => toggleLoadingVisible(value)}
          />
        )}
      </TopTab.Screen>
      <TopTab.Screen
        name="周统计"
        initialParams={{ route }}
        component={WeeklyStatistics}
      />
      <TopTab.Screen
        name="月统计"
        initialParams={{ route }}
        component={MonthlyStatistics}
      />
    </TopTab.Navigator>
  );
}
// 页面主体
export default function Statistics({ navigation, route }) {
  const [loading, setLoading] = useState(false);
  const toggleLoadingVisible = value => {
    // setLoading(value)
  };

  return (
    <View>
      {/* <ScrollView style={(flex = 1)}> */}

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

      {/* </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  topControl: {
    // height: 195,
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
  },
  titleLeft: {
    color: '#101010',
    width: 90,
    marginRight: 10,
    fontSize: 14,

  },
  titleRight: {
    color: '#101010',
    fontSize: 14,
  },
  contain: {
    minHeight: 35,
    marginLeft: 40,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderLeftWidth: 1,
    borderColor: '#E0E0E0',
    paddingLeft: 40,
    paddingTop: 4,
    paddingRight: 56,
  },
  containLeft: { marginLeft: 19 },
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
    marginBottom: 50,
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
