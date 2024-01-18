//   分为：上传文件夹文件、上传图库照片、上传相机照片，3种
import {apiUpLoad} from '../../request/http';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';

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

// 二、从图库选择或相机拍照
// 相机\选择照片
// type:'imageLibrary' 图库选择  'camera' 相机选择
// status:  'success' / 'false'
// result: {fileInfo , formData} 返回的结果
// fileInfo {name:'',type:'',size:''} 本机文件详细信息
// formData 用于上传的文件
export const getCameraOrImage = async (type = 'imageLibrary') => {
  let method;

  if (type == 'imageLibrary') {
    method = launchImageLibrary;
  } else if (type == 'camera') method = launchCamera;

  const options = {
    mediaType: 'photo',
    quality: 1,
  };

  const data = await method(options);
  //   至少选择了一张照片
  if (data.assets && data.assets[0]) {
    const formData = new FormData();
    data.assets[0].name = data.assets[0].fileName;
    formData.append('file', data.assets[0]);
    let fileInfo = {
      name: data.assets[0].fileName,
      type: data.assets[0].type,
      size: data.assets[0].fileSize,
    };
    return {status: 'success', result: {formData, fileInfo}};
  } else {
    // 没选择
    return {status: 'false', result: '选择失败'};
  }
};


  // 三、选择文件
  export const getFile = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles], // 可以设置文件类型过滤
        singleSelection: true,//单选
      });
      const formData = new FormData();
      formData.append('file', res[0]);
      let fileInfo = {
        name: res[0].name,
        type: res[0].type,
        size: res[0].size,
      }

      return {status: 'success', result: {formData, fileInfo}};
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // 用户取消了选择
        console.log('用户取消了文件选择');
      } else {
        // 其他错误处理
        console.log('选择文件出错：', err);
      }
        return {status: 'false', result: err};

    }
  };