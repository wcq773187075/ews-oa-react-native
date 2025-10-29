// 考勤打卡-打卡
import Toast, { useToast } from 'react-native-toast-hybrid';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  AppState,
  Dimensions,
  Alert,
  Linking,
} from 'react-native';
import { useState, useEffect } from 'react';
import {
  ToClock,
  ClockCheck,
  getTodayAttendanceInfo,
} from '../../../../request/api/attendanceClockIn';
import Geolocation from '@react-native-community/geolocation';
import axios from 'react-native-axios';
import { debounce } from '../../../../utils';
import { parse, isWithinInterval, format } from 'date-fns';
import Storage from '../../../../Storage';
import Surname from '../../../component/Surname';
import DeviceInfo from 'react-native-device-info';

// 底部上班/打卡状态颜色；
const ClockStatusItem = ({ type }) => {
  const status = {
    Normal: (
      <View style={[styles.bottomDetailItemIconContain]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text>
      </View>
    ),
    Abnormal: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          { backgroundColor: '#ff7e00' },
        ]}>
        {/* <Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text> */}
        <Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text>
      </View>
    ),
    UnClockIn: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          { backgroundColor: '#cbcbcb' },
        ]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6eb'}</Text>
      </View>
    ),
    Missing: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          { backgroundColor: '#ff0000' },
        ]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text>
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
  clockTimeList,
}) => {
  let type = currentType;

  const status = {
    inRange: {
      prompt: '你已在打卡范围内',
      color: '#60AB47',
      location: true
    },
    outRange: {
      prompt: '你未在打卡范围内',
      color: '#FF7E00',
      location: true
    },
    none: {
      //休息日
      prompt: '今日休息！',
      location: false
    },
    overtime: {
      //休息日
      prompt: '今日休息！',
      location: false
    },
    lateComplete: {
      //打卡完成
      prompt: '上班打卡，迟到',
      color: '#FF6D6D',
      location: false
    },
    early: {
      //打卡完成
      prompt: '下班打卡，早退',
      color: '#FF6D6D',
      location: false
    },
    noRule: {
      prompt: '未配置考勤组',
      color: '#000000',
      location: false
    },
    positioning: {
      // 定位中
      prompt: '定位中',
      location: false
    },
    upComplete: {
      // 上班打卡成功
      prompt: '上班打卡 正常',
      color: '#000000',
      location: false,
    },
    downComplete: {
      //下班打卡成功
      prompt: '下班打卡 正常',
      color: '#000000',
      location: false
    },
    clockComplete: {
      //下班打卡成功
      prompt: '今日已打卡完成，好好休息',
      color: '#000000',
      location: false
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
  // if (clockTimeList && clockTimeList.length) {
  //   if (clockTimeList[clockTimeList.length - 1].type == 'normal') {
  //     type = 'clockComplete';
  //     currentStatus = status.clockComplete;
  //   }
  // }

  return currentStatus.location ? (
    <View>
      <View style={styles.prompt}>
        <Text style={[styles.promptText, { color: currentStatus.color }]}>
          {currentStatus.prompt}
        </Text>
      </View>
      <View style={styles.location}>
        <View
          style={[
            styles.locationIconContain,
            { backgroundColor: currentStatus.color },
          ]}>
          <Text style={styles.locationIcon}>{'\ue6eb'}</Text>
        </View>
        <Text style={[styles.locationText, { color: currentStatus.color }]} numberOfLines={1} ellipsizeMode='head' >
          {/* 加班打卡不展示位置信息 */}
          {type == 'overtime' ? null : currentLoaction}
        </Text>
      </View>
    </View>
  ) : (
    <View>
      <View style={styles.prompt}>
        <Text style={[styles.promptText, { color: currentStatus.color }]}>
          {currentStatus.prompt}
        </Text>
      </View>
      <View style={styles.location}>
        <View>
          <Text style={styles.locationIcon}></Text>
        </View>
        <Text ellipsizeMode='middle' style={[styles.locationText]}></Text>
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
const ClockButton = ({
  type,
  handleClock,
  isInRange,
  isGetLocation,
  clockTimeList,
  realTime,
  getAttendanceInfo,
}) => {
  let currentType = type;
  const [currentTime, setCurrentTime] = useState('');

  // 监听时间变化
  useEffect(() => {
    const date = new Date();
    const formattedTime = formatDate(date);
    setCurrentTime(formattedTime);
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
  if (currentType == 'noRule') {
    return (
      <View style={[styles.clockCompleteImg]}>
        <Image
          style={{ width: 150, height: 150, resizeMode: 'contain' }}
          source={require('../../../../assets/img/biao.png')}
        />
      </View>
    );
  }
  if (isGetLocation) {
    if (['in', 'out'].includes(currentType)) {
      // if (!isInRange) {
      //   currentType = 'outside';
      // }
    }
  } else if (currentType != 'none') {
    //并且不是今日休息

    currentType = 'positioning';
  }
  // Toast.info(currentType);
  if (currentType == 'none') {

    return (
      <View style={[styles.clockCompleteImg]}>
        <Image
          style={{ width: 200, height: 200, resizeMode: 'contain' }}
          source={require('../../../../assets/img/rest.png')}
        />
      </View>
    );
  }


  const status = {
    in: {
      color: '#007af6',
      label: '上班打卡',
      type: 'in',
    },
    late: {
      color: '#ff9126',
      label: '迟到打卡',
      type: 'late',
    },
    lateComplete: {
      color: '#ff9126',
      label: '迟到打卡',
      type: false,
    },
    inoutofrange: {
      color: '#ff9126',
      label: '范围外打卡',
      type: 'inoutofrange',
    },
    early: {
      color: '#ff9126',
      label: '迟到打卡',
      type: false,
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
    noRule: {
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
      showUpdate: false,
    }, //今日休息
    clockComplete: {
      type: null,
      showUpdate: true, //是否展示更新打卡
    }, //打卡完成
    outside: {
      color: '#ff9126',
      label: '外勤打卡',
      type: 'outside',
    },
    upComplete: {
      // 上班打卡成功
      type: null,
      title: '上班',
      showUpdate: true, //是否展示更新打卡
    },
    downComplete: {
      //下班打卡成功
      type: null,
      title: '下班',
      showUpdate: true, //是否展示更新打卡
    },
  };

  // 如果没有currentTime，则返回Null
  if (!currentTime) {
    return null;
  }

  //1、 当今日最后一次打卡已完成，且状态为正常时,展示clockComplete状态(可更新打卡)
  if (clockTimeList && clockTimeList.length) {
    if (clockTimeList[clockTimeList.length - 1].type == 'Normal') {
      currentType = 'clockComplete';
    }
  }

  //2、 如果还在定位中，直接拦住，返回休息茶杯
  if (currentType == 'positioning') {
    return (
      <View style={[styles.clockCompleteImg]}>
        {/* <Image
          style={{ width: 130, height: 130, resizeMode: 'contain' }}
          source={require('../../../../assets/img/clockComplete.png')}
        /> */}
      </View>
    );
  }


  // 3、如果当前时间不在任何一个打卡区间内，则展示不可打卡
  //   const time = '15:43:20';
  //   const range = '06:00-09:00';
  // 判断time是否在range时间范围内
  const getIsWithinRange = (time, range) => {
    // 将字符串拆分为开始时间和结束时间，并转换为Date对象
    // console.log(time, range)
    const [start, end] = range.split('~');
    const startTime = parse(start, 'HH:mm', new Date());
    const endTime = parse(end, 'HH:mm', new Date());
    // console.log(startTime)

    // 将时间字符串转换为Date对象
    const currentTime = parse(time, 'HH:mm:ss', new Date());

    // 创建时间范围的区间对象
    const interval = { start: startTime, end: endTime };

    // 判断当前时间是否在时间范围内
    const isWithinRange = isWithinInterval(currentTime, interval);
    return isWithinRange;
  };
  let isWithinRange = true; //默认是不在区间范围里的,展示不可打卡
  // console.log(clockTimeList)
  if (clockTimeList && clockTimeList.length && currentTime) {
    // 只要当前时间在任何一个时间区间内，则设为true
    isWithinRange = clockTimeList.some(item => {

      return getIsWithinRange(currentTime, item.clockInPeriod);
    });
  }

  if (!isWithinRange) {
    if (currentType.indexOf('Complate') > -1) {
      getAttendanceInfo();
    }
    return (
      <View style={[styles.clockCompleteImg]}>
        <Image
          style={{ width: 200, height: 200, resizeMode: 'contain' }}
          source={require('../../../../assets/img/noToClock.png')}
        />
      </View>
    );
  } else {
  }
  // console.log(currentType)
  let currentStatus = status[currentType];
  // console.log('0000000', currentStatus)
  if (currentStatus) {

    if (['in', 'out'].includes(currentType)) {
      if (!isInRange) {
        currentStatus.color = '#FF7E00';
      }
    }

    if (currentStatus.type) {
      if (currentType == 'positioning') {
        return null;
      } else {
        return (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.clockIn, { backgroundColor: currentStatus.color, shadowColor: currentStatus.color }]}
            onPress={() => {
              handleClock(currentTime);
            }}>
            <Text
              style={[
                styles.clockInText,
                { paddingBottom: 10, fontWeight: 'bold', fontSize: 24 },
              ]}>
              {currentStatus.label || '数据异常'}
            </Text>
            <Text style={[styles.clockInText, { fontSize: 18 }]}>
              {currentTime}
            </Text>
          </TouchableOpacity>
        );
      }
    } else {
      return (
        <View style={[styles.clockCompleteImg]}>
          <Image
            style={{ width: 170, height: 170, resizeMode: 'contain' }}
            source={require('../../../../assets/img/clockCompleteShow.png')}
          />

          {clockTimeList && clockTimeList.length > 0 ? (
            <View
              style={{ display: 'flex', flexDirection: 'row', marginTop: 20 }}>
              <Text style={{ color: '#101010' }}>打卡时间 {realTime ? format(realTime, "HH:mm") : ''}</Text>
              <TouchableOpacity
                onPress={() => {
                  if (currentType == 'inoutofrange') {
                    getAttendanceInfo('in');
                  } else if (currentType == 'downoutofrange') {
                    getAttendanceInfo('out');
                  } else {
                    // console.log("===============", currentType)
                    handleClock(currentTime);
                    // getAttendanceInfo('in');
                  }
                }}>
                <Text style={{ color: '#6db0f5', marginLeft: 10 }}>更新时间</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      );
    }
  }
};

// 点击打卡时的时间，存起来
let pressClockTime = '';
const windowWidth = Dimensions.get('window').width;
let subscriptionId = null;
export default function ClockIn({ navigation }) {

  const toast = useToast();

  // 刚进入页面的时间
  const [pageEntryTime, setPageEntryTime] = useState('');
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
    name: '',
    clockInRuleId: '',
    clockInRuleName: '',
    todayClockInfo: {
      alreadyClock: '',
      beLate: '',
      missing: '',
      early: '',
    },
    currentType: '',
    currentPeriod: '',
    currentRealTime: '',
    attendanceClockInList: [], //打卡地点范围信息
    clockTimeList: [], //最底部打卡进度信息
  }); //当前页面展示数据
  // 当前位置的经纬度
  const [lonLat, setLonLat] = useState({
    longitude: '',
    latitude: '',
    address: '',
    mocked: null,
  });
  const [changeTime, setChangeTime] = useState(null);
  useEffect(() => {
    if (changeTime) {
      getLocationName();
      computedCanClock();
    }

  }, [changeTime]);
  // 当前的位置描述
  const [currentLoaction, setCurrentLoaction] = useState('');

  // 是否计算完成位置
  const [isGetLocation, setGetLocation] = useState(false);
  // 是否可以打卡(在打卡范围内)
  const [isInRange, setIsInRange] = useState(false);
  useEffect(() => {
    Geolocation.requestAuthorization(
      () => { },
      error => {
        console.log('gggggg', error);
      },
    );
    computedCanClock();
  }, [clockInfo]);

  /**
   * 打卡接口
   */
  const fetchClock = async () => {
    // 关闭早退或迟到打卡提示弹窗
    setModalVisible(false);
    // toast.loading("数据提交中");

    // 点击下班打卡时，如果还不到点，一般要做个提示
    let params = {
      recordId: clockInfo.currentPeriod.id,
      // clockTime: clockInfo.currentPeriod,
      longitude: lonLat.longitude, //经度
      latitude: lonLat.latitude, //维度
      address: lonLat.address,
      deviceName: DeviceInfo.getBrand() + "-" + DeviceInfo.getDeviceNameSync(),
      auto: false,
      mocked: lonLat.mocked,
      appVersion: DeviceInfo.getBuildNumber()
    };
    const res = await ToClock(params);
    toast.hide()
    if (res.data.success) {
      Toast.info(res.data.msg);
      getAttendanceInfo();
    } else {
      Toast.error(res.data.msg);
    }
  };

  /**
   * 打卡逻辑
   */
  const toHandleClock = async () => {
    toast.loading("数据提交中");
    const currentTime = formatDate(new Date());
    // 点击打卡时的时间，存起来
    pressClockTime = currentTime;

    // 登录页面超过五分钟才调用接口重新校验校验
    const waitTIme = 2 * 60;

    // 是否超过五分钟
    const isOverFiveMinutes =
      Math.abs(
        new Date().getTime() / 1000 - new Date(pageEntryTime).getTime() / 1000,
      ) > waitTIme
        ? true
        : false;
    if (isOverFiveMinutes) {
      // 获取最新的当前位置
      await getPosition();
      // 如果拿不到位置则不能打卡

      // 获取最新的打卡范围，是否在打卡范围内
      let isInRange = await computedCanClock();
      setIsInRange(isInRange)
      doCheck();

    } else {

      // 用进入页面时存储的位置
      doCheck();
    }
  };
  const doCheck = async () => {
    // 判断当前是否是外勤打卡，如果是的话，需要调用检查表单接口
    // 如果返回false，则不允许打卡了
    // 如果不在范围内，并且不是加班打卡，就是外勤打卡

    const date = new Date().getTime();
    if (clockInfo.currentPeriod && clockInfo.currentPeriod.clockInType == 'Off') {

      const startDate = new Date(clockInfo.currentPeriod.clockInDateStr + " " + clockInfo.currentPeriod.offWorkTime).getTime();
      if (date < startDate) {
        toast.hide()
        toggleModal();
        setModalDetail({ ...modalDetail, state: 'leaveEarly' });
        return false;

      }
    }

    if (!lonLat.longitude || !lonLat.latitude) {
      Toast.error('获取位置失败，无法打卡');
      return false;
    }
    if (!isInRange) {
      toast.hide()
      toggleModal();
      setModalDetail({ ...modalDetail, state: 'outRange' });
      return false;
    }
    // if ( clockInfo.currentType != 'overtime') {
    // const isPassRes = await ClockCheck('outside');
    // getAttendanceInfo();
    // if (isPassRes.data.success) {
    // } else {
    //   toggleModal();
    //   setModalDetail({ ...modalDetail, state: 'wcsq' });
    //   return false;
    // }
    // }
    // 如果之前都没有迟到或早退,则为正常打卡
    let clockName = clockInfo.currentType == 'in' ? '上班' : '下班';
    setPreClockStatus({
      clockTime: pressClockTime,
      clockPrompt: clockName + '打卡正常',
      clockState: 'normal',
    });

    // 打卡接口调用

    fetchClock();
    toast.hide()
  }

  /**
   * 打卡防抖1s
   */
  const handleClock = debounce(toHandleClock, 1000);

  /**
   * 获取今日考勤信息
   */
  const getAttendanceInfo = async (type) => {
    console.log(type)
    //考勤组
    const res = await getTodayAttendanceInfo();
    if (res.data.success) {
      console.log('考勤页面信息', res.data.data);
      if (res.data.data.todayClockInfo && res.data.data.todayClockInfo.length>0) {
        console.log("234234234")
        Geolocation.setRNConfiguration(
          {
            skipPermissionRequests: true,
            locationProvider: 'auto'
          }
        )
        getPosition();
        watchPosition();
      
      }

      if (Math.abs(new Date().getTime() - res.data.data.serverTime) > 1000 * 60 * 5) {
        Alert.alert('提示', "请校准时间", [{
          text: '确认', onPress: async () => {
            const appSettings = Platform.OS === 'ios' ? 'App-Prefs:root' : 'android.settings';

            const canOpen = await Linking.canOpenURL(appSettings);

            if (canOpen) {
              // 如果可以打开，使用Linking.openURL打开系统设置
              Linking.openURL(appSettings);
            } else {
              navigation.goBack();
            }
          }
        }]);
      }



      // 计算是否在打卡范围内

      const clockInfo = { ...res.data.data }


      if (type) {
        clockInfo['currentType'] = type;
      }
      // clockInfo['currentType']=''
      // if(clockInfo.currentPeriod){

      //   // clockInfo['currentType']=clockInfo.currentPeriod.clockInStatus

      // }

      // const clockTimeList = res.data.data.todayClockInfo;
      // let currentClockTime = res.data.data.currentPeriod;
      // if (currentClockMap.length > 0 && currentClockMap[0].realTime) {
      //   setClockInfo({
      //     ...res.data.data,
      //     currentType:
      //       currentClockMap[0].clockName == '上班'
      //         ? 'upComplate'
      //         : 'downComplete',
      //     currentRealTime: currentClockMap[0].realTime,
      //   });
      // } else {

      setClockInfo(clockInfo);
      // }
    } else {
      //Toast.error(res.data.msg);
    }
  };

  // 计算是否可以打卡（是否在打卡范围位置内）
  const computedCanClock = async () => {
    // 只要一个距离在范围内，则方法结束，设置isInRange为true,返回true，否则返回false
    var canClock = false;

    if (
      clockInfo.locations &&
      clockInfo.locations.length &&
      lonLat.longitude &&
      lonLat.latitude
    ) {
      for (let i = 0; i < clockInfo.locations.length; i++) {
        // 获取目的地的经纬度
        let punchLon = clockInfo.locations[i].longitude;
        let punchLat = clockInfo.locations[i].latitude;
        // console.log(punchLat, punchLon)

        const distanceLocal = (
          distanceInKilometers(
            lonLat.latitude,
            lonLat.longitude,
            punchLat,
            punchLon,
          ) * 1000
        ).toFixed(0);

        if (distanceLocal < 5000) {
          if (distanceLocal <= clockInfo.locations[i].radius) {
            canClock = true;
          }
        }
      }

      // 是否在范围内
      setIsInRange(canClock);
      setGetLocation(true);
    }

    return canClock;
  };

  const toRadians = degrees => {
    return (degrees * Math.PI) / 180;
  };

  const distanceInKilometers = (lat1, lon1, lat2, lon2) => {
    const earthRadiusKm = 6371; // 地球半径平均值，单位为公里

    lat1 = toRadians(lat1);
    lon1 = toRadians(lon1);
    lat2 = toRadians(lat2);
    lon2 = toRadians(lon2);

    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadiusKm * c;
  };

  // 根据经纬度获取当前位置名称
  const getLocationName = async (longitude, latitude) => {
    console.log("xxxx", lonLat.longitude + "," + lonLat.latitude)
    if (lonLat.longitude && lonLat.latitude) {
      // const response = await axios.get(
      //   `https://restapi.amap.com/v3/geocode/regeo?location=${lonLat.longitude},${lonLat.latitude}&key=5313c99fd0b9720ff3b8233cadcaa017&radius=1000&extensions=all`,
      // );

      // http://api.tianditu.gov.cn/geocoder?postStr={'lon':116.37304,'lat':39.92594,'ver':1}&type=geocode&tk=

      // if (response.data.status == 1) {
      //   setCurrentLoaction(response.data.regeocode.formatted_address);
      //   setLonLat({ ...lonLat, address: response.data.regeocode.formatted_address });
      // }
      const response = await axios.get(
        `https://api.tianditu.gov.cn/geocoder?postStr={'lon':${lonLat.longitude},'lat':${lonLat.latitude},'ver':1}&type=geocode&tk=e8d481b294471db88e37ed6f1b4812db`
      );

      // http://api.tianditu.gov.cn/geocoder?postStr={'lon':116.37304,'lat':39.92594,'ver':1}&type=geocode&tk=

      console.log("xxx", response.data)
      if (response.data.status == '0') {
        setCurrentLoaction(response.data.result.formatted_address);
        setLonLat({ ...lonLat, address: response.data.result.formatted_address });
      }

    }
  };
  /**
   * 获取当前位置经纬度
   */
  const geoConfig = {
    timeout: 15000,
    maximumAge: 0,
    distanceFilter: 1,
    interval: 2000,
    enableHighAccuracy: false,
    // useSignificantChanges:true,

  }
  const watchGeoConfig = {
    // timeout:15000,
    maximumAge: 0,
    distanceFilter: 1,
    enableHighAccuracy: true,
    interval: 2000,
    // useSignificantChanges:true,

  }
  const watchPosition = () => {

    console.log("dddddddddddddddd")
    let location = {
      longitude: '',
      latitude: '',
      mocked: null,
    };

    try {
      const watchID = Geolocation.watchPosition(
        (info) => {
          console.log('watchPosition', JSON.stringify(info));
          // Alert.alert("XXX",JSON.stringify(info));
          // Toast.info(info.coords.longitude+","+info.coords.latitude);
          setLonLat({
            longitude: info.coords.longitude,
            latitude: info.coords.latitude,
            mocked: info.mocked
          });

          setChangeTime(new Date().getTime());
        },
        (error) => {
          // Alert.alert('t', JSON.stringify(error));
          if (error.code == 3) {
            getPosition();
          }
          if (error.code == 2) {
            Alert.alert('提示', '定位失败，请打开系统定位');
          }
        },
        watchGeoConfig
      );
      console.log(watchID)
      subscriptionId = watchID;
    } catch (error) {
      Alert.alert('持续定位异常', JSON.stringify(error));
    }
  };

  const clearWatch = () => {
    if (subscriptionId != null) {
      console.log("关闭定位", subscriptionId)
      Geolocation.clearWatch(subscriptionId);
      subscriptionId = null;
    }
  };

  const getPosition = async (relocation = false) => {
    // // 获取经纬度
    let location = {
      longitude: '',
      latitude: '',
      mocked: null,
    };
    // 获取权限
    let hasPermission = true;

    // 检查是否有权限
    if (hasPermission) {
      await new Promise((resolve, reject) => {
        const geo_success = async info => {
          setLonLat({
            longitude: info.coords.longitude,
            latitude: info.coords.latitude,
            mocked: info.mocked
          });
          setChangeTime(new Date().getTime());

          console.log('locationInfo', info)
          location.longitude = info.coords.longitude;
          location.latitude = info.coords.latitude;
          location.mocked = info.mocked;
          if (relocation) {
            toast.hide();
            Toast.info('重新定位成功');
          }

          resolve();

          // const locationUrl = `https://restapi.amap.com/v3/assistant/coordinate/convert?locations=${info.coords.longitude},${info.coords.latitude}&coordsys=gps&output=json&key=5313c99fd0b9720ff3b8233cadcaa017`;
          // const distanceLocation = await axios.get(locationUrl);
          // if (distanceLocation.data.locations) {
          //   let locations = distanceLocation.data.locations.split(',');

          //   if (locations.length == 2) {

          //   }
          // }
        };

        const geo_error = error => {
          console.log('获取经纬度失败--clockin', error);
          if (error.code == 1) {
            //Alert.alert("提示" ,"定位失败，请重新定位或授权")
            // Geolocation.requestAuthorization();
            if (error.message == 'User denied access to location services.') {
              Alert.alert("提示", "请到设置中进行定位授权");

            }
          }
          if (error.code == 3) {
            // geoConfig.enableHighAccuracy=false;
            getPosition();
          }
          if (error.code == 2) {
            Alert.alert('提示', '定位失败，请打开系统定位');
          }

          resolve();
        };
        Geolocation.getCurrentPosition(geo_success, geo_error, geoConfig);
      });
    }
    return location;
  };

  // 通用弹窗
  const [isModalVisible, setModalVisible] = useState(false);
  // 弹窗状态;目前只有外出申请有弹窗。早退申请和迟到申请暂时去掉了。
  const [modalDetails, setModalDetails] = useState({
    wcsq: {
      //外出申请
      contentText: '您未申请外出流程，无法进行外勤打卡，请先进行外出申请流程。',
      cancelButtonText: '取消',
      submitButtonText: '外出申请',
    },
    leaveEarly: {
      //早退打卡
      contentText: '早退打卡',
      cancelButtonText: '取消',
      submitButtonText: '确认打卡',
    },
    beLate: {
      //迟到打卡
      contentText: '是否进行迟到打卡',
      cancelButtonText: '取消',
      submitButtonText: '确认打卡',
    },
    outRange: {
      //迟到打卡
      contentText: '是否进行范围外打卡',
      cancelButtonText: '取消',
      submitButtonText: '确认打卡',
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
  let countInit = 0;
  const initPage = async () => {
    console.log(999999);
    var now = new Date();
    // 更新进入页面的时间
    setPageEntryTime(now);
    // // 获取详情
    getAttendanceInfo();
    //  // 获取完成打卡规则后，才能获取当前位置信息，计算是否在打卡范围内
  };

  /**
   * 返回应用时，刷新页面
   */
  const handleAppStateChange = async nextAppState => {
    if (nextAppState === 'active') {
      // 用户从其他应用切换到当前应用时
      // 执行刷新页面的操作
      let userInfo = await Storage.get('userInfo');
      if (userInfo) {
        var now = new Date();
        if (now.getTime() - countInit > 1000 * 5) {
          initPage();
        }
        countInit = now.getTime();
      }
    }
  };

  /**
   * 重新定位
   */
  const repeatGetLoacation = async () => {
    toast.loading('定位中');
    const data = await getPosition(true);

    // Toast.info("模拟定位："+data.mocked);
    // if (data.longitude && data.latitude) {

    // } else {
    //   Toast.error('获取定位失败');
    // }
  };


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
      clearWatch();
      setLonLat({
        longitude: '',
        latitude: '',
        address: '',
        mocked: null,
      })
      setChangeTime(null);
      if (AppState.removeEventListener) {
        AppState.removeEventListener('change', handleAppStateChange);
      }
    };
  }, []);

  return (
    <ScrollView style={{ flex: 1 }} edges={['bottom']}>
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
            <TouchableOpacity
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                width: 50,
              }}
              onPress={toggleClockPage}>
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
          <Text style={{ marginTop: 20, color: '#101010' }}>
            打卡时间 {preClockStatus.clockTime.substring(0, 5)}
          </Text>
          {/* 展示图片 */}
          <View style={[stylesClockComplete.clockCompleteImg]}>
            <Image
              style={{ width: 150, height: 150, resizeMode: 'contain' }}
              source={require('../../../../assets/img/clockCompleteShow.png')}
            />
          </View>
          {/* 查看打卡结果 */}
          <TouchableOpacity
            style={stylesClockComplete.bottom}
            onPress={toggleClockPage}>
            <Text style={{ color: '#0f7df1' }}>查看打卡结果</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.container}>
          {/* 顶部 */}
          <View style={styles.top}>
            <View style={styles.topIcon}>
              {/* <Text style={styles.topIconText}>{clockInfo.name}</Text> */}
              <Surname width={50} borderRadius={50} height={50} fontSize={18} name={clockInfo.name} avatarUrl={clockInfo.avatar}></Surname>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.topNameAndLocation}>
                <Text style={styles.topNameText}>{clockInfo.name}</Text>
                <TouchableOpacity onPress={repeatGetLoacation}>
                  <Text style={styles.topLocationText}>{'\ue6ad'}重新定位</Text>
                </TouchableOpacity>
              </View>
              <View>
                <TouchableOpacity onPress={() => { navigation.navigate('ClockInRule', { id: clockInfo.clockInRuleId }) }}>
                  <Text style={styles.topPositionText}>
                    {clockInfo.clockInRuleName}
                  </Text>
                </TouchableOpacity>

              </View>
            </View>
          </View>
          {/* 中间 */}
          <View style={styles.middle}>
            {/* 当前位置 */}
            <ClockLocation
              clockTimeList={clockInfo.todayClockInfo}
              isGetLocation={isGetLocation}
              currentType={clockInfo.currentType}
              currentLoaction={currentLoaction}
              isInRange={isInRange}></ClockLocation>
            {/* 打卡按钮 */}
            <ClockButton
              clockTimeList={clockInfo.todayClockInfo}
              type={clockInfo.currentType}
              isInRange={isInRange}
              realTime={clockInfo.currentPeriod ? clockInfo.currentPeriod.clockInDate : ''}
              isGetLocation={isGetLocation}
              getAttendanceInfo={getAttendanceInfo}
              handleClock={handleClock}></ClockButton>
          </View>
          {/* 底部 */}
          {/* 如果正在定位中，则都不显示 */}
          {/* 如果currentType是none，则不展示底部 */}

          <TouchableOpacity onPress={goDayStatic} style={styles.bottom}>
            {/* 详情 */}
            {clockInfo.currentType == 'none' ? null : (
              <View style={styles.bottomDetails}>
                {clockInfo.todayClockInfo && clockInfo.todayClockInfo.length
                  ? clockInfo.todayClockInfo.map((item, index) => {
                    //缺卡状态
                    if (item.isMissing) {
                      item.clockInStatus = 'Missing'
                    }
                    let text = "";
                    let textColor = "#FF7E01";
                    let statusColor = "#FFF5EB";

                    let showText = false;
                    if (item.isLate) { text = "迟到"; statusColor = "#FFF5EB"; textColor = "#FF7E01"; showText = true; }
                    if (item.isEarly) { text = "早退"; statusColor = "#FFF5EB"; textColor = "#FF7E01"; showText = true; }
                    if (!item.isLate && !item.isEarly && item.isOutOfRange) { text = "范围外"; statusColor = "#FFF5EB"; textColor = "#FF7E01"; showText = true; }

                    if (item.isOutside) { text = "外出"; statusColor = "#EBF5FF"; textColor = "#007AF6"; showText = true; item.clockInStatus = 'Normal' }
                    if (item.isOnBusiness) { text = "出差"; statusColor = "#EBF5FF"; textColor = "#007AF6"; showText = true; item.clockInStatus = 'Normal' }
                    if (item.isLeaved && !item.isCancelLeaved) { text = "请假"; statusColor = "#EBF5FF"; textColor = "#007AF6"; showText = true; item.clockInStatus = 'Normal' }



                    return (
                      <View key={index} style={[styles.bottomDetailItem,

                      {
                        maxWidth: Dimensions.get('screen').width / 2,
                        marginLeft: index % 2 == 0 && (!item.isEarly && !item.isLate && !item.outRange) ? 20 : 0,
                        marginRight: index % 2 != 0 && (!item.isEarly && !item.isLate && !item.outRange) ? 20 : 0
                      }]}>
                        <ClockStatusItem type={item.clockInStatus}></ClockStatusItem>
                        <Text
                          style={
                            { color: '#929292', justifyContent: 'center', alignItems: 'center', paddingLeft: 2, paddingRight: 2 }
                          }>
                          {item.clockInType == 'On' ? '上班' + item.onWorkTime : '下班' + item.offWorkTime}

                        </Text>
                        {showText && <View style={{ backgroundColor: statusColor, borderColor: statusColor, borderRadius: 2, marginLeft: 0, padding: 1, paddingHorizontal: 3, alignItems: "center", justifyContent: 'center' }}>
                          <Text style={{ color: textColor, fontSize: 12 }}>{text}</Text>
                        </View>}

                        {/* 中间横线 */}
                        {index % 2 == 0 && <View style={{ borderTopWidth: 1, width: 12, marginHorizontal: 5, borderTopColor: '#bbb' }}></View>}
                      </View>
                    );
                  })
                  : null}
              </View>
            )}
          </TouchableOpacity>

        </View>
      )}

      {/* 弹窗 */}
      <Modal
        // animationType="slide"
        visible={isModalVisible}
        onRequestClose={toggleModal}
        transparent={true}>
        <View style={stylesModal.modalContainer}>
          <View style={stylesModal.modalContent}>
            <View style={stylesModal.modalContentTop}>
              <Text style={{ color: '#F67A00', fontFamily: "iconfont", fontSize: 50 }}>{'\ue7a7'}</Text>
            </View>
            <View style={stylesModal.modalContentMiddle}>
              <Text style={{ fontSize: 16, color: '#F67A00', lineHeight: 21 }}>
                {modalDetails[modalDetail.state].contentText}  {modalDetail.state == 'leaveEarly' && format(new Date(), 'HH:mm')}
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
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
                  {modalDetails[modalDetail.state].cancelButtonText}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[stylesModal.closeButton]}
                onPress={handleSubmitModal}>
                <Text style={{ color: '#1882f1', fontSize: 15 }}>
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
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  topLocationText: {
    color: '#0e7bf1',
    fontFamily: 'iconfont',
    height: 20,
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
    marginTop: 54,
    height: 170,
    width: 170,
    backgroundColor: '#007AF6',
    borderRadius: 95,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 8,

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
    justifyContent: 'center',
    marginTop: 15,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  bottomDetailItem: {
    height: 20,
    marginTop: 8,
    // width:Dimensions.get('screen').width*0.4,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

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
    alignItems: 'center',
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
    height: 200,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalContentTop: {

    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContentMiddle: {
    alignItems: 'center',
    flex: 1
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
