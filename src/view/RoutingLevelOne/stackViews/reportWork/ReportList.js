import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import ReceiveReport from './ReceiveReport'
import SendReport from './SendReport'


const TopTab = createMaterialTopTabNavigator();



export function MyTabs() {
    return (
        <TopTab.Navigator screenOptions={{
            tabBarScrollEnabled: false,
            tabBarActiveTintColor: '#007EFF',
            tabBarInactiveTintColor: "#999",
        }}>
            <TopTab.Screen name="我收到的" component={ReceiveReport} />
            <TopTab.Screen name="我发出的" component={SendReport} />
        </TopTab.Navigator>
    );
}
export default function ReportList({ navigation }) {
    useEffect(() => {
        navigation.addListener('tabPress', (e) => {

            console.log('监听tabs:', e);
            // Prevent default behavior
            // e.preventDefault();

            // Do something manually
            // ...
        });
    });

    // navigation.addListener('tabPress', (e) => {

    //   console.log(e);
    //   // Prevent default behavior
    //   // e.preventDefault();

    //   // Do something manually
    //   // ...
    // });


    const [inputStr, setInputStr] = useState('')
    const toNavSearch = (inputStr) => {
        setInputStr(inputStr)
        navigation.navigate('待处理', { inputStr: inputStr })
        // navigation.navigate('已处理',{inputStr:inputStr})
        // navigation.navigate('抄送我',{inputStr:inputStr})
    }

    // useEffect(() => {
    //   toNavSearch()
    // });

    return (
        // <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <View style={{marginBottom:0,flex:1}}><MyTabs></MyTabs></View>
        // </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    // 修改
    searchBox: {
        height: 56,
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginVertical: 10
    },
    input: {
        height: 36,
        borderColor: '#F0F0F0',
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 10
    },
})
