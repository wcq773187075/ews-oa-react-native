import {
  View,
} from 'react-native';
import React from 'react';
import WebView from 'react-native-webview';

export default function MyEdit() {
  return (
    <View style={{flex: 1}}>
      <WebView source={{uri:'https://oa.sxqsst.cn/policy/index.html'}}></WebView>
    </View>
  );
}
