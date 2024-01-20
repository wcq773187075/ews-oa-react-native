import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'
import SpliteLine from '../../component/SpliteLine'
import PropTypes from 'prop-types'

export default class RewardsItem extends Component {
    static defaultProps = {
        date: '',
        content: ''
    };
    static propTypes = {
        //标题
        date: PropTypes.string,
        //内容
        content: PropTypes.string,
    }
    render() {
        return (
            <View style={{ backgroundColor: 'white' }}>
                <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
                    <Text style={[styles.icon]} >{'\ue690'}</Text>
                    <Text style={[styles.label]}>{this.props.date}</Text>
                    <Text style={[styles.content]}>{this.props.content}</Text>
                </View>
                <SpliteLine style={styles.line} />
            </View>
        )
    }
}

const styles = StyleSheet.create({
    line: {
        paddingLeft: 20,
        paddingRight: 20,
    },
    label: {
        paddingLeft: 20,
        fontSize: 16,
        width: '25%',
        color:'#101010'
    },
    content: {
        fontSize: 16,
        color:'#101010'
    },
    icon: { 
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 20,
        paddingLeft: 20 
    }

})
