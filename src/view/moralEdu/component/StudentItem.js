import { Text, StyleSheet, View, TouchableOpacity, Alert } from 'react-native'
import React, { Component } from 'react'
import SpliteLine from '../../component/SpliteLine'
import PropTypes from 'prop-types'
import StudentDetail from '../StudentDetail'
export default class StudentItem extends Component {
  static defaultProps = {
    name: '',
    no: '',
    job: '',
    id: '',
  };
  static propTypes = {
    //标题
    name: PropTypes.string,
    //内容
    no: PropTypes.string,
    job: PropTypes.string,
    id: PropTypes.string,
    navigation:PropTypes.object
  }
  render() {
    return (
      <View style={{ backgroundColor: 'white' }}>

        <TouchableOpacity onPress={()=>{this.props.navigation.navigate('StudentDetail',{id:this.props.id})}}>
        <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
          <View style={styles.name}><Text style={{ color: 'white' }}>{this.props.name.slice(-1)}</Text></View>
          <Text style={[styles.label]}>{this.props.name}</Text>
          <Text style={[styles.content,{flex:3}]}>{this.props.no}</Text>
          <Text style={[styles.content, { flex:4}]}>{this.props.job}</Text>
        </View>
        </TouchableOpacity>
        <SpliteLine style={[styles.line]} />
      </View>
    )
  }
}

const styles = StyleSheet.create({
  line: {
    paddingLeft: 10,
    paddingRight: 10
    ,color:'#101010'
  },
  label: {
    paddingLeft: 20,
    fontSize: 15,
    color:'#101010',
    paddingRight: 10,
    flex:2
  },
  content: {
    fontSize: 15,
    color: '#666666',
  },
  name: {
    backgroundColor: '#007EFF',
    height:30,
    width:30,
    alignItems:'center',
    justifyContent:'center',
    marginLeft: 20,
    borderRadius: 6
  }
})
