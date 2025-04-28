import axios from 'react-native-axios';
import Storage from '../Storage';
import DeviceInfo from 'react-native-device-info';

// 将此处修改为真正的API服务器地址
// export const BASE_URL = 'ewsoadev.ewsoftware.cn'

// export const CHAT_WS='wss://ewsoachatwsdev.ewsoftware.cn'
// 财务分支
 export const BASE_URL = 'ewsoacw.ewsoftware.cn'
// 正式环境地址
// export const BASE_URL = 'oa.sxqsst.cn'
// export const CHAT_WS='wss://ewsoachatws.ewsoftware.cn'


// export const BASE_URL_CHAT = 'ewsoachat.ewsoftware.cn'


// 设置公共的请求头信息
const headersConfig = {
  'Content-Type': 'application/json;charset=UTF-8',
};
const streamConfig={
  'Content-Type': 'text/event-stream;charset=UTF-8',

}

// 添加Token到请求头(动态设置请求头中的Token)
function setAuthHeader(token) {
  if (token) {
    headersConfig['Authorization'] = `Bearer ${token}`;
  }
  else {
    delete headersConfig['Authorization'];
  }
  headersConfig['ewsApp']='ews';
  headersConfig['User-Agent'] = 'ews-oa_rn~'+DeviceInfo.getVersion();
}


export const apiGet = async function (url, params) {
  try {
    console.log('doget:',url)
    setAuthHeader(await Storage.get('EWS_Token_RN'))
    return await axios({
      method: 'get',
      url: `https://${BASE_URL}/${url}`,
      params,
      headers: headersConfig,
    });
  } catch (error) {
    console.log('doget:',url)
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // console.log('Error in GET request: ', error);
    // throw new Error(error);
  }
};
export const apiGetSteam= async function (url, params) {
  try {
    return await axios({
      method: 'get',
      url: url,
      params,
      headers: streamConfig,
    });
  } catch (error) {
    console.log('doget:',url)
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // console.log('Error in GET request: ', error);
    // throw new Error(error);
  }
};

export const apiPost = async function (url, data) {
  try {
      console.log('dopost:',url)
      console.log('dopost:',data)
    //  console.log(data);
    setAuthHeader(await Storage.get('EWS_Token_RN'))
    return await axios({
      method: 'post',
      url: `https://${BASE_URL}/${url}`,
      data:data,
      headers: headersConfig,
    });
  } catch (error) {
    console.log('error url: ', url);
    console.log("error data:",data);
    console.log('Error in POST request: ', error);
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // throw new Error(error);
  }
};
export const apiGetChat = async function (url, params) {
  try {
    setAuthHeader(await Storage.get('EWS_Token_RN'))
    // setAuthHeader('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHBsaWNhdGlvbiI6ImV3cy1vYS1jaGF0IiwiaG9zdCI6IiIsImlkIjoiYzI2Njk3OGMtMTkzMS00NWI1LTg3OTAtNGE3YjEwYjQ0Y2I3IiwiZXhwIjoxNzI5ODQ4Mjk3Mjg3fQ.xVj5bYYsOtVcs8Mg90nYseB50f39A8JAxdFoEGiDS4Y')
    return await axios({
      method: 'get',
      url: `https://${BASE_URL}/${url}`,
      params:params,
      headers: headersConfig,
    });
  } catch (error) {
    console.log('doget:',url)
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // console.log('Error in GET request: ', error);
    // throw new Error(error);
  }
};
export const apiPostChat = async function (url, data) {
  try {
    //  console.log('dopost:',url)
    //  console.log(data);
    setAuthHeader(await Storage.get('EWS_Token_RN'))
    // setAuthHeader('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHBsaWNhdGlvbiI6ImV3cy1vYS1jaGF0IiwiaG9zdCI6IiIsImlkIjoiYzI2Njk3OGMtMTkzMS00NWI1LTg3OTAtNGE3YjEwYjQ0Y2I3IiwiZXhwIjoxNzI5ODQ4Mjk3Mjg3fQ.xVj5bYYsOtVcs8Mg90nYseB50f39A8JAxdFoEGiDS4Y')
    return await axios({
      method: 'post',
      url: `https://${BASE_URL}/${url}`,
      data:data,
      headers: headersConfig,
    });
  } catch (error) {
    console.log('error url: ', url);
    console.log("error data:",data);
    console.log('Error in POST request: ', error);
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // throw new Error(error);
  }
};

// ... 这里还可以根据需要添加更多类型的HTTP请求方法，比如PUT、DELETE等
// 系统的上传文件接口
export const apiUpLoad = async function(formData) {
  setAuthHeader(await Storage.get('EWS_Token_RN'))
  try {
    return await axios({
      method: 'post',
      url: `https://${BASE_URL}/framework/boot/file/upload`,
      data:formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (error) {
    console.log('error url: ', url);
    console.log('Error in POST request: ', error);
    return {
      data:{
        success:false,
        msg:'服务器异常'
      }
    }
    // throw new Error(error);
  }
};

export default {
  setAuthHeader,
};
