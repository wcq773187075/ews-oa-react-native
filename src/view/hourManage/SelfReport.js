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
    addDays,
    isMonday,
    isSunday,
    subMonths,
    addMonths,
  } from 'date-fns';
  
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../Storage';
import { apiPost } from '../../request/http';
import Api from '../../request/api/Api';
import ProjectHour from './ProjectHour';
  const statusBarHeight = StatusBar.currentHeight || 0;
  const screenHeight = Dimensions.get('window').height - statusBarHeight;
  const TopTab = createMaterialTopTabNavigator();

  function MonthHour({ }) {
    const [loading, setLoading] = useState(false);
    const [userInfoDetail, setUserInfoDetail] = useState({});
  
    // 展示在顶部的月或周
    const [showMonth, setShowMonth] = useState('');
  
    // 点击左侧按钮
    const onPressLeft = () => {
        console.log("向左")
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
        fetchHour(getMonthDateArea(date));
    };
  
    /**
   * 请求某个时间范围的数据
   */
  const fetchHour = async dateArea => {
    setLoading(true);
    let userInfoDetail = await Storage.get('userInfo')
    let userId = userInfoDetail.id
    const param = {
        startTime: dateArea.start,
        endTime:dateArea.end
    }
    apiPost(Api.hour.self,param).then(res=>{
        if (res.data.success) {
            console.log('月度报表详情:', res.data.data)
            // setPageInfo(res.data.data);
            console.log('-----------------------'+JSON.stringify(res.data.data))
            setLoading(false)
        } else {
        
        Toast.error(res.data.msg);
        }
    })
    setLoading(false);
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
        fetchHour(getMonthDateArea(date));
    };
    const navigation = useNavigation();
  
  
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
      let obj = {};
      obj.start = formattedStartDate;
      obj.end = formattedEndDate;
      return obj;
    };
  
    /**
     * 初始化页面
     */
    const initUser = async () => {
      let userInfoDetail = await Storage.get('userInfo')
      setUserInfoDetail(userInfoDetail);
    }
    const initPage = async () => {
      const currentDate = new Date();
      let formattedDate;
      formattedDate = format(currentDate, 'yyyy.MM');
      setShowMonth(formattedDate);
      fetchHour(getMonthDateArea(formattedDate));
    };
    useEffect(() => {
      if (userInfoDetail.id) {
        initPage();
      }
    }, [userInfoDetail.id]);
  
    // 初始化
    useEffect(() => {
      initUser();
      setShowMonth('2024.01');
    }, []);
  
  
    // 右侧箭头
    const getRightArrow = () => {
      let isShow = true;
      const currentYearMonth = new Date().toISOString().slice(0, 7);
        if (showMonth.replace('.', '-') === currentYearMonth) {
            isShow = false;
        }
      if (isShow) {
        return (
          <TouchableOpacity
            onPress={() => {
              onPressRight();
            }}>
            <Text style={{ fontFamily: 'iconfont' }}>{'\ue6ea'}</Text>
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
            <Text style={{ fontFamily: 'iconfont' }}>{'\ue6e5'}</Text>
          </TouchableOpacity>
  
          <Text style={{ color: '#101010' }}>{showMonth}</Text>
          {getRightArrow()}
        </View>
        {loading&&<ActivityIndicator
          animating={true}
          style={{ marginTop: 80 }}
          color="#337df4"
          size="large"
        />}
        {/* <View style={{ height: 180 }}></View> */}
      </ScrollView>
    );
  }
  // 月统计
  function MonthlyStatistics() {
    return <MonthHour type="monthly"></MonthHour>;
  }
  // 顶部tab页
  function HomeMaterialTabs({ route,toggleLoadingVisible }) {
    return (
      <TopTab.Navigator
        screenOptions={{
          tabBarScrollEnabled: false,
          tabBarActiveTintColor: '#007EFF',
          tabBarInactiveTintColor: '#999',
          lazyPreloadDistance: 0,
          lazy: true,
        }}>
        <TopTab.Screen name="月度工时">
            {() => (
                <MonthlyStatistics
                initialParams={{ route }}
                toggleLoadingVisible={value => toggleLoadingVisible(value)}
                />
            )}
        </TopTab.Screen>

        <TopTab.Screen
          name="项目工时"
          initialParams={{ route }}
          component={ProjectHour}
        />
      </TopTab.Navigator>
    );
  }
  // 页面主体
  export default function SelfReport({ navigation, route }) {
    const [loading, setLoading] = useState(false);
    const toggleLoadingVisible = value => {
    //   setLoading(value)
    };
    useEffect(() => {
    }, [])
    return (
      <View>
        <View style={[styles.topControl, styles.bottomBox]}>
          <HomeMaterialTabs
            route={route}
            toggleLoadingVisible={value =>
              toggleLoadingVisible(value)
            }
            ></HomeMaterialTabs>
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
      backgroundColor: "#fff",
      marginVertical: 10,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 25
    },
    toTeamTitleBox: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between'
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
      fontWeight: '600'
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
      marginTop: 5
    },
    titleLeft: {
      color: '#101010',
      width: 80,
      marginRight: 10,
      fontSize: 16,
      textAlign: 'center',
      fontWeight: '600'
    },
    titleRight: {
      color: '#101010',
      fontSize: 16,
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
  