import { useFocusEffect, useIsFocused } from "@react-navigation/native";

import React, { useCallback, useEffect, useRef, useState } from "react";

import { Alert, Animated, AppState, BackHandler, Dimensions, DrawerLayoutAndroid, Easing, Linking, PermissionsAndroid, Platform, StyleSheet, Text, TouchableOpacity, Vibration, View } from "react-native";

import { Camera, useCameraDevice, useCodeScanner, } from "react-native-vision-camera"
import { LinearGradient, Rect, Stop, Svg } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import RNPermissions, { PERMISSIONS, RESULTS } from 'react-native-permissions';
const ScanScreen = ({ route, navigation }) => {
  const device = useCameraDevice('back');

  const [active, setActive] = useState(false)
  const forcus = useIsFocused();
  const [pageFrom, setPageFrom] = useState('');
  const [height, setHeight] = useState(0);
  useEffect(() => {
    setActive(true);
    if (route.params && route.params.from) {
      setPageFrom(route.params.from)
    }
  }, []);

  const showCodeAlert = (value, onDismissed) => {
    console.log("eee", pageFrom)

    let val = value;
    if (value.value) {
      val = value.value
    }
    console.log('扫描结果：---', val)
    navigation.replace(route.params.from, {
      to: pageFrom,
      from: 'QrCode',//从哪里来
      data: {
        value: val,
      },
      id: val

    });
    onDismissed();
  }
  const isShowingAlert = useRef(false)
  const onCodeScanned = useCallback((codes) => {
    console.log(`Scanned ${codes.length} codes:`, codes)
    const value = codes[0]?.value
    if (value == null) return
    if (isShowingAlert.current) return
    showCodeAlert(value, () => {
      isShowingAlert.current = false
    })
    isShowingAlert.current = true
  }, [])
  const codeScanner = useCodeScanner({

    codeTypes: ['qr', 'ean-13'],

    onCodeScanned: onCodeScanned

  });
  async function checkCameraPermission(permission) {
    try {

      const cameraPermission = await RNPermissions.check(permission);

      switch (cameraPermission) {
        case RESULTS.UNAVAILABLE:
          console.log('Camera permission is not available on this device.');
          Linking.openSettings();
          break;
        case RESULTS.DENIED:
          console.log('User has explicitly denied access to the camera.');
          break;
        case RESULTS.LIMITED:
          console.log('User has limited access to the camera.');
          break;
        case RESULTS.GRANTED:
          console.log('User has granted access to the camera.');
          break;
        default:
          console.log('Unknown permission status');
      }

      return cameraPermission === RESULTS.GRANTED;
    } catch (error) {
      console.warn('Error occurred while checking camera permission:', error);
      return false;
    }
  }
  const [granded, setGranded] = useState(false);

  useEffect(() => {
    if (granded) {
      navigation.replace('ScanScreen', { from: pageFrom });
    }
  }, [granded]);

  useEffect(() => {
    // console.log(device, 'device')
    setActive(true)
    setHeight(Dimensions.get('screen').height);
    // if (Platform.OS == 'android') {
    //   onAuth()
    // }
    // if(Platform.OS=='ios'){

    // 使用函数
    const permition = Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
    checkCameraPermission(permition).then(granted => {
      console.log("检查权限：", granted)
      if (!granted) {
        if (Platform.OS == 'ios') {
          // 请求权限
          RNPermissions.request(permition).then(result => {
            console.log("权限：", result)
            // 用户可能在此处更改了权限设置
            if (result != 'granted') {
              Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
            } else {
              setGranded(true);
              // navigation.replace('ScanScreen', { from: pageFrom });
            }
          });
        } else {
          Alert.alert("提示", "为了文件上传或扫码识别，请允许此应用访问您的相机", [
            { text: '取消', onPress: () => console.log('取消') },
            {
              text: '确认', onPress: () => {

                // 请求权限
                RNPermissions.request(permition).then(result => {
                  console.log("权限：", result)
                  // 用户可能在此处更改了权限设置
                  if (result != 'granted') {
                    Alert.alert('提示', '相机未授权,请到系统设置中授权', [{ text: '取消', onPress: () => { } }, { text: '前往', onPress: () => { Linking.openSettings() } }])
                  } else {
                    setGranded(true);
                    // navigation.replace('ScanScreen', { from: pageFrom });
                  }
                });
              },
            }

          ])
        }
      } else {
        //

        // 已经有权限，可以直接调用相机API

      }
    });
    // }
    // const fors = AppState.addEventListener('focus', () => {

    //     console.log('进来了')

    //     onAuth()

    // });
    return () => {
      // if(fors){

      //   fors.remove();
      // }
      setActive(false);
      // if (cameraRef.current) {
      //   // 停止预览并解锁摄像头
      //   // cameraRef.current.unlockAsync();
      //   // 释放资源
      //   // cameraRef.current.dispose();
      // }
      setHeight(0)
      console.log("关闭了")
      console.log(active)
      // if (cameraRef.current) {
      //   cameraRef.current.stopCapture();
      // }
    }

  }, []);

  const onAuth = async () => {

    const granted = await PermissionsAndroid.request(

      PermissionsAndroid.PERMISSIONS.CAMERA);

    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      // navigation.replace('ScanScreen', { from: pageFrom });
      // console.log('开启摄像头成功')

    } else {

      Linking.openSettings()

    }

  }

  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1.3,
        duration: 3000, // 动画总时长
        easing: Easing.linear, // 可以选择其他缓动函数如Easing.inOut(Easing.ease)
        useNativeDriver: true, // 如果可能，启用原生驱动器提高性能
      })
    ).start(() => animatedValue.setValue(0)); // 动画结束后回到起始值
  }, []);

  const scanningLine = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, Dimensions.get('screen').height * 0.5], // 激光线从上到下或从左到右移动
  });

  const LaserScanner = () => {
    const laserAnimateRef = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.loop(
        Animated.timing(laserAnimateRef, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start(() => laserAnimateRef.setValue(0)); // 循环动画
    }, []);

    const laserStyle = {
      transform: [
        {
          translateX: laserAnimateRef.interpolate({
            inputRange: [0, 1],
            outputRange: ['0%', '100%'], // 根据实际情况调整动画范围
          }),
        },
      ],
    };

    return (
      <SafeAreaView edges={['bottom']} style={{ alignItems: 'center' }} >
        <Svg width="90%" height="10">
          <LinearGradient id="laserGradient" x1="0%" y1="100%" x2="0%" y2="10%">
            <Stop offset="50%" stopColor="rgba(0,255,222,0.6)" />
            <Stop offset="100%" stopColor="rgba(0,255,0,1)" />
          </LinearGradient>
          <Rect
            opacity={'0.5'}
            x="0"
            y="0"
            width="100%"
            rx={2}
            ry={2}
            height="5"
            fill="url(#laserGradient)"
            style={[styles.laserLine, laserStyle]}
          />
        </Svg>
      </SafeAreaView>
    );
  };

  const [torch, setTorch] = useState(false)
  const [color, setColor] = useState('white')
  const cameraRef = useRef(null);

  if (device == null) return <View></View>
  return <View style={styles.container}><Camera
    ref={cameraRef}
    // photo={false}
    // video={false}
    isActive={forcus}
    style={{ width: '100%', height: '99%', position: 'absolute' }}
    torch={torch ? 'on' : 'off'}
    onError={(error) => {
      console.log("调用相机：", error)
    }}
    device={device}
    codeScanner={codeScanner}
    enableZoomGesture={true}
  >
  </Camera>

    {/* 扫描动画 */}
    <Animated.View
      style={[
        { position: "absolute", top: 0, bottom: 0, left: 0, right: 0, transform: [{ translateY: scanningLine }] },
      ]}
    >
      {/* <View style={styles.scannerLine}></View> */}
      <LaserScanner></LaserScanner>

    </Animated.View>

    <View style={{ position: 'absolute', bottom: 80, left: 0, right: 0, justifyContent: 'center', alignItems: 'center', zIndex: 100 }} >
      <TouchableOpacity style={{ alignContent: 'center', padding: 10 }} onPress={() => {
        let status = !torch;
        setTorch(status);
        setColor(status ? 'yellow' : 'white')
        // Vibration.vibrate(); // 震动默认时长
      }}>
        <Text style={{ fontFamily: "iconfont", color: color, fontSize: 70 }} >{'\ue623'}</Text>
      </TouchableOpacity>
    </View>
  </View>
}

export default ScanScreen

const styles = StyleSheet.create({
  laserLine: {
    position: 'absolute',
    top: '50%', // 调整激光线在屏幕上的位置
  },
  scannerLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 20, // 激光线的高度
    backgroundColor: 'green', // 激光线的颜色
  },
  container: {
    flex: 1,

    backgroundColor: '#000'
  },
  scanMask: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // 半透明黑色作为背景
  },
  rectangleContainer: {
    height: 200, // 根据需要调整大小
    width: 200,
    borderColor: 'white',
    borderWidth: 2,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rectangleBorder: {
    height: 180,
    width: 180,
    borderColor: 'white',
    borderWidth: 2,
    borderRadius: 10,
  },
})
