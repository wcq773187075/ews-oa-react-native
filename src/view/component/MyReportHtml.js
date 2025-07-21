import { View, Text, Dimensions, StyleSheet, ScrollView, Linking } from 'react-native'
import React, { useEffect, useState } from 'react'
import HTML from 'react-native-render-html';
// import QuillCss from './css/QuillCss';
// import Quill from 'react-native-quill'; // 引入Quill组件  
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import { WebView } from 'react-native-webview';
const MyHtml = ({data,height=Dimensions.get('window').height}) => {

// 使用StyleSheet.create创建最终样式
const [webViewHeight, setWebViewHeight] = useState(height);

  const onMessage = (event) => {
    if (event.nativeEvent.data && !isNaN(event.nativeEvent.data)) {
      console.log(Number(event.nativeEvent.data));
      setWebViewHeight(Number(event.nativeEvent.data));
    }
  };

    const injectedScript = `
      let contentHeight = document.body.scrollHeight;
      window.ReactNativeWebView.postMessage(contentHeight);
      // 添加对图片加载完成事件的监听，确保图片加载后再次计算高度
      document.querySelectorAll('img').forEach(img => {
        img.onload = function() {
          var newContentHeight = Math.max(
            document.body.scrollHeight,
            document.documentElement.scrollHeight,
            document.body.offsetHeight,
            document.documentElement.offsetHeight,
            document.documentElement.clientHeight
          );
          window.ReactNativeWebView.postMessage(newContentHeight);
        };
      });
    `;

    const handleShouldStartLoadWithRequest = (event) => {
    const url = event.url;
    // 判断是否为外部链接，这里简单判断是否包含 "http"
    if (url.indexOf('http') === 0) {
      // 使用 Linking API 打开外部链接
      Linking.openURL(url);
      // 返回 false 表示不在 WebView 内加载该 URL
      return false;
    }
    // 返回 true 表示继续在 WebView 内加载该 URL
    return true;
  };
  return (

    <View style={{flex:1}}>
      {/* <HTML contentWidth={Dimensions.get('window').width} source={{html:data}} /> */}
      <WebView
      // style={{width:Dimensions.get('window').width,height:'auto'}}
      // style={{height:Dimensions.get('window').height*0.6}}
      originWhitelist={['*']}
      javaScriptEnabled={true}
      style={{ height: webViewHeight}}
      injectedJavaScript={injectedScript}
      onMessage={onMessage}
      source={{ html: '<html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no"/>'+
      '<link href="https://oa.sxqsst.cn/app/css/quill.bubble.css" rel="stylesheet">'+
      '<link href="https://oa.sxqsst.cn/app/css/quill.core.css" rel="stylesheet">'+
      '<link href="https://oa.sxqsst.cn/app/css/quill.snow.css" rel="stylesheet">'+
      '<style> *{font-size:14px;} body {white-space: pre-wrap;word-break:break-all;} img {display: block;margin-left: auto;margin-right: auto;max-width: 100%;height:auto}</style></head><body>'+data+'</body></html>' }}

      // source={{ html:data}}
      scalesPageToFit={true}
      onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
      scrollEnabled={false}
      onLoadEnd={(event)=>{
        console.log('end:',event.data);
        // setWebViewHeight(Number(event.data));
      }}
    />
    </View>
  )
}

export default MyHtml
