// 考勤打卡-统计
import {
    Text,
    View,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
  } from 'react-native';
  import { WebView } from 'react-native-webview';
  import { Dimensions, StatusBar,FlatList } from 'react-native';
  import React, { useState, useEffect } from 'react';
  import { useNavigation } from '@react-navigation/native';
  import { format } from 'date-fns';
  
import { ActivityIndicator } from 'react-native-paper';
import Storage from '../../Storage';
import { BASE_URL } from '../../request/http';
import AutoHeightWebView from 'react-native-autoheight-webview';
import SpliteLine from '../component/SpliteLine';
  const statusBarHeight = StatusBar.currentHeight || 0;
  const screenHeight = Dimensions.get('window').height - statusBarHeight;

  function RejectReport({ token,departmentId,departmentname }) {
    const [loading, setLoading] = useState(false);
    const [userInfoDetail, setUserInfoDetail] = useState({});
    const [numberWeek, setNumberWeek] = useState('')
    const [showWeek, setShowWeek] = useState('');
  
    // 点击左侧按钮
    const onPressLeft = () => {
        console.log("向左")
        console.log('showWeek', showWeek)
        setLoading(true);
        let lastWeekStart = getWeekSpecial(showWeek.split(' - ')[0],7)
        let lastWeekEnd = getWeekSpecial(showWeek.split(' - ')[1],7)
        setShowWeek(lastWeekStart+' - '+lastWeekEnd);
        // 将字符串拆分为年、月、日  
        const [year, month, day] = lastWeekStart.split('.').map(Number);  
        let weekNo = getWeekNo(new Date(year, month - 1, day))
        setNumberWeek(year+'-'+weekNo);
        setLoading(false)
    };
  
    const getWeekSpecial=(dateString,days)=>{
      const [year, month, day] = dateString.split('.').map(Number);  
      const date = new Date(year, month - 1, day);
      date.setDate(date.getDate() - days);  
      const formattedDate = `${date.getFullYear()}.${('0' + (date.getMonth() + 1)).slice(-2)}.${('0' + date.getDate()).slice(-2)}`;  
      return formattedDate;
    }
    const getWeekNo=(d) =>{
      d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));  
      d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay()||7));  
      var yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));  
      var weekNo = Math.ceil(( ( (d - yearStart) / 86400000) + 1)/7);  
      return weekNo;  
    }

    const getLastWeekStartEnd=()=>{
      let today = new Date();  
      let day = today.getDay();
      // 计算本周一的日期  
      let startDate = new Date(today);  
      startDate.setDate(today.getDate() - day + 1);  
      // 计算本周日的日期  
      let endDate = new Date(startDate);  
      endDate.setDate(endDate.getDate() + 6);  
      return {  
          start: formatDate(startDate),
          end: formatDate(endDate)
      };  
    }

    // 点击右侧按钮
    const onPressRight = () => {
      setLoading(true);
      let lastWeekStart = getWeekSpecial(showWeek.split(' - ')[0],-7)
      let lastWeekEnd = getWeekSpecial(showWeek.split(' - ')[1],-7)
      setShowWeek(lastWeekStart+' - '+lastWeekEnd);
      const [year, month, day] = lastWeekStart.split('.').map(Number);  
      let weekNo = getWeekNo(new Date(year, month - 1, day))
      setNumberWeek(year+'-'+weekNo);
      setLoading(false)
    };
    const navigation = useNavigation();
  
    const formatDate=(date)=>{
      let year = date.getFullYear();  
      let month = String(date.getMonth() + 1).padStart(2, '0'); // 月份是从0开始的  
      let day = String(date.getDate()).padStart(2, '0');  
      return `${year}.${month}.${day}`; 
    }
    /**
     * 初始化页面
     */
    const initUser = async () => {
      let userInfoDetail = await Storage.get('userInfo')
      setUserInfoDetail(userInfoDetail);
    }
    const initPage = async () => {
      let weekDay = getLastWeekStartEnd()
      setShowWeek(weekDay.start+" - "+weekDay.end);
      const [year, month, day] = weekDay.start.split('.').map(Number);  
      let weekNo = getWeekNo(new Date(year, month - 1, day))
      setNumberWeek(year+'-'+weekNo);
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
  
    // 右侧箭头
    const getRightArrow = () => {
      let isShow = true;
      let weekDay = getLastWeekStartEnd()
      let current = weekDay.start+" - "+weekDay.end;
        if (current === showWeek) {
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
    return (
      <ScrollView>
        {/* 顶部月份切换 */}
        <View style={stylesMonthlyStatistics.top}>
          <TouchableOpacity
            hitSlop={{top:10,left:20,right:20,bottom:10}}
            onPress={() => {
              onPressLeft();
            }}>
            {/* <Text style={{ fontFamily: 'iconfont',color:'#101010' }}>{'\ue6e5'}</Text> */}
            <View style={{paddingHorizontal:7}}><Text style={{ fontFamily: 'iconfont',color:'#101010',fontSize:18}}>{'\ue6e5'}</Text></View>
          </TouchableOpacity>
          <Text style={{ color: '#101010' }}>{showWeek}</Text>
          {getRightArrow()}
        </View>
        <SpliteLine/>
        {loading?(<ActivityIndicator
          animating={true}
          style={{ marginTop: 80 }}
          color="#337df4"
          size="large"
        />):(
                
                <AutoHeightWebView 
                  source={{ uri: encodeURI(`https://${BASE_URL}/apprejectreport?token=`+token+"&departmentId="+departmentId+","+departmentname+"&weekNumber="+numberWeek+"&weekStartEnd="+showWeek) }}
                />  
        )}
      </ScrollView>
    );
  }
  
  // 页面主体
  export default function WeekReport({ navigation, route }) {
    const [loading, setLoading] = useState(false);
    const [token, setToken] = useState('')
    const [departmentId, setDepartmentId] = useState('')
    const [departmentName, setDepartmentName] = useState('')
    const toggleLoadingVisible = value => {
    //   setLoading(value)
    };
    useEffect(() => {
      getToken();
    }, [])
    const getToken=async()=>{
      let tokenStr = await Storage.get('EWS_Token_RN');
      let userInfo = await Storage.get('userInfo')
      setDepartmentId(userInfo.departmentId)
      setDepartmentName(userInfo.departmentName)
      setToken(tokenStr);
    }
    return (
      <View>
        <RejectReport token={token} departmentId={departmentId} departmentname={departmentName}></RejectReport>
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
      // display: 'flex',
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
  