import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CustomHeaderTitle = ({ title }) => {
  return (
    <View style={stylesHeader.headerContainer}>
    <Text style={stylesHeader.headerTitle} >{title}</Text>
  </View>
  );
};
export default CustomHeaderTitle
const stylesHeader = StyleSheet.create({
    headerContainer: {
        width: '70%', // 限制标题宽度
        overflow: 'hidden',
      },
      headerTitle: {
        fontSize: 18,
        color:'black',
        textAlign:'center'
      },

});
