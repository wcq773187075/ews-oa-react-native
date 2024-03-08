import Geolocation from '@react-native-community/geolocation';
import axios from 'react-native-axios';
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
              console.log('获取到了经纬度111');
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
