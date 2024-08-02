import { View, Text, Dimensions, StyleSheet, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import HTML from 'react-native-render-html';
// import QuillCss from './css/QuillCss';
// import Quill from 'react-native-quill'; // 引入Quill组件  
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import { WebView } from 'react-native-webview';
const MyWebview = ({url,height=Dimensions.get('window').height}) => {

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
      source={{ uri: url }}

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

export default MyWebview
