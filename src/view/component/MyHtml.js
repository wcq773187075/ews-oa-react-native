import { View, Text, Dimensions, StyleSheet, ScrollView } from 'react-native'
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
          window.ReactNativeWebView.postMessage(newContentHeight+200);
        };
      });
    `;

    const script = `
    document.addEventListener("DOMContentLoaded", function() {
      var contentHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight,
        document.documentElement.clientHeight
      );
      window.ReactNativeWebView.postMessage(contentHeight);
    });
    

  `;
    
  return (

    <View style={{flex:1}}>
      {/* <HTML contentWidth={Dimensions.get('window').width} source={{html:data}} /> */}
      <WebView
      // style={{width:Dimensions.get('window').width,height:'auto'}}
      // style={{height:Dimensions.get('window').height*0.6}}
      originWhitelist={['*']}
      javaScriptEnabled={true}
      style={{ height: webViewHeight,width:Dimensions.get('window').width}}
      injectedJavaScript={injectedScript}
      onMessage={onMessage}
      source={{ html: '<html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no"/>'+
      '<link href="https://oadev.ewsoftware.cn/app/css/quill.bubble.css" rel="stylesheet">'+
      '<link href="https://oadev.ewsoftware.cn/app/css/quill.core.css" rel="stylesheet">'+
      '<link href="https://oadev.ewsoftware.cn/app/css/quill.snow.css" rel="stylesheet">'+
      '<style> body {white-space: pre-wrap;word-break:break-all;} img {display: block;margin-left: auto;margin-right: auto;max-width: 100%;height:auto}</style></head><body>'+data+'</body></html>' }}

      // source={{ html:data}}
      scalesPageToFit={true}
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
