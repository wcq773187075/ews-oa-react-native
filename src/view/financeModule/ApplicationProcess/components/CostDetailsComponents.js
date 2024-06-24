import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import SpliteLine from '../../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

const CostDetailsComponents = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label,
}) => {
  const TypeDetails = ({}) => {
    return (
      <View style={typeStyles.contain}>
        <TouchableOpacity style={{width: 30}} onPress={() => {}}>
          <View
            style={{
              width: 26,
              height: 26,
              backgroundColor: '#e1d8e6',
              borderRadius: 13,
              justifyContent: 'center',
            }}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'iconfont',
                textAlign: 'center',
                color: 'white',
              }}>
              {'\ue697'}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={{flex: 1}}>
          <View style={typeStyles.title}>
            <Text style={typeStyles.titleLeft}>差旅费/交通费/燃油补贴</Text>
            <Text style={[typeStyles.titleRight, {fontWeight: 600}]}>
              80.00元
            </Text>
          </View>
          <Text style={typeStyles.contentText}>日期：2024-06-01 </Text>
          <Text style={typeStyles.contentText}>公里数：100公里</Text>
          <Text style={typeStyles.contentText}>
            消费事由：东营到宁津来回100公里燃油费
          </Text>
          <View style={typeStyles.invoice}>
            <Text style={{textAlign: 'center', color: '#888'}}>已有发票</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.background}>
      <View style={styles.contain}>
        <TouchableOpacity
          style={{width: 20, paddingTop: 3, marginTop: 8}}
          onPress={() => {}}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: 'iconfont',
            }}>
            {'\ue66a'}
          </Text>
        </TouchableOpacity>
        <View style={{flex: 1, marginBottom: 10}}>
          <TypeDetails></TypeDetails>
        </View>
      </View>
      {/* 下划线 */}
      <SpliteLine lineStyle={styles.lineStyle}></SpliteLine>
    </View>
  );
};

export default CostDetailsComponents;

const styles = StyleSheet.create({
  lineStyle: {
    borderStyle: 'dashed',
  },
  background: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
  },
  contain: {
    display: 'flex',
    flexDirection: 'row',
  },
});

const typeStyles = StyleSheet.create({
  contain: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 10,
  },
  title: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleLeft: {
    fontSize: 16,
    color: '#101010',
  },
  titleRight: {
    fontSize: 16,
    color: '#101010',
  },
  contentText: {
    color: '#888888',
    lineHeight: 24,
  },
  invoice: {
    backgroundColor: '#F0F0F0',
    width: 80,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 10,
  },
});
