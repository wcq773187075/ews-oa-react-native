import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Button } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import {  getDictValueList } from '../../../../request/api/dict';
// import { apiPost, apiGet } from '../../../../request/http';

export default function ReportTag({ navigation }) {
    // 字典
    const [dictList, setDictList] = useState([]);
    const getDict = async () => {
        const dicts = await getDictValueList(["reportTemplate"])
        setDictList(dicts);
    }
    useEffect(() => {
        getDict()
    }, [])

    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
            <ScrollView style={styles.container}>
                <View style={styles.listBox}>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => { navigation.navigate('ReportWrite', { reportTemplate: '0', from: 'ReportTag' }) }}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>日报</Text>
                            <Text style={styles.otherTip}>今日工作小结</Text>
                            <Text style={styles.otherTip}>明日工作计划</Text>
                            <Text style={styles.otherTip}>其它事项</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => { navigation.navigate('ReportWrite', { reportTemplate: '1', from: 'ReportTag' }) }}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>周报</Text>
                            <Text style={styles.otherTip}>本周工作小结</Text>
                            <Text style={styles.otherTip}>下周工作计划</Text>
                            <Text style={styles.otherTip}>其它事项</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.typeBtnTouch} onPress={() => { navigation.navigate('ReportWrite', { reportTemplate: '2', from: 'ReportTag' }) }}>
                        <View style={styles.itemBox}>
                            <Text style={styles.title}>月报</Text>
                            <Text style={styles.otherTip}>本月工作小结</Text>
                            <Text style={styles.otherTip}>下月工作计划</Text>
                            <Text style={styles.otherTip}>其它事项</Text>
                        </View>
                    </TouchableOpacity>

                </View>



            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 21
    },

    listBox: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    typeBtnTouch: {
        width: 100,
        height: 146,
        borderRadius: 3,
        backgroundColor: '#fff',
        shadowColor: 'rgba(0,0,0,0.3)',
        // shadowOffset: {
        //     width: 5,
        //     height: 5,
        // },
        shadowOpacity: 0.4,
        shadowRadius: 3,
        elevation: 5,
    },
    itemBox: {
        display: 'flex',
        flex: 1,
        justifyContent: 'space-around',
        padding: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000'
    },
    otherTip: {
        fontSize: 12,
        color: '#999'
    }

})
