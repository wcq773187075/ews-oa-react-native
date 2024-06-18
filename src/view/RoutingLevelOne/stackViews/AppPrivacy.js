import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import MyHtml from '../../component/MyHtml';
import WebView from 'react-native-webview';

export default function MyEdit({navigation, route}) {
  return (
    <View style={{flex: 1}}>
      <WebView source={{uri:'https://oa.sxqsst.cn/policy/index.html'}}></WebView>
    </View>
  );
}

const styles = StyleSheet.create({
  contentBody: {
    position: 'relative',
    flex: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  equipmentEquipt: {
    backgroundColor: 'white',
    borderRadius: 4,
    margin: 10,
    marginTop: 0,
    padding: 20,
  },
  middleLabel: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  middleLabelLeft: {
    color: '#007BF6',
    fontSize: 12,
    backgroundColor: '#EEF0FE',
    width: 60,
    textAlign: 'center',
    height: 22,
    lineHeight: 22,
  },
  middleLabelRight: {
    color: 'black',
    width: 80,
    height: 30,
    borderRadius: 4,
    backgroundColor: '#f3f5f4',
    textAlign: 'center',
    lineHeight: 30,
  },
  // 文字
  twoTitle: {
    fontSize: 15,
    color: 'black',
    fontWeight:'600',
    marginVertical:8
  },
  contentText: {
    lineHeight: 20,
    color: 'black',
  },
});
