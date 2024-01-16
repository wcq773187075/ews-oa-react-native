import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import { Icon } from 'react-native-paper'
import Icon from 'react-native-vector-icons/Ionicons';
import SpliteLine from '../component/SpliteLine';
const ClassWorkClass = () => {
    return (
        // 头部班级名称
        <View style={{ backgroundColor: 'white' }}>
            <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: 'center', padding: 10 }}>
            <Text style={{ fontFamily: "iconfont"}} >{'\ue6c8'}</Text>
                <Text style={{ fontSize: 20, color: "#007EFF" }}>2021级二班</Text>
            </View>
            <SpliteLine></SpliteLine>
            <View style={[styles.btns]}>

            </View>
            <View style={{height:100}}>

            </View>

        </View>


    )
}

export default ClassWorkClass

const styles = StyleSheet.create({
    btns:{
        marginTop:1,
        backgroundColor:'white',
        padding:10
    }
})
