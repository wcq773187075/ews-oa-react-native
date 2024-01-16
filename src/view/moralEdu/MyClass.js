import {  StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SpliteLine from '../component/SpliteLine';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TabClass from './TabClass';
import TabTimetable from './TabTimetable';
import TabStudent from './TabStudent';
const TabTop = createMaterialTopTabNavigator();

const MyClass = () => {
    return (
        // 头部班级名称
        <View style={{ backgroundColor: 'white', flex: 1, justifyContent: 'flex-start', alignContent: 'flex-start' }}>
            <View style={[styles.contains]}>
                <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: 'center', padding: 10, flex: 1 }}>
                    <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 26, paddingRight: 10 }} >{'\ue6c8'}</Text>
                    <Text style={{ fontSize: 20, color: "#007EFF", fontWeight: 'bold' }}>2021级二班</Text>
                </View>
                <SpliteLine></SpliteLine>
                <View style={[styles.btns]}>
                    <TabTop.Navigator style={{ flex: 1 }} screenOptions={{ tabBarActiveTintColor: '#007EFF', tabBarInactiveTintColor: '#999' }}>
                        <TabTop.Screen name="班级" component={TabClass} options={{ title: '班级' }}  />
                        <TabTop.Screen name="课表" component={TabTimetable} options={{ title: '课表' }} />
                        <TabTop.Screen name="学生" component={TabStudent} options={{ title: '学生' }}  />
                    </TabTop.Navigator>
                </View>
            </View>

        </View>


    )
}

export default MyClass

const styles = StyleSheet.create({
    btns: {
        marginTop: 1,
        flex: 18
    },
    contains: {
        flex: 1
    },
    btm: {
        height: 50,
        backgroundColor: 'blue'
    },
})
