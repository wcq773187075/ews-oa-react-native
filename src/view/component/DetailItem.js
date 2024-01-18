import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import PropTypes from 'prop-types'
export default class DetailItem extends Component {
    static propTypes = {
        //标题
        title:PropTypes.string,
        //内容
        detail:PropTypes.string,
    }
  render() {
    return (
        <View style={styles.detailItem}>
        <Text style={styles.detailTitle}>{this.props.title}</Text>
        <Text style={styles.detailContent}>{this.props.detail}</Text>
      </View>
    )
  }
}

const styles = StyleSheet.create({
    detailItem:{
        flex:1,
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'flex-start',
        marginVertical:10,
      },
      detailTitle:{
        fontSize:14,
        color:'#333333',
        marginRight:24
      },
      detailContent:{
        flex:1,
        fontSize:14,
        color:'#000'
      }
})