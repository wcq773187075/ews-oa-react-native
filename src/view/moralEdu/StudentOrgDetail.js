import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HTML from 'react-native-render-html';
import SpliteLine from '../component/SpliteLine';
const htmlContent = {

    html: '<h1>Hello, world!</h1> <h1>Hello World</h1><p>This is a <strong>rich</strong> text example.</p>',

};
const StudentOrgDetail = () => {
    return (
        <View>
            <View style={styles.title}>
                <Text style={styles.titleFont}>关于通报2023.12.01教室卫生检查结果公示</Text>
                <View style={styles.autorInfo}>
                    <Text style={[styles.titleName,{paddingLeft:15}]}>发布：行政部 2024-01-19 11:22</Text>
                    <View style={styles.reads}>
                        <Text style={styles.icon} >{'\ue66c'}</Text>
                        <Text style={[styles.titleName,{paddingLeft:5}]}>112</Text>
                    </View>
                </View>
            </View>
            <SpliteLine style={{ paddingLeft: 10, paddingRight: 10 }}></SpliteLine>
            <Text style={styles.stuName}>学生社团：话剧社</Text>
            <Text style={styles.stuName} >指导老师：马老师</Text>
            <View style={styles.detail}>
                <HTML contentWidth={Dimensions.get('window').width} source={htmlContent} />

            </View>
        </View>
    )
}

export default StudentOrgDetail

const styles = StyleSheet.create({
    stuName:{
        fontSize:15,
        fontWeight:'bold',
        backgroundColor:"white",
        padding:10,
        color:'#000'
    },
    icon:{ 
        fontFamily: "iconfont",
        color: "#8a8a8a",
        fontSize: 16,
        paddingBottom:10 
    },
    reads: {
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    autorInfo: {
        flexDirection: 'row',
        justifyContent: "space-around",
        alignItems:'center'
    },
    detail: {
        backgroundColor: 'white',
        padding: 15  
    },
    title: {
        backgroundColor: 'white'
    },
    titleFont: {
        color: '#000',
        paddingLeft: 15,
        paddingTop: 15,
        paddingBottom: 15,
        paddingRight: 15,
        fontSize: 16,
        fontWeight: 'bold'
    },
    titleName: {
        paddingBottom: 10,
        fontSize: 13,
        color: '#8a8a8a'
    }
})