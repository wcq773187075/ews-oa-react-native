// 部门工时报表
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
} from 'date-fns';
import {
  getStatPersonBySummary,
  getStatPersonCanlader,
} from '../../../request/api/attendanceClockIn';
import {
  getDeparmentPersonsStatics,
  getDeparmentPersonsStaticsMonth,
} from '../../../request/api/workHour';
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../../Storage';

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
    let normalCount = normal;
    let abnormalCount = abnormal;
    if (!normal && !abnormal) {
      normalCount = 1;
      abnormalCount = 1;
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
        <Text style={{ fontSize: 13, color: '#007AF6' }}>
          正常{type}数：{normal}
        </Text>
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
  const [isShowRecord, setIsShowRecord] = useState(false); //是否展示下边的统计，超过当前日期不展示
  // 日历上的标记
  const [markedDates, setMarkedDates] = useState({});
  const [currentTime, setCurrentTime] = useState(
    format(new Date(), 'yyyy-MM-dd'),
  );
  /**
   * 点击日：此方法无需调用
   */
  const handleDayPress = day => {
    return;
  };
  /**
   * 切换月：此方法无需调用
   */
  const handleMonthChange = type => {
    // 给定日期
    if (type == 'left') {
      // 上个月的日期
    } else {
      // 下个月的日期
    }
  };

  const theme = {
    selectedDayBackgroundColor: '#357ef7', // 选中日期的背景颜色
    dotColor: 'white', // 底部小点的颜色
    selectedDotColor: 'white', // 选中日期的底部小点颜色
    arrowColor: '#999999', // 左右切换按钮的颜色
    textDayFontSize: 14,
    textMonthFontSize: 14,
  };

  const [loading, setLoading] = useState(false);
  const [userInfoDetail, setUserInfoDetail] = useState({});
  // 处理统计的日历和底部统计图的数据
  const handleStaticAndCalenderData = async (data, date) => {
    // 1、因为返回的是整个月的，所以要截取到今天之前的数组。
    let currentDate = format(date, 'yyyy-MM-dd');
    // let filteredData = data.filter(item => item.date <= currentDate);
    let filteredData = data;
    // 2、找到今天的底部统计数据，渲染上。
    let currentData = filteredData.find(item => {
      return item.date == currentDate;
    });
    if (currentData) {
      setBottomStatics(currentData.detail);
    } else {
      // Toast.error('未找到当天的统计数据')
      setBottomStatics({
        unAuditCount: 0, //待审
        refillCount: 0, //补录
        lackCount: 0, //缺失
        normal: 0, //正常人数
        unnormal: 0, //异常人数
      });
    }
    // 3、处理顶部日历的数据
    // let resData = filteredData
    // let falseDays = Object.keys(resData);
    // falseDays.forEach(item => {
    //   if (resData[item]) {
    //     dates[item] = {marked: true, dotColor: '#007af6'};
    //   } else {
    //     dates[item] = {marked: true, dotColor: '#ff3e3e'};
    //   }
    // });

    let dates = {};
    filteredData.forEach(item => {
      if (item.status == 'unnormal') {
        dates[item.date] = { marked: true, dotColor: '#ff3e3e' };
      } else {
        dates[item.date] = { marked: true, dotColor: '#007af6' };
      }
    });

    let todayFormat = format(new Date(), 'yyyy-MM-dd')

    setMarkedDates({ ...dates, [todayFormat]: { disableTouchEvent: true }, });
  };
  /**
   * 请求日统计数据（监听selected变化）
   */
  const fetchDayStatic = async date => {
    setLoading(true);
    const resStatic = await getDeparmentPersonsStatics(format(date, 'yyyy-MM'));
    setLoading(false);
    // 获取日统计底部统计数据
    if (resStatic.data.success) {
      handleStaticAndCalenderData(resStatic.data.data, date);
    } else {
      Toast.error(resStatic.data.msg);
    }
  };

  /**
   * 初始化日统计
   */
  const initUser = async () => {
    let userInfoDetail = await Storage.get('userInfo');
    setUserInfoDetail(userInfoDetail);
  };
  const initPage = async () => {
    const currentDate = new Date();
    const previousDate = subDays(currentDate, 1);

    const formattedCurrentDate = format(previousDate, 'yyyy-MM-dd');
    setSelected(formattedCurrentDate);
  };
  useEffect(() => {
    if (userInfoDetail.id) {
      initPage();
    }
  }, [userInfoDetail.id]);

  // 初始化
  useEffect(() => {
    initUser();
  }, []);

  // 获取前一天日期
  const getPreviousDay = () => {
    // 获取当前日期
    const currentDate = new Date();

    // 使用 date-fns 的 subDays 函数获取前一天的日期
    const previousDate = subDays(currentDate, 1);

    // 使用 format 函数将日期格式化为 'yyyy-MM-dd' 格式
    const formattedDate = format(previousDate, 'yyyy-MM-dd');

    return formattedDate;
  };
  // 最大日期为当前日期
  const [currentDate, setCurrentDate] = useState(getPreviousDay());

  // 是否展示向右的箭头
  const [isDisableArrowRight, setIsDisableArrowRight] = useState(false);
  const dateChange = e => {
    setSelected(e);
  };
  const monthChange = e => {
    // 重新请求日历渲染
  };
  const [isOpen, setIsOpen] = useState(false);

  const getWeekNumber = myDate => {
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
    const weekNumber =
      Math.ceil(diffDays / 7) + (startOfYear.getDay() > 4 ? 1 : 0);
    return weekNumber;
  };

  const getYear = myDate => {
    const currentYear = new Date(myDate).getFullYear();
    return currentYear;
  };

  useEffect(() => {
    if (isOpen) {
      if (selected) {
        if (
          format(new Date(), 'yyyy-MM') == format(new Date(selected), 'yyyy-MM')
        ) {
          setIsDisableArrowRight(true);
        } else {
          setIsDisableArrowRight(false);
        }
      }
    } else {
      if (selected) {
        let currentDayWeek = getWeekNumber(new Date());
        let currentDayYear = getYear(new Date());
        let selectedDayWeek = getWeekNumber(selected);
        let selectedDayYear = getYear(selected);
        if (currentDayYear == selectedDayYear) {
          if (selectedDayWeek < currentDayWeek) {
            setIsDisableArrowRight(false);
          } else {
            setIsDisableArrowRight(true);
          }
        } else if (currentDayYear > selectedDayYear) {
          setIsDisableArrowRight(false);
        } else {
          setIsDisableArrowRight(true);
        }
      }
    }
  }, [selected, isOpen]);

  useEffect(() => {
    if (isBefore(new Date(selected), new Date())) {
      setIsShowRecord(true);
    } else {
      setIsShowRecord(false);
    }

    if (selected) {
      fetchDayStatic(selected);
    }
  }, [selected]);
  // 展开时：当前月份 == 选中月份，右击按钮隐藏
  // 关闭时：当前日期 < 选中日期，右击按钮隐藏

  // 底部统计数据
  const [bottomStatics, setBottomStatics] = useState({
    unAuditCount: 0, //待审
    refillCount: 0, //补录
    lackCount: 0, //缺失
    normal: 0, //正常人数
    unnormal: 0, //异常人数
  });
  const navigation = useNavigation();

  return (
    <ScrollView style={{ flex: 1 }}>
      <View>
        <CalendarProvider
          date={currentDate}
          onDateChanged={e => {
            dateChange(e);
          }}
          onMonthChange={e => {
            monthChange(e.dateString);
          }}>
          <ExpandableCalendar
            disableAllTouchEventsForDisabledDays={true}
            theme={theme}
            disablePan={false} //是否禁用平移手势并关闭日历的打开和关闭（initialPosition 将持续存在）
            initialPosition={'closed'} //默认是关闭的，收起的.'closed'、'open'
            hideKnob={false} //隐藏展开、关闭按钮
            disableWeekScroll={true} //是否禁用关闭位置的周滚动
            closeOnDayPress={false} //是否在按日新闻时关闭日历
            futureScrollRange={0} //可查看未来月份数
            maxDate={currentDate} //最大日期
            firstDay={1} // 一周从星期一开始
            markedDates={markedDates} //必须标记的日期集合
            hideExtraDays={false} //是否在月份页面中隐藏其他月份的天数
            disableMonthChange={true} //是否在点击其他月份的天数时禁用更改月份（当 hideExtraDays 为 false 时）
            enableSwipeMonths={false} //是否在月份之间滑动的选项----不好使
            showScrollIndicator={false} //是否启用或禁用垂直/水平滚动指示器
            onCalendarToggled={e => {
              setIsOpen(e);
            }}
            // onDayPress={handleDayPress}//在日间按下执行的处理程序
            disableArrowLeft={false} //是否禁用向左箭头
            disableArrowRight={isDisableArrowRight} //是否禁用向右箭头
            // onPressArrowLeft={() => handleMonthChange('left')}
            // onPressArrowRight={() => handleMonthChange('right')}
            renderArrow={direction =>
              direction === 'left' ? (
                <View style={{ paddingHorizontal: 7 }}><Text style={{ fontFamily: 'iconfont', color: '#101010', fontSize: 18 }}>{'\ue6e5'}</Text></View>
              ) : (
                <View style={{ paddingHorizontal: 7 }}><Text style={{ fontFamily: 'iconfont', color: '#101010', fontSize: 18 }}>{'\ue6ea'}</Text></View>
              )
            }
            renderHeader={date => <View><Text style={{ color: '#010101' }}>{format(date, 'yyyy年MM月')}</Text></View>}
          />
        </CalendarProvider>
        {/* 记录 */}
        {/* 部门人员工时统计 */}
        {loading ? (
          <ActivityIndicator
            animating={true}
            style={{ marginTop: 80 }}
            color="#337df4"
            size="large"
          />
        ) : (
          <View style={{ marginHorizontal: 10 }}>
            <View
              style={[
                stylesMonthlyStatistics.clockContain,
                { marginBottom: 0, marginHorizontal: 0 },
              ]}>
              <TouchableOpacity
                style={stylesMonthlyStatistics.clockTop}
                onPress={() => {
                  const selectedDate = new Date(selected);
                  const currentDate = new Date();
                  if (isAfter(selectedDate, currentDate) || selectedDate.toDateString() === currentDate.toDateString()) {
                    Toast.info('当天无统计数据')
                    return
                  }
                  navigation.navigate('DepartmentaPersonlHours', {
                    type: 'day',
                    date: selected,
                  });
                }}>
                <Text style={{ color: '#101010' }}>部门人员工时统计</Text>
                <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                  {'\ue6ea'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ backgroundColor: 'white' }}>
              {/* 中间的环形图 */}
              <View style={stylesMonthlyStatistics.clockCircle}>
                <View style={{ width: 240, height: 240 }}>
                  <RingChart
                    normal={bottomStatics.normal}
                    abnormal={bottomStatics.unnormal}
                    type="人"></RingChart>
                </View>
              </View>
              {/* 底部统计 */}
              <View style={stylesMonthlyStatistics.clockStatic}>
                <TouchableOpacity onPress={() => { }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {bottomStatics.lackCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>缺失/次</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {bottomStatics.refillCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>补录/次</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { }}>
                  <View style={stylesMonthlyStatistics.clockStaticItem}>
                    <Text style={{ color: '#FF6D6D' }}>
                      {bottomStatics.unAuditCount}
                    </Text>
                    <Text style={{ color: '#888888' }}>待审/次</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* 底部留白 */}
        <View style={{ height: 50 }}></View>
      </View>
    </ScrollView>
  );
};

function MonthlyOrWeeklyStatistics({ type, toggleLoadingVisible, route }) {
  // clockType: all,late,early,missing,outOfRange
  //  jiaQinType: all,leave,outside,businessTrip,replaceCard

  const [clockType, setClockType] = useState('all');
  const [jiaQinType, setJiaQinType] = useState('all');

  const [loading, setLoading] = useState(false);
  const [userInfoDetail, setUserInfoDetail] = useState({});
  // 页面详情信息
  const [pageInfo, setPageInfo] = useState({
    unAuditCount: 0, //待审
    refillCount: 0, //补录
    lackCount: 0, //缺失
    normal: 0, //正常人数
    unnormal: 0, //异常人数
  });

  // 展示在顶部的月或周
  const [showMonth, setShowMonth] = useState('');
  useEffect(() => {
    if (showMonth) {
      fetchDateAreaStatic();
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
    fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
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
    fetchDateAreaStatic(getMonthDateArea(date).replace(/\-/g, '.'));
  };
  const navigation = useNavigation();

  /**
   * 请求某个时间范围的数据
   */
  const fetchDateAreaStatic = async () => {
    let date = showMonth.replace(/\./g, '-');
    setLoading(true);
    const res = await getDeparmentPersonsStaticsMonth(date);
    setLoading(false);

    if (res.data.success) {
      setPageInfo(res.data.data);
    } else {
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
          <View style={{ paddingHorizontal: 7 }}><Text style={{ fontFamily: 'iconfont', color: '#101010', fontSize: 18 }}>{'\ue6ea'}</Text></View>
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

  // const toClockRecordList = ()=>{
  //   navigation.navigate()
  // }
  return (
    <ScrollView>
      {/* 顶部月份切换 */}
      <View style={stylesMonthlyStatistics.top}>
        <TouchableOpacity
          onPress={() => {
            onPressLeft();
          }}>
          {/* <Text style={{fontFamily: 'iconfont'}}>{'\ue6e5'}</Text> */}
          <View style={{ paddingHorizontal: 7 }}><Text style={{ fontFamily: 'iconfont', color: '#101010', fontSize: 18 }}>{'\ue6e5'}</Text></View>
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
          {/* 部门人员工时统计 */}
          <View style={[stylesMonthlyStatistics.clockContain]}>
            <TouchableOpacity
              style={stylesMonthlyStatistics.clockTop}
              onPress={() => {
                navigation.navigate('DepartmentaPersonlHours', {
                  type: 'month',
                  date: showMonth,
                });
              }}>
              <Text style={{ color: '#101010' }}>部门人员工时统计</Text>
              <Text style={{ fontFamily: 'iconfont', fontSize: 18 }}>
                {'\ue6ea'}
              </Text>
            </TouchableOpacity>
            {/* 中间的环形图 */}
            <View style={stylesMonthlyStatistics.clockCircle}>
              <View style={{ width: 240, height: 240 }}>
                <RingChart
                  normal={pageInfo.normal}
                  abnormal={pageInfo.unnormal}
                  type="天"></RingChart>
              </View>
            </View>
            {/* 底部统计 */}
            <View style={stylesMonthlyStatistics.clockStatic}>
              <TouchableOpacity onPress={() => { }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>{pageInfo.lackCount}</Text>
                  <Text style={{ color: '#888888' }}>缺失/次</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>{pageInfo.refillCount}</Text>
                  <Text style={{ color: '#888888' }}>补录/次</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { }}>
                <View style={stylesMonthlyStatistics.clockStaticItem}>
                  <Text style={{ color: '#FF6D6D' }}>
                    {pageInfo.unAuditCount}
                  </Text>
                  <Text style={{ color: '#888888' }}>待审/次</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <View style={{ height: 180 }}></View>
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
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('ProjectHoursChart');
        }}>
        <View style={styles.toTeamBox}>
          <View style={styles.toTeamTitleBox}>
            <Text style={styles.toTeamTitleIcon}>{'\ue82b'}</Text>
            <Text style={styles.toTeamTitle}>查看项目工时</Text>
          </View>
          <Text style={[styles.toTeamTitleIcon, { color: '#999', fontSize: 17 }]}>
            {'\ue66b'}
          </Text>
        </View>
      </TouchableOpacity>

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
  containLeft: { marginLeft: 15, fontSize: 13 },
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
    paddingHorizontal: 40,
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
    paddingHorizontal: 15,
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
