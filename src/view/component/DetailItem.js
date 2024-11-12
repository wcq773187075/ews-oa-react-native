import { Text, StyleSheet, View, TouchableOpacity, Linking, Platform, Alert } from 'react-native'
import React, { Component } from 'react'
import PropTypes from 'prop-types'
export default class DetailItem extends Component {
  static defaultProps = {
    titleSize: 16,
    detailSize:16,
    titleColor:'#666',
    detailColor:'#000',
    style:{},
    detailStyle:{},
    titleStyle:{}
  };
  static propTypes = {
    //标题
    title: PropTypes.string,
    // 标题字体大小
    titleSize:PropTypes.number,
    // 标题颜色
    titleColor:PropTypes.string,
    //内容
    detail: PropTypes.string || PropTypes.number,
    // 内容字体大小
    detailSize:PropTypes.number,
    // 内容颜色
    detailColor:PropTypes.string,
    style:PropTypes.object,
    detailStyle:PropTypes.object,
    titleStyle:PropTypes.object
  }
  callPhoneNumber = async (phoneNumber) => {  
    try {  

      if (Platform.OS === 'android') {
        // 对于Android平台
        Linking.openURL(`tel:${encodeURIComponent(phoneNumber)}`);
      } else if (Platform.OS === 'ios') {
        // 对于iOS平台
        // Linking.openURL(`tel://${phoneNumber}`);
        const url = `tel:${phoneNumber}`;  
        if (await Linking.canOpenURL(url)) {  
          await Linking.openURL(url);  
        } else {  
          Alert.alert('提示','无法拨打电话，请检查电话号码或设备支持');  
        }  
      }


    } catch (error) {  
      console.error('拨打电话时发生错误:', error);  
    }  
  };  
  render() {
    return (
      <View style={[styles.detailItem,this.props.style]}>
        <Text style={[styles.detailTitle,{fontSize:this.props.titleSize,color:this.props.titleColor},this.props.titleStyle]}>{this.props.title}</Text>
        {this.props.title!='手机号'&& <Text style={[styles.detailContent,{fontSize:this.props.detailSize,color:this.props.detailColor,lineHeight:26},this.props.detailStyle]}>{this.props.detail}</Text>}
        {this.props.title=='手机号'&& <TouchableOpacity onPress={()=>{this.callPhoneNumber(this.props.detail)}} style={[styles.detailContent,{fontSize:this.props.detailSize,color:this.props.detailColor},this.props.detailStyle]}>
          <Text style={{color:'#007cf6',fontSize: 16,}}>{this.props.detail}</Text></TouchableOpacity>}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  detailItem: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  detailTitle: {
    fontSize: 16,
    color: '#666',
    marginRight: 24,
    width:80
  },
  detailContent: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    lineHeight:21,
  }
})
