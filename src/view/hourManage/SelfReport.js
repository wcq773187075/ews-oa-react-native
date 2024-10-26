// 考勤打卡-统计
import {
    Text,
    View,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
  } from 'react-native';
  import { WebView } from 'react-native-webview';
  import Toast from 'react-native-toast-hybrid';
  import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
  import { Dimensions, StatusBar,FlatList } from 'react-native';
  import React, { useState, useEffect } from 'react';
  import { useNavigation } from '@react-navigation/native';
  import {
    format,
    startOfMonth,
    endOfMonth,
  } from 'date-fns';
  
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../Storage';
import { apiGet, BASE_URL } from '../../request/http';
import Api from '../../request/api/Api';
import SpliteLine from '../component/SpliteLine';
import { SafeAreaView } from 'react-native-safe-area-context';
import MyWebview from '../component/MyWebview';
  const statusBarHeight = StatusBar.currentHeight || 0;
  const screenHeight = Dimensions.get('window').height - statusBarHeight;
  const TopTab = createMaterialTopTabNavigator();


  function MonthHour({route}) {
    const [loading, setLoading] = useState(false);
    const [userInfoDetail, setUserInfoDetail] = useState({});
  
    // 展示在顶部的月或周
    const [showMonth, setShowMonth] = useState('');


    // 点击左侧按钮
    const onPressLeft = () => {
        console.log("向左")
        console.log('showMonth', showMonth)
        setLoading(true);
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
    let userInfoDetail = await Storage.get('userInfo')
    let userId = userInfoDetail.id
    await apiGet(Api.hour.self+'?date='+dateArea+'&userId='+userId).then(res=>{
        if (res.data.success) {
            setResultList(res.data.data)
            setLoading(false)
        } else {
          Toast.error(res.data.msg);
        }
    })
  };
    // 点击右侧按钮
    const onPressRight = () => {
      setLoading(true);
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
  
      const formattedStartDate = format(startOfMonthDate, 'yyyy-MM');
      return formattedStartDate;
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
      
      if(route&&route.params&&route.params.month){
        formattedDate=route.params.month;
      setShowMonth(route.params.month);
      }else{
        setShowMonth(formattedDate);
      }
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
      // setShowMonth('2024.01');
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
            hitSlop={{top:10,left:20,right:20,bottom:10}}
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
    const [resultList,setResultList] = useState([])
    const hourSupple = (date)=>{
      date = date.replace('月','-');
      date = date.replace('日','')
      const month = showMonth.substring(0,4)
      navigation.navigate('HourReport', {
        type: 'rewriteWorkingHours',
        date: month+'-'+date,
      });
    }    
    return (
      <ScrollView>
        {/* 顶部月份切换 */}
        <View style={stylesMonthlyStatistics.top}>
          <TouchableOpacity
            hitSlop={{top:10,left:20,right:20,bottom:10}}
            onPress={() => {
              onPressLeft();
            }}>
            <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
          </TouchableOpacity>
          <Text style={{ color: '#101010' }}>{showMonth}</Text>
          {getRightArrow()}
        </View>
        <SpliteLine/>
        {loading?(<ActivityIndicator
          animating={true}
          style={{ marginTop: 80 }}
          color="#337df4"
          size="large"
        />):(
        <SafeAreaView edges={['bottom']}>
          <ScrollView style={{backgroundColor: '#fff',marginBottom:50}}>
          {resultList
            ? resultList.map((item, index) => {
                return (
                  <View style={{paddingLeft:20,paddingRight:20}}>
                  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',height: 58,borderBottomWidth:1,borderColor:'#EAEAEA'}}>
                    <View style={{flexDirection:'row'}}>
                      <Text style={{fontSize: 15, color: '#101010'}} numberOfLines={1} ellipsizeMode="tail">
                        {item.date}-{item.workTime?'工作时长'+item.workTime:''}
                      </Text>
                      {(item.status=='休息'||item.status=='缺失(请假)')&&<Text style={{fontSize:15,color:'#101010'}}>{item.status}</Text>}
                      {item.status=='缺失'&&<Text style={{fontSize:15,color:'red'}}>{item.status}</Text>}
                      {/* {item.status=='请假'&&<Text style={{fontSize:15,color:'#101010'}}>{item.status}</Text>} */}
                      {item.status=='补录'&&<Text style={{fontSize:15,color:'#FF9900'}}>（{item.status}）</Text>}
                    </View>
                      {item.status=='缺失'&&<View><TouchableOpacity style={{marginRight:5,backgroundColor:'#007EFF',width:50,height:25,borderRadius:4,justifyContent:'center'}}
                        onPress={() => {
                          hourSupple(item.date);
                        }}>
                        <Text style={{color: 'white',fontSize: 15,textAlign: 'center'}}>补写</Text>
                      </TouchableOpacity></View>}
                  </View>
                  </View>
                );
              })
            : ''}
        </ScrollView>
        </SafeAreaView>
      )}
        {/* <View style={{ height: 180 }}></View> */}
      </ScrollView>
    );
  }
  // 月统计
  function MonthlyHourStatistics({route}) {
    return <MonthHour route={route}></MonthHour>;
  }
  // 顶部tab页
  function HomeMaterialTabs({ route,toggleLoadingVisible,token }) {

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
                <MonthlyHourStatistics
                route={route}
                initialParams={{ route }}
                toggleLoadingVisible={value => toggleLoadingVisible(value)}
                />
            )}
        </TopTab.Screen>

        <TopTab.Screen name="项目工时">
          {() => (
            <ProjectHourView
              token={{ token }}
            />
        )}
        </TopTab.Screen>
      </TopTab.Navigator>
    );
  }
  function ProjectHourView({token}) {
    return (
      <SafeAreaView edges={['bottom']}>
      <ScrollView style={stylesMonthlyStatistics.clockCircle}>
        <Text style={{fontSize:20,marginTop:5,marginBottom:5,fontWeight:'bold',color:'#101010',textAlign:'center'}}>本年度工时统计</Text>
        <View style={{ width: Dimensions.get('screen').width, minHeight: Dimensions.get('screen').height*1.1,marginBottom:50}}>
          <MyWebview  
             url={`https://${BASE_URL}/apppersonreport?token=`+token.token} height={0}
          />  
        </View>
            </ScrollView>
            </SafeAreaView>
    )
  }
  // 页面主体
  export default function SelfReport({ navigation, route }) {
    const [loading, setLoading] = useState(false);
    const [token, setToken] = useState('')
    const toggleLoadingVisible = value => {
    //   setLoading(value)
    };
    useEffect(() => {
      getToken();
    }, [])
    const getToken=async()=>{
      let tokenStr = await Storage.get('EWS_Token_RN');
      setToken(tokenStr);
    }
    return (
      <View>
        <View style={[styles.topControl, styles.bottomBox]}>
          <HomeMaterialTabs
            route={route}
            toggleLoadingVisible={value =>
              toggleLoadingVisible(value)
            }
            token={token}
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
    separator: {
      borderBottomWidth: 1,
      borderBottomColor: '#EAEAEA',
    },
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
      minHeight: screenHeight-40,
      backgroundColor: '#fff',
      borderRadius: 5,
      // marginBottom: 10,
    },
    bottomBox: {
      // marginBottom: 30,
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
      // height: Dimensions.get('window').height*2,
      display: 'flex',
      // alignItems: 'center',
      // justifyContent: 'center',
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
  