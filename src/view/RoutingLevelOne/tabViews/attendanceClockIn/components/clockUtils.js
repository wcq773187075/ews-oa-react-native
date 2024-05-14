import Toast from 'react-native-toast-hybrid';
import {getTodayAttendanceInfo,ToClock} from '../../../../../request/api/attendanceClockIn';
import axios from 'react-native-axios';
import {
  parse,
  isWithinInterval,
} from 'date-fns';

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
        const locationUrl = `https://restapi.amap.com/v3/assistant/coordinate/convert?locations=${info.coords.longitude},${info.coords.latitude}&coordsys=gps&output=json&key=5313c99fd0b9720ff3b8233cadcaa017`;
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

// 判断当前时间段是否可以打卡
const handleIsCanClock = (clockTimeList)=>{
  // 3、如果当前时间不在任何一个打卡区间内，则展示不可打卡
  //   const time = '15:43:20';
  //    const range = '06:00-09:00';
  // 判断time是否在range时间范围内
  if(!clockTimeList||clockTimeList.length==0){
return false;
  }
  const getIsWithinRange = (time, range) => {
    // 将字符串拆分为开始时间和结束时间，并转换为Date对象
    const [start, end] = range.split('-');
    const startTime = parse(start, 'HH:mm', new Date());
    const endTime = parse(end, 'HH:mm', new Date());

    // 将时间字符串转换为Date对象
    const currentTime = parse(time, 'HH:mm:ss', new Date());

    // 创建时间范围的区间对象
    const interval = {start: startTime, end: endTime};

    // 判断当前时间是否在时间范围内
    const isWithinRange = isWithinInterval(currentTime, interval);
    return isWithinRange;
  };
  let isWithinRange = true; //默认是不在区间范围里的,展示不可打卡
  const currentTime = formatDate(new Date());
  if (clockTimeList && clockTimeList.length && currentTime) {
    // 只要当前时间在任何一个时间区间内，则设为true
    isWithinRange = clockTimeList.some(item => {
      if(item.realTime){
        return false;
      }
      return getIsWithinRange(currentTime, item.time);
    });
  }



  return isWithinRange
}

export const autoClock = async (fn) => {
  console.log('执行了打卡');
  const clockInfo = await getAttendanceInfo();
  // 先判断是否可以打卡
  
  const isCanClock = handleIsCanClock(clockInfo.clockTimeList)
  if(!isCanClock){
    console.log('当前不能打卡');
    return false
  }

  let isClockSuccess = false
  isClockSuccess =await toHandleClock(clockInfo);

  if(isClockSuccess == true){
    let title="自动打卡成功"
    fn(title,title)
    Toast.info(title);
  }
};
