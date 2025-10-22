import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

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
        width: Dimensions.get('screen').width*0.7, // 限制标题宽度
        overflow: 'hidden',
      },
      headerTitle: {
        fontSize: 18,
        color:'black',
        textAlign:'center',
        // backgroundColor:'red'
      },

});
