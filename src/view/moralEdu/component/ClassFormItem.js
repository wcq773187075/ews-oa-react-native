import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import SpliteLine from '../../component/SpliteLine'
import PropTypes from 'prop-types'

export default class ClassFormItem extends Component {
    static defaultProps = {
        label:'',
        content:''
    };
    static propTypes = {
        //标题
        label:PropTypes.string,
        //内容
        content:PropTypes.string,
    }
  render() {
    return (
      <View style={{backgroundColor:'white'}}>
        <View style={{ flexDirection: "row",alignItems: 'center',height:55}}>
            <Text style={[styles.label]}>{this.props.label}</Text>
            <Text style={[styles.content]}>{this.props.content}</Text>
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
