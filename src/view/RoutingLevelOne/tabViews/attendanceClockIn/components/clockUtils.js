import Toast from 'react-native-toast-hybrid';
import {getTodayAttendanceInfo,ToClock} from '../../../../../request/api/attendanceClockIn';
import axios from 'react-native-axios';

/**
 * 获取今日考勤信息
 */
const getAttendanceInfo = async () => {
  let clockInfo;
  const res = await getTodayAttendanceInfo();
  if (res.data.success) {
    // 计算是否在打卡范围内
    const clockTimeList = res.data.data.clockTimeList;
    let currentClockTime = res.data.data.currentClockTime;
    let currentClockMap = [];
    if (clockTimeList && clockTimeList.length > 0) {
      currentClockMap = clockTimeList.filter(it => it.time == currentClockTime);
    }
    if (currentClockMap.length > 0 && currentClockMap[0].realTime) {
      clockInfo = {
        ...res.data.data,
        currentType:
          currentClockMap[0].clockName == '上班'
            ? 'upComplate'
            : 'downComplate',
        currentRealTime: currentClockMap[0].realTime,
      };
    } else {
      clockInfo = res.data.data;
    }
  } else {
    Toast.error(res.data.msg);
  }
  return clockInfo;
};

/**
 * 打卡接口,返回是否打卡成功
 */
const fetchClock = async (lonLat,clockInfo) => {
  if(!clockInfo || !lonLat){
    return false
  }
  let isClockSuccess = false
  const pressClockTime = formatDate(new Date());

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
    isClockSuccess = true
  } else {
    isClockSuccess = false
  }

  return isClockSuccess
};

/**
 * 打卡逻辑，返回是否打卡成功
 */
const toHandleClock = async (clockInfo) => {
  // 获取最新的当前位置
  const location = await getPosition();
  // 如果拿不到位置则不能打卡
  if (!location.longitude || !location.latitude) {
    Toast.error('获取位置失败，无法打卡');
    return false;
  }

  let isClockSuccess = false
  // 打卡接口调用
  isClockSuccess =await fetchClock(location,clockInfo);
  return isClockSuccess
};

/**
 * 获取当前位置经纬度
 */
import Geolocation from '@react-native-community/geolocation';
const getPosition = async () => {
  // // 获取经纬度
  let location = {
    longitude: '',
    latitude: '',
  };
  // 获取权限
  let hasPermission = true;

  // 检查是否有权限
  if (hasPermission) {
    await new Promise((resolve, reject) => {
      const geo_success = async info => {
        const locationUrl = `https://restapi.amap.com/v3/assistant/coordinate/convert?locations=${info.coords.longitude},${info.coords.latitude}&coordsys=gps&output=json&key=e4d09bce217b8bd8b1d2f682ed5c197a`;
        const distanceLocation = await axios.get(locationUrl);
        if (distanceLocation.data.locations) {
          let locations = distanceLocation.data.locations.split(',');

          if (locations.length == 2) {
            location.longitude = locations[0];
            location.latitude = locations[1];
            resolve();
          }
        }
      };

      const geo_error = error => {
        console.log('获取经纬度失败--clockin', error);
          if(error.code==1){
            console.log("定位失败，请到系统设置中进行授权")
            // Alert.alert("提示" ,"定位失败，请重新定位或授权")
            Geolocation.requestAuthorization();
          }
          if(error.code==3){
           getPosition();
          }
          if(error.code==2){
            Alert.alert("提示" ,"定位失败，请打开系统定位")
           }
        resolve();
      };
      Geolocation.getCurrentPosition(geo_success, geo_error, {
        timeout: 15000,
        maximumAge: 15000,
        distanceFilter: 5,
      });
    });
  }
  return location;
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

export const autoClock = async (fn) => {
  const clockInfo = await getAttendanceInfo();
  let isClockSuccess = false
  isClockSuccess =await toHandleClock(clockInfo);

  if(isClockSuccess == true){
    fn('自动打卡成功','自动打卡成功')
  }
};
