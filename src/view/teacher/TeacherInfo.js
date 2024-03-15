import { Alert, Dimensions, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SpliteLine from '../component/SpliteLine';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { apiGet, apiPost } from '../../request/http'
import Api from '../../request/api/Api'
import TabTeacher from './TabTeacher';
import Storage from '../../Storage';
import TabTeacherIntegral from './TabTeacherIntegral';
import TabTeacherTrainingRecords from './TabTeacherTrainingRecords';
import TabTeacherResult from './TabTeacherResult';
const TabTop = createMaterialTopTabNavigator();

const TeacherInfo = () => {

    const [dataObj, setDataObj] = useState({});
    // let ref = useRef(dataObj);
    useEffect(() => {
        getUserInfo();
    });
    // 获取用户信息
    const getUserInfo = async () => {
        let userInfo = await Storage.get('userInfo')
        // console.log('userInfo:', userInfo)
        if (userInfo) {
            setDataObj(userInfo)
        } else {
            Storage.clear().then(() => {
                navigation.navigate('Login')
            })
        }
    }

    if (dataObj.id) {
        return (
            // 头部班级名称
            <View style={{ backgroundColor: 'white', flex: 1, justifyContent: 'flex-start', alignContent: 'flex-start' }}>
                <View style={[styles.contains]}>
                    <View style={{ flexDirection: "row", justifyContent: 'center', alignItems: 'center', padding: 10, flex: 1 }}>
                        <Text style={{ fontFamily: "iconfont", color: "#007EFF", fontSize: 26, paddingRight: 10 }} >{'\ue85d'}</Text>
                        <Text style={{ fontSize: 20, color: "#007EFF", fontWeight: 'bold' }}>{dataObj.name}-我的档案</Text>
                    </View>
                    <SpliteLine></SpliteLine>
                    <View style={[styles.btns]}>
                        <TabTop.Navigator style={{ flex: 1 }} screenOptions={{
                            tabBarActiveTintColor: '#007EFF', tabBarScrollEnabled: true, tabBarInactiveTintColor: '#999',
                            tabBarItemStyle: { width: Dimensions.get('window').width * 0.24 }
                        }}>
                            <TabTop.Screen name="基本信息" component={TabTeacher} options={{ title: '基本信息' }} initialParams={{id:dataObj.id}} />
                            <TabTop.Screen name="积分信息" component={TabTeacherIntegral} options={{ title: '积分信息' }} initialParams={{id:dataObj.id}} />
                            <TabTop.Screen name="培训记录" component={TabTeacherTrainingRecords} options={{ title: '培训记录' }} initialParams={{id:dataObj.id}}/>
                            <TabTop.Screen name="成果记录" component={TabTeacherResult} options={{ title: '成果记录' }} initialParams={{id:dataObj.id}}/>
                            {/* <TabTop.Screen name="职称评定" component={TabTeacher} options={{ title: '职称评定' }} initialParams={dataObj}/>
                            <TabTop.Screen name="年度先进" component={TabTeacher} options={{ title: '年度先进' }} initialParams={dataObj}/> */}
                        </TabTop.Navigator>
                    </View>
                </View>

            </View>


        )
    }

}

export default TeacherInfo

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
