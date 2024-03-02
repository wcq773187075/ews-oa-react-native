// 考勤打卡-打卡
import Toast from 'react-native-toast-hybrid';
import {
  View,
  StyleSheet,
  Text,
  Alert,
  ScrollView,
  Platform,
  TouchableOpacity,
  PermissionsAndroid,
  Permission,
  Image,
  Modal,
  AppState,
  Dimensions,
} from 'react-native';
import {useState, useEffect} from 'react';
import {
  getTodayAttendanceInfo,
  ToClock,
  ClockCheck,
} from '../../../../request/api/attendanceClockIn';
import {getDictValueList} from '../../../../request/api/dict';
import Geolocation from '@react-native-community/geolocation';
import axios from 'react-native-axios';
import {debounce} from '../../../../utils';
import {isBefore, isAfter, set} from 'date-fns';
import {useNavigationState} from '@react-navigation/native';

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
        <Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text>
      </View>
    ),
  };
  return status[type] || null;
};

// 顶部打卡范围和地点
const ClockLocation = ({
  currentType,
  currentLoaction,
  isInRange,
  isGetLocation,
  clockTimeList
}) => {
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
      //休息日
      prompt: '今日休息！',
    },
    overtime: {
      //休息日
      prompt: '今日休息！',
    },
    clockComplete: {
      //打卡完成
      prompt: '今日已打卡完成，好好休息',
    },
    positioning: {
      // 定位中
      prompt: '定位中',
    },
  };

  let currentStatus = status[type]; //今日休息是none，打卡完成是clockComplete，其余的两个需要自己判断,外加一个定位中
  if (!currentStatus) {
    // 如果获取完成当前位置
    if (isGetLocation) {
      // 获取当前位置
      // 如果在打卡范围内
      if (currentType != 'overtime') {
        if (isInRange) {
          currentStatus = status.inRange;
        } else {
          currentStatus = status.outRange;
        }
      } else {
        currentStatus = status.overtime;
      }
    } else {
      currentStatus = status.positioning;
    }
  }


  // currentStatus = {
  //   //打卡完成
  //   prompt: '今日已打卡完成，好好休息',
  // };
  // inRange和outRange用一种dom结构，none和clockComplete用一种dom结构，现在用是否有color字段区分


  // 当今日最后一次打卡已完成，且状态为正常时,展示clockComplete状态(可更新打卡)
  if(clockTimeList&&clockTimeList.length){
    if(clockTimeList[clockTimeList.length-1].type == 'normal'){
      type = 'clockComplete'
      currentStatus = status.clockComplete
    }
  }
  
  return currentStatus.color ? (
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
          {type == 'overtime' ? null : currentLoaction}
        </Text>
      </View>
    </View>
  ) : (
    <View>
      <View style={styles.prompt}>
        <Text style={[styles.promptText, {color: '#676767'}]}>
          {currentStatus.prompt}
        </Text>
      </View>
      <View style={styles.location}>
        <View>
          <Text style={styles.locationIcon}></Text>
        </View>
        <Text style={[styles.locationText]}></Text>
      </View>
    </View>
  );
};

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
// 打卡按钮
const ClockButton = ({type, handleClock, isInRange, isGetLocation,clockTimeList}) => {
  let currentType = type;
  const [currentTime, setCurrentTime] = useState('');

  // 监听时间变化
  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      const formattedTime = formatDate(date);
      setCurrentTime(formattedTime);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 上班打卡、下班打卡、外勤打卡、今日休息、加班打卡
  // 外勤打卡需要是currentType（上班打卡、下班打卡）且不在范围内
  // 获取位置未完成则展示定位中
  if (isGetLocation) {
    if (['in', 'out'].includes(currentType)) {
      if (!isInRange) {
        currentType = 'outside';
      }
    }
  } else if(currentType != 'none') {//并且不是今日休息

    currentType = 'positioning';
  }

  const status = {
    in: {
      color: '#007af6',
      label: '上班打卡',
      type: 'in',
    },
    out: {
      color: '#007af6',
      label: '下班打卡',
      type: 'out',
    },
    positioning: {
      color: '#f3f3f3',
      label: '定位中',
      type: 'positioning',
    },
    overtime: {
      color: '#007af6',
      label: '加班打卡',
      type: 'overtime',
    },
    none: {
      type: null,
      showUpdate:false,
    }, //今日休息
    clockComplete: {
      type: null,
      showUpdate:true,//是否展示更新打卡
    }, //打卡完成
    outside: {
      color: '#ff9126',
      label: '外勤打卡',
      type: 'outside',
    },
  };

  // 当今日最后一次打卡已完成，且状态为正常时,展示clockComplete状态(可更新打卡)
  if(clockTimeList&&clockTimeList.length){
    if(clockTimeList[clockTimeList.length-1].type == 'normal'){
      currentType = 'clockComplete'
    }
  }

  // 如果还在定位中，直接拦住，返回休息茶杯
  if(currentType == 'positioning'){
    return (
      <View style={[styles.clockCompleteImg,]}>
        <Image
          style={{width: 130, height: 130, resizeMode: 'contain'}}
          source={require('../../../../assets/img/clockComplete.png')}
        />
      </View>
    );
  }

  let currentStatus = status[currentType];
  if(currentStatus){
    if (currentStatus.type) {
      if (currentType == 'positioning') {
        return null;
      } else {
        return (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.clockIn, {backgroundColor: currentStatus.color}]}
            onPress={() => {
              handleClock(currentTime);
            }}>
            <Text style={styles.clockInText}>
              {currentStatus.label || '数据异常'}
            </Text>
            <Text style={[styles.clockInText, {fontSize: 16}]}>
              {currentTime}
            </Text>
          </TouchableOpacity>
        );
      }
    } else {
      return (
        <View style={[styles.clockCompleteImg,]}>
          <Image
            style={{width: 130, height: 130, resizeMode: 'contain'}}
            source={require('../../../../assets/img/clockComplete.png')}
          />

          {(clockTimeList&&clockTimeList.length>0)?(<View style={{display:'flex',flexDirection:'row'}}><Text>下班{clockTimeList[clockTimeList.length-1].realTime}</Text><TouchableOpacity onPress={() => {
              handleClock(currentTime);
            }}><Text style={{color:'#6db0f5',marginLeft:10}}>更新时间</Text></TouchableOpacity></View>):null}
          
        </View>
      );
    }
  }


  
};

// 点击打卡时的时间，存起来
let pressClockTime = '';
const windowWidth = Dimensions.get('window').width;
export default function ClockIn({navigation}) {
  // 刚进入页面的时间
  const [pageEntryTime,setPageEntryTime] = useState('')
  // 是否完成打卡,完成显示另一个页面
  const [isCompleteClock, setIsCompleteClock] = useState(false);
  const toggleClockPage = () => {
    setIsCompleteClock(!isCompleteClock);
  };
  // 上一次打卡状态：早退、迟到、正常
  const [preClockStatus, setPreClockStatus] = useState({
    clockTime: '', //打卡时间
    clockState: '', //打卡状态
    clockPrompt: '', //打卡提示
  });

  // 页面详情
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
  // 当前位置的经纬度
  const [lonLat, setLonLat] = useState({
    longitude: '',
    latitude: '',
  });
  useEffect(() => {
    getLocationName();
    computedCanClock();
  }, [lonLat]);
  // 当前的位置描述
  const [currentLoaction, setCurrentLoaction] = useState('');

  // 是否计算完成位置
  const [isGetLocation, setGetLocation] = useState(false);
  // 是否可以打卡(在打卡范围内)
  const [isInRange, setIsInRange] = useState(false);
  useEffect(() => {
    computedCanClock();
  }, [clockInfo]);

  /**
   * 打卡接口
   */
  const fetchClock = async () => {
    // 关闭早退或迟到打卡提示弹窗
    setModalVisible(false);
    // 点击下班打卡时，如果还不到点，一般要做个提示
    let params = {
      attendanceId: clockInfo.attendanceId,
      clockTime: clockInfo.currentClockTime,
      clockType: clockInfo.currentType,
      realClockTime: pressClockTime.substring(0, 5),
      longitude:lonLat.longitude,//经度
      latitude:lonLat.latitude,//维度
    };
    console.log('打卡请求参数', params);

    const res = await ToClock(params);
    if (res.data.success) {
      // Alert.alert('提示', '打卡成功');
      toggleClockPage();
      getAttendanceInfo();
    } else {
      Toast.error(res.data.msg);
    }
  };

  /**
   * 打卡逻辑
   */
  const toHandleClock = async() => {
    const currentTime =  formatDate(new Date())
    // 点击打卡时的时间，存起来
    pressClockTime = currentTime;

    // 登录页面超过五分钟才调用接口重新校验校验
    const waitTIme = 5 * 60;

    // 是否超过五分钟
    const isOverFiveMinutes = Math.abs(new Date().getTime()/1000 - new Date(pageEntryTime).getTime()/1000)>waitTIme?true:false;
    if (isOverFiveMinutes) {
      // 获取最新的当前位置
      const location = await getPosition();
      // 如果拿不到位置则不能打卡
      if (!location.longitude || !location.latitude) {
        Toast.error('获取位置失败，无法打卡');
        return false;
      }
      // 获取最新的打卡范围，是否在打卡范围内
      let isInRange = await computedCanClock();
      // 判断当前是否是外勤打卡，如果是的话，需要调用检查表单接口
      // 如果返回false，则不允许打卡了
      // 如果不在范围内，并且不是加班打卡，就是外勤打卡
      if (!isInRange && clockInfo.currentType != 'overtime') {
        const isPassRes = await ClockCheck('outside');
        getAttendanceInfo();
        if (isPassRes.data.success) {
        } else {
          toggleModal();
          setModalDetail({...modalDetail, state: 'wcsq'});
          return false;
        }
      }
    } else {
      // 用进入页面时存储的位置
      if (!lonLat.longitude || !lonLat.latitude) {
        Toast.error('获取位置失败，无法打卡');
        return false;
      }

      // 是否在范围内，也用进入页面时获取到的做判断
      if (!isInRange && clockInfo.currentType != 'overtime') {
        const isPassRes = await ClockCheck('outside');
        getAttendanceInfo();
        if (isPassRes.data.success) {
        } else {
          toggleModal();
          setModalDetail({...modalDetail, state: 'wcsq'});
          return false;
        }
      }
    }

    // TODO，早退和迟到打卡提示，currentType和currentClockTime判断
    const now = new Date(); // 当前时间
    const eventTime1 = set(now, {
      hours: currentTime.substring(0, 5).split(':')[0],
      minutes: currentTime.substring(0, 5).split(':')[1],
    }); // 当前时间
    const eventTime2 = set(now, {
      hours: clockInfo.currentClockTime.split(':')[0],
      minutes: clockInfo.currentClockTime.split(':')[1],
    }); // 理应打卡时间
    let clockState = 'normal';
    // 上班打卡
    if (clockInfo.currentType == 'in') {
      // 迟到打卡先不提示
      if (isAfter(eventTime1, eventTime2)) {
        console.log('迟到打卡');
        // 打前弹窗提示
        // toggleModal();
        // setModalDetail({...modalDetail,state:'beLate'})
        // 打卡完成页面提示
        setPreClockStatus({
          clockTime: pressClockTime,
          clockPrompt: '上班打卡迟到',
          clockState: 'beLate',
        });
        clockState = 'beLate';
        // return false
      }
    } else if (clockInfo.currentType == 'out') {
      if (isBefore(eventTime1, eventTime2)) {
        console.log('早退打卡');
        toggleModal();
        setModalDetail({...modalDetail, state: 'leaveEarly'});
        setModalDetails(prevParam => {
          prevParam.leaveEarly.contentText =
            '是否进行早退打卡 ' + pressClockTime.substring(0, 5);
          return prevParam;
        });
        setPreClockStatus({
          clockTime: pressClockTime,
          clockPrompt: '下班打卡早退',
          clockState: 'leaveEarly',
        });
        clockState = 'leaveEarly';
        return false;
      }
    }

    // 如果之前都没有迟到或早退,则为正常打卡
    if (clockState == 'normal') {
      let clockName = clockInfo.currentType == 'in'?'上班':'下班'
      setPreClockStatus({
        clockTime: pressClockTime,
        clockPrompt: clockName+'打卡正常',
        clockState: 'normal',
      });
    }

    // 打卡接口调用
    fetchClock();
  };

  /**
   * 打卡防抖1s
   */
  const handleClock = debounce(toHandleClock, 1000);

  /**
   * 获取今日考勤信息
   */
  const getAttendanceInfo = async () => {
    const res = await getTodayAttendanceInfo();
    if (res.data.success) {
      console.log('考勤页面信息',res.data.data);
      // 计算是否在打卡范围内
      setClockInfo(res.data.data);
    } else {
      Toast.error(res.data.msg);
    }
  };

  // 计算是否可以打卡（是否在打卡范围位置内）
  const computedCanClock = async () => {
    // 只要一个距离在范围内，则方法结束，设置isInRange为true,返回true，否则返回false
    var canClock = false;

    if (
    clockInfo.attendanceClockInList &&
      clockInfo.attendanceClockInList.length &&
      lonLat.longitude &&
      lonLat.latitude
    ) {
      for (let i = 0; i < clockInfo.attendanceClockInList.length; i++) {
        // 获取目的地的经纬度
        let punchLon = clockInfo.attendanceClockInList[i].longi;
        let punchLat = clockInfo.attendanceClockInList[i].lati;

        let url = `https://restapi.amap.com/v3/distance?type=0&origins=${lonLat.longitude},${lonLat.latitude}&destination=${punchLon},${punchLat}&output=json&key=2cfb9a097e52ba614947b6e1aefd5d6a`;
        const distance = await axios.get(url);
        // 如果获取到的距离在打卡范围内，则可以打卡
        console.log(distance);
        if (distance.data.status == 1) {
          // 只要一个可以打卡，就跳出循环
          if (distance.data.results.length) {
            // Alert.alert('提示','当前经纬度'+JSON.stringify(lonLat)+'规定经纬度'+JSON.stringify(clockInfo.attendanceClockInList[i].longi)+JSON.stringify(clockInfo.attendanceClockInList[i].lati)+JSON.stringify(clockInfo.attendanceClockInList[i].address))
            // Alert.alert('提示','当前距离'+JSON.stringify(distance.data.results[0].distance)+'规定距离'+JSON.stringify(clockInfo.attendanceClockInList[i].distance)+JSON.stringify(clockInfo.attendanceClockInList[i].address))
            // 如果在范围内，则设置为true
           
            if (
              distance.data.results[0].distance <=
              clockInfo.attendanceClockInList[i].distance
            ) {
              canClock = true;
            }
          }
        } else {
          Toast.error('获取高德计算距离数据失败了');
        }
      }

      // 是否在范围内
      setIsInRange(canClock);
      setGetLocation(true);
    }

    return canClock;
  };
  // 根据经纬度获取当前位置名称
  const getLocationName = async (longitude, latitude) => {
    if (lonLat.longitude && lonLat.latitude) {
      const response = await axios.get(
        `https://restapi.amap.com/v3/geocode/regeo?location=${lonLat.longitude},${lonLat.latitude}&key=2cfb9a097e52ba614947b6e1aefd5d6a&radius=1000&extensions=all`,
      );
      if (response.data.status == 1) {
        setCurrentLoaction(response.data.regeocode.formatted_address);
      }
    }
  };
  /**
   * 获取当前位置经纬度
   */
  const getPosition = async () => {
    // // 获取经纬度
    let location = {
      longitude: '',
      latitude: '',
    };
    // 获取权限
    let hasPermission = true;
    // if (Platform.OS == 'android') {
    //   const granted = await PermissionsAndroid.request(
    //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    //     {
    //       title: '定位权限',
    //       message: 'App需要使用您的位置信息以提供相关功能。',
    //     },
    //   );
    //   hasPermission = granted === PermissionsAndroid.RESULTS.GRANTED;
    // } else {
    // }

    // 检查是否有权限
    if (hasPermission) {
      await new Promise((resolve, reject) => {
        const geo_success = async info => {
          const locationUrl = `https://restapi.amap.com/v3/assistant/coordinate/convert?locations=${info.coords.longitude},${info.coords.latitude}&coordsys=gps&output=json&key=2cfb9a097e52ba614947b6e1aefd5d6a`;
          const distanceLocation = await axios.get(locationUrl);
          if (distanceLocation.data.locations) {
            let locations = distanceLocation.data.locations.split(',');
            
            if (locations.length == 2) {
              console.log('获取到了经纬度');
              setLonLat({
                longitude: locations[0],
                latitude: locations[1],
              });

              location.longitude = locations[0];
              location.latitude = locations[1];
              // Alert.alert('提示',location.latitude+','+location.longitude)
              resolve();
            }
          }
        };

        const geo_error = error => {
          console.log('获取经纬度失败', error);
          Geolocation.requestAuthorization();
          resolve();
        };
        Geolocation.getCurrentPosition(geo_success, geo_error,{
          timeout: 10000,
          maximumAge: 1000,
          distanceFilter:5
      });
      });
    }
    return location;
  };

  // 通用弹窗
  const [isModalVisible, setModalVisible] = useState(false);
  // 弹窗状态
  const [modalDetails, setModalDetails] = useState({
    wcsq: {
      //外出申请
      contentText: '您未申请外出流程，无法进行外勤打卡，请先进行外出申请流程。',
      cancelButtonText: '取消',
      submitButtonText: '外出申请',
    },
    leaveEarly: {
      //早退打卡
      contentText: '是否进行早退打卡',
      cancelButtonText: '取消',
      submitButtonText: '早退打卡',
    },
    beLate: {
      //迟到打卡
      contentText: '是否进行迟到打卡',
      cancelButtonText: '取消',
      submitButtonText: '迟到打卡',
    },
  });
  // 弹窗状态信息
  const [modalDetail, setModalDetail] = useState({
    state: 'wcsq', //wcsq leaveEarly beLate
  });

  /**
   * 关闭弹窗
   */
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  /**
   * 点击确认位置按钮
   */
  const handleSubmitModal = () => {
    if (modalDetail.state == 'wcsq') {
      toOvertimeApplication();
    } else {
      // 早退或迟到打卡
      fetchClock();
    }
  };
  /**
   * 跳转到加班申请页面
   */
  const toOvertimeApplication = () => {
    setModalVisible(false);
    navigation.navigate('ApplyAdd', {
      category: 'wcsq',
      title: '外出申请',
      backPath: 'AattendanceClockInTabs',
    });
  };

  /**
   * 初始化页面
   */
  const [countInit, setCountInit] = useState(0);
  const initPage = async () => {
    var now =new Date();
    // 更新进入页面的时间
    setPageEntryTime(now)
    
    // // 获取详情
    getAttendanceInfo();
    //  // 获取完成打卡规则后，才能获取当前位置信息，计算是否在打卡范围内
     getPosition();
   
  };

  /**
   * 返回应用时，刷新页面
   */
  const handleAppStateChange = nextAppState => {
    if (nextAppState === 'active') {
      // 用户从其他应用切换到当前应用时
      // 执行刷新页面的操作
      var now =new Date();
      if(now.getTime()-countInit>1000*5){
      initPage();
      }
      setCountInit(now.getTime());
    }
  };

  /**
   * 重新定位
   */
    const repeatGetLoacation = async() => {
      const data = await getPosition()
      if(data.longitude&&data.latitude){
        Toast.info('重新定位成功')
      }else{
        Toast.error('获取定位失败')
      }
    };

  //   const routeNames = useNavigationState((state) =>
  //   state.routes.map((route) => route.name)
  // );
  /**
   * 跳转到日统计页面
   */
  const goDayStatic = () => {
    navigation.navigate('Statistics', {
      tabName: '日统计',
    });
  };

  // 初始化
  useEffect(() => {
    AppState.addEventListener('change', handleAppStateChange);
    initPage();
    return () => {
      if (AppState.removeEventListener) {
        AppState.removeEventListener('change', handleAppStateChange);
      }
    };
  }, []);

  return (
    <ScrollView style={{flex: 1}} edges={['bottom']}>
      {/* 打卡完成页面 和  打卡页面 */}
      {isCompleteClock ? (
        <View style={stylesClockComplete.container}>
          <View style={stylesClockComplete.clockStatus}>
            <Text
              style={{
                color:
                  preClockStatus.clockState == 'normal' ? '#101010' : '#f47a26',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
              {preClockStatus.clockPrompt}
            </Text>
            <TouchableOpacity style={{display:'flex',flexDirection:'row',justifyContent:'flex-end',width:50}} onPress={toggleClockPage}>
              <Text
                style={{
                  fontSize: 22,
                  fontFamily: 'iconfont',
                  color: '#9b9b9b',
                }}>
                {'\ue6e7'}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={{marginTop: 20}}>
            打卡时间 {preClockStatus.clockTime.substring(0, 5)}
          </Text>
          {/* 展示图片 */}
          <View style={[stylesClockComplete.clockCompleteImg]}>
            <Image
              style={{width: 150, height: 150, resizeMode: 'contain'}}
              source={require('../../../../assets/img/clockCompleteShow.png')}
            />
          </View>
          {/* 查看打卡结果 */}
          <TouchableOpacity
            style={stylesClockComplete.bottom}
            onPress={toggleClockPage}>
            <Text style={{color: '#0f7df1'}}>查看打卡结果</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.container}>
          {/* 顶部 */}
          <View style={styles.top}>
            <View style={styles.topIcon}>
              <Text style={styles.topIconText}>{clockInfo.username[0]}</Text>
            </View>
            <View style={{flex:1}}>
              <View  style={styles.topNameAndLocation}>
                <Text style={styles.topNameText}>{clockInfo.username}</Text>
                <TouchableOpacity onPress={repeatGetLoacation}>
                  <Text style={styles.topLocationText}>
                  {'\ue6ad'}重新定位
                  </Text>
                </TouchableOpacity>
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
            <ClockLocation
              clockTimeList={clockInfo.clockTimeList}
              isGetLocation={isGetLocation}
              currentType={clockInfo.currentType}
              currentLoaction={currentLoaction}
              isInRange={isInRange}></ClockLocation>
            {/* 打卡按钮 */}
            <ClockButton
              clockTimeList={clockInfo.clockTimeList}
              type={clockInfo.currentType}
              isInRange={isInRange}
              isGetLocation={isGetLocation}
              handleClock={handleClock}></ClockButton>
          </View>
          {/* 底部 */}
          {/* 如果正在定位中，则都不显示 */}
          {/* 如果currentType是none，则不展示底部 */}
          {(isGetLocation || clockInfo.currentType=='none') ? (
            <TouchableOpacity onPress={goDayStatic} style={styles.bottom}>
              {/* 统计 */}
              {/* 分为休息日和出勤日两种样式 */}
              {clockInfo.currentType == 'none' ? (
                <View
                  style={[styles.bottomStatistics, {justifyContent: 'center'}]}>
                  <Text style={{color: '#929292'}}>今日无打卡记录</Text>
                </View>
              ) : (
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
              )}

              {/* 详情 */}
              {clockInfo.currentType == 'none' ? null : (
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
              )}
            </TouchableOpacity>
          ) : null}
        </View>
      )}

      {/* 加班申请弹窗 */}
      <Modal
        animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
              <Text style={{fontSize: 16, color: '#101010'}}>提示</Text>
            </View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{fontSize: 14, color: '#101010', lineHeight: 21}}>
                {modalDetails[modalDetail.state].contentText}
              </Text>
            </View>
            <View style={stylesModal.modalContentButtom}>
              <TouchableOpacity
                style={[
                  stylesModal.closeButton,
                  {
                    borderRightWidth: 1,
                    borderColor: '#ECECEC',
                  },
                ]}
                onPress={toggleModal}>
                <Text style={{color: '#1882f1'}}>
                  {modalDetails[modalDetail.state].cancelButtonText}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[stylesModal.closeButton]}
                onPress={handleSubmitModal}>
                <Text style={{color: '#1882f1'}}>
                  {modalDetails[modalDetail.state].submitButtonText}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    minHeight: 580,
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
  topNameAndLocation: { 
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
  },
  topLocationText:{
    color:'#0e7bf1',
    fontFamily: 'iconfont',
    height:20,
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
    display: 'flex',
    alignItems: 'center',
  },
  promptText: {
    color: '#60AB47',
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    minHeight: 22,
    marginTop: 10,
    paddingHorizontal: 10,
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
  clockCompleteImg: {
    marginTop: 44,
    height: 130,
    width: 130,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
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

// 打卡完成页面样式
const stylesClockComplete = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    margin: 7,
    minHeight: 580,
  },
  clockStatus: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
  },
  clockCompleteImg: {
    marginTop: 100,
    height: 150,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
});

const stylesModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    width: windowWidth * 0.8,
    height: 200,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalContentTop: {
    height: 48,
    width: windowWidth * 0.8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomColor: '#ECECEC',
    borderBottomWidth: 1,
  },
  modalContentMiddle: {
    width: windowWidth * 0.8,
    padding: 20,
  },
  modalContentButtom: {
    height: 60,
    width: windowWidth * 0.8,
    borderTopColor: '#ECECEC',
    borderTopWidth: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  closeButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: 60,
  },
});
