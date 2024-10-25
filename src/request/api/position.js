import Geolocation from '@react-native-community/geolocation';
import { Alert } from 'react-native';
/**
   * 获取当前位置经纬度
   */
export async function getPosition(){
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
        location.longitude = info.coords.longitude;
        location.latitude = info.coords.latitude;
        resolve();
      };

      const geo_error = error => {
        console.log('获取经纬度失败--clockin', error);
          if(error.code==1){
            console.log("定位失败，请到系统设置中进行授权")
            Alert.alert("提示" ,"定位失败，请到系统设置中进行授权")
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
        distanceFilter: 2,
      });
    });
  }
  return location;
  };
