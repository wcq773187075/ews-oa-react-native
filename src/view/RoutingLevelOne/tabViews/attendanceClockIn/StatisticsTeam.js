// 考勤打卡-统计
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Toast from 'react-native-toast-hybrid';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ExpandableCalendar, CalendarProvider } from 'react-native-calendars';
import { Dimensions, StatusBar } from 'react-native';
import { LocaleConfig } from 'react-native-calendars';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PieChart } from 'react-native-svg-charts';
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
  subMonths,
  addMonths,
} from 'date-fns';
import {
  getDateAreaClockStatistics,
  getDayClockRecord,
  getStatPersonByDay,
  getStatPersonBySummary,
  getStatTeamCanlader,
  getStatTeamByDay,
  getStatTeamSummaryByRange,
} from '../../../../request/api/attendanceClockIn';
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../../../Storage';
import { el } from 'date-fns/locale';

const RingChart = ({ normal, abnormal, type }) => {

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
    let normalCount = normal
    let abnormalCount = abnormal
    if (!normal && !abnormal) {
      normalCount = 1
      abnormalCount = 1
    }
    setData([
      {
        key: 2,
        value: normalCount,
        svg: { fill: '#007af6' },
        arc: { cornerRadius: 5 },
      },
      {
        key: 1,
        value: abnormalCount,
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
        <Text style={{ fontSize: 13, color: '#007AF6' }}>正常{type}数：{normal}</Text>
        <Text style={{ fontSize: 13, color: '#FF6D6D', marginTop: 5 }}>
          异常{type}数：{abnormal}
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

// 日统计
const DailyStatistics = ({ }) => {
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
  const [userInfoDetail,setUserInfoDetail] =useState({});

  const [pageInfo, setPageInfo] = useState({
    applyStat: {
      businessTripCount: 0,
      cardReplaceCount: 0,
      leaveCount: 0,
      outsideCount: 0
    },
    clockInStat: {
      abnormalCount: 0,
      abnormalDate: 0,
      earlyCount: 0,
      lateCount: 0,
      missingCount: 0,
      normalCount: 0,
      normalDate: 0,
      outOfRangeCount: 0
    }
  });
  /**
   * 请求日统计数据
   */
  const initUser = async () => {
    let userInfoDetail = await Storage.get('userInfo')
    setUserInfoDetail(userInfoDetail);
  }
  const fetchDayStatic = async date => {
    setLoading(true);
    // setClockInfoList([]);
    // setWorkHours('');
  
    let userId = userInfoDetail.id
    const newRes = await getStatTeamByDay(date)
    if (newRes.data.success) {
      console.log('输出：', newRes.data.data);
      setPageInfo(newRes.data.data)
    }
    setLoading(false);
    console.log('date:', date);
    console.log(format(date, 'yyyy-MM'));
    const res = await getStatTeamCanlader(format(date, 'yyyy-MM'),userId);
    console.log('1234456:====', res.data.data);
   
    if (res.data.success) {
      let resData = res.data.data
      // resData
      // const trueProperties = resData.keys(obj).filter(key => obj[key] === true);
      // const falseProperties = resData.keys(obj).filter(key => obj[key] === false);
      let falseDays = Object.keys(resData)
      let dates = {}
      falseDays.forEach(item => {
        if (resData[item]) {
          dates[item] = { marked: true, dotColor: '#007af6' };
        } else {
          dates[item] = { marked: true, dotColor: '#ff3e3e' }
        }
      })
      setMarkedDates({ ...dates });
    } else {
      Toast.error(res.data.msg);
    }
  };

  /**
   * 初始化日统计
   */
  const initPage = async () => {
    const currentDate = new Date();
    const formattedCurrentDate = format(currentDate, 'yyyy-MM-dd');
    console.log('当前日期：', formattedCurrentDate);
    setSelected(formattedCurrentDate);
  };

  // 初始化
  useEffect(()=>{
    if(userInfoDetail.id){
      initPage();
    }
  },[userInfoDetail.id]);

  // 初始化
  useEffect(() => {
    initUser();
  }, []);

 // 最大日期为当前日期
 const [currentDate, setCurrentDate] = useState(
  format(new Date(), 'yyyy-MM-dd'),
);
// 是否展示向右的箭头
const [isDisableArrowRight, setIsDisableArrowRight] = useState(false)
const dateChange = (e) => {
  console.log('日期更改', e)
  setSelected(e)
}
const monthChange = (e) => {
  console.log('月份更改', e)
}
const [isOpen, setIsOpen] = useState(false)
const getWeekNumber = (myDate) => {
  // 获取当前日期
  const now = new Date(myDate);

  // 获取当前年的第一天
  const startOfYear = new Date(now.getFullYear(), 0, 1);

  // 调整到周一（如果1月1日不是周一）
  const dayOfWeek = startOfYear.getDay() || 7; // 如果是周日，则视为7
  startOfYear.setDate(startOfYear.getDate() + (1 - dayOfWeek));

  // 计算今天与今年第一天之间的天数差
  const diffDays = (now - startOfYear) / 86400000; // 毫秒转天

  // 计算今天是今年的第几周
  const weekNumber = Math.ceil(diffDays / 7) + (startOfYear.getDay() > 4 ? 1 : 0);
  console.log('当前日所在周：---------', weekNumber)
  return weekNumber;
}

const getYear = (myDate) => {
  const currentYear = new Date(myDate).getFullYear();
  console.log('输出当前年份:---------', currentYear); // 输出当前年份
  return currentYear
}
useEffect(() => {
  if (isOpen) {
    console.log('展开状态',selected)
    if (selected) {
      if (format(new Date(), 'yyyy-MM') == format(new Date(selected), 'yyyy-MM')) {
        setIsDisableArrowRight(true)
      } else {
        setIsDisableArrowRight(false)
      }
    }
  } else {
    console.log('关闭状态',selected)
    if (selected) {
      let currentDayWeek = getWeekNumber(new Date())
      let currentDayYear = getYear(new Date())
      let selectedDayWeek = getWeekNumber(selected)
      let selectedDayYear = getYear(selected)
      if (currentDayYear == selectedDayYear) {
        if (selectedDayWeek < currentDayWeek) {
          setIsDisableArrowRight(false)
        } else {
          setIsDisableArrowRight(true)
        }
      } else if (currentDayYear > selectedDayYear) {
        setIsDisableArrowRight(false)
      } else {
        setIsDisableArrowRight(true)
      }
    }
    // if (selected) {
    //   let sevenDaysInMilliseconds = 7 * 24 * 60 * 60 * 1000; // 7天 * 24小时/天 * 60分钟/小时 * 60秒/分钟 * 1000毫秒/秒
    //   if (new Date(selected).getTime() + sevenDaysInMilliseconds > new Date().getTime()) {
    //     setIsDisableArrowRight(true)
    //   } else {
    //     setIsDisableArrowRight(false)
    //   }
    // }
  }
}, [selected, isOpen])


useEffect(()=>{
  // if (isBefore(new Date(selected), new Date())) {
  //   setIsShowRecord(true);
  // } else {
  //   setIsShowRecord(false);
  // }

  if(selected){
    fetchDayStatic(selected);
  }
},[selected])

  const navigation = useNavigation();

  // 跳转到明细详情页面,routeName
  const goClockDetails = (tabName, clockType, jiaQinType) => {
    let dateArea = selected
    let dateOrRangeType = "date"
    navigation.navigate('ClockDetailsTeam', {
      dateArea,
      tabName,
      clockType,
      jiaQinType,
      dateOrRangeType
    });
  };
  return (
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>
      <View>
      <CalendarProvider date={currentTime}
          onDateChanged={(e) => { dateChange(e) }}
          onMonthChange={(e) => { monthChange(e.dateString) }}
        >
          <ExpandableCalendar
            theme={theme}
            disablePan={false} //是否禁用平移手势并关闭日历的打开和关闭（initialPosition 将持续存在）
            initialPosition={'closed'}//默认是关闭的，收起的.'closed'、'open'
            hideKnob={false}//隐藏展开、关闭按钮
            disableWeekScroll={true}//是否禁用关闭位置的周滚动
            closeOnDayPress={false}//是否在按日新闻时关闭日历
            futureScrollRange={0}//可查看未来月份数
            maxDate={currentDate} //最大日期                    
            firstDay={1}// 一周从星期一开始
            markedDates={markedDates}//必须标记的日期集合
            hideExtraDays={false}//是否在月份页面中隐藏其他月份的天数
            disableMonthChange={true}//是否在点击其他月份的天数时禁用更改月份（当 hideExtraDays 为 false 时）
            enableSwipeMonths={false}//是否在月份之间滑动的选项----不好使
            showScrollIndicator={false} //是否启用或禁用垂直/水平滚动指示器
            onCalendarToggled={(e) => { console.log('打开或者关闭', e); setIsOpen(e) }}
            // onDayPress={handleDayPress}//在日间按下执行的处理程序
            disableArrowLeft={false} //是否禁用向左箭头
            disableArrowRight={isDisableArrowRight}//是否禁用向右箭头
            // onPressArrowLeft={() => handleMonthChange('left')}
            // onPressArrowRight={() => handleMonthChange('right')}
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
          <View>
            {/* 上下班打卡 */}
            <View style={stylesMonthlyStatistics.clockContain}>
              <TouchableOpacity
                style={stylesMonthlyStatistics.clockTop}
                onPress={() => {
                  goClockDetails('上下班打卡', "all", "all");
                }}>
                <Text style={{ color: '#101010' }}>上下班打卡</Text>
                <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                  {'\ue6ea'}
                </Text>
              </TouchableOpacity>
              {/* 中间的环形图 */}
              <View style={stylesMonthlyStatistics.clockCircle}>
                <View style={{ width: 240, height: 240 }}>
                  <RingChart
                    normal={pageInfo.clockInStat.normalUsers}
                    abnormal={pageInfo.clockInStat.abnormalUsers} type='人'></RingChart>
                </View>
              </View>
              {/* 底部统计 */}
              <View style={stylesMonthlyStatistics.clockStatic}>
                <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "late", "all"); }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {pageInfo.clockInStat.lateUsers}
                    </Text>
                    <Text style={{ color: '#888888' }}>迟到/人</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "early", "all"); }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {pageInfo.clockInStat.earlyUsers}
                    </Text>
                    <Text style={{ color: '#888888' }}>早退/人</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "missing", "all"); }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {pageInfo.clockInStat.missingUsers}
                    </Text>
                    <Text style={{ color: '#888888' }}>缺卡/人</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "outOfRange", "all"); }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {pageInfo.clockInStat.outOfRangeUsers}
                    </Text>
                    <Text style={{ color: '#888888' }}>范围外/人</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* 假勤/人 */}
            <View style={stylesMonthlyStatistics.rest}>
              {/* 标题 */}
              <TouchableOpacity
                style={stylesMonthlyStatistics.restTop}
                onPress={() => {
                  goClockDetails('假勤', 'all', 'all');
                }}>
                <Text style={{ color: '#101010' }}>假勤/人</Text>
                <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                  {'\ue6ea'}
                </Text>
              </TouchableOpacity>
              {/* 内容 */}
              <View style={stylesMonthlyStatistics.restContent}>
                <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "leave"); }}>
                  <View style={stylesMonthlyStatistics.restContentItem}>
                    <Text style={{ color: '#101010' }}>
                      {pageInfo.applyStat.leaveCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>请假</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "replaceCard"); }}>
                  <View style={stylesMonthlyStatistics.restContentItem}>
                    <Text style={{ color: '#101010' }}>
                      {pageInfo.applyStat.cardReplaceCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>补卡</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "businessTrip"); }}>
                  <View style={stylesMonthlyStatistics.restContentItem}>
                    <Text style={{ color: '#101010' }}>
                      {pageInfo.applyStat.businessTripCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>出差</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "outside"); }}>
                  <View style={stylesMonthlyStatistics.restContentItem}>
                    <Text style={{ color: '#101010' }}>
                      {pageInfo.applyStat.outsideCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>外勤</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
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
  const [userInfoDetail,setUserInfoDetail] =useState({});
  // 页面详情信息
  const [pageInfo, setPageInfo] = useState({
    applyStat: {
      businessTripCount: 0,
      cardReplaceCount: 0,
      leaveCount: 0,
      outsideCount: 0
    },
    clockInStat: {
      abnormalCount: 0,
      abnormalDate: 0,
      abnormalUsers: 0,
      earlyCount: 0,
      earlyUsers: 0,
      lateCount: 0,
      missingCount: 0,
      missingUsers: 0,
      normalCount: 0,
      normalDate: 0,
      normalUsers: 0,
      outOfRangeCount: 0,
      outOfRangeUsers: 0,
    }
  });

  // 展示在顶部的月或周
  const [showMonth, setShowMonth] = useState('');

  // 点击左侧按钮
  const onPressLeft = () => {
    console.log("向左")
    if (type == 'monthly') {
      console.log('showMonth', showMonth)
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
      fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
    } else if (type == 'weekly') {
      console.log('打印：---',);
      console.log(showMonth.split('~')[0]);
      console.log('输出：', getPreWeekDateArea(showMonth.split('~')[0]))
      setShowMonth(getPreWeekDateArea(showMonth.split('~')[0]));
      fetchDateAreaStatic(
        getPreWeekDateArea(showMonth.split('~')[0]).replace(/\-/g, '.')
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
      const date = year + '.' + month;
      setShowMonth(date);
      console.log('月份-----------', getMonthDateArea(date).replace(/\-/g, '.'))
      fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
    } else if (type == 'weekly') {
      setShowMonth(getNextWeekDateArea(showMonth.split('~')[0]));
      fetchDateAreaStatic(
        getNextWeekDateArea(showMonth.split('~')[0]).replace(/\-/g, '.'),
      );
    }
  };
  const navigation = useNavigation();

  // 跳转到明细详情页面,routeName
  const goClockDetails = (tabName, clockType, jiaQinType) => {
    let dateArea;
    let dateOrRangeType = ""
    if (type == 'weekly') {
      dateArea = showMonth;
      dateOrRangeType = 'weekly'
    } else if (type == 'monthly') {
      console.log('showMonth:---', showMonth)
      dateArea = getMonthDateArea(showMonth).replace(/\-/g, '.');
      dateOrRangeType = "monthly"
    }
    console.log("跳转打印的时间：", dateArea)
    navigation.navigate('ClockDetailsTeam', {
      dateArea,
      tabName,
      clockType,
      jiaQinType,
      dateOrRangeType
    });
  };

  useEffect(() => {
    if (type == 'weekly') {
      setShowMonth('2024.01.01~2024.01.07');
    } else if (type == 'monthly') {
      setShowMonth('2024.01');
    }
  }, [type]);

  /**
   * 请求某个时间范围的数据
   */
  const initUser = async () => {
    let userInfoDetail = await Storage.get('userInfo')
    setUserInfoDetail(userInfoDetail);
  }
  const fetchDateAreaStatic = async dateArea => {
    setLoading(true);
    // let userId = userInfoDetail.id
    console.log('111----', dateArea)
    const res = await getStatTeamSummaryByRange(
      dateArea
    );
    console.log("res", res);
    setLoading(false);

    if (res.data.success) {
      console.log('周统计详情:', res.data.data)
      setPageInfo(res.data.data);
    } else {
      setPageInfo({
        applyStat: {
          businessTripCount: 0,
          cardReplaceCount: 0,
          leaveCount: 0,
          outsideCount: 0
        },
        clockInStat: {
          abnormalCount: 0,
          abnormalDate: 0,
          abnormalUsers: 0,
          earlyCount: 0,
          earlyUsers: 0,
          lateCount: 0,
          missingCount: 0,
          missingUsers: 0,
          normalCount: 0,
          normalDate: 0,
          normalUsers: 0,
          outOfRangeCount: 0,
          outOfRangeUsers: 0,
        }
      });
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
    console.log('dateRange-------', dateRange)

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
   * 获取某一天的上个周的日期范围
   * date  yyyy.MM.dd
   */
  const getPreWeekDateArea = date => {
    const currentDate = new Date(date.replace(/\./g, '-')); // 当前日期，可以根据实际情况使用
    console.log('currentDate', currentDate)
    // 获取当前日期所在周的上一个周的开始日期和结束日期
    const previousWeekStartDate = startOfWeek(subWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日
    const previousWeekEndDate = endOfWeek(subWeeks(currentDate, 1), {
      weekStartsOn: 1,
    }); // 周一为一周的起始日
    console.log('previousWeekEndDate', previousWeekEndDate)
    // 格式化上一个周的日期范围（从周一到周日）
    const formattedPreviousWeekRange = `${format(
      previousWeekStartDate,
      'yyyy.MM.dd',
    )}~${format(previousWeekEndDate, 'yyyy.MM.dd')}`;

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
      'yyyy.MM.dd',
    )}~${format(nextWeekEndDate, 'yyyy.MM.dd')}`;

    return formattedNextWeekRange;
  };

  /**
   * 初始化页面
   */
  const initPage = async () => {
    const currentDate = new Date();
    let formattedDate;
    if (type == 'monthly') {
      formattedDate = format(currentDate, 'yyyy.MM');
      setShowMonth(formattedDate);
      fetchDateAreaStatic(getMonthDateArea(formattedDate).replace(/\-/g, '.'));
    } else if (type == 'weekly') {
      setShowMonth(getWeekDateArea(new Date()));
      fetchDateAreaStatic(getWeekDateArea(new Date()).replace(/\-/g, '.'));
    }
  };


  // 初始化
  useEffect(()=>{
    if(userInfoDetail.id){
      initPage();
    }
  },[userInfoDetail.id]);

  // 初始化
  useEffect(() => {
    initUser();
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
          {/* <Text style={{ fontFamily: 'iconfont' }}>{'\ue6ea'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6ea'}</Text></View>
        </TouchableOpacity>
      );
    } else {
      return (
        <View>
          <Text style={{ fontFamily: 'iconfont', color: 'transparent' }}>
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
          {/* <Text style={{ fontFamily: 'iconfont' }}>{'\ue6e5'}</Text> */}
          <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
        </TouchableOpacity>

        <Text style={{ color: '#101010' }}>{showMonth}</Text>
        {getRightArrow()}
      </View>

      {loading ? (
        <ActivityIndicator
          animating={true}
          style={{ marginTop: 80 }}
          color="#337df4"
          size="large"
        />
      ) : (
        <View>
          {/* 上下班打卡 */}
          <View style={stylesMonthlyStatistics.clockContain}>
            <TouchableOpacity
              style={stylesMonthlyStatistics.clockTop}
              onPress={() => { goClockDetails('上下班打卡', "all", "all"); }
              }>
              <Text style={{ color: '#101010' }}>上下班打卡</Text>
              <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                {'\ue6ea'}
              </Text>
            </TouchableOpacity>
            {/* 中间的环形图 */}
            <View style={stylesMonthlyStatistics.clockCircle}>
              <View style={{ width: 240, height: 240 }}>
                <RingChart
                  normal={pageInfo.clockInStat.normalUsers}
                  abnormal={pageInfo.clockInStat.abnormalUsers} type='人'></RingChart>
              </View>
            </View>
            {/* 底部统计 */}
            <View style={stylesMonthlyStatistics.clockStatic}>
              <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "late", "all"); }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>
                    {pageInfo.clockInStat.lateUsers}
                  </Text>
                  <Text style={{ color: '#888888' }}>迟到/人</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "early", "all"); }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>
                    {pageInfo.clockInStat.earlyUsers}
                  </Text>
                  <Text style={{ color: '#888888' }}>早退/人</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "missing", "all"); }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>
                    {pageInfo.clockInStat.missingUsers}
                  </Text>
                  <Text style={{ color: '#888888' }}>缺卡/人</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('上下班打卡', "outOfRange", "all"); }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>
                    {pageInfo.clockInStat.outOfRangeUsers}
                  </Text>
                  <Text style={{ color: '#888888' }}>范围外/人</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* 假勤/次 */}
          <View style={stylesMonthlyStatistics.rest}>
            {/* 标题 */}
            <TouchableOpacity
              style={stylesMonthlyStatistics.restTop}
              onPress={() => { goClockDetails('假勤', "all", "all"); }}>
              <Text style={{ color: '#101010' }}>假勤/人</Text>
              <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                {'\ue6ea'}
              </Text>
            </TouchableOpacity>
            {/* 内容 */}
            <View style={stylesMonthlyStatistics.restContent}>
              <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "leave"); }}>
                <View style={stylesMonthlyStatistics.restContentItem}>
                  <Text style={{ color: '#101010' }}>
                    {pageInfo.applyStat.leaveCount}
                  </Text>
                  <Text style={{ color: '#888888' }}>请假</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "replaceCard"); }}>
                <View style={stylesMonthlyStatistics.restContentItem}>
                  <Text style={{ color: '#101010' }}>
                    {pageInfo.applyStat.cardReplaceCount}
                  </Text>
                  <Text style={{ color: '#888888' }}>补卡</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "businessTrip"); }}>
                <View style={stylesMonthlyStatistics.restContentItem}>
                  <Text style={{ color: '#101010' }}>
                    {pageInfo.applyStat.businessTripCount}
                  </Text>
                  <Text style={{ color: '#888888' }}>出差</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { goClockDetails('假勤', "all", "outside"); }}>
                <View style={stylesMonthlyStatistics.restContentItem}>
                  <Text style={{ color: '#101010' }}>
                    {pageInfo.applyStat.outsideCount}
                  </Text>
                  <Text style={{ color: '#888888' }}>外勤</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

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
        lazy: true,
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
    width: 80,
    marginRight: 10,
    fontSize: 14,
    textAlign: 'center'
  },
  titleRight: {
    color: '#101010',
    fontSize: 14,
  },
  tagBox: {
    backgroundColor: "#EBF5FF",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 3,
    marginLeft: 5
  },
  tagItem: {
    fontSize: 10,
    color: '#007AF6'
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
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 40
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
    minHeight: 60,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginBottom: 15,
    paddingHorizontal: 15
  },
  restContentItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    paddingLeft: 15,
    paddingRight: 15,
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
