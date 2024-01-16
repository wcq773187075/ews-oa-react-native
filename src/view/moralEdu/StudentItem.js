import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import SpliteLine from '../component/SpliteLine'
import PropTypes from 'prop-types'

export default class StudentItem extends Component {
  static defaultProps = {
    name: '',
    no: '',
    job: '',
    id: ''
  };
  static propTypes = {
    //标题
    name: PropTypes.string,
    //内容
    no: PropTypes.string,
    job: PropTypes.string,
    id: PropTypes.string
  }
  render() {
    return (
      <View style={{ backgroundColor: 'white' }}>
        <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
          <View style={styles.name}><Text style={{ color: 'white' }}>{this.props.name.slice(-1)}</Text></View>
          <Text style={[styles.label]}>{this.props.name}</Text>
          <Text style={[styles.content]}>{this.props.no}</Text>
          <Text style={[styles.content, { paddingLeft: 10 }]}>{this.props.job}</Text>
        </View>
        <SpliteLine style={[styles.line]} />
      </View>
    )
  }
}

const styles = StyleSheet.create({
  line: {
    paddingLeft: 10,
    paddingRight: 10
  },
  label: {
    paddingLeft: 20,

    fontSize: 16,
    paddingRight: 10
  },
  content: {
    fontSize: 16,
    color: '#666666',
  },
  name: {
    backgroundColor: '#007EFF',
    padding: 10,
    marginLeft: 20,
    borderRadius: 6
  }
})