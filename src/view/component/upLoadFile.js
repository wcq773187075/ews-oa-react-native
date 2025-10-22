//   分为：上传文件夹文件、上传图库照片、上传相机照片，3种
import { apiUpLoad } from '../../request/http';
// import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import * as ImagePicker from 'react-native-image-picker';
// import DocumentPicker from 'react-native-document-picker';
import {pick} from '@react-native-documents/picker';
import { Alert, Linking, Platform } from 'react-native';
import FileViewer from 'react-native-file-viewer';

import {
  downloadFile,
  DocumentDirectoryPath,
  ExternalDirectoryPath,
  ExternalStorageDirectoryPath
} from 'react-native-fs';

import RNPermissions, { PERMISSIONS, RESULTS } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';

//   一、上传上传:(选择完成照片、图片、文件后上传)
// 1、返回{status:'',result:'',}
// status:  'success' / 'false'
// result:  {file:'',path:'',name:'',status:'',url:'' }是后端返回的结果
export const upLoadFile = async formData => {
  let status = '';
  let result = null;
  const fileRes = await apiUpLoad(formData);

  result = fileRes.data;
  if (fileRes.data.file) {
    status = 'success';
  } else {
    status = 'false';
  }
  console.log({
    status: status,
    result: result,
  });
  return {
    status: status,
    result: result,
  };
};


// 获取存储路径（自动处理平台差异）
const getDownloadPath = (fileName) => {
  let path = '';

  if (Platform.OS === 'android') {
    // Android 优先使用外部存储
    path = `${ExternalStorageDirectoryPath}/Download/${fileName}`;

    // console.log(DeviceInfo.getBrand()+"====>11",DeviceInfo.getSystemVersion())
    if (DeviceInfo.getBrand() == 'HUAWEI'&&DeviceInfo.getSystemVersion()<12) {
      path = `${ExternalDirectoryPath}/Download/${fileName}`;

    }

  } else {
    // iOS 使用文档目录
    path = `${DocumentDirectoryPath}/${fileName}`;
  }

  return path;
};

// 二、从图库选择或相机拍照
// 相机\选择照片
// type:'imageLibrary' 图库选择  'camera' 相机选择
// status:  'success' / 'false'
// result: {fileInfo , formData} 返回的结果
// fileInfo {name:'',type:'',size:''} 本机文件详细信息
// formData 用于上传的文件
export const getCameraOrImage = async (type = 'imageLibrary') => {
  let method;
  let data = {};
  // let options = {
  //   mediaType: 'photo',
  //   quality: 1,
  //   cameraType: 'back'
  // };
  if (type == 'imageLibrary') {

    const options = {
      mediaType: 'mixed',
      // quality: 1,
      // includeExtra:true,
      selectionLimit: 5,
    };
    data = await ImagePicker.launchImageLibrary(options);
  } else if (type == 'camera') {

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


    let options = {
      // saveToPhotos: true,
      mediaType: 'photo',
      // includeExtra: true,
      quality: 1,
      // cameraType: 'back', // 或者 'front' 如果你想选择前置摄像头
      // storageOptions: {
      //   skipBackup: true,
      //   path: 'images'
      // },
      presentationStyle: 'fullScreen',
    }


    try {
      data = await ImagePicker.launchCamera(options);
    } catch (err) {
      console.log(err);
    }



  }

  console.log("data===", data);

  // const data = await method(options);
  //   至少选择了一张照片
  if (data.assets) {
    // data.assets.forEach(element => {

    // data.assets[0].name = data.assets[0].fileName;

    // formDatas= data.assets.map(it=>{
    //   // const formData = new FormData();
    //   // formData.append('file', null);
    //   return {file:it};
    //  });
    // let fileInfo = {
    //   name: data.assets[0].fileName,
    //   type: data.assets[0].type,
    //   size: data.assets[0].fileSize,
    // };
    // });
    //  let formDatas=data.assets.map(element=>{
    //   let formData = new FormData();
    //   element.name=element.fileName
    //   formData.append('file', element);
    //   return formData;
    // });

    return { status: 'success', result: { files: data.assets } };
  } else {
    // 没选择
    return { status: 'false', result: '选择失败' };
  }
};
export const checkCameraPermission = async (permission) => {
  try {

    const cameraPermission = await RNPermissions.check(permission);

    switch (cameraPermission) {
      case RESULTS.UNAVAILABLE:
        console.log('Camera permission is not available on this device.');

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

// 三、选择文件
export const getFile = async () => {
  try {
    const res = await pick({
      // type: [Picker.types.allFiles], // 可以设置文件类型过滤
      // // singleSelection: true,//单选
      // allowMultiSelection: true,
      presentationStyle: 'fullScreen',
      // copyTo: 'cachesDirectory',
    });
    console.log(res)
    const formData = new FormData();
    formData.append('file', res[0]);
    let fileInfo = {
      name: res[0].name,
      type: res[0].type,
      size: res[0].size,
    }

    return { status: 'success', result: { files: res } };
  } catch (err) {
    // if (DocumentPicker.isCancel(err)) {
    //   // 用户取消了选择
    //   console.log('用户取消了文件选择');
    // } else {
    //   // 其他错误处理
    //   console.log('选择文件出错：', err);
    // }
    return { status: 'false', result: err };

  }
};

export const viewFile = async (fileUrl, toast) => {
  try {
    toast.loading('文件加载中');



    const fileName = decodeURI(fileUrl.split('/').pop()) || 'downloaded_file';
    const localFile = getDownloadPath(fileName);

    console.log(localFile)
    try {
      const download = downloadFile({
        fromUrl: fileUrl,
        toFile: localFile,
        background: true, // Android 后台下载
        begin: (res) => {
          console.log('下载开始，文件大小:', res.contentLength / 1024 + 'KB');
        },
        progress: (res) => {
          const percent = (res.bytesWritten / res.contentLength) * 100;
          // console.log(percent)
          // setProgress(percent);
        }
      });

      const result = await download.promise;

      if (result.statusCode === 200) {
        FileViewer.open(localFile)
          .then(() => {
            // success
            toast.hide();
            console.log('ccc');
          })
          .catch(error => {
            toast.hide();
            toast.error("请安装对应文件的应用程序");
            console.log('error', error);
            // error
          });
      } else {
        throw new Error(`服务器返回错误: ${result.statusCode}`);
      }
    } catch (error) {
      toast.hide();
      toast.error("下载失败:" + error.message);
      console.error('下载错误:', error);
    } finally {
    }
  } catch (error) {
    toast.hide();
    console.error('下载文件时发生错误:', error);
  }
};
export const getFileName = url => {
  return url.split('/').pop().trim();
};
