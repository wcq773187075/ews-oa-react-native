// 行政值班打卡
// 暂时使用：考勤打卡-打卡
import Toast from 'react-native-toast-hybrid';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  Platform,
  TouchableOpacity,
  Image,
  Modal,
  AppState,
  Dimensions, TextInput
} from 'react-native';
import { useState, useEffect } from 'react';
import {
  getTodayAttendanceInfo,
  ToClock,
  ClockCheck,
} from '../../../../request/api/attendanceClockIn';
import Geolocation from '@react-native-community/geolocation';
import axios from 'react-native-axios';
import { debounce } from '../../../../utils';
import {
  parse,
  isWithinInterval,
} from 'date-fns';
import Storage from '../../../../Storage';
import UploadFileView from '../../../component/UploadFileView';

const currentTypeOptions = {
  in: '上班打卡',
  out: '下班打卡',
  overtime: '加班打卡',
  none: '今日无需打卡',
};

// 底部上班/打卡状态颜色
const ClockStatusItem = ({ type }) => {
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
          { backgroundColor: '#ff7e00' },
        ]}>
        <Text style={styles.bottomDetailItemIcon}>{'\ue6e7'}</Text>
      </View>
    ),
    notYet: (
      <View
        style={[
          styles.bottomDetailItemIconContain,
          { backgroundColor: '#cbcbcb' },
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
  clockTimeList,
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
    upComplate: {
      // 上班打卡成功
      prompt: '上班打卡正常',
    },
    downComplate: {
      //下班打卡成功
      prompt: '下班打卡正常',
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
  if (clockTimeList && clockTimeList.length) {
    if (clockTimeList[clockTimeList.length - 1].type == 'normal') {
      type = 'clockComplete';
      currentStatus = status.clockComplete;
    }
  }

  return currentStatus.color ? (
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
        <Text style={[styles.locationText, { color: currentStatus.color }]}>
          {/* 加班打卡不展示位置信息 */}
          {type == 'overtime' ? null : currentLoaction}
        </Text>
      </View>
    </View>
  ) : (
    <View>
      <View style={styles.prompt}>
        <Text style={[styles.promptText, { color: '#676767' }]}>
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
const ClockButton = ({
  type,
  handleClock,
  isInRange,
  isGetLocation,
  clockTimeList,
  realTime,
  getAttendanceInfo
}) => {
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
  } else if (currentType != 'none') {
    //并且不是今日休息

    currentType = 'positioning';
  }

  const status = {
    in: {
      color: '#007af6',
      label: '值班签到',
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
    upComplate: {
      // 上班打卡成功
      type: null,
      title:'上班',
      showUpdate: true, //是否展示更新打卡
    },
    downComplate: {
      //下班打卡成功
      type: null,
      title:'下班',
      showUpdate: true, //是否展示更新打卡
    },
  };

  // 如果没有currentTime，则返回Null
  if (!currentTime) {
    return null;
  }

  //1、 当今日最后一次打卡已完成，且状态为正常时,展示clockComplete状态(可更新打卡)
  if (clockTimeList && clockTimeList.length) {
    if (clockTimeList[clockTimeList.length - 1].type == 'normal') {
      currentType = 'clockComplete';
    }
  }

  //2、 如果还在定位中，直接拦住，返回休息茶杯
  if (currentType == 'positioning') {
    return (
      <View style={[styles.clockCompleteImg]}>
        <Image
          style={{ width: 130, height: 130, resizeMode: 'contain' }}
          source={require('../../../../assets/img/clockComplete.png')}
        />
      </View>
    );
  }

  // 3、如果当前时间不在任何一个打卡区间内，则展示不可打卡
  //   const time = '15:43:20';
  //    const range = '06:00-09:00';
  // 判断time是否在range时间范围内
  const getIsWithinRange = (time, range) => {
    // 将字符串拆分为开始时间和结束时间，并转换为Date对象
    const [start, end] = range.split('-');
    const startTime = parse(start, 'HH:mm', new Date());
    const endTime = parse(end, 'HH:mm', new Date());

    // 将时间字符串转换为Date对象
    const currentTime = parse(time, 'HH:mm:ss', new Date());

    // 创建时间范围的区间对象
    const interval = { start: startTime, end: endTime };

    // 判断当前时间是否在时间范围内
    const isWithinRange = isWithinInterval(currentTime, interval);
    return isWithinRange;
  };
  let isWithinRange = true; //默认是不在区间范围里的,展示不可打卡
  if (clockTimeList && clockTimeList.length && currentTime) {
    // 只要当前时间在任何一个时间区间内，则设为true
    isWithinRange = clockTimeList.some(item => {
      return getIsWithinRange(currentTime, item.time);
    });
  }

  if (!isWithinRange) {
    return (
      <View style={[styles.clockCompleteImg]}>
        <Image
          style={{ width: 200, height: 200, resizeMode: 'contain' }}
          source={require('../../../../assets/img/noToClock.png')}
        />
      </View>
    );
  }

  let currentStatus = status[currentType];
  if (currentStatus) {
    if (currentStatus.type) {
      if (currentType == 'positioning') {
        return null;
      } else {
        return (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.clockIn, { backgroundColor: '#ffffff', borderWidth: 7, borderColor: currentStatus.color }]}
            onPress={() => {
              handleClock(currentTime);
            }}>
            <Text style={[styles.clockInText, { paddingBottom: 10, fontWeight: 'bold', fontSize: 22, color: currentStatus.color }]}>
              {currentStatus.label || '数据异常'}
            </Text>
            <Text style={[styles.clockInText, { fontSize: 18, color: currentStatus.color }]}>
              {currentTime}
            </Text>
          </TouchableOpacity>
        );
      }
    } else {
      return (
        <View style={[styles.clockCompleteImg]}>
          <Image
            style={{ width: 130, height: 130, resizeMode: 'contain' }}
            source={require('../../../../assets/img/clockCompleteShow.png')}
          />

          {clockTimeList && clockTimeList.length > 0 ? (
            <View style={{ display: 'flex', flexDirection: 'row' }}>
              <Text>
                打卡时间{realTime}
              </Text>
              {/* <TouchableOpacity
                onPress={() => {
                  handleClock(currentTime);
                }}>
                <Text style={{ color: '#6db0f5', marginLeft: 10 }}>更新时间</Text>
              </TouchableOpacity> */}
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
export default function DutyClockIn({ navigation }) {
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
      longitude: lonLat.longitude, //经度
      latitude: lonLat.latitude, //维度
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
  const toHandleClock = async () => {
    const currentTime = formatDate(new Date());
    // 点击打卡时的时间，存起来
    pressClockTime = currentTime;

    // 登录页面超过五分钟才调用接口重新校验校验
    const waitTIme = 5 * 60;

    // 是否超过五分钟
    const isOverFiveMinutes =
      Math.abs(
        new Date().getTime() / 1000 - new Date(pageEntryTime).getTime() / 1000,
      ) > waitTIme
        ? true
        : false;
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
          setModalDetail({ ...modalDetail, state: 'wcsq' });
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
          setModalDetail({ ...modalDetail, state: 'wcsq' });
          return false;
        }
      }
    }

    // 如果之前都没有迟到或早退,则为正常打卡
    let clockName = clockInfo.currentType == 'in' ? '上班' : '下班';
    setPreClockStatus({
      clockTime: pressClockTime,
      clockPrompt: clockName + '打卡正常',
      clockState: 'normal',
    });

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
      console.log('考勤页面信息', res.data.data);
      // 计算是否在打卡范围内
      const clockTimeList = res.data.data.clockTimeList;
      let currentClockTime = res.data.data.currentClockTime;
      const currentClockMap = clockTimeList.filter(it => it.time == currentClockTime);
      console.log(currentClockMap)
      if (currentClockMap.length > 0 && currentClockMap[0].realTime) {
        setClockInfo({ ...res.data.data, currentType: currentClockMap[0].clockName == '上班' ? 'upComplate' : 'downComplate', currentRealTime: currentClockMap[0].realTime });

      } else {
        setClockInfo(res.data.data);
      }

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

        const distanceLocal = (
          distanceInKilometers(
            lonLat.latitude,
            lonLat.longitude,
            punchLat,
            punchLon,
          ) * 1000
        ).toFixed(0);

        console.log(`两地之间的距离大约为 ${distanceLocal} m`);

        if (distanceLocal < 5000) {
          if (distanceLocal <= clockInfo.attendanceClockInList[i].distance) {
            canClock = true;
          }

          // let url = `https://restapi.amap.com/v3/distance?type=0&origins=${lonLat.longitude},${lonLat.latitude}&destination=${punchLon},${punchLat}&output=json&key=2cfb9a097e52ba614947b6e1aefd5d6a`;
          // const distance = await axios.get(url);
          // // 如果获取到的距离在打卡范围内，则可以打卡
          //  console.log(distance.data.results[0].distance);
          // if (distance.data.status == 1) {
          //   // 只要一个可以打卡，就跳出循环
          //   if (distance.data.results.length) {
          //     // Alert.alert('提示','当前经纬度'+JSON.stringify(lonLat)+'规定经纬度'+JSON.stringify(clockInfo.attendanceClockInList[i].longi)+JSON.stringify(clockInfo.attendanceClockInList[i].lati)+JSON.stringify(clockInfo.attendanceClockInList[i].address))
          //     // Alert.alert('提示','当前距离'+JSON.stringify(distance.data.results[0].distance)+'规定距离'+JSON.stringify(clockInfo.attendanceClockInList[i].distance)+JSON.stringify(clockInfo.attendanceClockInList[i].address))
          //     // 如果在范围内，则设置为true

          //     if (
          //       distance.data.results[0].distance <=
          //       clockInfo.attendanceClockInList[i].distance
          //     ) {
          //       canClock = true;
          //     }
          //   }
          // } else {

          //   if (
          //    distanceLocal<=
          //     clockInfo.attendanceClockInList[i].distance
          //   ) {
          //     canClock = true;
          //   }

          // }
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
              console.log('获取到了经纬度22');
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
        Geolocation.getCurrentPosition(geo_success, geo_error, {
          timeout: 10000,
          maximumAge: 1000,
          distanceFilter: 5,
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
    var now = new Date();
    // 更新进入页面的时间
    setPageEntryTime(now);

    // // 获取详情
    getAttendanceInfo();
    //  // 获取完成打卡规则后，才能获取当前位置信息，计算是否在打卡范围内
    getPosition();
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
        setCountInit(now.getTime());
      }
    }
  };

  /**
   * 重新定位
   */
  const repeatGetLoacation = async () => {
    const data = await getPosition();
    if (data.longitude && data.latitude) {
      Toast.info('重新定位成功');
    } else {
      Toast.error('获取定位失败');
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

  // 填报信息
  const [form, setForm] = useState({})

  return (
    <View style={{ flex: 1 }} edges={['bottom']}>
      <ScrollView style={{ flex: 1 }}>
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
                  textAlign: 'center'
                }}>
                {preClockStatus.clockPrompt}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 }}>
              <View style={[styles.locationIconContain,]}>
                <Text style={styles.locationIcon}>{'\ue6eb'}</Text>
              </View>
              <Text style={{ textAlign: 'center' }}>
                打卡时间 {preClockStatus.clockTime.substring(0, 5)}
              </Text>
            </View>
            {/* 展示图片 */}
            <View style={[stylesClockComplete.clockCompleteImg]}>
              <Image
                style={{ width: 150, height: 150, resizeMode: 'contain' }}
                source={require('../../../../assets/img/clockCompleteShow.png')}
              />
            </View>
            {/* 查看打卡结果，最终注释掉 */}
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
                <Text style={styles.topIconText}>{clockInfo.username[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.topNameAndLocation}>
                  <Text style={styles.topNameText}>{clockInfo.username}</Text>
                  <TouchableOpacity onPress={repeatGetLoacation}>
                    <Text style={styles.topLocationText}>{'\ue6ad'}重新定位</Text>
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
                realTime={clockInfo.currentRealTime}
                isGetLocation={isGetLocation}
                getAttendanceInfo={getAttendanceInfo}
                handleClock={handleClock}></ClockButton>
            </View>
            {/* 底部 */}
            {/* 如果正在定位中，则都不显示 */}
            {/* 如果currentType是none，则不展示底部 */}
            {isGetLocation || clockInfo.currentType == 'none' ? (
              <TouchableOpacity onPress={goDayStatic} style={styles.bottom}>
                {/* 详情 */}
                {clockInfo.currentType == 'none' ? null : (
                  <View style={styles.bottomDetails}>
                    <Text>请于{clockInfo.currentClockTime}进行值班签到</Text>
                    {clockInfo.clockTimeList.length
                      ? clockInfo.clockTimeList.map((item, index) => {
                        return (
                          <View key={index} style={styles.bottomDetailItem}>
                            <ClockStatusItem type={item.type}></ClockStatusItem>
                            <Text style={[{ color: '#929292', width: 125, paddingLeft: 5 }]}>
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
        {/* <Modal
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
      </Modal> */}

        {/* 提示、填报信息 */}
        <View style={styles.tipTextBox}>
          <Text style={styles.tipText}>注：请于下个班次值班前进行信息提交，若没提交系统默认无信息。</Text>
        </View>
        <View style={{ marginBottom: 20 }}>
          <View style={[formStyles.background]}>
            <View style={[formStyles.label]}><Text style={formStyles.lableFont}>学生违规情况</Text></View>
            <TextInput style={formStyles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
              onChangeText={value => { console.log(value) }} value={form.workPlan}
            ></TextInput>
          </View>
          <View style={formStyles.empty} />
          <View style={[formStyles.background]}>
            <View style={[formStyles.label]}><Text style={formStyles.lableFont}>其它情况</Text></View>
            <TextInput style={formStyles.input} placeholder='请填写' placeholderTextColor={"#9EA0A4"} multiline={true}
              onChangeText={value => { console.log(value) }} value={form.workPlan}
            ></TextInput>
          </View>
          <View style={formStyles.empty} />
          {/* 附件说明 */}
          <UploadFileView style={{ marginBottom: 30, }} detailTitle="现场照片" isFile={false} onSuccess={(val) => {
            console.log('接收到的val:', val)
            let files = val.map(e => { return e.file });
            console.log('files数据：', files)
            setForm({ ...form, attachments: files })
          }}></UploadFileView>
        </View>
      </ScrollView>
      <TouchableOpacity onPress={() => { }} style={formStyles.submitBox}>
        <View style={formStyles.submitText}><Text style={{ color: 'white' }} >提交</Text></View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'white',
    margin: 7,
    minHeight: 380,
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
    // height: 358,
    display: 'flex',
    alignItems: 'center',
    marginBottom: 20
  },
  prompt: {
    height: 25,
    marginTop: 21,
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
    marginTop: 30,
    height: 150,
    width: 150,
    backgroundColor: '#007AF6',
    borderRadius: 95,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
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
    marginTop: 30,
    paddingBottom: 10,
  },
  bottomDetailItem: {
    width: '50%',
    height: 20,
    marginTop: 8,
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
  // 提示
  tipTextBox: {
    paddingHorizontal: 14,
    paddingBottom: 6
  },
  tipText: {
    fontSize: 12,
    color: '#ff0000'
  }
  // 信息填报

});

// 打卡完成页面样式
const stylesClockComplete = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    margin: 7,
    minHeight: 280,
  },
  clockStatus: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockCompleteImg: {
    marginTop: 20,
    height: 150,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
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
// 填报信息样式
const formStyles = StyleSheet.create({
  empty: {
    height: 10
  },
  input: {
    color: '#333'
  },
  inputArea: {
    marginLeft: 15,
    marginBottom: 15,
    marginRight: 15,
    minHeight: 100,
    padding: 0,
    textAlignVertical: 'top',

  },
  label: {
    flexDirection: "row", alignItems: 'center', flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16
  },
  picker: {
    flexDirection: "row", alignItems: 'center'
  },

  background: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 15
  },
  submitBox: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10
  },
  submitText: {
    height: 40,
    lineHeight: 32,
    width: '80%',
    color: '#fff',
    backgroundColor: '#007FFF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 8,
  }
})
