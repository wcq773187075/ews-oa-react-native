import Toast from 'react-native-toast-hybrid';
import {getTodayAttendanceInfo,ToClock} from '../../../../../request/api/attendanceClockIn';
import axios from 'react-native-axios';
import {
  parse,
  isWithinInterval,
} from 'date-fns';

// /**
//  * 获取今日考勤信息
//  */
// const getAttendanceInfo = async () => {
//   let clockInfo;
//   const res = await getTodayAttendanceInfo();
//   if (res.data.success) {
//     // 计算是否在打卡范围内
//     const clockTimeList = res.data.data.clockTimeList;
//     let currentClockTime = res.data.data.currentClockTime;
//     let currentClockMap = [];
//     if (clockTimeList && clockTimeList.length > 0) {
//       currentClockMap = clockTimeList.filter(it => it.time == currentClockTime);
//     }
//     if (currentClockMap.length > 0 && currentClockMap[0].realTime) {
//       clockInfo = {
//         ...res.data.data,
//         currentType:
//           currentClockMap[0].clockName == '上班'
//             ? 'upComplate'
//             : 'downComplate',
//         currentRealTime: currentClockMap[0].realTime,
//       };
//     } else {
//       clockInfo = res.data.data;
//     }
//   } else {
//     Toast.error(res.data.msg);
//   }
//   return clockInfo;
// };
  /**
   * 获取今日考勤信息
   */
  const getAttendanceInfo = async () => {
        let clockInfo;
    //考勤组
    const res = await getTodayAttendanceInfo();
    if (res.data.success) {
      // console.log('考勤页面信息', res.data.data);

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

       clockInfo = { ...res.data.data }
      // }
    } else {
      //Toast.error(res.data.msg);
    }
    return clockInfo;
  };

/**
 * 打卡接口,返回是否打卡成功
 */
const fetchClock = async (lonLat,clockInfo,address,mocked) => {
  if(!clockInfo || !lonLat){
    return false
  }
  let isClockSuccess = false
  const pressClockTime = formatDate(new Date());

  // // 点击下班打卡时，如果还不到点，一般要做个提示
  // let params = {
  //   attendanceId: clockInfo.attendanceId,
  //   clockTime: clockInfo.currentClockTime,
  //   clockType: clockInfo.currentType,
  //   realClockTime: pressClockTime.substring(0, 5),
  //   longitude: lonLat.longitude, //经度
  //   latitude: lonLat.latitude, //维度
  // };
  // const res = await ToClock(params);
  // if (res.data.success) {
  //   isClockSuccess = true
  // } else {
  //   isClockSuccess = false
  // }

  // return isClockSuccess

      // 点击下班打卡时，如果还不到点，一般要做个提示
      let params = {
        recordId: clockInfo.currentPeriod.id,
        // clockTime: clockInfo.currentPeriod,
        longitude: lonLat.longitude, //经度
        latitude: lonLat.latitude, //维度
        address: address,
        deviceName: DeviceInfo.getBrand() + "-" + DeviceInfo.getDeviceNameSync(),
        auto: true,
        mocked:mocked,
        appVersion:DeviceInfo.getBuildNumber()
      };
      console.log("params",params)
      const res = await ToClock(params);
      if (res.data.success) {
        isClockSuccess = true
        Toast.info(res.data.msg)
      } else {
        isClockSuccess = false
      }
      console.log(res.data)
      return isClockSuccess;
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
  // 计算是否可以打卡（是否在打卡范围位置内）
  const computedCanClock = async (clockInfo,lonLat) => {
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
    }

    return canClock;
  };
/**
 * 打卡逻辑，返回是否打卡成功
 */
const toHandleClock = async (clockInfo) => {
  let isClockSuccess = false
  // 获取最新的当前位置
  const location = await getPosition();
  // 如果拿不到位置则不能打卡
  if (!location.longitude || !location.latitude) {
    // Toast.error('获取位置失败，无法打卡');
    return false;
  }
  const inRange= await computedCanClock(clockInfo,location);
  if(!inRange){return isClockSuccess;}
 const address= await getLocationName(location.longitude,location.latitude);
 console.log("address",address)

  
  // 打卡接口调用
  isClockSuccess =await fetchClock(location,clockInfo,address,location.mocked);
  return isClockSuccess
};

/**
 * 获取当前位置经纬度
 */
import Geolocation from '@react-native-community/geolocation';
import DeviceInfo from 'react-native-device-info';
import Storage from '../../../../../Storage';
import { Alert } from 'react-native';
const getPosition = async () => {
  // // 获取经纬度
  let location = {
    longitude: '',
    latitude: '',
    mocked:null,
  };
  // 获取权限
  let hasPermission = true;

  // 检查是否有权限
  if (hasPermission) {
    await new Promise((resolve, reject) => {
      const geo_success = async info => {
        // Toast.info("模拟定位："+info.mocked);
        // const locationUrl = `https://restapi.amap.com/v3/assistant/coordinate/convert?locations=${info.coords.longitude},${info.coords.latitude}&coordsys=gps&output=json&key=5313c99fd0b9720ff3b8233cadcaa017`;
        // const distanceLocation = await axios.get(locationUrl);
        // if (distanceLocation.data.locations) {
        //   let locations = distanceLocation.data.locations.split(',');

        //   if (locations.length == 2) {
        //     location.longitude = locations[0];
        //     location.latitude = locations[1];
        //     resolve();
        //   }
        // }
        let version=DeviceInfo.getSystemVersion();
        console.log(version,version)
        location.mocked=info.mocked;
        location.longitude = info.coords.longitude;
        location.latitude = info.coords.latitude;
        resolve();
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
            // Alert.alert("提示" ,"定位失败，请打开系统定位")
            // Toast.error("请打开系统定位",)
           }
        resolve();
      };
      Geolocation.getCurrentPosition(geo_success, geo_error, {
        timeout: 15000,
        maximumAge: 15000,
        distanceFilter: 2,
        // enableHighAccuracy:true
      });
    });
  }
  return location;
};
  // 根据经纬度获取当前位置名称
  const getLocationName = async (longitude, latitude) => {
    // if (longitude && latitude) {
    //   const response = await axios.get(
    //     `https://restapi.amap.com/v3/geocode/regeo?location=${longitude},${latitude}&key=5313c99fd0b9720ff3b8233cadcaa017&radius=1000&extensions=all`,
    //   );
    //   console.log('高德',response.data)
    //   if (response.data.status == 1) {
    //     return response.data.regeocode.formatted_address;

    //   }
    // }

    // console.log(lonLat.longitude,lonLat.latitude)
    if (longitude && latitude) {
            const response = await axios.get(
              `https://api.tianditu.gov.cn/geocoder?postStr={'lon':${longitude},'lat':${latitude},'ver':1}&type=geocode&tk=e8d481b294471db88e37ed6f1b4812db`
      );
      // http://api.tianditu.gov.cn/geocoder?postStr={'lon':116.37304,'lat':39.92594,'ver':1}&type=geocode&tk=

      if (response.data.status == '0') {
        return response.data.result.formatted_address
      }
    }

    return '异常地址';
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
    const [start, end] = range.split('~');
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
      console.log("============",item.clockInDate)
      if(item.clockInDate){
        return false;
      }
      console.log("============",item.clockInType)

      let range=item.clockInPeriod;
      if(item.clockInType=='Off'){
        range=item.offWorkTime+"~"+item.offWorkPermitEndTime;
      }
      console.log("============",range)
      return getIsWithinRange(currentTime, range);
    });
  }
  return isWithinRange
}

export const autoClock = async (fn) => {
  const key='clockInTime';
  const preTime=await Storage.get(key);
  const now =new Date().getTime();
  if(preTime&&now-preTime<1000*5){
    return false;
  }

  Storage.set(key,now);

  console.log('执行了打卡');
  const clockInfo = await getAttendanceInfo();
  // 先判断是否可以打卡
  
  const isCanClock = handleIsCanClock(clockInfo.todayClockInfo)
  console.log("isCanClock",isCanClock)
  if(!isCanClock){
    console.log('当前不能打卡');
    return false
  }

  let isClockSuccess = false
  isClockSuccess =await toHandleClock(clockInfo);

  if(isClockSuccess == true){
    // let title="自动打卡成功"
    // // fn(title,title)
    // Toast.info(title);
  }
};
