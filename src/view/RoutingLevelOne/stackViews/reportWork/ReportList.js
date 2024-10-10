import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import ReceiveReport from './ReceiveReport'
import SendReport from './SendReport'
import Storage from '../../../../Storage';

const TopTab = createMaterialTopTabNavigator();



export function MyTabs({name,navigation }) {
    return (
        <TopTab.Navigator screenOptions={{
            tabBarScrollEnabled: false,
            tabBarActiveTintColor: '#007EFF',
            tabBarInactiveTintColor: "#999",
        }}>
            <TopTab.Screen name="我收到的" component={ReceiveReport} initialParams={{title:name }}/>
            <TopTab.Screen name="我发出的" component={SendReport} initialParams={{title:name }}/>
        </TopTab.Navigator>
    );
}

export default function ReportList({ route, navigation }) {
    useEffect(() => {
        navigation.addListener('tabPress', (e) => {
            console.log('监听tabs:', e);
        });
    });
    const setReportName = async (id,name)=>{
        let str = JSON.stringify({id:id,name:name})
        await Storage.set('reporterData',str)
    }
    const [name, setName] = useState('')
    useEffect( () => {
        if (route.params && route.params.from && (route.params.from == 'SelectPersonnelCommon' || route.params.from == 'SelectPersonnelCommonSearch')) {
            console.log('父页面接收路由参数：---',route.params.data);
            let data = [...route.params.data.userList]
            if(data.length>0){
                let id = data[0].id
                let name = data[0].title
                setName(id)
                setReportName(id,name)
            }else {
                let id = ''
                let name = ''
                setName(id)
                setReportName(id,name)
            }
        }
    }, [route.params])

    return (
        // <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <View style={{marginBottom:0,flex:1}}>
                <MyTabs name={name}></MyTabs></View>
        // </SafeAreaView>
    )
}


