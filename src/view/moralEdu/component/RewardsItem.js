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
                <View style={{ flexDirection: "row", alignItems:'flex-start', marginTop:20,minHeight: 35,paddingBottom:10,marginRight:10,flex:1 }}>
                    <Text style={[styles.icon]} >{'\ue873'}</Text>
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
        fontSize: 16,
        color:'#101010',
        paddingRight:10,
        flex:2
    },
    content: {
        fontSize: 16,
        color:'#101010',
        marginRight:10,
        lineHeight:24,
        flex:7
    },
    icon: { 
        fontFamily: "iconfont",
        color: "#007EFF",
        fontSize: 20,
        paddingLeft: 20,
        flex:1
    }

})
