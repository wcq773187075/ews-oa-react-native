import {
  View,
  Button,
  TouchableOpacity
} from 'react-native';
import React,{ useEffect, useRef } from 'react';
import WebView from 'react-native-webview';
import { Text } from 'react-native-paper';
import MyDatePicker from '../../component/formDesigner/components/MyDatePicker';
import { apiPost, BASE_URL } from '../../../request/http';
import Api from '../../../request/api/Api';

import Toast from 'react-native-toast-hybrid';

export default function MyEdit() {
  const webViewRef = useRef(null);
  // 定义一个在 WebView 中调用的方法
  const callMethodInWebView = (param) => {
    if (webViewRef.current) {
      console.log(JSON.stringify(param))
      webViewRef.current.injectJavaScript(`
        // 这里调用 Vue 页面中定义的方法，并传递参数
         window.handleInitMobileDepChart('${JSON.stringify(param)}');
      `);
    }
  };

  // 获取部门数据请求图表
  const getDeptList = async() => {
    const res = await apiPost('framework/admin/department/treeList')
    if(res.data.success){
      // console.log("resredsr",res.data.data.combo)
      callMethodInWebView(res.data.data.combo)
    }else{
      Toast.error(res.data.msg)
    }
  
  };

  const onLoad = () => {
    // 页面加载完成后调用  方法
    getDeptList();
  };

  return (
    <View style={{flex: 1}}>
      <Text style={{color:'#696969',fontSize:20,fontWeight:700,textAlign:'center',paddingVertical:20}}>本年度工时统计</Text>
      <WebView ref={webViewRef} source={{uri:`https://${BASE_URL}/appdepreport`}} onLoad={onLoad}></WebView>
    </View>
  );
}
