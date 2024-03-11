import { Text, StyleSheet, View, Platform, Linking, Alert, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import SpliteLine from '../../component/SpliteLine'
import PropTypes from 'prop-types'

export default class ClassFormItem extends Component {
    static defaultProps = {
        label:'',
        content:'',
        type:''
    };
    static propTypes = {
        //标题
        label:PropTypes.string,
        //内容
        content:PropTypes.string,
        type:PropTypes.string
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
      <View style={{backgroundColor:'white'}}>
        <View style={{ flexDirection: "row",alignItems: 'center',height:55}}>
            <Text style={[styles.label]}>{this.props.label}</Text>

            {this.props.type!='phone'&&<Text style={[styles.content]}>{this.props.content}</Text>}
            {this.props.type=='phone'&&
            <TouchableOpacity onPress={()=>{this.callPhoneNumber(this.props.content)}}>
              <Text style={[styles.content,{color:'#007cf6'}]}>{this.props.content}</Text></TouchableOpacity>}
        </View>
        <SpliteLine style={styles.line}/>
      </View>
    )
  }
}

const styles = StyleSheet.create({ 
    line:{
        paddingLeft:20,
        paddingRight:20
    },
    label:{
        paddingLeft:20,
        color:'#666666',
        fontSize:16,
        width:'35%'
    },
    content:{
        color:"#101010",
        fontSize:16
    }
})
