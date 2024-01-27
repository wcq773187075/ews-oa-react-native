// 考勤打卡-打卡
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  Button,
  Alert,
  TextInput,
  ScrollView,
  Dimensions,
  Pressable,
  Platform,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';
import {useState, useEffect} from 'react';
import {
  getTodayAttendanceInfo,
  ToClock,
} from '../../../../request/api/attendanceClockIn';
import {getDictValueList} from '../../../../request/api/dict';
// import  Geolocation  from '@react-native-community/geolocation';
// import { init, Geolocation,setNeedAddress, setAllowsBackgroundLocationUpdates ,GeoLanguage} from "react-native-amap-geolocation"
import axios from 'react-native-axios';



const currentTypeOptions = {
  in: '上班打卡',
  out: '下班打卡',
  overtime: '加班打卡',
  none: '今日无需打卡',
};

// 底部上班/打卡状态颜色
const ClockStatusItem = ({type}) => {
  const status = {
    normal: (
      <View style={[styles.bottomDetailItemIconContain]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text>
      </View>
    ),
    abnormal: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          {backgroundColor: '#ff7e00'},
        ]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text>
      </View>
    ),
    notYet: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          {backgroundColor: '#cbcbcb'},
        ]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text>
      </View>
    ),
  };
  return status[type] || null;
};

// 顶部打卡范围和地点
const ClockLocation = ({currentType}) => {

  let type = currentType;

  const status = {
    inRange: {
      prompt: '你已在打卡范围内',
      color: '#60AB47',
    },
    outRange: {
      prompt: '你未在打卡范围内',
      color: '#FF7E00',
    },
    none: {
      prompt: '今日休息',
      color: '#929292',
    },
  };

  let currentStatus = status[type]; //今日休息是none，其余的两个需要自己判断
  if (!currentStatus) {
    // 获取当前位置
    // 如果在打卡范围内
    let isInRange = true;
    if (isInRange) {
      currentStatus = status.inRange;
    } else {
      currentStatus = status.outRange;
    }
  }

  return currentStatus ? (
    <View>
      <View style={styles.prompt}>
        <Text style={[styles.promptText, {color: currentStatus.color}]}>
          {currentStatus.prompt}
        </Text>
      </View>
      <View style={styles.location}>
        <View
          style={[
            styles.locationIconContain,
            {backgroundColor: currentStatus.color},
          ]}>
          <Text style={styles.locationIcon}>{'\ue6eb'}</Text>
        </View>
        <Text style={[styles.locationText, {color: currentStatus.color}]}>
          {/* 加班打卡不展示位置信息 */}
          {type=='overtime'?null:'当前位置'}
        </Text>
      </View>
    </View>
  ) : null;
};

// 打卡按钮
const ClockButton = ({type, handleClock}) => {
  let currentType = type
  const [currentTime, setCurrentTime] = useState('');

  // 监听时间变化
  useEffect(() => {
    // 格式化时间
    const formatDate = date => {
      const hours = addLeadingZero(date.getHours());
      const minutes = addLeadingZero(date.getMinutes());
      const seconds = addLeadingZero(date.getSeconds());

      return `${hours}:${minutes}:${seconds}`;
    };
    // 格式化时间
    const addLeadingZero = number => {
      return number < 10 ? `0${number}` : number;
    };
    const interval = setInterval(() => {
      const date = new Date();
      const formattedTime = formatDate(date);
      setCurrentTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 上班打卡、下班打卡、外勤打卡、今日休息、加班打卡
  // 外勤打卡需要是currentType（上班打卡、下班打卡）且不在范围内
  if(['in','out'].includes(currentType)){
    let isInRange = true
    if(!isInRange){
      currentType = 'none'
    }
  }
  const status = {
    'in': {
      color:'#007af6',
      label:'上班打卡',
      type:'in',
    },
    'out': {
      color:'#007af6',
      label:'下班打卡',
      type:'out',
    },
    'overtime': {
      color:'#007af6',
      label:'加班打卡',
      type:'overtime',
    },
    'none': null,
    'outside': {
      color:'#ff9126',
      label:'外勤打卡',
      type:'outside',
    },
  };

  let currentStatus = status[currentType]

  if(currentStatus){
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.clockIn}
        onPress={() => {
          handleClock(currentTime);
        }}>
        <Text style={styles.clockInText}>{currentTypeOptions[type] || '数据异常'}</Text>
        <Text style={[styles.clockInText, {fontSize: 16}]}>{currentTime}</Text>
      </TouchableOpacity>
    )
  }else {
    return null
  }
};



export default function ClockIn({navigation}) {
  const [clockInfo, setClockInfo] = useState({
    userId: '',
    username: '',
    attendanceId: '',
    attendanceName: '',
    todayClockInfo: {
      alreadyClock: '',
      beLate: '',
      missing: '',
      early: '',
    },
    currentType: '',
    currentClockTime: '',
    attendanceClockInList: [], //打卡地点范围信息
    clockTimeList: [], //最底部打卡进度信息
  }); //当前页面展示数据

  /**
   * 打卡
   */
  const handleClock = async (currentTime) => {
    // 点击下班打卡时，如果还不到点，一般要做个提示
    console.log(currentTime);
    let params = {
      attendanceId:clockInfo.attendanceId,
      clockTime:clockInfo.currentClockTime,
      clockType:clockInfo.currentType,
      // realClockTime:currentTime.substring(0, 5)
      realClockTime:'19:31'
    };
    console.log('打卡请求参数',params);

    const res = await ToClock(params);
    if (res.data.success) {
      console.log(res.data.data);
      getAttendanceInfo();
    } else {
      Alert.alert(res.data.msg);
    }
  };

  /**
   * 获取今日考勤信息
   */
  const getAttendanceInfo = async () => {
    const res = await getTodayAttendanceInfo();
    if (res.data.success) {
      console.log(res.data.data);
      setClockInfo(res.data.data);
    } else {
      Alert.alert(res.data.msg);
    }
  };
  const getLocationName = async(longitude,latitude)=>{
    const response = await axios.get(
      // `https://restapi.amap.com/v3/geocode/regeo?location=${longitude},${latitude}&key=f912bc57337c89306be60f36d1c5cd5a`
      `https://restapi.amap.com/v3/geocode/regeo?location=${longitude},${latitude}&key=2cfb9a097e52ba614947b6e1aefd5d6a&radius=1000&extensions=all`
    );
    console.log('Location Description:', JSON.stringify(response));
  }
  /**
   * 获取当前位置
   */
  const getPosition = async()=>{
    // const geo_success = (info)=>{
    //   const result = info.coords.latitude+","+info.coords.longitude
    //   Alert.alert(JSON.stringify(result))
    // }
    // const geo_error = (error)=>{
    //   Alert.alert(JSON.stringify(error))
    // }

    // Geolocation.getCurrentPosition(geo_success,geo_error);

    // 获取权限
    const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,{
      title:'定位权限',
      message:'App需要使用您的位置信息以提供相关功能。'
    })
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      getLocationName('117.145411','36.660926')

      // init({
      //   android:'ce3e43cd9c5705e1a60f4420f62e6c0b'
      // }).then(res=>{
      //   getLocationName('117.145411','36.660926')
      //   // 获取经纬度
      //   //   Geolocation.getCurrentPosition((location)=>{
      //   //   console.log('位置',location);
      //   //   Alert.alert(JSON.stringify(location))
      //   // },err=>{
      //   //   console.log('位置错误',err);
  
      //   //   Alert.alert(JSON.stringify(err))
  
      //   // },{
      //   //   enableHeightAccuracy:true,
      //   // })
  
  
      // })
    }
    

    


  }

  /**
   * 高德地图根据经纬度获取位置信息
   */
  const getLocationGaoDe = async()=>{

  }

  /**
   * 动态表单start
   */
  const initPage = () => {
    getAttendanceInfo();
  };

  // 初始化
  useEffect(() => {
    getPosition()
    initPage();
  }, []);
  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      <View style={styles.container}>
        {/* 顶部 */}
        <View style={styles.top}>
          <View style={styles.topIcon}>
            <Text style={styles.topIconText}>{clockInfo.username[0]}</Text>
          </View>
          <View>
            <View>
              <Text style={styles.topNameText}>{clockInfo.username}</Text>
            </View>
            <View>
              <Text style={styles.topPositionText}>
                {clockInfo.attendanceName}
              </Text>
            </View>
          </View>
        </View>
        {/* 中间 */}
        <View style={styles.middle}>
          {/* 当前位置 */}
          <ClockLocation currentType={clockInfo.currentType}></ClockLocation>
          {/* 打卡按钮 */}
        {/* 如果currentType是none，则不展示打卡按钮 */}
        {
          clockInfo.currentType=='none'?null:(
<ClockButton
            type={clockInfo.currentType}
            handleClock={handleClock}></ClockButton>
          )
        }
          
        </View>
        {/* 底部 */}
        {/* 如果currentType是none，则不展示底部 */}
        {
          clockInfo.currentType=='none'?null:(
            <View style={styles.bottom}>
          {/* 统计 */}
          <View style={styles.bottomStatistics}>
            <View style={styles.statisticsItem}>
              <Text
                style={{
                  fontFamily: 'iconfont',
                  marginRight: 4,
                  textAlign: 'center',
                  color: '#929292',
                }}>
                {'\ue67f'}
              </Text>
              <Text style={{color: '#929292'}}>已打卡：</Text>
              <Text style={styleColors.blackText}>
                {clockInfo.todayClockInfo.alreadyClock}
              </Text>
            </View>
            <View style={styles.statisticsItem}>
              <Text style={{color: '#929292'}}>迟到：</Text>
              <Text style={styleColors.warnText}>
                {clockInfo.todayClockInfo.beLate}
              </Text>
            </View>
            <View style={styles.statisticsItem}>
              <Text style={{color: '#929292'}}>缺卡：</Text>
              <Text style={styleColors.warnText}>
                {clockInfo.todayClockInfo.missing}
              </Text>
            </View>
            <View style={styles.statisticsItem}>
              <Text style={{color: '#929292'}}>早退：</Text>
              <Text style={styleColors.warnText}>
                {clockInfo.todayClockInfo.early}
              </Text>
            </View>
          </View>
          {/* 详情 */}
          <View style={styles.bottomDetails}>
            {clockInfo.clockTimeList.length
              ? clockInfo.clockTimeList.map((item, index) => {
                  return (
                    <View key={index} style={styles.bottomDetailItem}>
                      <ClockStatusItem type={item.type}></ClockStatusItem>
                      <Text style={[{color: '#929292'}]}>
                        {item.clockName}
                        {item.time}
                      </Text>
                    </View>
                  );
                })
              : null}
          </View>
        </View>
          )
        }
        
      </View>
    </ScrollView>
  );
}
const styleColors = StyleSheet.create({
  warnText: {
    color: '#ff7e00',
  },
  blackText: {
    color: '#101010',
  },
});
const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'white',
    margin: 7,
  },
  // 顶部
  top: {
    height: 60,
    borderBottomWidth: 1,
    borderBlockColor: '#ECECEC',
    display: 'flex',
    flexDirection: 'row',
  },
  topIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#007AF6',
    borderRadius: 21,
    marginLeft: 12,
    marginRight: 12,
  },
  topIconText: {
    textAlign: 'center',
    lineHeight: 42,
    color: 'white',
    fontSize: 16,
  },

  topNameText: {
    color: '#101010',
    fontSize: 16,
  },

  topPositionText: {
    color: '#848484',
    fontSize: 13,
    marginTop: 6,
  },
  // 中间
  middle: {
    height: 358,
    display: 'flex',
    alignItems: 'center',
  },
  prompt: {
    height: 25,
    marginTop: 40,
  },
  promptText: {
    color: '#60AB47',
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    height: 22,
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationIconContain: {
    backgroundColor: '#20c43c',
    width: 16,
    height: 16,
    lineHeight: 16,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginRight: 2,
  },
  locationIcon: {
    fontFamily: 'iconfont',
    color: 'white',
    fontSize: 10,
  },
  locationText: {
    color: '#60AB47',
    fontSize: 12,
  },
  clockIn: {
    marginTop: 44,
    height: 130,
    width: 130,
    backgroundColor: '#007AF6',
    borderRadius: 65,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.8,
        shadowRadius: 4,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  clockInText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  // 底部
  bottom: {},
  bottomStatistics: {
    height: 36,
    backgroundColor: '#FBFBFB',
    borderWidth: 1,
    borderColor: '#F2F2F2',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 30,
    paddingRight: 30,
    alignItems: 'center',
    borderWidth: 1,
  },
  statisticsItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomDetails: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: '16%',
    marginTop: 10,
    paddingBottom: 10,
  },
  bottomDetailItem: {
    width: '50%',
    height: 20,
    marginTop: 8,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomDetailItemIcon: {
    fontFamily: 'iconfont',
    color: 'white',
    fontSize: 10,
  },
  bottomDetailItemIconContain: {
    backgroundColor: '#20c43c',
    width: 16,
    height: 16,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginRight: 2,
  },
});
